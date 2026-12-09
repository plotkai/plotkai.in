import { EmailMessage } from "cloudflare:email";

const MAX_BODY_BYTES = 20 * 1024;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sanitizeHeader(value, maxLen = 180) {
  return String(value || "")
    .replace(/[\r\n\0]+/g, " ")
    .replace(/[<>"]/g, "")
    .trim()
    .slice(0, maxLen);
}

function sanitizeText(value, maxLen = 4000) {
  return String(value || "")
    .replace(/\0/g, "")
    .trim()
    .slice(0, maxLen);
}

function getCorsHeaders(request, env) {
  const origin = request.headers.get("Origin") || "";
  const allowed = String(env.ALLOWED_ORIGINS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const isAllowed =
    allowed.length === 0 || allowed.includes("*") || allowed.includes(origin);

  const headers = {
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };

  if (origin && isAllowed) {
    headers["Access-Control-Allow-Origin"] = origin;
  } else if (allowed.length > 0 && allowed[0] !== "*") {
    headers["Access-Control-Allow-Origin"] = allowed[0];
  }

  return { headers, isAllowed };
}

function jsonResponse(data, status, corsHeaders) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      ...corsHeaders,
    },
  });
}

async function verifyTurnstile(token, ip, secretKey) {
  const cleanToken = String(token || "").trim();
  const cleanSecret = String(secretKey || "").trim();

  if (!cleanToken) {
    return { success: false, error: "Please complete the CAPTCHA verification." };
  }
  if (!cleanSecret) {
    return { success: false, error: "Server CAPTCHA secret is not configured." };
  }

  const payload = {
    secret: cleanSecret,
    response: cleanToken,
  };
  if (ip) {
    payload.remoteip = ip;
  }

  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  let outcome = null;
  try {
    outcome = await res.json();
  } catch {
    outcome = null;
  }

  if (!res.ok) {
    const codes = outcome && Array.isArray(outcome["error-codes"]) ? outcome["error-codes"] : [];
    console.error("Turnstile siteverify HTTP error:", res.status, codes);
    return {
      success: false,
      error: codes.length
        ? `CAPTCHA verification failed (${codes.join(", ")}).`
        : `Unable to verify CAPTCHA right now (HTTP ${res.status}).`,
      codes,
    };
  }

  if (!outcome || !outcome.success) {
    const codes = outcome && Array.isArray(outcome["error-codes"]) ? outcome["error-codes"] : [];
    console.error("Turnstile verification rejected:", codes);
    return {
      success: false,
      error: codes.length
        ? `CAPTCHA verification failed (${codes.join(", ")}). Please retry.`
        : "CAPTCHA verification failed. Please retry.",
      codes,
    };
  }

  return { success: true };
}

function buildMimeMessage({ fromName, fromEmail, replyToName, replyToEmail, toEmail, subject, textBody }) {
  const safeFromName = sanitizeHeader(fromName, 80) || "Plotkai Website";
  const safeReplyName = sanitizeHeader(replyToName, 80);
  const safeSubject = sanitizeHeader(subject, 200);
  const messageId = `<${crypto.randomUUID()}@${fromEmail.split("@")[1] || "mail.plotkai.in"}>`;
  const dateHeader = new Date().toUTCString();

  const replyToHeader = safeReplyName
    ? `${safeReplyName} <${replyToEmail}>`
    : replyToEmail;

  // Normalize line endings to CRLF for RFC 5322 compliance
  const normalizedBody = textBody.replace(/\r?\n/g, "\r\n");

  const headers = [
    `Date: ${dateHeader}`,
    `Message-ID: ${messageId}`,
    `From: ${safeFromName} <${fromEmail}>`,
    `To: ${toEmail}`,
    `Reply-To: ${replyToHeader}`,
    `Subject: ${safeSubject}`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: 8bit",
    "",
    normalizedBody,
  ];

  return headers.join("\r\n");
}

function formatTicketEmail(payload, request) {
  const source = payload.source === "roadmap" ? "roadmap" : "contact";
  const name = sanitizeHeader(payload.name, 100);
  const email = sanitizeHeader(payload.email, 160).toLowerCase();
  const phone = sanitizeHeader(payload.phone, 40);
  const company = sanitizeHeader(payload.company, 120);
  const pageUrl = sanitizeHeader(payload.pageUrl, 250);
  const clientIp = request.headers.get("CF-Connecting-IP") || "unknown";
  const country = request.headers.get("CF-IPCountry") || "unknown";

  if (source === "roadmap") {
    const offering = sanitizeHeader(payload.offering || "Startup Engineering", 120);
    const notes = sanitizeText(payload.notes, 3000);
    const answers = Array.isArray(payload.answers) ? payload.answers : [];

    const subject = `[Growth Roadmap] ${offering} - ${name}${company ? ` (${company})` : ""}`;

    const lines = [
      "New Growth Roadmap Request from plotkai.in",
      "==========================================",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || "Not provided"}`,
      `Company: ${company || "Not provided"}`,
      `Selected Solution: ${offering}`,
      "",
      "Configuration Responses:",
      "------------------------",
    ];

    if (answers.length === 0) {
      lines.push("No questionnaire answers attached.");
    } else {
      answers.forEach((item, idx) => {
        const q = sanitizeText(item.question, 300);
        const a = sanitizeText(item.answer, 300);
        const val = sanitizeHeader(item.value, 60);
        lines.push(`${idx + 1}. ${q}`);
        lines.push(`   Answer: ${a}${val ? ` (${val})` : ""}`);
      });
    }

    lines.push("");
    lines.push("Additional Notes:");
    lines.push("-----------------");
    lines.push(notes || "None");
    lines.push("");
    lines.push("---");
    lines.push(`Source Page: ${pageUrl || "https://plotkai.in/start-project/"}`);
    lines.push(`Submitted At: ${new Date().toISOString()}`);
    lines.push(`Visitor Country: ${country} | IP: ${clientIp}`);

    return { subject, textBody: lines.join("\n"), name, email };
  }

  const inquiryTopic = sanitizeHeader(payload.subject || "General Inquiry", 120);
  const message = sanitizeText(payload.message, 4000);
  const subject = `[Contact Form] ${inquiryTopic} - ${name}`;

  const lines = [
    "New Contact Inquiry from plotkai.in",
    "===================================",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || "Not provided"}`,
    `Company: ${company || "Not provided"}`,
    `Topic: ${inquiryTopic}`,
    "",
    "Message:",
    "--------",
    message,
    "",
    "---",
    `Source Page: ${pageUrl || "https://plotkai.in/contact/"}`,
    `Submitted At: ${new Date().toISOString()}`,
    `Visitor Country: ${country} | IP: ${clientIp}`,
  ];

  return { subject, textBody: lines.join("\n"), name, email };
}

