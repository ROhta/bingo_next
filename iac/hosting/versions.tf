terraform {
  required_version = "~> 1.15"

  required_providers {
    vercel = {
      source = "vercel/vercel"
      # node_version に 26.x を指定できるのは 5.25.0 以降。
      version = "~> 5.25"
    }
    time = {
      source  = "hashicorp/time"
      version = "~> 0.14"
    }
  }

  cloud {
    organization = "rohta"

    workspaces {
      name = "hosting"
    }
  }
}
