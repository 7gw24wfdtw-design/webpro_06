# 開発者向け仕様書(格闘技)

## 1. 構成
| ファイル | 役割 |
|---|---|
| `app5.js` | ルーティングとデータ処理 |
| `views/martialarts/martialartslist.ejs` | 一覧画面 |
| `views/martialarts/martialartsdetail.ejs` | 詳細画面 |
| `views/martialarts/martialartsform.ejs` | 追加・編集画面 |

## 2. データ構造
配列 `martialarts` にオブジェクトとして記録する。

| 項目 | 型 | 内容 |
|---|---|---|
| id | 整数 | 自動で割り当てる番号 |
| name | 文字列 | 競技名 |
| country | 文字列 | 発祥国 |
| technique | 文字列 | 主な技 |
| olympic | 文字列 | 五輪の継続的な実施競技(あり/なし) |

## 3. ページ遷移
| 機能 | メソッドとリソース名 | 操作 | 処理後の表示 |
|---|---|---|---|
| 一覧 | GET `/martialarts` | 「一覧に戻る」 | 一覧 |
| 詳細 | GET `/martialarts/:id` | 一覧の名前をクリック | 詳細 |
| 追加画面 | GET `/martialarts/new` | 一覧の追加リンク | 入力フォーム |
| 追加 | POST `/martialarts` | 「保存する」 | 一覧 |
| 編集画面 | GET `/martialarts/:id/edit` | 「編集する」 | 入力済みフォーム |
| 変更 | POST `/martialarts/:id/update` | 「保存する」 | 詳細 |
| 削除 | POST `/martialarts/:id/delete` | 「削除する」と確認 | 一覧 |

HTMLのフォームはGETとPOSTのみ送信できるため、変更と削除にもPOSTを使う。

## 4. 機能の詳細
- 入力: 競技名、発祥国、主な技が必須。olympicは「あり」以外の値を「なし」として保存する。
- 追加と変更で入力が不正な場合は、ステータス400を返す。
- 詳細、編集、変更で存在しないidを指定した場合は、404を返す。
- 削除は、指定したid以外のデータを配列に残すことで行う。
- `/martialarts/new` は `/martialarts/:id` より先に定義する。
- データは変数内にあるため、サーバーを再起動すると初期状態に戻る。
