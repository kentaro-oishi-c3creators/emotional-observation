# ISHIKEN EMOTIONAL OBSERVATION — by C³ Creators

「良い日」「悪い日」と点数化せず、仕事上の違和感や境界線、知的好奇心、遊び心（「面白い！！」「🤣🤣」）の並存をそのまま観測・振り返るためのアーカイブサイトです。

> **Keep Touching Childlike.**  
> 感情記録すら最上志向で頑張り始めたら、本末転倒だからね！！🤣🤣

---

## 🌐 公開サイト & 姉妹サイト

- **公開URL（GitHub Pages）**：https://kentaro-oishi-c3creators.github.io/emotional-observation/
- **姉妹サイト（思考・概念の標本室）**：[ISHIKEN LEXICON](https://kentaro-oishi-c3creators.github.io/ishiken-lexicon/)
- **自動デプロイ**：`main` ブランチへの Push で [GitHub Actions](.github/workflows/deploy.yml) がプライバシー監査・Lint・静的ビルド・GitHub Pages デプロイを自動実行します。

---

## 主な特徴

1. **感情を採点せず「並存」を残す設計**
   - 1つの出来事に複数の感情ストリーム（`責任と境界線` / `違和感と誠実さ` / `知的好奇心` / `遊び心と物語` / `意思決定と自律` / `余白と再発見`）を付与でき、同じ時期に相反する感情が同居していた様子をタイムラインで振り返れます。
2. **3層の分離記録（00_README 準拠）**
   - **本人の言葉（Verbatim Voice）**、**状況と感情の観測（Observation & Nuance）**、**AI（ちゃい／シャノン）の別視点（AI Companion Lens）** を視覚的に分離し、AI側の推測や強度の断定を混ぜません。
3. **4つの切り替え可能なデザインスキン**
   - **Museum Gallery（白の標本室）**：`ISHIKEN LEXICON` と統一感のある白基調＋ドット方眼
   - **Field Notebook（万年筆と紙の手帳）**：生成り紙面＋明朝体の手記スタイル
   - **Midnight Observatory（真夜中の観測所）**：夜空とシアン・バイオレットの静かな内省モード
   - **Playful RPG Log（冒険と遊びのログ）**：クロノや漫画の思考実験にも似合うドット文字＆冒険ウィンドウ風
4. **「あ、なるほどな」自己発見レンズ & 並存ミラー**
   - 期間をまたぐ反応パターン（自責→境界線、違和感→言葉遊び等）を構造化して表示し、偶然の1声や2場面の掛け合わせで再発見を促します。
5. **ブラウザ内 Markdown 取込スタジオ（拡張性）**
   - ヘッダーの「記録を追加 / MD取込」から新しい対話ログを貼り付けると、プライバシーチェックを行い、ローカル下書き保存（`localStorage`）および `src/data/observations.ts` 追記用の TypeScript コード生成ができます。

---

## 新しい感情記録を追加する方法

### 方法A：画面内の「記録を追加 / MD取込」スタジオを使う（おすすめ）
1. サイトのヘッダーから **「記録を追加 / MD取込」** を開きます。
2. ChatGPT 等で作成した感情記録 Markdown（`## 日付｜タイトル` 形式）を貼り付けます。
3. 自動プライバシーチェック（企業名・Drive URL・メール等の検出）を確認し、必要に応じて匿名化します。
4. 「ローカル下書きに仮追加」で画面上の見え方を確認するか、「TypeScriptコードを生成してコピー」から [`src/data/observations.ts`](src/data/observations.ts) に追記します。

### 方法B：データファイルを直接編集する
- チャプター追加：[`src/data/chapters.ts`](src/data/chapters.ts)
- 観測シーン追加：[`src/data/observations.ts`](src/data/observations.ts)
- 気づきパターン追加：[`src/data/patterns.ts`](src/data/patterns.ts)

編集後、ローカルで監査とビルドを確認して `main` へ Push してください：

```bash
npm install
npm run dev
npm run audit:privacy
npm run lint
npm run build
```

## 継続運用・更新ルール

記録の追加や修正をAIに依頼する場合は、[AGENTS.md の Emotional Observation 更新ルール](AGENTS.md#emotional-observation--記録の追加修正ルール2026-12-03) を参照してください。非公開の記録保存と公開サイトへの追加は別の操作です。公開の承認・匿名化・既存データとの重複確認・検証を経て反映します。MD取込スタジオの生成コードは仮値を含むため、そのまま公開データへ追加しないでください。
