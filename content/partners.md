---
title: "Ecosystem & Verification"
url: "/partners/"
badge: "Company Info"
description: "Plotkai's verified business registrations and global cloud infrastructure ecosystem including Google for Startups, Cloudflare, and Dun & Bradstreet."
---

Plotkai's operations and production infrastructure rely on verified corporate registrations and established cloud platforms.

<div class="partners-container">
<style>
.partners-grid {
display: flex;
flex-direction: column;
gap: 28px;
margin-top: 32px;
margin-bottom: 48px;
width: 100%;
}
.partner-card {
background: rgba(255, 255, 255, 0.02);
border: 1px solid rgba(255, 255, 255, 0.06);
border-radius: 16px;
padding: 32px;
transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
display: flex;
flex-direction: column;
position: relative;
overflow: hidden;
box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
backdrop-filter: blur(10px);
width: 100%;
}
.partner-card::before {
content: '';
position: absolute;
top: 0;
left: 0;
height: 100%;
width: 4px;
background: linear-gradient(180deg, var(--teal, #14b8a6), var(--coral, #ff7f50));
opacity: 0;
transition: opacity 0.3s ease;
}
.partner-card:hover {
transform: translateX(6px);
border-color: rgba(20, 184, 166, 0.4);
box-shadow: 0 12px 30px rgba(0, 128, 128, 0.12);
background: rgba(255, 255, 255, 0.04);
}
.partner-card:hover::before {
opacity: 1;
}
.partner-top-section {
display: flex;
flex-direction: row;
gap: 32px;
align-items: flex-start;
width: 100%;
}
.partner-logo-box {
background: rgba(255, 255, 255, 0.94);
border: 1px solid rgba(255, 255, 255, 0.2);
border-radius: 12px;
height: 76px;
width: 150px;
flex-shrink: 0;
display: flex;
align-items: center;
justify-content: center;
padding: 12px;
transition: all 0.3s ease;
box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
vertical-align: middle;
margin-top: 12px;
}
.partner-card:hover .partner-logo-box {
transform: scale(1.02);
box-shadow: 0 6px 18px rgba(0, 0, 0, 0.12);
}
.partner-logo {
max-height: 52px;
max-width: 100%;
object-fit: contain;
}
.partner-info {
flex-grow: 1;
display: flex;
flex-direction: column;
gap: 8px;
}
.partner-header {
display: flex;
align-items: center;
justify-content: space-between;
flex-wrap: wrap;
gap: 12px;
width: 100%;
}
.partner-role-badge {
display: inline-flex;
padding: 4px 10px;
font-size: 11px;
font-weight: 700;
text-transform: uppercase;
letter-spacing: 0.06em;
color: var(--teal, #14b8a6);
background: rgba(20, 184, 166, 0.1);
border: 1px solid rgba(20, 184, 166, 0.25);
border-radius: 50px;
line-height: 1;
}
.partner-title {
font-family: 'Space Grotesk', sans-serif;
font-size: 22px;
font-weight: 700;
color: #ffffff;
margin: 0;
line-height: 1.3;
letter-spacing: -0.01em;
}
.partner-description {
font-size: 13px;
line-height: 1.6;
color: rgba(255, 255, 255, 0.65);
margin: 0;
}
.partner-bottom-section {
margin-top: 0px;
border-top: 1px dashed rgba(255, 255, 255, 0.08);
padding-top: 20px;
display: flex;
flex-direction: column;
gap: 20px;
width: 100%;
}
.partner-features {
list-style: none !important;
padding: 0 !important;
margin: 0 !important;
display: grid;
grid-template-columns: 1fr 1fr;
gap: 12px 32px;
width: 100%;
}
.partner-features li {
font-size: 13px;
color: rgba(255, 255, 255, 0.7) !important;
margin-bottom: 0 !important;
padding-left: 24px !important;
position: relative;
line-height: 1.5;
transition: color 0.3s ease;
}
.partner-card:hover .partner-features li {
color: rgba(255, 255, 255, 0.9) !important;
}
.partner-features li::before {
content: '✓';
position: absolute;
left: 0;
color: var(--coral, #ff7f50);
font-weight: bold;
transition: transform 0.3s ease;
}
.partner-card:hover .partner-features li::before {
transform: scale(1.1);
}
.partner-action-link {
display: inline-flex;
align-items: center;
gap: 6px;
font-size: 13.5px;
font-weight: 600;
color: var(--coral, #ff7f50) !important;
text-decoration: none;
transition: color 0.2s ease;
align-self: flex-start;
border-bottom: none !important;
margin-top: 8px;
}
.partner-action-link:hover {
color: #ff9a78 !important;
}
.partner-action-link span {
transition: transform 0.2s ease;
}
.partner-action-link:hover span {
transform: translateX(4px);
}
.section-header {
font-family: 'Space Grotesk', sans-serif;
font-size: 18px;
font-weight: 700;
color: #ffffff;
margin: 48px 0 24px;
display: flex;
align-items: center;
gap: 12px;
text-transform: uppercase;
letter-spacing: 0.05em;
}
.section-header::after {
content: '';
flex-grow: 1;
height: 1px;
background: linear-gradient(90deg, rgba(255, 255, 255, 0.1), transparent);
}
@media (max-width: 768px) {
.partner-card {
padding: 24px;
}
.partner-card:hover {
transform: translateY(-4px) !important;
}
.partner-card::before {
width: 100% !important;
height: 3px !important;
}
.partner-top-section {
flex-direction: column !important;
align-items: flex-start !important;
gap: 20px !important;
}
.partner-logo-box {
width: 100% !important;
height: 72px !important;
}
.partner-header {
flex-direction: column !important;
align-items: flex-start !important;
gap: 8px !important;
}
.partner-features {
grid-template-columns: 1fr !important;
gap: 10px !important;
}
}
</style>

<div class="section-header">Ecosystem &amp; Registrations</div>

<div class="partners-grid">
<!-- Google Cloud for Startups -->
<div class="partner-card">
<div class="partner-top-section">
<div class="partner-logo-box">
<img class="partner-logo" src="/img/Google_for_Startups_logo.png" alt="Google for Startups Logo" loading="lazy" decoding="async" />
</div>
<div class="partner-info">
<div class="partner-header">
<h4 class="partner-title">Google for Startups</h4>
<span class="partner-role-badge">Program Member (2025-27)</span>
</div>
<p class="partner-description">
Active member of the Google for Startups program, building scalable architectures on Google Cloud infrastructure.
</p>
</div>
</div>
<div class="partner-bottom-section">
<ul class="partner-features">
<li>GKE &amp; Cloud Run workloads</li>
<li>BigQuery &amp; Cloud SQL data layers</li>
<li>Automated CI/CD delivery</li>
</ul>
<a class="partner-action-link" href="https://cloud.google.com/" target="_blank" rel="noopener">
Explore GCP Ecosystem <span>→</span>
</a>
</div>
</div>

<!-- Cloudflare -->
<div class="partner-card">
<div class="partner-top-section">
<div class="partner-logo-box">
<img class="partner-logo" src="/img/cloudflare.png" alt="Cloudflare Logo" loading="lazy" decoding="async" />
</div>
<div class="partner-info">
<div class="partner-header">
<h4 class="partner-title">Cloudflare</h4>
<span class="partner-role-badge">Edge &amp; Security Stack</span>
</div>
<p class="partner-description">
We deploy low-latency edge caching, Workers, Turnstile, and WAF protection on Cloudflare.
</p>
</div>
</div>
<div class="partner-bottom-section">
<ul class="partner-features">
<li>Global CDN &amp; edge caching</li>
<li>DDoS &amp; WAF mitigation</li>
<li>Serverless Cloudflare Workers</li>
</ul>
<a class="partner-action-link" href="https://www.cloudflare.com/" target="_blank" rel="noopener">
Learn about Edge Security <span>→</span>
</a>
</div>
</div>

<!-- Dun & Bradstreet -->
<div class="partner-card">
<div class="partner-top-section">
<div class="partner-logo-box">
<img class="partner-logo" src="/img/dandb.png" alt="Dun & Bradstreet Logo" loading="lazy" decoding="async" />
</div>
<div class="partner-info">
<div class="partner-header">
<h4 class="partner-title">Dun &amp; Bradstreet</h4>
<span class="partner-role-badge">Verified Business Registry</span>
</div>
<p class="partner-description">
Active D-U-N-S® registration for Plotkai Interactive verifying our global B2B corporate identity.
</p>
</div>
</div>
<div class="partner-bottom-section">
<ul class="partner-features">
<li>Verified B2B registry profile</li>
<li>Active D-U-N-S® number</li>
<li>Standard enterprise vendor onboarding</li>
</ul>
<a class="partner-action-link" href="https://www.dnb.com/business-directory/company-profiles.plotkai_interactive.af953e0df1f6fdd22b4dcf9b19754862.html" target="_blank" rel="noopener">
Verify B2B Registry <span>→</span>
</a>
</div>
</div>
</div>

<div class="section-header">Documented Client Implementation</div>

<div class="partners-grid">
<!-- Yognishtha -->
<div class="partner-card">
<div class="partner-top-section">
<div class="partner-logo-box">
<img class="partner-logo" src="/img/yoganistha.png" alt="Yognishtha Logo" loading="lazy" decoding="async" style="border-radius: 8px;" />
</div>
<div class="partner-info">
<div class="partner-header">
<h4 class="partner-title">Yognishtha Trust</h4>
<span class="partner-role-badge">Client Implementation</span>
</div>
<p class="partner-description">
We architected a cloud-hosted web portal with automated CI/CD to scale their wellness community.
</p>
</div>
</div>
<div class="partner-bottom-section">
<ul class="partner-features">
<li>Static and serverless pipeline</li>
<li>Automated GCP Cloud Run CI/CD</li>
<li>Sub-second edge delivery and lean compute</li>
</ul>
<a class="partner-action-link" href="https://yognishtha.in/" target="_blank">
Visit Yognishtha Platform <span>→</span>
</a>
</div>
</div>
</div>
</div>
