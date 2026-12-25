# Linterリファレンス（多言語）

この資料は、主要言語向けのLinter/Formatterの概要、代表的な設定パラメータ、最小サンプル、参考リンクをまとめたものです。テンプレートと併用して、必要なツールとルールを選び、チームのコーディング規約に合わせて調整してください。

---

## 共通の考え方

- 役割分担
  - Linter: バグの温床やアンチパターン、スタイル逸脱を検出（例: ESLint, flake8, RuboCop, cppcheck など）
  - Formatter: 自動整形（例: Prettier, Black, gofmt, rustfmt など）
- 設定ファイルの場所
  - ルート直下の隠しファイルや既定ファイル（例: `.eslintrc.*`, `.prettierrc.*`, `pyproject.toml`, `setup.cfg`, `.golangci.yml`, `rustfmt.toml`, `checkstyle.xml`, `.rubocop.yml`, `phpcs.xml` など）
- CI では「失敗させる or 警告に留める」を明示
  - 例: 型検査やセキュリティ検査はまず警告扱いにし、段階的に厳格化

---

## Python: flake8 / Black / isort / mypy / Bandit

- 役割
  - flake8: 一般的なスタイル・簡易バグ検知
  - Black: 自動整形（設定極小）
  - isort: import の並び順統一（Black と整合）
  - mypy: 静的型チェック
  - Bandit: セキュリティ検査

