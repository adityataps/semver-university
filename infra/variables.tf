variable "cloudflare_api_token" {
  description = "Cloudflare API token with Zone DNS Edit permission on the zone"
  type        = string
  sensitive   = true
}

variable "domain" {
  description = "Cloudflare zone to manage the record in"
  type        = string
  default     = "tapshalkar.com"
}

variable "subdomain" {
  description = "Record name (the label before the domain)"
  type        = string
  default     = "semver"
}

variable "record_target" {
  description = "CNAME target — GitHub Pages origin for this site"
  type        = string
  default     = "adityataps.github.io"
}