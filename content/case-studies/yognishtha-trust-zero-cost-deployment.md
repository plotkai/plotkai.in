---
title: "Yognishtha Trust: Automated Cloud Run & GitOps Deployment"
date: 2025-10-27
lastmod: 2025-10-27
category: "Cloud & DevOps"
tags: ["Cloud Run", "GCP", "GitHub Actions", "CI/CD"]
excerpt: "Delivering a production-ready web platform with single-iteration velocity, automated GitHub Actions CI/CD to Google Cloud Run, and FinOps-optimized serverless scaling."
featured: true
featuredImage: "https://yognishtha.in/images/yognishtha_50.jpeg"
featuredImageCaption: "Production serverless deployment pipeline for Yognishtha Trust"
readTime: "2 min read"
---

Yognishtha Trust needed a fast, resilient digital platform to serve their growing wellness community—with zero ongoing ops burden for their team.

## Automated CI/CD Pipeline on Google Cloud Run

Instead of over-engineering a fragile server setup, we paired static-first performance with a fully automated GitOps workflow on **Google Cloud Run**:

* **Zero-Touch Deployments:** Every push to `main` triggers automated validation, container build, and zero-downtime rollout via GitHub Actions.
* **Serverless Auto-Scaling:** Traffic spikes scale cleanly on Cloud Run while idle compute scales down to near-zero burn.
* **Single-Iteration Delivery:** Clear architectural scoping took the platform from concept to production in one sprint cycle.

```yaml
# GitHub Actions Workflow for Cloud Run Deployment
name: Deploy to Cloud Run
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      - name: Set up gcloud
        uses: google-github-actions/setup-gcloud@v2
        with:
          project_id: ${{ secrets.GCP_PROJECT_ID }}
          service_account_key: ${{ secrets.GCP_SA_KEY }}
      - name: Deploy
        run: gcloud run deploy yognishtha --source .
```

The result is a fast, maintainable production platform that stays reliable without manual server babysitting or bloated monthly infrastructure bills.
