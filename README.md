# おかいものリスト

ようたろう・いうみ の2人で使う買い物リストです（iPhone向けWebアプリ）。

- 品物を追加すると、相手のスマホにもすぐ反映されます
- タップで購入済みにでき、「誰が・いつ買ったか」が表示されます
- ★で優先、いつまでに（期日）、備考、買う場所（スーパー／コストコ／その他）を設定できます
- 画面をさわると猫がついてきます（共有・設定タブでオフにできます）

## 構成

| ファイル | 役割 |
|---|---|
| `index.html` | 画面と処理 |
| `config.js` | Firebaseの設定値 |
| `firestore.rules` | データベースのセキュリティルール（Firebaseコンソールに貼り付け） |
| `manifest.webmanifest` / `sw.js` / `icons/` / `cat.png` | ホーム画面追加・オフライン対応・アイコン |

公開：GitHub Pages（Settings → Pages → Branch: `main` / `/(root)`）

## Firebaseの設定（初回のみ）

1. Firebaseコンソールでプロジェクトを作成し、ウェブアプリを追加して `firebaseConfig` を `config.js` に貼る
2. Authentication → ログイン方法 → **匿名** を有効にする
3. Firestore Database → 作成（ロケーション：`asia-northeast1`、本番環境モード）
4. Firestore の「ルール」タブに `firestore.rules` の中身を貼り付けて公開

## 使い始め

1. ようたろうがURLを開く →「ようたろう」→「新しいリストを作る」
2. 共有・設定タブ →「LINEで送る」でいうみにリンクを送る
3. いうみはリンクを開いて「いうみ」→「はじめる」
4. それぞれSafariの共有ボタン →「ホーム画面に追加」
