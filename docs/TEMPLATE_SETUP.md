# Template Setup Instructions

このリポジトリをGitHubテンプレートとして設定する手順：

## 1. GitHubでテンプレート設定を有効化

1. GitHubリポジトリページで「Settings」タブをクリック
2. 「General」セクションの「Template repository」にチェックを入れる
3. 変更を保存

## 2. テンプレートとして使用

新しいプロジェクトを作成するとき：

1. 「Use this template」ボタンをクリック
2. 新しいリポジトリ名を入力
3. リポジトリを作成

## 3. 自動Linter機能

- プッシュやプルリクエストでLinterが自動実行
- 対応言語のファイルを検出すると該当するLinterが動作
- 設定ファイルは必要に応じてカスタマイズ可能

## 4. サポートされている言語

- Python (flake8, black, isort, mypy, bandit)
- JavaScript/TypeScript (ESLint, Prettier)
- Java (Checkstyle)
- C# (dotnet format)
- Go (golangci-lint)
- Rust (rustfmt, clippy)
- C++ (cppcheck)
- PHP (PHP CodeSniffer)
- Ruby (RuboCop)
- Terraform (TFLint)
- JSON (jsonlint)
- YAML (yamllint)
- Markdown (markdownlint)
- IaC Security (Checkov - Terraform, CloudFormation, Kubernetes, Dockerfile)

すべてのLinter設定ファイルは `.lint/` ディレクトリに配置されており、必要に応じて変更できます。
