const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

let station = [
  { id:1, code:"JE01", name:"東京駅"},
  { id:2, code:"JE07", name:"舞浜駅"},
  { id:3, code:"JE12", name:"新習志野駅"},
  { id:4, code:"JE13", name:"幕張豊砂駅"},
  { id:5, code:"JE14", name:"海浜幕張駅"},
  { id:6, code:"JE05", name:"新浦安駅"},
];

let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線,中央線,etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156,distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

app.get("/keiyo", (req, res) => {
    console.log("/keiyo にアクセスしました");
    res.render('db2', { data: station });
});


// 一覧
app.get("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('keiyo2', {data: station2} );
});

// Create
app.get("/keiyo2/create", (req, res) => {
  res.redirect('/public/keiyo2_new.html');
});

// Read
app.get("/keiyo2/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_detail', {data: detail} );
});

// Delete
app.get("/keiyo2/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2.splice( req.params.number, 1 );
  res.redirect('/keiyo2' );
});

// Create
app.post("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = station2.length + 1;
  const code = req.body.code;
  const name = req.body.name;
  const change = req.body.change;
  const passengers = req.body.passengers;
  const distance = req.body.distance;
  station2.push( { id: id, code: code, name: name, change: change, passengers: passengers, distance: distance } );
  console.log( station2 );
  res.render('keiyo2', {data: station2} );
});

// Edit
app.get("/keiyo2/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_edit', {id: number, data: detail} );
});

// Update
app.post("/keiyo2/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2[req.params.number].code = req.body.code;
  station2[req.params.number].name = req.body.name;
  station2[req.params.number].change = req.body.change;
  station2[req.params.number].passengers = req.body.passengers;
  station2[req.params.number].distance = req.body.distance;
  console.log( station2 );
  res.redirect('/keiyo2' );
});

//===== 漫画
let manga = [
  { id: 1, title: "ドラゴンボール", author: "鳥山明", magazine: "週刊少年ジャンプ", volumes: 42 },
  { id: 2, title: "SLAM DUNK", author: "井上雄彦", magazine: "週刊少年ジャンプ", volumes: 31 },
  { id: 3, title: "鋼の錬金術師", author: "荒川弘", magazine: "月刊少年ガンガン", volumes: 27 },
];
let nextMangaId = 4;

const findManga = (req) => manga.find((m) => m.id === Number(req.params.id));
const readForm = (body) => ({
  title: (body.title || "").trim(),
  author: (body.author || "").trim(),
  magazine: (body.magazine || "").trim(),
  volumes: Number(body.volumes),
});
const isValid = (m) => m.title && m.author && m.magazine && Number.isInteger(m.volumes) && m.volumes > 0;

// 一覧
app.get("/manga", (req, res) => res.render("manga/list", { manga }));

// 追加画面
app.get("/manga/new", (req, res) =>
  res.render("manga/form", { heading: "漫画の追加", action: "/manga", item: {} }));

// 追加
app.post("/manga", (req, res) => {
  const data = readForm(req.body);
  if (!isValid(data)) return res.status(400).send("すべての項目を正しく入力してください");
  manga.push({ id: nextMangaId++, ...data });
  res.redirect("/manga");
});

// 詳細
app.get("/manga/:id", (req, res) => {
  const item = findManga(req);
  if (!item) return res.status(404).send("データがありません");
  res.render("manga/detail", { item });
});

// 編集画面
app.get("/manga/:id/edit", (req, res) => {
  const item = findManga(req);
  if (!item) return res.status(404).send("データがありません");
  res.render("manga/form", { heading: "漫画の編集", action: `/manga/${item.id}/update`, item });
});

// 変更
app.post("/manga/:id/update", (req, res) => {
  const item = findManga(req);
  if (!item) return res.status(404).send("データがありません");
  const data = readForm(req.body);
  if (!isValid(data)) return res.status(400).send("すべての項目を正しく入力してください");
  Object.assign(item, data);
  res.redirect(`/manga/${item.id}`);
});

// 削除
app.post("/manga/:id/delete", (req, res) => {
  manga = manga.filter((m) => m.id !== Number(req.params.id));
  res.redirect("/manga");
});

app.get("/", (req, res) => res.redirect("/manga"));

// ===== マクドナルドのメニュー
let menus = [
  { id: 1, name: "ハンバーガー", category: "バーガー", price: 190, calories: 260 },
  { id: 2, name: "ビッグマック", category: "バーガー", price: 480, calories: 525 },
  { id: 3, name: "マックフライポテト(M)", category: "サイド", price: 330, calories: 410 },
];
let nextMenuId = 4;

