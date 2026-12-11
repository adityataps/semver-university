output "fqdn" {
  description = "The public hostname for the SemVer University campus"
  value       = cloudflare_dns_record.semver.name
}

output "cname_target" {
  description = "What the record points at (GitHub Pages origin)"
  value       = cloudflare_dns_record.semver.content
}