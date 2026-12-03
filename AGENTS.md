<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Emotional Observation — 記録の追加・修正ルール（2026-12-03）

この章は、人間・ChatGPT・Claude・Codex・Antigravityなど、すべての更新担当者が従う運用ルール。既存アプリの思想と表示を保ち、記録の追加を小さな差分で行う。

### 1. 正本と公開の境界

- 正本は本人の非公開の感情記録 Markdown。公開サイトは、本人が公開を承認した内容だけを編集した派生物。原文・原本リンク・認証情報・非公開フォルダのパスをGitHubに置かない。Issue、PR、コミットメッセージ、ブランチ名、履歴にも含めない。
- 「感情記録を保存して」は非公開の保存依頼であり、公開依頼ではない。「アプリに追加して」でも公開範囲が不明なら、匿名化済みの候補を提示して本人の承認を得てから公開リポジトリへ書く。公開ブランチやPRも公開物として扱う。
- 本人の言葉、状況・留保、AIの考察を混ぜない。引用は原文に忠実にし、匿名化した部分を明示する。引用にできないものは要約として扱う。日付不明は概算と明記。感情を点数化・診断せず、成長や結論を強制しない。
- 固有名詞を除くだけでは十分でない。組み合わせで特定可能な日時、所属、取引先、家族、業務詳細、珍しい出来事、個人情報を必要に応じて一般化または省略する。本人の承認と人間による確認は自動監査で代替しない。監査ルール自体にも秘密の実値を新規記載しない。

### 2. 新規記録の追加（通常はこれだけ）

1. 非公開の原本から今回追加する記録のみを読み、公開候補に整える。既存のシーンと意味・日付・引用が重複しないか確認し、追記と新規を区別する。
2. `src/types/observation.ts` の `ObservationScene` と `src/data/observations.ts` の既存例を読む。既存テーマに合う場合は既存チャプターを利用。新しいまとまりが必要な場合だけ `src/data/chapters.ts` に追加する。
3. 公開承認後、`src/data/observations.ts` にシーンを追記する。IDと表示コード（OB-xx）は既存と重複しないものにする。日付に由来する安定したIDに短い識別子を加え、同日の複数件にも対応する。既存IDは原則変更しない。
4. `chapterId` は実在するチャプターを参照し、`dateLabel` は概算を含む表示日付、`sortPeriod` は既存の形式に合わせた実際の時系列、`sortOrder` は並び順を確認して設定。過去分の追記も末尾に機械的に並べない。
5. `rawQuotes` は確認できた本人発言のみ、`contextSummary` は状況、`observationNote` は観測と留保、`aiCompanionLens` はAIの別視点。必要なら `unresolvedQuestion` を残す。ストリームは既存の型から根拠のあるものだけを選ぶ。関連LEXICONは実在するslugを確認してリンクする。
6. 横断的な新しい気づきがある場合だけ `src/data/patterns.ts` を追加・修正する。参照する `evidenceSceneIds` は実在するIDにする。無理にパターンを増やさない。
7. UI・スキン・デプロイ設定は、記録追加のためだけには変更しない。過去の記録の修正は本人の依頼に基づき、必要な差分だけ。訂正と後日追記を区別する。

### 3. 取り込みスタジオの現行仕様と注意点

ブラウザの「記録を追加 / MD取込」はローカル下書きとコード生成の補助。サーバー保存やGitHubへの自動登録ではない。ブラウザ内の保存は他端末と同期されず、消失し得る。公開ページ上では匿名化済みの素材だけで利用することを推奨する。

入力例（架空の例）：

```md
## 2026.12.04頃｜新しい発見
- 本人の言葉：「ちょっと面白いかも」
- 状況：新しい方法を試した。
- 観測：面白いと表現した。感情の強度は不明。
- AIの考察：別の方法を探索する余地があるかもしれない。
```

現状のパーサーは最初の見出しと行頭ラベルを使う単一シーン向けの簡易実装。複数セクションの原本を丸ごと貼り付ける前提ではない。生成コードの `id`、`code`、`chapterId`、`sortPeriod`、`sortOrder` は仮値なので必ず修正し、引用とAI考察の混同や欠落を確認する。取り込みで引用が確認できない場合は引用を捏造しない。将来改善する場合は、複数シーンの取り込み、安定IDと重複検知、日付・チャプター選択、公開前プレビューを優先候補とする（未実装）。

### 4. 公開前検証・反映

- 公開承認済みの変更だけをステージングし、差分をレビューする。個人情報や機密の混入、ID・参照・順序の不整合をチェック。
- Node.js 22環境を基本とし、依存関係を `npm ci` で導入する。
- `npm run audit:privacy` → `npm run lint` → `npm run build`（公開時と同じ NEXT_PUBLIC_BASE_PATH を設定）→ 再度 `npm run audit:privacy`。監査は有限のパターン検査であり、公開安全性を保証しない。
- ブラウザで追加したシーン、タイムライン、関連リンク、必要に応じ各スキンを確認する。実施できない検証は明記し、成功したと主張しない。
- 承認済み差分をmainに反映するとGitHub Actionsが自動デプロイする。ビルド・デプロイ結果と公開ページを確認する。失敗時は原因を確認し、監査を迂回しない。
- 完了報告には追加・修正件数、変更ファイル、コミット、検証結果、未確認事項を含める。非公開原本のリンクは公開リポジトリではなく本人への非公開の報告に限る。

### 5. 更新を依頼するための定型文

「新しい感情記録をアプリに追加したい。AGENTS.md の運用ルールに従い、既存のシーンとの重複を確認し、公開候補を匿名化して提示して。公開承認後にデータだけを追記し、検証・デプロイ・結果報告まで行って。アプリの構成変更は別途依頼する。」

記録・公開・振り返りは任意。件数を増やすこと自体を目的にしない。
