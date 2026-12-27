resource "vercel_project" "bingo_next" {
  root_directory = "application/"
  framework      = "nextjs"
  name           = "bingo-next"
  node_version   = "26.x" # mise.toml の node とメジャーを揃える

  git_repository = {
    production_branch = var.production_branch
    repo              = var.repo
    type              = "github"
  }

  oidc_token_config = {
    issuer_mode = "team"
  }

  vercel_authentication = {
    deployment_type = "standard_protection"
  }

  auto_assign_custom_domains                        = true
  automatically_expose_system_environment_variables = false
  customer_success_code_visibility                  = false
  directory_listing                                 = false
  enable_affected_projects_deployments              = false
  enable_preview_feedback                           = true
  enable_production_feedback                        = true
  function_failover                                 = false # Enterprise プラン限定
  git_fork_protection                               = true
  git_lfs                                           = false
  preview_deployments_disabled                      = false
  prioritise_production_builds                      = false
}

resource "vercel_project_domain" "bingo_next" {
  domain     = var.domain
  project_id = vercel_project.bingo_next.id
  team_id    = vercel_team_config.bingo_next.id
}
