# Web Analytics / Speed Insights は @vercel/analytics と @vercel/speed-insights の SDK で
# application/src/app/layout.tsx に組み込み済み。vercel/vercel provider v5 (lock: 5.3.0) に
# 対応する project 属性が無いため、トグル状態は IaC で固定できない (Hobby plan は Vercel
# 側で自動有効)。
resource "vercel_project" "bingo_next" {
  root_directory = "application/"
  framework      = "nextjs"
  name           = "bingo-next"
  # ローカル / CI が使う mise.toml の node とメジャーを揃える。指定できる値:
  # https://vercel.com/docs/functions/runtimes/node-js/node-js-versions
  node_version = "26.x"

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
  # function_failover は Enterprise プラン限定機能。現プラン (Pro/Hobby) では設定不可のため false 固定。
  function_failover            = false
  git_fork_protection          = true
  git_lfs                      = false
  preview_deployments_disabled = false
  prioritise_production_builds = false
  public_source                = false
}

resource "vercel_project_domain" "bingo_next" {
  domain     = var.domain
  project_id = vercel_project.bingo_next.id
  team_id    = vercel_team_config.bingo_next.id
}
