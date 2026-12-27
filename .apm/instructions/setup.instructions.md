---
description: bingo_next の本番環境とローカル環境構築手順
applyTo: "**/{mise.toml,package.json,pnpm-workspace.yaml,pnpm-lock.yaml,tsconfig.json,*.tf,*.tfvars}"
---

# 環境構築

## 必要アカウント

- [Vercel](https://vercel.com/) — アプリケーションのホスティングと監視
- [HashiCorp Cloud](https://cloud.hashicorp.com/) — Terraform Cloud バックエンド

## application (Next.js)

- ツールの導入とバージョン管理は toolchain ルール、lint・整形・型チェックは vite-plus ルールに従う (どちらも `ROhta/apm-config` から配信)。`pnpm` のコマンドはすべて `application/` で実行する
- アプリケーションのインストールと起動 (`application/` で実行)
  - `pnpm i --frozen-lockfile`
  - `pnpm run dev`
- husky を使っていた既存のクローンでは旧フックの設定が残るため、`application/` で `git config --unset core.hooksPath && pnpm exec vp hooks enable` を一度実行する

## iac (Terraform)

- terraform は `mise.toml` で管理する (`mise install` 済みなら追加導入は不要)。バージョン制約は `iac/hosting/versions.tf` の `required_version` を参照。
- `iac/hosting/` ディレクトリで以下を実行
  - `terraform login`
  - `terraform init`

## mise が届かない環境のバージョン

次の 2 つは `mise.toml` を読まないため、別に持つ値を合わせる。

- **Vercel 本番ビルド**: node は `iac/hosting/project.tf` の `node_version`、pnpm は `package.json` の `packageManager` (corepack) で解決する。`mise.toml` の値と整合させること。
- **Terraform Cloud リモート実行**: terraform 版は TFC workspace の設定で解決する。`iac/hosting/versions.tf` の `required_version` 制約を満たすこと。
