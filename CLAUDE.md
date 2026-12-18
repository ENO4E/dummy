# デモ用開発環境

## 使用する技術
- Next.js（静的書き出し。`output: "export"`）

## 配置（dummy.tax-plan.net）
- `main` にマージすると、GitHub Actions（`.github/workflows/build.yml`）が `npm run build` で静的書き出し（`out/`）し、`build` ブランチの `dist/` に置く
- 続けて同じ workflow の最後のステップが TaxPlan-org/php の `/web/deploy/dummy/` を直接呼び、サーバーの `public_html/dummy.tax-plan.net/` に配置する（TaxPlan-org/php の `docs/deploy.md` の 2-4 の方式。認証はリポジトリの Secrets の `DEPLOY_SECRET`）。配置の結果は Actions のログで見る
- Webhook は使わない（2026-12-18 に配信されなくなったため切り替えた。両方あると片方が 409 になる）
- `build` ブランチは Actions が作るビルド結果の置き場（他のサイトと同じ形）。手で作業しない
- サーバーでは Node.js が動かないので、静的書き出しで作れる機能だけを使う（サーバー側の処理は TaxPlan-org/php の API で行う）
- このリポジトリは公開リポジトリ。秘密情報（パスワード・トークン・個人情報）を入れない
