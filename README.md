# 誘界 — 2026 高専祭 展示アーカイブ

大阪公立大学工業高等専門学校・3年知能情報コースのVRホラーゲーム『誘界』と、展示を支える予約システムの紹介サイトです。
公式ロゴ・PRイラスト・ゲーム画面を使い、作品紹介、公式ガイドブック、操作方法、制作記録、クレジットを掲載しています。

HTML/CSS/JavaScriptだけで動作します。ビルドやパッケージのインストールは不要です。

## フォルダ構成

```text
docs/                                  # GitHub Pagesの公開対象
├── .nojekyll
├── index.html                         # 誘界の作品紹介・展示アーカイブ
├── 404.html                           # 世界観に合わせたエラーページ
├── exhibits/
│   ├── yukai/index.html                # ゲーム制作の記録・クレジット
│   └── reservation/index.html          # 予約システムの設計・制作記録
└── assets/
    ├── css/style.css                  # 全ページ共通のデザイン
    ├── js/script.js                   # メニュー・画像拡大・VR/PC操作切替
    ├── images/
    │   ├── favicon.svg
    │   └── yukai/                     # 公式素材とゲーム画面のWebP版
    ├── fonts/
    │   ├── yukai-mincho.woff           # しっぽり明朝のサブセット
    │   └── ShipporiMincho-OFL.txt      # 元フォントの著作権表示・ライセンス
    └── documents/
        └── yukai-official-guidebook.pdf # 公式ガイドブック原本（約37 MB）
```

## ローカルでの確認

リポジトリのルートで次を実行します。

```sh
python3 -m http.server 8000 --directory docs
```

<http://localhost:8000> を開いて確認します。終了は `Ctrl+C` です。
`docs/index.html` をブラウザで直接開くこともできます。

Pythonの簡易サーバーでは、存在しないURLに `404.html` が自動表示されません。
404の挙動は、公開後か、公開先と同じサブパス・404処理を再現したローカル環境で確認します。

## 編集する場所

- 作品紹介・開催情報・ガイドブック案内：`docs/index.html`
- ゲーム制作記録・2026年展示時のクレジット：`docs/exhibits/yukai/index.html`
- 予約システム紹介：`docs/exhibits/reservation/index.html`
- 色・余白・スマートフォン表示：`docs/assets/css/style.css`
- メニュー、画像拡大ダイアログ、操作方法の切替：`docs/assets/js/script.js`

JavaScriptが無効でも本文とリンクを利用できます。ギャラリーは画像ファイルへの通常リンク、操作方法はVR・PCの両方を表示します。JavaScriptが有効な場合、画像拡大では左右キーで切り替え、Escで閉じられます。

通常のページでは相対パスを使います。404ページだけは、存在しないURLの階層によらずCSSや戻り先を解決できるよう、`<base href="/2026-Kosen-Fes-Archive/">` を指定しています。
この値は現在のoriginリポジトリ名に合わせています。リポジトリ名を変更する場合は更新し、独自ドメインなどのルート配信では `/` にしてください。

フォントは表示に必要な文字を抽出した軽量版です。新しい文章で未収録の文字を使うと端末の明朝体などへフォールバックします。必要に応じて、元フォントからFontToolsでサブセットを再生成してください。元のライセンスは保持します。

## 素材と参照資料

2026年12月8日に提供資料・リポジトリを確認して制作しました。

| 内容 | 出典 |
| --- | --- |
| 公式ロゴ | 公式ガイドブック p.1・25の画像（透過マスクを含めて抽出） |
| トップのPRイラスト | 公式ガイドブック p.4の画像 |
| ガイドブック表紙 | 提供PDFのp.1を画像化 |
| 開催会場 | 公式ガイドブック p.2のPRイラスト内の表記 |
| 制作記録・クレジット | 公式ガイドブック p.19–27 |
| ロッカー室 | ゲームリポジトリの `Documentation/Gameplay/torch-on.png` |
| 懐中時計 | 同 `Documentation/Gameplay/watch-raised.png` |
| 中庭 | 同 `Documentation/Classrooms/campus-courtyard.png` |
| 廊下 | 同 `Documentation/Corridor/east-corridor.png` |
| 置き手紙の背景 | 同 `Documentation/Presentation/10-folded-note.png` |
| サイトの明朝体 | 同 `Assets/Presentation/Fonts/ShipporiMincho-Regular.ttf`。SIL OFL 1.1 |
| 開催日・予約システムの説明 | 予約システムの `docs/requirements.md`、`docs/architecture.md`、ソース構成 |

ゲーム画面とイラストはWebPへ変換しています。PDFは提供された28ページの原本をそのまま同梱しています。
画像の構図や文字、ロゴをAI生成画像へ置き換えてはいません。

参照リポジトリ（いずれも閲覧にはアクセス権が必要です）：

- [ゲーム：Nyayuta1060/2026-Kosen-Fes](https://github.com/Nyayuta1060/2026-Kosen-Fes)
- [予約システム：OMUCT-24s-Icourse/2026-Kosen-Fes-Reservation-System](https://github.com/OMUCT-24s-Icourse/2026-Kosen-Fes-Reservation-System)

予約システムの紹介は要件・設計・ソース構成の記録です。現行の予約受付や実際の来場者データとは接続していません。

## GitHub Pagesでの公開

ファイルを `main` ブランチにpush後、リポジトリの **Settings → Pages** で次を設定します。

1. Source：**Deploy from a branch**
2. Branch：**main**
3. Folder：**/docs**
4. **Save** を押し、デプロイ完了後に表示されたURLを確認

[GitHub公式ドキュメント](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
