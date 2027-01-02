---
name: "ado-preflight"
tagline: "Zero-dependency .NET 10 CLI that validates Azure DevOps YAML pipelines locally before you push"
author: "Fenil Desai"
author_github: "fenildesai"
github_url: "https://github.com/fenildesai/ado-preflight"
thumbnail: "/thumbnails/ado-preflight.gif"
thumbnail_source: "https://raw.githubusercontent.com/fenildesai/ado-preflight/main/assets/demo.gif"
tags: ["cli", "dotnet", "azure-devops", "yaml", "devops"]
language: "C#"
license: "MIT"
theme: "terminal"
date_added: "2027-01-02"
featured: false
---

ado-preflight ends the "commit, push, cry" loop for Azure DevOps YAML pipelines. It runs instant offline checks (~35 ms, no PAT or network needed) for tabs, indentation errors, unclosed quotes/brackets, duplicate keys, broken `${{ ... }}` expressions, missing local `template:` files, illegal `stages`/`jobs`/`steps` mixing, unknown `dependsOn` stages, and possible hardcoded secrets — without stopping at the first error.

It also includes an optional `--preview` mode that calls Azure DevOps's `PreviewRun` REST API (`previewRun: true` + `yamlOverride`) to validate against your project's real variable groups, service connections, and remote templates without queuing a build, and `--save-expanded` to inspect the compiled `finalYaml` locally.