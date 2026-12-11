# semver.tapshalkar.com -> GitHub Pages.
#
# DNS-only on purpose (proxied = false): GitHub must reach the origin
# directly to validate the custom domain and issue its Let's Encrypt
# certificate; a Cloudflare-proxied record breaks issuance. The companion
# step on the GitHub side is setting the Pages custom domain to the FQDN
# output of this config (gh api -X PATCH .../pages -f cname=...).

data "cloudflare_zone" "this" {
  filter = {
    name = var.domain
  }
}

resource "cloudflare_dns_record" "semver" {
  zone_id = data.cloudflare_zone.this.id
  # Fully qualified: provider v5 warns that relative names drift in state
  # after the first refresh (the API stores name + zone).
  name    = "${var.subdomain}.${var.domain}"
  content = var.record_target
  type    = "CNAME"
  proxied = false
  ttl     = 1 # automatic
}