const findMenu = (req) => menus.find((m) => m.id === Number(req.params.id));
const readMenu = (body) => ({
  name: (body.name || "").trim(),
  category: (body.category || "").trim(),
  price: Number(body.price),
  calories: Number(body.calories),
});
const isValidMenu = (m) => m.name && m.category &&
  Number.isInteger(m.price) && m.price >= 0 &&
  Number.isInteger(m.calories) && m.calories >= 0;

// 一覧
app.get("/menus", (req, res) => res.render("menus/menuslist", { menus }));

// 追加画面(/menus/:id より先に書く)
app.get("/menus/new", (req, res) =>
  res.render("menus/menusform", { heading: "メニューの追加", action: "/menus", item: {} }));

// 追加
app.post("/menus", express.urlencoded({ extended: false }), (req, res) => {
  const data = readMenu(req.body);
  if (!isValidMenu(data)) return res.status(400).send("すべての項目を正しく入力してください");
  menus.push({ id: nextMenuId++, ...data });
  res.redirect("/menus");
});

// 詳細
app.get("/menus/:id", (req, res) => {
  const item = findMenu(req);
  if (!item) return res.status(404).send("データがありません");
  res.render("menus/menusdetail", { item });
});

// 編集画面
app.get("/menus/:id/edit", (req, res) => {
  const item = findMenu(req);
  if (!item) return res.status(404).send("データがありません");
  res.render("menus/menusform", { heading: "メニューの編集", action: `/menus/${item.id}/update`, item });
});

// 変更
app.post("/menus/:id/update", express.urlencoded({ extended: false }), (req, res) => {
  const item = findMenu(req);
  if (!item) return res.status(404).send("データがありません");
  const data = readMenu(req.body);
  if (!isValidMenu(data)) return res.status(400).send("すべての項目を正しく入力してください");
  Object.assign(item, data);
  res.redirect(`/menus/${item.id}`);
});

// 削除
app.post("/menus/:id/delete", (req, res) => {
  menus = menus.filter((m) => m.id !== Number(req.params.id));
  res.redirect("/menus");
});

// ===== 格闘技 =====
let martialarts = [
  { id: 1, name: "柔道", country: "日本", technique: "投げ技・固め技", olympic: "あり" },
  { id: 2, name: "テコンドー", country: "韓国", technique: "蹴り技", olympic: "あり" },
  { id: 3, name: "空手", country: "日本", technique: "突き・蹴り", olympic: "なし" },
];
let nextMartialartId = 4;

const findMartialart = (req) => martialarts.find((m) => m.id === Number(req.params.id));
const readMartialart = (body) => ({
  name: (body.name || "").trim(),
  country: (body.country || "").trim(),
  technique: (body.technique || "").trim(),
  olympic: body.olympic === "あり" ? "あり" : "なし",
});
const isValidMartialart = (m) => m.name && m.country && m.technique;

// 一覧
app.get("/martialarts", (req, res) => res.render("martialarts/martialartslist", { martialarts }));

// 追加画面(/martialarts/:id より先に書く)
app.get("/martialarts/new", (req, res) =>
  res.render("martialarts/martialartsform", { heading: "格闘技の追加", action: "/martialarts", item: {} }));

// 追加
app.post("/martialarts", express.urlencoded({ extended: false }), (req, res) => {
  const data = readMartialart(req.body);
  if (!isValidMartialart(data)) return res.status(400).send("すべての項目を入力してください");
  martialarts.push({ id: nextMartialartId++, ...data });
  res.redirect("/martialarts");
});

// 詳細
app.get("/martialarts/:id", (req, res) => {
  const item = findMartialart(req);
  if (!item) return res.status(404).send("データがありません");
  res.render("martialarts/martialartsdetail", { item });
});

// 編集画面
app.get("/martialarts/:id/edit", (req, res) => {
  const item = findMartialart(req);
  if (!item) return res.status(404).send("データがありません");
  res.render("martialarts/martialartsform", { heading: "格闘技の編集", action: `/martialarts/${item.id}/update`, item });
});

// 変更
app.post("/martialarts/:id/update", express.urlencoded({ extended: false }), (req, res) => {
  const item = findMartialart(req);
  if (!item) return res.status(404).send("データがありません");
  const data = readMartialart(req.body);
  if (!isValidMartialart(data)) return res.status(400).send("すべての項目を入力してください");
  Object.assign(item, data);
  res.redirect(`/martialarts/${item.id}`);
});

// 削除
app.post("/martialarts/:id/delete", (req, res) => {
  martialarts = martialarts.filter((m) => m.id !== Number(req.params.id));
  res.redirect("/martialarts");
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