async function sendViaEmailBinding(env, ticket) {
  const fromEmail = env.FROM_EMAIL || "noreply@mail.plotkai.in";
  const fromName = env.FROM_NAME || "Plotkai Website";
  const toEmail = env.TO_EMAIL || "support@plotkaiinteractive.zohodesk.in";

  const raw = buildMimeMessage({
    fromName,
    fromEmail,
    replyToName: ticket.name,
    replyToEmail: ticket.email,
    toEmail,
    subject: ticket.subject,
    textBody: ticket.textBody,
  });

  const msg = new EmailMessage(fromEmail, toEmail, raw);
  await env.SEND_EMAIL.send(msg);
}

async function sendViaResend(env, ticket) {
  const fromEmail = env.FROM_EMAIL || "noreply@mail.plotkai.in";
  const fromName = env.FROM_NAME || "Plotkai Website";
  const toEmail = env.TO_EMAIL || "support@plotkaiinteractive.zohodesk.in";

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: `${fromName} <${fromEmail}>`,
      to: [toEmail],
      reply_to: ticket.email,
      subject: ticket.subject,
      text: ticket.textBody,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Resend API error (${res.status}): ${errText}`);
  }
}

export default {
  async fetch(request, env) {
    const { headers: corsHeaders, isAllowed } = getCorsHeaders(request, env);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method !== "POST") {
      return jsonResponse({ ok: false, error: "Method not allowed" }, 405, corsHeaders);
    }

    if (!isAllowed && request.headers.get("Origin")) {
      return jsonResponse({ ok: false, error: "Origin not allowed" }, 403, corsHeaders);
    }

    const contentLength = Number(request.headers.get("content-length") || 0);
    if (contentLength > MAX_BODY_BYTES) {
      return jsonResponse({ ok: false, error: "Payload too large" }, 413, corsHeaders);
    }

    let payload;
    try {
      const rawText = await request.text();
      if (rawText.length > MAX_BODY_BYTES) {
        return jsonResponse({ ok: false, error: "Payload too large" }, 413, corsHeaders);
      }
      payload = JSON.parse(rawText);
    } catch {
      return jsonResponse({ ok: false, error: "Invalid JSON body" }, 400, corsHeaders);
    }

    // Honeypot trap for simple bots
    if (payload.website && String(payload.website).trim() !== "") {
      return jsonResponse({ ok: true, message: "Submitted successfully." }, 200, corsHeaders);
    }

    const name = sanitizeHeader(payload.name, 100);
    const email = sanitizeHeader(payload.email, 160).toLowerCase();

    if (!name || name.length < 2) {
      return jsonResponse({ ok: false, error: "Please enter your name." }, 400, corsHeaders);
    }

    if (!email || !EMAIL_REGEX.test(email)) {
      return jsonResponse({ ok: false, error: "Please enter a valid email address." }, 400, corsHeaders);
    }

    if (payload.source !== "roadmap" && !sanitizeText(payload.message, 4000)) {
      return jsonResponse({ ok: false, error: "Please enter a message." }, 400, corsHeaders);
    }

    // Verify Cloudflare Turnstile CAPTCHA
    if (!env.TURNSTILE_SECRET_KEY) {
      return jsonResponse(
        { ok: false, error: "Server CAPTCHA secret is not configured." },
        503,
        corsHeaders
      );
    }

    const ip = request.headers.get("CF-Connecting-IP") || "";
    const captchaResult = await verifyTurnstile(
      payload.turnstileToken,
      ip,
      env.TURNSTILE_SECRET_KEY
    );

    if (!captchaResult.success) {
      return jsonResponse({ ok: false, error: captchaResult.error }, 400, corsHeaders);
    }

    const ticket = formatTicketEmail(payload, request);

    try {
      if (env.SEND_EMAIL) {
        await sendViaEmailBinding(env, ticket);
      } else if (env.RESEND_API_KEY) {
        await sendViaResend(env, ticket);
      } else {
        return jsonResponse(
          {
            ok: false,
            error: "No email transport configured (bind SEND_EMAIL or set RESEND_API_KEY).",
          },
          503,
          corsHeaders
        );
      }

      return jsonResponse(
        {
          ok: true,
          message: "Thank you! Your request has been sent to our engineering team.",
        },
        200,
        corsHeaders
      );
    } catch (err) {
      console.error("Failed to send ticket email:", err);
      return jsonResponse(
        {
          ok: false,
          error: "Failed to deliver your request. Please email contact@plotkai.in directly.",
        },
        502,
        corsHeaders
      );
    }
  },
};
