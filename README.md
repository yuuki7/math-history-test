# math-test

数学史の客観的・出典付き整理（古代から）。使い捨ての個人test repo。

- データ本体: `data/events.json`（年代順、各項目に出典URL）
- 表示: `scripts/build.mjs` が `dist/index.html` を生成する静的サイト
- 検証: `npm run check`（データ整合性テスト＋ビルド）
- 公開: GitHub Pages（`.github/workflows/pages.yml`）

方針: 一次資料・出典を明記し、検証可能な記述だけを書く。解釈が分かれる事項はその旨を書く。
