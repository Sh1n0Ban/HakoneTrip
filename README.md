# Multi-Language Linter Template

このリポジトリは、複数のプログラミング言語に対応した静的解析（Linter）を自動実行するためのGitHubテンプレートです。

## 📋 対応言語

- **Python**: flake8, black, isort, mypy, bandit
- **JavaScript/TypeScript**: ESLint, Prettier
- **Java**: Checkstyle
- **C#**: dotnet format
- **Go**: golangci-lint
- **Rust**: rustfmt, clippy
- **C++**: cppcheck
- **PHP**: PHP CodeSniffer
- **Ruby**: RuboCop
- **Terraform**: TFLint
- **JSON**: jsonlint
- **YAML**: yamllint
- **Markdown**: markdownlint
- **IaC Security**: Checkov (Terraform, CloudFormation, Kubernetes, Dockerfile)

## 🚀 使用方法

1. このリポジトリを**テンプレート**として使用して新しいリポジトリを作成
2. コードをプッシュまたはプルリクエストを作成
3. GitHub Actionsが自動的に該当する言語を検出し、適切なLinterを実行

## 🔧 設定ファイル

各言語用の設定ファイルは `.lint/` ディレクトリに集約されています：

### Python

- `.lint/python/setup.cfg`: flake8, isort, mypy設定
- `.lint/python/pyproject.toml`: black設定

### JavaScript/TypeScript

- `.lint/js/.eslintrc.json`: ESLint設定
- `.lint/js/.prettierrc.json`: Prettier設定

### Java

- `.lint/java/checkstyle.xml`: Checkstyle設定

### Go

- `.lint/go/.golangci.yml`: golangci-lint設定

### Ruby

- `.lint/ruby/.rubocop.yml`: RuboCop設定

### Terraform

- `.lint/terraform/.tflint.hcl`: TFLint設定

### JSON

- `.lint/json/.jsonlintrc`: jsonlint設定

### YAML

- `.lint/yaml/.yamllint`: yamllint設定

### IaC Security

- `.lint/checkov/.checkov.yaml`: Checkov設定

## 📁 ファイル構成

```text
.
├── .github/workflows/lint.yml    # GitHub Actions ワークフロー
├── .lint/                        # Linter 設定（集約）
│   ├── js/
│   │   ├── .eslintrc.json
│   │   └── .prettierrc.json
│   ├── python/
│   │   ├── setup.cfg
│   │   └── pyproject.toml
│   ├── java/
│   │   └── checkstyle.xml
│   ├── go/
│   │   └── .golangci.yml
│   ├── ruby/
│   │   └── .rubocop.yml
│   ├── markdown/
│   │   └── .markdownlint.json
│   ├── terraform/
│   │   └── .tflint.hcl
│   ├── json/
│   │   └── .jsonlintrc
│   ├── yaml/
│   │   └── .yamllint
│   └── checkov/
│       └── .checkov.yaml
├── .gitignore                    # Git除外設定
├── docs/
│   ├── Linter_Reference.md       # Linter学習資料
│   └── TEMPLATE_SETUP.md         # テンプレートの使い方
└── README.md                     # このファイル
```

## 🎯 特徴

- **自動言語検出**: リポジトリ内のファイル拡張子を基に対象言語を自動判定
- **マルチ言語対応**: 13種類以上の主要プログラミング言語と設定ファイルをサポート
- **セキュリティチェック**: CheckovによるIaCのセキュリティとコンプライアンス検証
- **設定済み**: 各言語のベストプラクティスに基づいた設定を提供
- **CIフリー**: ビルドなし、コード解析のみに特化

## ⚙️ カスタマイズ

必要に応じて各設定ファイルを編集してください：

- コーディング規約の調整
- 新しいルールの追加
- 除外パターンの設定
- 新しい言語の追加

## 📝 ライセンス

このテンプレートは自由に使用・改変可能です。
