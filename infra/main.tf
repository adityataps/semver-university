# Infrastructure for semver.tapshalkar.com — the subdomain under which the
# SemVer University campus is publicly accessible. The Office of Version
# Integrity insists this file be kept up to date, unlike the curriculum.

terraform {
  required_version = ">= 1.7"

  required_providers {
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 5.29"
    }
  }

  # Remote state lives with the tapshalkar.com infra state bucket, under its
  # own prefix. Bootstrap note: the bucket predates this config (created
  # manually via gcloud, 2026-04-16); no new bootstrap was required.
  # Auth: gcloud application-default credentials (re-authenticated
  # 2026-12-11 after a Google "invalid_rapt" expiry).
  backend "gcs" {
    bucket = "tapshalkar-com-tfstate"
    prefix = "semver-university/state"
  }
}

provider "cloudflare" {
  api_token = var.cloudflare_api_token
}