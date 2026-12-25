# Hakone Trip 2027（箱根 1泊2日トリッププラン）

2027年1月10日（日）〜 1月11日（月・成人の日）の箱根 1泊2日旅行プラン（新宿発ロマンスカー・箱根湯本温泉 天成園・大涌谷）をまとめたインタラクティブ GitHub Pages サイトです。

## 主な機能

- **朝スケジュール・シミュレーター**：往路ロマンスカー便を選ぶと、新宿集合・天成園の荷物預け・大涌谷到着目安を自動計算
- **インタラクティブ・タイムライン**：Day 1 / Day 2 切替、Day 2 コース選択（芦ノ湖・箱根神社 / 彫刻の森＆箱根湯本）、カテゴリ絞り込み、詳細アコーディオン
- **予算・交通費シミュレーター**：人数・箱根フリーパス有無・チケットレス割引・宿泊/食事費からリアルタイム試算
- **持ち物＆事前準備チェックリスト**：進捗表示、`localStorage` 自動保存、項目の追加・削除・リセット
- **公式情報リンク集**：小田急ロマンスカー・天成園・箱根ナビ・大涌谷などの公式確認リンク

## ローカルでの確認・テスト

```bash
# 自動テストの実行（Node.js 組み込みテストランナー）
npm test

# ローカル確認（任意）
npx --yes serve site
# または
python3 -m http.server 8080 --directory site
```

## 自動リリース ＆ GitHub Pages 公開手順

本リポジトリには以下の GitHub Actions ワークフローを設定済みです。

- `.github/workflows/test.yml`：PR / `main` push 時に自動テストを実行
- `.github/workflows/release-please.yml`：Conventional Commits（`feat:`, `fix:` など）に基づき Release PR・`CHANGELOG.md`・GitHub Release を自動作成
- `.github/workflows/pages.yml`：**`main` マージ毎・Release 公開時・手動実行**でテスト通過後に `site/` を GitHub Pages へ自動デプロイ

### パブリック化〜Pages 有効化ステップ

1. GitHub のリポジトリ画面で **Settings → General → Danger Zone → Change repository visibility → Change to public** を実行
2. **Settings → Pages → Build and deployment → Source** を **GitHub Actions** に変更
3. **Settings → Actions → General → Workflow permissions** で **Read and write permissions** および **Allow GitHub Actions to create and approve pull requests** を有効化（Release Please 用）
4. `main` にマージ（または Actions から `Deploy GitHub Pages` を手動実行）すると自動公開されます

> 公開 URL 目安：`https://sh1n0ban.github.io/HakoneTrip/`

