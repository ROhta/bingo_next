resource "vercel_attack_challenge_mode" "bingo_next" {
  project_id = vercel_project.bingo_next.id
  team_id    = vercel_team_config.bingo_next.id
  enabled    = true
  # Vercel の上限が 24 時間後のため、作成時だけ 23 時間後を渡し、以降の差分は無視する
  attack_mode_active_until = provider::time::rfc3339_parse(timeadd(plantimestamp(), "23h")).unix * 1000

  lifecycle {
    ignore_changes = [attack_mode_active_until]
  }
}
