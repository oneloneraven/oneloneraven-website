# The first apply ran before this project became a tenant of the shared zone
# and created these zone-wide resources. The oneloneraven-zone stack has since
# imported them and owns them, so this state forgets them without destroying
# anything in Cloudflare.

removed {
  from = cloudflare_zone_dnssec.app
  lifecycle {
    destroy = false
  }
}

removed {
  from = cloudflare_zone_setting.app_min_tls_version
  lifecycle {
    destroy = false
  }
}

removed {
  from = cloudflare_zone_setting.app_always_use_https
  lifecycle {
    destroy = false
  }
}

removed {
  from = cloudflare_zone_setting.app_hsts
  lifecycle {
    destroy = false
  }
}

removed {
  from = cloudflare_ruleset.app_redirects
  lifecycle {
    destroy = false
  }
}