- 代表的パラメータ（例は `setup.cfg` / `pyproject.toml`）
  - flake8
    - `max-line-length=88`（行長）
    - `extend-ignore=E203,W503`（Black 整形と衝突しやすいルールを除外）
  - `exclude=.git,__pycache__,.venv,...`（対象外）
  - 参考: [flake8 ドキュメント](https://flake8.pycqa.org/)
  - Black（`pyproject.toml`）
    - `line-length = 88`
  - `target-version = ["py38"]` など
  - 参考: [Black ドキュメント](https://black.readthedocs.io/)
  - isort（`setup.cfg` or `pyproject.toml`）
    - `profile = black`（Black と整合）
  - `line_length = 88`
  - 参考: [isort ドキュメント](https://pycqa.github.io/isort/)
  - mypy（`setup.cfg`）
    - `disallow_untyped_defs = True`（未型注釈の関数を警告）
  - `ignore-missing-imports = True`（型情報がない依存を許容）
  - 参考: [mypy ドキュメント](https://mypy.readthedocs.io/)
  - Bandit
  - `bandit -r . -lll`（-ll/-lll で深刻度）
  - 参考: [Bandit ドキュメント](https://bandit.readthedocs.io/)

最小サンプル

```ini
# setup.cfg（抜粋）
[flake8]
max-line-length = 88
extend-ignore = E203, W503
exclude = .git,__pycache__,.venv

[tool:isort]
profile = black
line_length = 88

[mypy]
python_version = 3.8
disallow_untyped_defs = True
ignore_missing_imports = True
```

---

## JavaScript / TypeScript: ESLint / Prettier

- 役割
  - ESLint: コード品質・スタイルルール
  - Prettier: 自動整形（フォーマットは Prettier を正に）

- 代表的パラメータ（`.eslintrc.*`, `.prettierrc.*`）
  - ESLint
    - `parser: "@typescript-eslint/parser"`
    - `extends: ["eslint:recommended","@typescript-eslint/recommended","prettier"]`
  - `rules: { "no-console": "warn", "@typescript-eslint/no-unused-vars": "error" }`
  - 参考: [ESLint ドキュメント](https://eslint.org/docs/latest/)
  - Prettier
  - `semi`, `singleQuote`, `trailingComma`, `printWidth`, `tabWidth`
  - 参考: [Prettier オプション](https://prettier.io/docs/en/options.html)

最小サンプル

```json
{
  "extends": ["eslint:recommended", "@typescript-eslint/recommended", "prettier"],
  "parser": "@typescript-eslint/parser",
  "plugins": ["@typescript-eslint", "prettier"],
  "rules": { "prettier/prettier": "error" }
}
```

---

## Java: Checkstyle

- 役割: Java スタイル・設計に関するルール検査
- 代表的パラメータ（`checkstyle.xml`）
  - `Checker` 配下に `TreeWalker` 等のモジュールを追加
  - `LineLength`（最大行長）, `UnusedImports`, `MethodName` 等
  - プリセット（Google/Sun）をベースにカスタムするのが簡便
  - 参考: [Checkstyle](https://checkstyle.org/)

最小サンプル（抜粋）

```xml
<module name="Checker">
  <module name="TreeWalker">
    <module name="UnusedImports"/>
    <module name="LineLength">
      <property name="max" value="120"/>
    </module>
  </module>
</module>
```

---

## C# / .NET: dotnet format + .editorconfig

- 役割
  - `dotnet format`: コードスタイル/整形/解析違反を修正・検出
  - スタイル設定は `.editorconfig` に記述（C# コードスタイルの規則）
- 代表的パラメータ（`.editorconfig`）
  - `csharp_new_line_before_open_brace = all` などのスタイル
  - `dotnet_diagnostic.<ID>.severity = warning|error|none`（解析ルールの厳しさ）
  - 参考（dotnet format）: [dotnet format](https://learn.microsoft.com/dotnet/core/tools/dotnet-format)
  - 参考（コードスタイル）: [C# コードスタイル](https://learn.microsoft.com/dotnet/fundamentals/code-analysis/code-style-rule-options)

最小サンプル

```ini
# .editorconfig（抜粋）
[*.cs]
indent_size = 4
csharp_new_line_before_open_brace = all
# 解析ルールの厳しさ
# dotnet_diagnostic.IDE0055.severity = warning
```

---

## Go: golangci-lint

- 役割: 複数の linter を束ねて並行実行
- 代表的パラメータ（`.golangci.yml`）
  - `run.timeout`, `linters.enable`, `issues.max-same-issues` 等
  - 有名: `govet`, `staticcheck`, `ineffassign`, `gofmt`, `goimports` など
  - 参考: [golangci-lint](https://golangci-lint.run/)

最小サンプル

```yaml
run:
  timeout: 5m
linters:
  enable: [govet, staticcheck, gofmt, goimports]
```

---

## Rust: rustfmt / Clippy

- 役割
  - rustfmt: 自動整形（`rustfmt.toml`）
  - Clippy: より厳密な静的解析
- 代表的パラメータ
  - rustfmt: `max_width`, `use_small_heuristics`, `edition = "2021"` など
  - 参考: [rustfmt](https://rust-lang.github.io/rustfmt/)
  - Clippy: `cargo clippy -- -D warnings`（警告をエラー扱い）
  - 参考: [Clippy](https://rust-lang.github.io/rust-clippy/)

最小サンプル

```toml
# rustfmt.toml
max_width = 100
edition = "2021"
```

---

## C/C++: cppcheck（＋お好みで clang-format）

- 役割
  - cppcheck: 静的解析（バグパターン/未定義動作リスクなど）
  - clang-format: 自動整形（必要なら併用）
- 代表的パラメータ（cppcheck）
  - `--enable=all`（推奨: 不要なら調整）
  - `--inconclusive`（確証度の低い指摘も表示）
  - `--std=c++17`（標準指定）
  - 参考: [cppcheck](https://cppcheck.sourceforge.io/)

最小サンプル（実行）

```bash
cppcheck --enable=all --std=c++17 src 2> report.xml
```

---

## PHP: PHP_CodeSniffer (PHPCS)

- 役割: コーディング規約チェック（PSR-12 など）
- 代表的パラメータ（`phpcs.xml` or `phpcs.xml.dist`）
  - `default_standard="PSR12"` / ルール単位での有効・無効化
  - 除外パターン `exclude-pattern`
  - 参考: [PHP_CodeSniffer Wiki](https://github.com/squizlabs/PHP_CodeSniffer/wiki)

最小サンプル

```xml
<?xml version="1.0"?>
<ruleset name="Project Rules">
  <rule ref="PSR12"/>
  <file>src</file>
  <exclude-pattern>vendor/*</exclude-pattern>
</ruleset>
```

---

## Ruby: RuboCop

- 役割: スタイルと簡易バグ検知、Rails 用拡張もあり
- 代表的パラメータ（`.rubocop.yml`）
  - `AllCops.TargetRubyVersion`, `Layout/LineLength.Max`, `NewCops: enable` など
  - 参考: [RuboCop ドキュメント](https://docs.rubocop.org/)

最小サンプル

```yaml
AllCops:
  TargetRubyVersion: 3.0
  NewCops: enable
Layout/LineLength:
  Max: 120
```

---

## Markdown: markdownlint / markdownlint-cli

- 役割: Markdown のスタイルルール（見出し間の空行、行長など）
- 代表的パラメータ（`.markdownlint.json`）
  - 例: `MD013`（行長）, `MD033`（インライン HTML）, `MD041`（最初の見出し）
  - 参考（ルール）: [markdownlint ルール](https://github.com/DavidAnson/markdownlint)
  - 参考（CLI）: [markdownlint-cli](https://github.com/igorshubovych/markdownlint-cli)

最小サンプル

```json
{
  "MD013": false,
  "MD033": false
}
```

---

## Terraform: TFLint

- 役割: Terraform コードの静的解析（構文チェック、ベストプラクティス、クラウドプロバイダー固有のルール）
- 代表的パラメータ（`.tflint.hcl`）
  - `config.module = true`（モジュール検査を有効化）
  - `plugin "aws"`（AWS 固有のルールを有効化）
  - `plugin "terraform"`（Terraform 組み込みルール）
  - `rule "terraform_naming_convention"`（命名規則チェック）
  - `rule "terraform_documented_variables"`（変数のドキュメント化）
  - 参考: [TFLint](https://github.com/terraform-linters/tflint)

最小サンプル

```hcl
config {
  module = true
}

plugin "terraform" {
  enabled = true
  preset  = "recommended"
}

rule "terraform_naming_convention" {
  enabled = true
  format  = "snake_case"
}
```

---

## JSON: jsonlint

- 役割: JSON ファイルの構文チェックとフォーマット検証
- 代表的パラメータ（`.jsonlintrc` または CLI オプション）
  - `comments`（コメント許可の有無）
  - `trailing-commas`（末尾カンマの許可）
  - `max-line-length`（最大行長）
  - `indent`（インデント幅）
  - 参考: [jsonlint](https://github.com/zaach/jsonlint)
  - 参考（CLI）: [jsonlint npm](https://www.npmjs.com/package/jsonlint)

最小サンプル

```json
{
  "comments": false,
  "trailing-commas": false,
  "max-line-length": 120,
  "indent": 2
}
```

---

## YAML: yamllint

- 役割: YAML ファイルの構文チェックとスタイル検証
- 代表的パラメータ（`.yamllint`）
  - `extends: default`（デフォルトルールを継承）
  - `rules.line-length.max`（最大行長）
  - `rules.indentation.spaces`（インデント幅）
  - `rules.truthy`（true/false の記述方法）
  - `rules.document-start`（`---` の必須/任意）
  - `ignore`（除外パターン）
  - 参考: [yamllint](https://yamllint.readthedocs.io/)

最小サンプル

```yaml
---
extends: default

rules:
  line-length:
    max: 120
  indentation:
    spaces: 2
  document-start: disable
  truthy:
    allowed-values: ['true', 'false', 'yes', 'no']
```

---

## IaC Security: Checkov

- 役割: Infrastructure as Code (IaC) のセキュリティ、コンプライアンス、ベストプラクティスチェック
- 対応フレームワーク: Terraform, CloudFormation, Kubernetes, Dockerfile, Helm, ARM Templates, Serverless など
- 代表的パラメータ（`.checkov.yaml`）
  - `framework`（対象フレームワークの指定）
  - `skip-check`（特定のチェックをスキップ）
  - `check-categories`（SECURITY, COMPLIANCE, IAM, ENCRYPTION など）
  - `skip-path`（除外パス）
  - `soft-fail`（エラーでも終了コード0）
  - `download-external-modules`（外部モジュールのダウンロード）
  - 参考: [Checkov](https://www.checkov.io/)

主な機能

- 1000以上の組み込みポリシー
- CIS Benchmarks への準拠チェック
- AWS, Azure, GCP のベストプラクティス検証
- シークレット検出（ハードコードされた認証情報）
- カスタムポリシーの追加可能

最小サンプル

```yaml
---
directory:
  - .

output: cli
soft-fail: false

framework:
  - terraform
  - kubernetes
  - dockerfile

skip-check: []

skip-path:
  - .git
  - node_modules
  - .terraform

check-categories:
  - SECURITY
  - COMPLIANCE
  - IAM
  - ENCRYPTION
```

---

## ルール運用のヒント

- 自動整形を「正」とし、Linter のフォーマット系ルールは極力オフ（競合防止）
- 型や安全性（例: mypy, Clippy, Bandit）は段階的に厳格化
- 例外は「理由付きのローカル抑制」を徹底（行コメント/ファイル単位の ignore は最小限）
- 大規模導入時は「基準コミット」を作り、その後の差分に対して Lint を厳格化

---

## さらに学ぶ（公式ドキュメント）

- Python
  - [flake8](https://flake8.pycqa.org/)
  - [Black](https://black.readthedocs.io/)
  - [isort](https://pycqa.github.io/isort/)
  - [mypy](https://mypy.readthedocs.io/)
  - [Bandit](https://bandit.readthedocs.io/)
- JS/TS
  - [ESLint](https://eslint.org/docs/latest/)
  - [Prettier](https://prettier.io/docs/en/options.html)
- Java
  - [Checkstyle](https://checkstyle.org/)
- .NET
  - [dotnet format](https://learn.microsoft.com/dotnet/core/tools/dotnet-format)
  - [C# コードスタイル](https://learn.microsoft.com/dotnet/fundamentals/code-analysis/code-style-rule-options)
- Go
  - [golangci-lint](https://golangci-lint.run/)
- Rust
  - [rustfmt](https://rust-lang.github.io/rustfmt/)
  - [Clippy](https://rust-lang.github.io/rust-clippy/)
- C/C++
  - [cppcheck](https://cppcheck.sourceforge.io/)
- PHP
  - [PHP_CodeSniffer](https://github.com/squizlabs/PHP_CodeSniffer/wiki)
- Ruby
  - [RuboCop](https://docs.rubocop.org/)
- Markdown
  - [markdownlint](https://github.com/DavidAnson/markdownlint)
  - [markdownlint-cli](https://github.com/igorshubovych/markdownlint-cli)
- Terraform
  - [TFLint](https://github.com/terraform-linters/tflint)
  - [TFLint Ruleset AWS](https://github.com/terraform-linters/tflint-ruleset-aws)
- JSON
  - [jsonlint](https://github.com/zaach/jsonlint)
  - [jsonlint npm](https://www.npmjs.com/package/jsonlint)
- YAML
  - [yamllint](https://yamllint.readthedocs.io/)
- IaC Security
  - [Checkov](https://www.checkov.io/)
  - [Checkov GitHub](https://github.com/bridgecrewio/checkov)
