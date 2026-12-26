# 管理者向け仕様書

## 1. 概要
漫画、マクドナルドのメニュー、格闘技の情報を管理するWebシステム。1つのサーバー(`app5.js`)で3つの機能を提供する。

## 2. 必要なもの
- Node.js と npm
- Git
- Webブラウザ

## 3. インストール
```
git clone （GitHubのURL）
cd webpro_06
npm install
```

## 4. 起動
```
npm start
```
ターミナルに `Example app listening on port 8080!` と表示されれば起動成功。

| 機能 | URL |
|---|---|
| 漫画 | http://localhost:8080/manga |
| マクドナルドのメニュー | http://localhost:8080/menus |
| 格闘技 | http://localhost:8080/martialarts |

## 5. 停止と再起動
- 停止: 起動中のターミナルで `Ctrl + C` を押す
- 再起動: 停止してから `npm start` を実行する

## 6. データの扱い
データはプログラムの変数に保存する。停止すると、追加・変更・削除した内容は失われ、次の起動時は初期データに戻る。

## 7. 困ったとき
| 症状 | 対処 |
|---|---|
| `Cannot find module` と出る | `npm install` を実行する |
| `EADDRINUSE` と出る | 8080番ポートが使用中。先に起動したサーバーを停止する |
| `Failed to lookup view` と出る | `views` 内のEJSファイルの名前と場所を確認する |
| ページが開けない | サーバーが起動しているか確認する |
