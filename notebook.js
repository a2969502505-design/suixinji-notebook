function unit() {
  return window.CSS && CSS.supports("width", "1cqw") ? "cqw" : "vw";
}
function heightUnit() {
  return window.CSS && CSS.supports("height", "1cqh") ? "cqh" : "vh";
}
if (!Element.prototype.replaceChildren) {
  Element.prototype.replaceChildren = function() {
    while (this.firstChild) this.removeChild(this.firstChild);
    for (var i = 0; i < arguments.length; i++) this.appendChild(arguments[i]);
  };
}
if (!window.HTMLDialogElement) {
  var dialog = document.querySelector("#reader");
  dialog.showModal = function() {
    this.open = true;
    this.setAttribute("open", "");
  };
  dialog.close = function() {
    this.open = false;
    this.removeAttribute("open");
    this.dispatchEvent(new Event("close"));
  };
}
(function() {
  function size() {
    var width = Math.min(window.innerWidth, window.innerHeight * 1504 / 3260, 460);
    document.documentElement.style.setProperty("--unit-width", width / 100 + "px");
    document.documentElement.style.setProperty("--unit-height", window.innerHeight / 100 + "px");
  }
  window.addEventListener("resize", size);
  size();
})();
const $ = (id) => document.getElementById(id);
const books = [
  { id: "daily", title: "\u968F\u5FC3\u8BB0", cover: [75, 166, 474, 655], spine: [665, 168, 59, 653], color: "#6a351e", size: 97, clasp: [392, 445, 172, 67] },
  { id: "trips", title: "\u65C5\u9014\u8BB0", cover: [112, 150, 488, 723], spine: [696, 150, 49, 723], color: "#87b4d0", size: 94 },
  { id: "ideas", title: "\u7075\u611F\u672C", cover: [42, 104, 549, 782], spine: [697, 106, 84, 780], color: "#e6e3e0", size: 99, clasp: [445, 449, 173, 100] },
  { id: "linen", title: "\u5E03\u9762\u8BB0", cover: [47, 144, 500, 724], spine: [651, 144, 55, 724], color: "#d7c37e", size: 91 },
  { id: "pocket", title: "\u53E3\u888B\u82B1\u56ED", cover: [54, 122, 549, 777], spine: [691, 121, 80, 773], color: "#586247", size: 96, clasp: [457, 434, 179, 157] },
  { id: "photo", title: "\u6211\u7684\u5C01\u9762", cover: [42, 151, 507, 715], spine: [634, 149, 53, 717], color: "#e7ddc9", size: 93 },
  { id: "clover", title: "\u5E78\u8FD0\u8349", cover: [54, 140, 534, 720], spine: [673, 140, 100, 720], color: "#bdd0af", size: 92, band: "cord" },
  { id: "apple", title: "\u82F9\u679C\u65E5\u8BB0", cover: [121, 146, 441, 697], spine: [687, 138, 70, 711], color: "#201f21", size: 98, band: "elastic" },
  { id: "bow", title: "\u5976\u6CB9\u8774\u8776\u7ED3", cover: [61, 204, 461, 635], spine: [631, 207, 94, 631], color: "#e4d59f", size: 86, clasp: [337, 212, 189, 610] },
  { id: "snow", title: "\u521D\u96EA", cover: [39, 150, 516, 701], spine: [678, 151, 93, 700], color: "#e4ddd9", size: 95, band: "ribbon" },
  { id: "feather", title: "\u94F6\u7FBD\u53E3\u888B\u672C", cover: [92, 407, 417, 449], spine: [656, 404, 89, 454], color: "#971115", size: 49 },
  { id: "lemon", title: "\u5C0F\u67E0\u6AAC", cover: [74, 153, 492, 670], spine: [679, 168, 132, 650], color: "#f9d535", size: 54 },
  { id: "rose", title: "\u7C89\u8272\u5E03\u9762\u8BB0", cover: [59, 106, 478, 801], spine: [627, 106, 65, 800], color: "#dcaba6", size: 100 }
];
const paperNames = [
  "\u84DD\u7EBF\u6D3B\u9875",
  "\u65E7\u9EC4\u6A2A\u7EBF\u7EB8",
  "\u7C73\u8272\u4FBF\u7B7E\u7EB8",
  "\u84DD\u8272\u62FC\u8D34\u9875",
  "\u6495\u8FB9\u65B9\u683C\u7EB8",
  "\u5976\u767D\u624B\u6495\u7EB8",
  "\u767D\u8272\u6BDB\u8FB9\u7EB8",
  "\u7F1D\u7EBF\u9EBB\u5E03",
  "\u74E6\u695E\u7EB8\u677F",
  "\u6DF1\u84DD\u725B\u4ED4\u5E03",
  "\u6D45\u84DD\u952F\u9F7F\u5E03"
];
const assets = "notebook-assets/";
const papers = [0, 1, 2, 3, 4, 5, 9, 7, 10, 6, 8].map((index) => ({ name: paperNames[index], upright: index === 4, src: assets + "paper-" + index + ".webp", kind: "paper" }));
const stickers = ["\u7EB8\u526A\u82B1", "\u5E72\u82B1\u6807\u672C", "\u62A5\u7EB8\u82B1"].map((name, index) => ({ name, src: assets + "sticker-" + index + ".webp", kind: "sticker" }));
const catalog = [
  ["bulb", "\u706F\u6CE1\u62FC\u8D34", "\u9EC4 \u767D \u9ED1", "\u706F\u6CE1 \u7075\u611F \u522B\u9488 \u62FC\u8D34 \u590D\u53E4"],
  ["tape", "\u94F6\u8272\u4EA4\u53C9\u80F6\u5E26", "\u7070 \u767D", "\u80F6\u5E26 \u94F6\u8272 \u5E03\u7EB9 \u5341\u5B57"],
  ["green", "\u82F9\u679C\u7EFF\u6298\u53E0\u80F6\u5E26", "\u6D45\u7EFF \u7EFF", "\u80F6\u5E26 \u7EB8\u5F20 \u6298\u53E0"],
  ["quote", "\u6253\u5B57\u6587\u5B57\u526A\u8D34", "\u767D \u9ED1", "\u6587\u5B57 \u6253\u5B57 \u62A5\u7EB8 \u82F1\u6587"],
  ["bow", "\u683C\u7EB9\u7EBD\u6263\u8774\u8776\u7ED3", "\u7EA2 \u7C89 \u9752 \u84DD", "\u5E03\u827A \u7EBD\u6263 \u4E1D\u5E26 \u8774\u8776\u7ED3"],
  ["star", "\u7EFF\u5E03\u8865\u4E01\u661F\u661F", "\u7EFF \u6D45\u7EFF \u9EC4", "\u5E03\u827A \u661F\u661F \u7F1D\u7EBF \u8865\u4E01"],
  ["cord", "\u725B\u76AE\u7EF3\u6263", "\u6A59 \u9EC4", "\u7EBD\u6263 \u7EF3\u5B50 \u7EB8\u888B \u590D\u53E4"],
  ["headphones", "\u590D\u53E4\u8033\u673A", "\u9ED1 \u84DD \u9752", "\u8033\u673A \u97F3\u4E50 \u5F55\u97F3"],
  ["star-button", "\u68D5\u8272\u661F\u661F\u7EBD\u6263", "\u6A59 \u9EC4", "\u68D5\u8272 \u661F\u5F62 \u661F\u661F \u7EBD\u6263"],
  ["ribbon-button", "\u7F0E\u5E26\u8774\u8776\u7ED3\u7EBD\u6263", "\u6A59 \u9EC4 \u767D", "\u68D5\u8272 \u7F0E\u5E26 \u8774\u8776\u7ED3 \u7EBD\u6263"],
  ["blue-clip", "\u6D45\u84DD\u5939\u5B50", "\u84DD \u9752", "\u6D45\u84DD \u5939\u5B50 \u957F\u5C3E\u5939 \u6587\u5177"]
].map(([file, name, colors, tags]) => ({ name, colors: colors.split(" "), tags, src: assets + "catalog-" + file + ".webp", kind: "sticker" }));
catalog.push(...stickers.map((item, index) => ({ ...item, colors: [["\u767D", "\u9EC4"], ["\u9EC4", "\u6A59"], ["\u767D", "\u7070"]][index], tags: "\u82B1 \u690D\u7269 \u624B\u8D26 \u5E72\u82B1" })));
catalog.push({ ...catalog[4], name: "\u7D2B\u8272\u4E1D\u5E26\u7EBD\u6263", colors: ["\u7D2B", "\u7C89"], tint: "hue-rotate(54deg)", tags: "\u4E1D\u5E26 \u7EBD\u6263 \u8774\u8776\u7ED3 \u5E03\u827A" });
for (const [file, name, colors, tags] of [
  ["camera", "\u76F8\u673A", "\u767D \u9ED1 \u7070", "\u7167\u7247 \u62CD\u7167 \u6444\u5F71 \u955C\u5934 \u5FEB\u95E8"],
  ["cats", "\u5C0F\u732B", "\u6A59 \u767D \u9ED1", "\u732B \u732B\u54AA \u5C0F\u732B\u54AA \u5BA0\u7269"],
  ["tree", "\u7EFF\u6811", "\u7EFF \u6D45\u7EFF", "\u6811 \u6811\u53F6 \u6811\u6728 \u68EE\u6797 \u516C\u56ED \u690D\u7269 \u590F\u5929"],
  ["sky", "\u665A\u971E", "\u84DD \u6A59", "\u5929\u7A7A \u84DD\u5929 \u4E91 \u767D\u4E91 \u971E\u5149 \u65E5\u843D \u5915\u9633"],
  ["snow", "\u521D\u96EA", "\u767D \u84DD", "\u96EA \u96EA\u82B1 \u4E0B\u96EA \u96EA\u666F \u51AC\u5929 \u8857\u9053"],
  ["drink", "\u82F9\u679C\u6C14\u6CE1\u6C34", "\u7EA2 \u767D", "\u82F9\u679C \u6C34\u679C \u996E\u54C1 \u996E\u6599 \u6C14\u6CE1\u6C34"],
  ["stamp", "\u90AE\u7968", "\u84DD \u767D", "\u65C5\u884C \u4FE1\u4EF6 \u660E\u4FE1\u7247 \u90AE\u5C40"],
  ["seal", "\u5C0F\u9E1F\u5370\u7AE0", "\u7EA2 \u6A59", "\u9E1F \u5C0F\u9E1F \u5370\u7AE0 \u90AE\u6233"],
  ["film", "\u80F6\u7247", "\u9ED1", "\u7535\u5F71 \u80F6\u5377 \u7167\u7247 \u76F8\u518C"]
]) catalog.push({ name, colors: colors.split(" "), tags, src: assets + "template-" + file + ".webp", kind: "sticker" });
const nounPattern = new RegExp([...new Set(catalog.flatMap((item) => [item.name, ...item.tags.split(" ")]))].filter((word) => /^[一-龥]+$/.test(word)).sort((a, b) => b.length - a.length).join("|"), "gu");
let suggestedQuery = "";
const palette = [
  ["\u5F69\u8272", "conic-gradient(#ff9dad,#ffd98a,#95efae,#7edbf7,#ac8ef9,#ff9dad)"],
  ["\u767D", "#fff"],
  ["\u7070", "#d8d8d8"],
  ["\u9ED1", "#070707"],
  ["\u7EA2", "#ce292b"],
  ["\u7C89", "#ffa0b3"],
  ["\u6A59", "#ff966c"],
  ["\u9EC4", "#fff2a0"],
  ["\u6D45\u7EFF", "#c7ffa0"],
  ["\u9752", "#81fff6"],
  ["\u84DD", "#6faeff"],
  ["\u7D2B", "#bf4cf5"]
];
const customStickers = [];
let stickerColor = "\u5F69\u8272", stickerDrawer, stickerBusy = false, cutoutUpload = false, cutoutImport;
const templates = [
  { name: "\u4ECA\u65E5\u56DB\u683C", template: "film" },
  { name: "\u521D\u96EA\u6765\u4FE1", template: "winter" }
];
let replacement;
const persistent = false;
const notebook = /* @__PURE__ */ new Map();
const histories = /* @__PURE__ */ new WeakMap();
const audioPlayer = new Audio();
let playingButton, book = "daily", dateOffset = 0, selected, openedTray, chosen, trayDrag, pendingSave, press;
let noticeTimer, typing;
const dateBase = new Date(2026, 11, 15, 12);
const selection = () => activePage().objects.find((item) => item.id === selected) || activePage().entries.find((item) => item.id === selected);
const hasEntryContent = (item) => Boolean(item.text || item.audio || item.demo);
let entrySequence = 0;
const uid = () => Date.now().toString(36) + "-" + (++entrySequence).toString(36);
const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
const today = () => {
  const value = new Date(dateBase);
  value.setDate(value.getDate() + dateOffset);
  return value;
};
function dateAt(offset) {
  const date = new Date(dateBase);
  date.setDate(date.getDate() + offset);
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()];
}
const pageKey = (volume, offset) => volume + "/" + dateAt(offset).join("-");
const key = () => pageKey(book, dateOffset);
function hasTemplate(data) {
  return Boolean(data && (data.entries.some((entry) => entry.templateText) || data.objects.some((item) => item.templateArt || item.templatePhoto)));
}
function hasSpreadPaper(data) {
  return Boolean(data == null ? void 0 : data.objects.some((item) => item.spreadPaper));
}
function updateSpreadLayout() {
  const template = verticalFlip && hasTemplate(pageData());
  const paper = verticalFlip && !template && hasSpreadPaper(pageData());
  bookStage.classList.toggle("template-spread", template);
  bookStage.classList.toggle("paper-spread", paper);
  bookStage.classList.toggle("small-spread", !verticalFlip && ["feather", "lemon"].includes(book));
  $("upper-page").hidden = template || !verticalFlip && !bookStage.classList.contains("small-spread");
}
function activePage() {
  if (!recordOnUpper || $("upper-page").hidden) return pageData();
  const id = pageKey(book, dateOffset - 1);
  if (!notebook.has(id)) notebook.set(id, { objects: [], entries: [], style: "\u7EC6\u817B" });
  return notebook.get(id);
}
function pageData() {
  const id = key();
  if (!notebook.has(id)) notebook.set(id, { objects: [], entries: [], style: "\u7EC6\u817B" });
  return notebook.get(id);
}
function historyFor(page) {
  if (!histories.has(page)) histories.set(page, { undo: [], redo: [] });
  return histories.get(page);
}
function refreshHistory() {
  const page = activePage();
  const history = historyFor(page);
  $("undo").disabled = !history.undo.length;
  $("redo").disabled = !history.redo.length;
  $("clear-page").disabled = !page.objects.length && !page.entries.some(hasEntryContent);
}
function checkpoint(page = pageData()) {
  const history = historyFor(page);
  history.undo.push(JSON.parse(JSON.stringify(page)));
  if (history.undo.length > 30) history.undo.shift();
  history.redo.length = 0;
  typing = null;
  if (page === activePage()) refreshHistory();
}
function stepHistory(from, to) {
  const page = activePage();
  const history = historyFor(page);
  const prior = history[from].pop();
  if (!prior) return;
  history[to].push(JSON.parse(JSON.stringify(page)));
  Object.assign(page, { style: "\u7EC6\u817B" }, prior);
  typing = null;
  stopPlaying();
  selected = null;
  renderObjects();
  renderEntries();
}
$("undo").onclick = () => stepHistory("undo", "redo");
$("redo").onclick = () => stepHistory("redo", "undo");
$("clear-page").onclick = () => {
  const page = activePage();
  checkpoint(page);
  stopPlaying();
  closeTray();
  page.objects = [];
  page.entries = [];
  selected = null;
  renderObjects();
  renderEntries();
  announce("\u672C\u9875\u5DF2\u6E05\u7A7A\uFF0C\u53EF\u4EE5\u64A4\u56DE\u3002");
};
function announce(message, timeout = 3e3) {
  clearTimeout(noticeTimer);
  $("status").textContent = message;
  noticeTimer = setTimeout(() => {
    $("status").textContent = "";
  }, timeout);
}
function updateBlank() {
  $("blank").hidden = Boolean($("writing").querySelector(".entry:not([hidden])"));
}
function stopPlaying() {
  audioPlayer.pause();
  if (playbackSource) {
    const source = playbackSource;
    playbackSource = null;
    source.stop();
    source.disconnect();
  }
  playingButton == null ? void 0 : playingButton.classList.remove("is-playing");
  playingButton == null ? void 0 : playingButton.setAttribute("aria-label", "\u64AD\u653E\u8BED\u97F3");
  playingButton = null;
}
audioPlayer.onended = stopPlaying;
audioPlayer.onerror = () => {
  if (!playingButton) return;
  stopPlaying();
  announce("\u8FD9\u6BB5\u5F55\u97F3\u6682\u65F6\u65E0\u6CD5\u64AD\u653E\u3002");
};
function showPage() {
  recordOnUpper = false;
  const id = key();
  const exists = notebook.has(id);
  stopPlaying();
  selected = null;
  closeTray();
  const d = today();
  $("date").textContent = d.getFullYear() + "/" + String(d.getMonth() + 1).padStart(2, "0") + "/" + String(d.getDate()).padStart(2, "0");
  renderObjects();
  renderEntries();
  updateUpper();
}
const ticks = [];
for (let i = -55; i <= 55; i++) {
  const tick = document.createElement("i");
  tick.className = "tick" + (i === 0 ? " active" : Math.abs(i) < 5 ? " major" : "");
  tick.style.setProperty("--tick-height", 3.32 - Math.abs(i) * 0.26 + unit());
  $("ticks").append(tick);
  ticks.push(tick);
}
const reducedMotion = { get matches() {
  return !HTMLElement.prototype.animate || !window.CSS || !CSS.supports("width", "1cqw") || matchMedia("(prefers-reduced-motion: reduce)").matches;
} };
let waveFrame, waveReturn;
function rippleAt(clientX, movement = 0) {
  if (reducedMotion.matches) return;
  cancelAnimationFrame(waveFrame);
  waveFrame = requestAnimationFrame(() => {
    $("date-control").classList.add("waving");
    const bounds = $("ticks").getBoundingClientRect();
    const origin = (clientX - bounds.left - bounds.width / 2) / (bounds.width * 0.01596);
    const strength = Math.min(1.25, 0.92 + Math.abs(movement) / 24);
    const direction = Math.sign(movement) || 1;
    for (const [index, tick] of ticks.entries()) {
      const distance = index - 55 - origin;
      const envelope = Math.exp(-(distance ** 2) / 56);
      tick.style.transform = "translateX(" + (envelope * direction * strength).toFixed(2) + "px) scaleY(" + (1 + envelope * 1.95 * strength).toFixed(3) + ")";
    }
  });
}
function settleTicks() {
  clearTimeout(waveReturn);
  cancelAnimationFrame(waveFrame);
  ticks.forEach((tick) => {
    tick.style.transform = "";
  });
  $("date-control").classList.remove("waving");
}
function shiftDate(amount) {
  if (!amount || press) return;
  dateOffset += amount;
  showPage();
}
let dateDrag;
$("date-control").onpointerdown = (event) => {
  if (event.button !== 0 || press) return;
  dateDrag = { x: event.clientX, lastX: event.clientX, start: dateOffset };
  $("date-control").classList.add("dragging");
  $("date-control").setPointerCapture(event.pointerId);
};
$("date-control").onpointermove = (event) => {
  if (!dateDrag) return;
  rippleAt(event.clientX, event.clientX - dateDrag.lastX);
  dateDrag.lastX = event.clientX;
  const delta = event.clientX - dateDrag.x;
  const next = dateDrag.start + Math.sign(delta) * Math.round(Math.abs(delta) / 22);
  if (next !== dateOffset) shiftDate(next - dateOffset);
};
$("date-control").onpointerup = (event) => {
  if (!dateDrag) return;
  if (Math.abs(event.clientX - dateDrag.x) < 7) {
    const box = $("date-control").getBoundingClientRect();
    const distance = event.clientX - box.left - box.width / 2;
    if (Math.abs(distance) > 20) shiftDate(Math.sign(distance));
    rippleAt(event.clientX);
  }
  dateDrag = null;
  $("date-control").classList.remove("dragging");
  waveReturn = setTimeout(settleTicks, 110);
};
$("date-control").onlostpointercapture = () => {
  if (!dateDrag) return;
  dateDrag = null;
  $("date-control").classList.remove("dragging");
  settleTicks();
};
$("date-control").onkeydown = (event) => {
  if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  event.preventDefault();
  shiftDate(event.key === "ArrowLeft" ? -1 : 1);
  const rect = $("date-control").getBoundingClientRect();
  rippleAt(rect.left + rect.width / 2, event.key === "ArrowLeft" ? -6 : 6);
  clearTimeout(waveReturn);
  waveReturn = setTimeout(settleTicks, 160);
};
let shelfIndex = 0;
let shelfDrag;
let shelfBusy = false;
let suppressShelfClick = false;
const bookStage = $("page").parentElement;
let verticalFlip = false;
let recordOnUpper = false;
let customCover = "";
function volumeSize(volume) {
  const ratio = volume.cover[2] / volume.cover[3];
  const height = Math.min(volume.size * 1.48, 99 / ratio);
  return { width: height * ratio, height };
}
function photoPrint() {
  const print = document.createElement("img");
  print.className = "custom-print";
  print.alt = "";
  print.src = customCover;
  return print;
}
function setCover(src) {
  var _a;
  customCover = src;
  for (const face of document.querySelectorAll("[data-volume=photo] .volume-front")) {
    (_a = face.querySelector(".custom-print")) == null ? void 0 : _a.remove();
    if (src) face.append(photoPrint());
  }
  $("reset-cover").hidden = !src;
}
$("choose-cover").onclick = () => $("cover-file").click();
$("reset-cover").onclick = () => setCover("");
$("cover-file").onchange = async (event) => {
  const file = event.target.files[0];
  event.target.value = "";
  if (!file) return;
  try {
    const image = await bitmapCanvas(file, 1400);
    setCover(image.toDataURL("image/webp", 0.9));
  } catch (e) {
    $("shelf-title").textContent = "\u8FD9\u5F20\u56FE\u7247\u65E0\u6CD5\u8BFB\u53D6";
  }
};
function coverFace(volume, face, [x, y, width, height]) {
  const panel = document.createElement("span");
  panel.className = "volume-" + face;
  const texture = document.createElement("img");
  texture.alt = "";
  texture.draggable = false;
  texture.src = assets + "book-" + volume.id + ".webp";
  Object.assign(texture.style, {
    left: -x * 100 / width + "%",
    top: -y * 100 / height + "%",
    width: 1536 * 100 / width + "%",
    height: 1024 * 100 / height + "%"
  });
  panel.append(texture);
  if (face === "spine" && volume.id === "daily") {
    const clean = coverFace(volume, "sample", [665, 296, 59, 154]);
    clean.classList.add("clean-spine");
    panel.append(clean);
  }
  if (face === "front" && volume.id === "photo" && customCover) panel.append(photoPrint());
  return panel;
}
function detail(volume, name, rect) {
  const [x, y, w, h] = volume.cover;
  const part = coverFace(volume, name, rect);
  Object.assign(part.style, {
    left: (rect[0] - x) / w * 100 + "%",
    top: (rect[1] - y) / h * 100 + "%",
    width: rect[2] / w * 100 + "%",
    height: rect[3] / h * 100 + "%"
  });
  return part;
}
function makeBinding(volume, model) {
  model.dataset.volume = volume.id;
  model.style.setProperty("--binding", volume.color);
  const front = coverFace(volume, "front", volume.cover);
  const board = document.createElement("span");
  board.className = "front-board";
  board.append(front);
  model.append(board);
  if (volume.id === "trips") {
    for (let i = 0; i < 22; i++) {
      const loop = document.createElement("i");
      loop.className = "wire-loop";
      loop.style.top = 3 + i * 4.35 + "%";
      board.append(loop);
    }
  }
  if (volume.id === "apple") board.append(detail(volume, "charm", [25, 147, 94, 327]));
  if (volume.id === "bow") board.append(detail(volume, "loop", [96, 114, 62, 89]));
  if (volume.id === "feather") {
    const chain = document.createElement("span");
    chain.className = "bead-chain";
    for (let i = 0; i < 32; i++) {
      const bead = document.createElement("i"), a = i * Math.PI / 16;
      bead.style.left = 50 + 46 * Math.sin(a) + "%";
      bead.style.top = 50 + 48 * Math.cos(a) + "%";
      chain.append(bead);
    }
    const feather = detail(volume, "feather", [18, 383, 83, 232]);
    board.append(chain, feather);
    if (model.classList.contains("shelf-binding")) {
      const sideCharm = document.createElement("span");
      sideCharm.className = "spine-charm";
      sideCharm.append(chain.cloneNode(true), feather.cloneNode(true));
      model.append(sideCharm);
    }
  }
  const fastener = document.createElement("span");
  fastener.className = "fastener " + (volume.band || "snap");
  if (volume.clasp) {
    const [x, y, w, h] = volume.clasp;
    const right = volume.cover[0] + volume.cover[2];
    const [start, top, end, source] = {
      daily: [352, 403, 570, 596],
      ideas: [377, 376, 620, 620],
      pocket: [423, 399, 665, 607],
      bow: [319, 204, 839, 204]
    }[volume.id];
    const patch = detail(volume, "patch", [start, top, right - start, end - top]);
    const sample = volume.id === "bow" ? [73, 204, 200, 635] : [start, source, right - start, end - top];
    if (volume.id !== "bow") patch.replaceChildren(coverFace(volume, "sample", sample));
    else patch.replaceChildren();
    front.append(patch);
    if (volume.id === "bow") for (const y0 of [363, 671]) {
      const stud = document.createElement("i");
      stud.className = "snap-base";
      stud.style.top = (y0 - 204) / 635 * 100 + "%";
      front.append(stud);
    }
    const strap = detail(volume, "strap", volume.clasp);
    fastener.style.cssText = strap.style.cssText;
    strap.removeAttribute("style");
    fastener.append(strap);
  } else if (volume.band === "cord") {
    for (const [name, rect, sample] of [
      ["cord-mask", [54, 468, 534, 46], [54, 514, 534, 46]],
      ["charm-mask", [246, 463, 135, 321], [372, 509, 135, 321]]
    ]) {
      const patch = detail(volume, name, rect);
      patch.replaceChildren(coverFace(volume, "sample", sample));
      front.append(patch);
    }
    fastener.append(detail(volume, "cord", [54, 481, 534, 16]), detail(volume, "pendant", [264, 476, 97, 286]));
  } else if (volume.band === "elastic") {
    const patch = detail(volume, "band-mask", [427, 146, 135, 697]);
    patch.replaceChildren(coverFace(volume, "sample", [128, 330, 119, 330]));
    front.append(patch);
    fastener.append(detail(volume, "elastic", [427, 146, 135, 697]));
  } else if (volume.band === "ribbon") {
    fastener.append(detail(volume, "ribbon", [548, 359, 73, 402]));
  } else return;
  model.append(fastener);
}
function applyBinding(volume) {
  const { width, height } = volumeSize(volume);
  bookStage.style.width = width + unit();
  bookStage.style.height = height + unit();
  const spreadWidth = Math.min(97, height * 0.85, 74 * height / width);
  bookStage.style.setProperty("--spread-width", spreadWidth + unit());
  bookStage.style.setProperty("--spread-height", 2 * spreadWidth * width / height + unit());
  bookStage.style.setProperty("--ratio", width / height);
  bookStage.style.setProperty("--portrait-width", width + unit());
  bookStage.dataset.volume = volume.id;
  $("upload").hidden = volume.id === "lemon";
  bookStage.querySelector(".tabs").hidden = volume.id === "lemon";
  const back = bookStage.querySelector(".cover");
  back.dataset.volume = volume.id;
  back.style.background = volume.color;
  const clean = document.createElement("div");
  makeBinding(volume, clean);
  const skin = clean.querySelector(".volume-front");
  skin.querySelectorAll(".snap-base").forEach((el) => el.remove());
  const mate = skin.cloneNode(true);
  mate.classList.add("cover-mate");
  back.replaceChildren(skin, mate);
}
$("orient").onclick = () => {
  if (shelfBusy || turningPage || press) return;
  closeTray();
  recordOnUpper = false;
  const before = bookStage.getBoundingClientRect();
  if (bookStage.getAnimations && bookStage.getAnimations().length) return;
  verticalFlip = !verticalFlip;
  bookStage.classList.toggle("vertical-flip", verticalFlip);
  updateUpper();
  renderObjects();
  renderEntries();
  if (!reducedMotion.matches) {
    const after = bookStage.getBoundingClientRect();
    const angle = verticalFlip ? -90 : 90;
    const scale = Math.min(before.width / after.height, before.height / after.width);
    for (const el of bookStage.querySelectorAll(".writing,.read-notes,.blank")) {
      el.animate([{ rotate: -angle + "deg" }, { rotate: "0deg" }], { duration: 640, easing: "cubic-bezier(.24,.72,.19,1)" });
    }
    bookStage.animate([
      { transform: "translate(-50%,-50%) rotate(" + angle + "deg) scale(" + scale + ")" },
      { transform: "translate(-50%,-50%) rotate(0deg) scale(1)" }
    ], { duration: 640, easing: "cubic-bezier(.24,.72,.19,1)" });
  }
  $("orient").setAttribute("aria-pressed", String(verticalFlip));
  $("orient").setAttribute("aria-label", verticalFlip ? "\u65CB\u8F6C\u672C\u5B50\uFF0C\u5207\u6362\u5DE6\u53F3\u7FFB\u9875" : "\u65CB\u8F6C\u672C\u5B50\uFF0C\u5207\u6362\u4E0A\u4E0B\u7FFB\u9875");
};
function renderBooks() {
  for (const [index, volume] of books.entries()) {
    const option = document.createElement("button");
    option.className = "shelf-volume";
    const size = volumeSize(volume);
    const model = document.createElement("span");
    model.className = "shelf-binding";
    model.style.width = size.width * 0.6 + unit();
    option.style.height = size.height * 0.6 + unit();
    option.setAttribute("aria-label", volume.title);
    makeBinding(volume, model);
    model.append(coverFace(volume, "spine", volume.spine));
    option.append(model);
    option.onclick = () => {
      if (suppressShelfClick || shelfBusy) return;
      if (index !== shelfIndex) positionBooks(index);
      else openVolume(volume);
    };
    $("shelf-models").append(option);
  }
}
function positionBooks(index, drag = 0) {
  const n = books.length;
  shelfIndex = (index + n) % n;
  const cards = [...$("shelf-models").children];
  const ordered = cards.map((card, i) => {
    const offset = (i - shelfIndex + n + Math.floor(n / 2)) % n - Math.floor(n / 2);
    const amount = Math.max(0, 1 - Math.abs(offset + drag));
    const depth = clamp(books[i].spine[2] * 0.106, 6, 10);
    const angle = (1 - amount) * Math.PI / 2 + amount * (books[i].id === "lemon" ? 0 : 0.136);
    const width = volumeSize(books[i]).width * 0.6 * Math.cos(angle) + depth * Math.sin(angle);
    return { card, offset, width, depth, angle };
  }).sort((a, b) => a.offset - b.offset);
  let x = 0;
  for (const part of ordered) {
    part.x = x;
    x += part.width + 2.25;
  }
  const mid = Math.floor(n / 2);
  const center = (i) => ordered[i].x + ordered[i].width / 2;
  const origin = center(mid) + (center(mid - Math.sign(drag)) - center(mid)) * Math.abs(drag);
  for (const { card, offset, x: x2, width, depth, angle } of ordered) {
    const wrap = Math.abs(Number(card.dataset.offset) - offset) > n / 2;
    card.dataset.offset = offset;
    card.style.setProperty("--thickness", depth + unit());
    card.style.setProperty("--yaw", angle + "rad");
    card.style.setProperty("--side", clamp((angle - 0.32) / 0.85, 0, 1));
    card.style.setProperty("--show-face", angle < Math.PI * 0.497 ? "1" : "0");
    card.style.setProperty("--pivot", depth * Math.sin(angle) + unit());
    card.style.width = width + unit();
    card.style.transform = "translateX(" + (x2 - origin) + "cqw)";
    card.style.zIndex = n - Math.abs(offset);
    card.setAttribute("aria-pressed", String(!offset));
    if (wrap) {
      card.style.transition = "none";
      void card.offsetWidth;
      card.style.transition = "";
    }
  }
  $("shelf-title").textContent = books[shelfIndex].title;
  $("cover-controls").hidden = books[shelfIndex].id !== "photo";
  $("reset-cover").hidden = !customCover;
}
async function turnCover(volume, opening) {
  if (reducedMotion.matches) return;
  const model = document.createElement("div");
  model.className = "closing-cover";
  makeBinding(volume, model);
  bookStage.append(model);
  const cover = model.querySelector(".front-board");
  const fastener = model.querySelector(".fastener");
  async function toggleFastener() {
    if (!fastener) return;
    const release = {
      cord: "translateY(-58%) rotate(-7deg)",
      elastic: "translateX(37%) rotate(5deg)",
      ribbon: "translateX(9%) scaleX(1.4) rotate(12deg)",
      snap: "perspective(420px) rotateY(126deg)"
    };
    await fastener.animate([
      { transform: "none", opacity: 1 },
      { transform: "translateZ(9px) scale(1.035)", opacity: 1, offset: 0.2 },
      { transform: release[volume.band || "snap"], opacity: 0 }
    ], { duration: 620, direction: opening ? "normal" : "reverse", fill: "both", easing: "ease-in-out" }).finished;
  }
  if (verticalFlip) {
    bookStage.classList.add("folding");
    model.classList.add("fold-half");
    const portrait = () => {
      const face2 = document.createElement("div");
      face2.className = "fold-portrait";
      face2.style.width = 100 * volume.cover[2] / volume.cover[3] + "%";
      face2.style.height = 100 * volume.cover[3] / volume.cover[2] + "%";
      return face2;
    };
    const face = portrait();
    face.append(...cover.children);
    cover.append(face);
    if (fastener) {
      const holder = portrait();
      holder.append(fastener);
      model.append(holder);
    }
    const inner = $("upper-page").cloneNode(true);
    inner.removeAttribute("id");
    inner.hidden = false;
    if (bookStage.classList.contains("template-spread")) {
      const art = document.createElement("div");
      art.className = "spread-template-layout";
      readLeaf(art, volume, dateOffset, { fullTemplate: true });
      inner.replaceChildren(art);
    }
    inner.classList.add("inside-cover");
    inner.inert = true;
    cover.append(inner);
  }
  if (opening && fastener) await toggleFastener();
  else if (fastener) fastener.style.opacity = "0";
  const perspective = "perspective(" + $("page").clientWidth * 2.5 + "px) ";
  if (verticalFlip) cover.style.transformOrigin = "center top";
  const axis = verticalFlip ? "rotateX(" : "rotateY(";
  await cover.animate([
    { transform: perspective + axis + (verticalFlip ? 180 : -105) + "deg)", opacity: verticalFlip ? 1 : 0.15 },
    { transform: perspective + axis + (verticalFlip ? 85 : -42) + "deg)", opacity: 1, offset: 0.55 },
    { transform: perspective + axis + (verticalFlip ? 0 : 0) + "deg)", opacity: 1 }
  ], {
    duration: 790,
    easing: "cubic-bezier(.2,.68,.27,1)",
    direction: opening ? "reverse" : "normal",
    fill: "both"
  }).finished;
  if (!opening) {
    await toggleFastener();
    const bounds = model.getBoundingClientRect();
    const target = $("shelf-models").children[shelfIndex];
    const menu = $("books-menu");
    menu.style.visibility = "hidden";
    menu.hidden = false;
    const end = target.getBoundingClientRect();
    const dx = end.left + end.width / 2 - bounds.left - bounds.width / 2;
    const dy = end.top + end.height / 2 - bounds.top - bounds.height / 2;
    const scale = end.height / (verticalFlip ? bounds.width : bounds.height);
    bookStage.classList.add("returning");
    await model.animate([
      { transform: "translate(0,0) rotate(0deg) scale(1)" },
      { transform: "translate(" + dx + "px," + dy + "px) rotate(" + (verticalFlip ? -90 : 0) + "deg) scale(" + scale + ")" }
    ], { duration: 620, easing: "cubic-bezier(.25,.65,.21,1)", fill: "forwards" }).finished;
    const otherBooks = [...$("shelf-models").children].filter((card) => card !== target);
    for (const card of otherBooks) {
      const distance = Math.abs(Number(card.dataset.offset));
      card.animate([
        { opacity: 0, translate: "0 calc(-50% + 24px)" },
        { opacity: 1, translate: "0 -50%" }
      ], { delay: distance * 63, duration: 420, easing: "cubic-bezier(.19,.7,.32,1)", fill: "backwards" });
    }
    menu.style.visibility = "";
    bookStage.classList.remove("returning");
  }
  model.remove();
  if (opening) bookStage.classList.remove("folding");
}
function closeBooks() {
  if ($("books-menu").hidden) return;
  $("books-menu").hidden = true;
  $("page").parentElement.inert = false;
  $("books").setAttribute("aria-expanded", "false");
}
async function openVolume(volume) {
  shelfBusy = true;
  book = volume.id;
  $("journal").dataset.book = book;
  $("book-title").textContent = volume.title;
  applyBinding(volume);
  closeBooks();
  showPage();
  await turnCover(volume, true);
  shelfBusy = false;
  $("books").focus({ preventScroll: true });
}
renderBooks();
applyBinding(books[0]);
$("books").onclick = async () => {
  if (press || shelfBusy || turningPage) return;
  if (!$("books-menu").hidden) {
    await openVolume(books[shelfIndex]);
    return;
  }
  shelfBusy = true;
  closeTray();
  stopPlaying();
  const current = books.findIndex((volume) => volume.id === book);
  positionBooks(current);
  await turnCover(books[current], false);
  if (verticalFlip) {
    verticalFlip = false;
    bookStage.classList.remove("vertical-flip", "template-spread");
    $("orient").setAttribute("aria-pressed", "false");
    $("orient").setAttribute("aria-label", "\u65CB\u8F6C\u672C\u5B50\uFF0C\u5207\u6362\u4E0A\u4E0B\u7FFB\u9875");
    updateUpper();
  }
  $("books-menu").hidden = false;
  bookStage.classList.remove("folding");
  $("page").parentElement.inert = true;
  $("books").setAttribute("aria-expanded", "true");
  $("books-menu").focus({ preventScroll: true });
  shelfBusy = false;
};
$("shelf-prev").onclick = () => positionBooks(shelfIndex - 1);
$("shelf-next").onclick = () => positionBooks(shelfIndex + 1);
$("books-menu").onkeydown = (event) => {
  if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  event.preventDefault();
  positionBooks(shelfIndex + (event.key === "ArrowLeft" ? -1 : 1));
};
$("shelf-models").onpointerdown = (event) => {
  if (event.button !== 0) return;
  if (shelfDrag) finishShelfDrag({ type: "cancel" });
  shelfDrag = { x: event.clientX, id: event.pointerId };
  (event.target.closest(".shelf-volume") || $("shelf-models")).setPointerCapture(event.pointerId);
  suppressShelfClick = false;
};
$("shelf-models").onpointermove = (event) => {
  if ((shelfDrag == null ? void 0 : shelfDrag.id) !== event.pointerId) return;
  if (!event.buttons && event.pointerType === "mouse") {
    finishShelfDrag({ type: "cancel" });
    return;
  }
  const delta = event.clientX - shelfDrag.x;
  if (!suppressShelfClick && Math.abs(delta) < 8) return;
  suppressShelfClick = true;
  $("shelf-models").classList.add("grabbing");
  positionBooks(shelfIndex, clamp(delta / 150, -0.95, 0.95));
};
let lastScroll = 0;
$("books-menu").addEventListener("wheel", (event) => {
  event.preventDefault();
  const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
  if (Math.abs(delta) < 4 || Date.now() - lastScroll < 350) return;
  lastScroll = Date.now();
  positionBooks(shelfIndex + Math.sign(delta));
}, { passive: false });
function finishShelfDrag(event) {
  if (!shelfDrag || event.pointerId != null && event.pointerId !== shelfDrag.id) return;
  const delta = event.clientX - shelfDrag.x;
  shelfDrag = null;
  $("shelf-models").classList.remove("grabbing");
  positionBooks(shelfIndex + (event.type === "pointerup" && Math.abs(delta) > 28 ? -Math.sign(delta) : 0));
  setTimeout(() => {
    suppressShelfClick = false;
  }, 0);
}
window.addEventListener("pointerup", finishShelfDrag);
window.addEventListener("pointercancel", finishShelfDrag);
$("shelf-models").addEventListener("lostpointercapture", finishShelfDrag);
window.addEventListener("blur", finishShelfDrag);
document.addEventListener("visibilitychange", finishShelfDrag);
let pageSwipe;
let turningPage = false;
const canvasPage = $("page");
function localMovement(event, start) {
  const dx = event.clientX - start.x;
  const dy = event.clientY - start.y;
  const rect = canvasPage.getBoundingClientRect();
  return { dx, dy, width: rect.width, height: rect.height };
}
bookStage.addEventListener("pointerdown", (event) => {
  if (shelfBusy || !event.target.closest("#upper-page,#page")) return;
  if (!event.target.closest(".piece")) {
    recordOnUpper = Boolean(event.target.closest("#upper-page"));
    setSelected(null);
    refreshHistory();
  }
  if (event.button !== 0 || turningPage || event.target.closest(".piece, textarea, input, button:not(.blank)")) return;
  pageSwipe = { id: event.pointerId, x: event.clientX, y: event.clientY };
});
bookStage.addEventListener("pointermove", (event) => {
  if ((pageSwipe == null ? void 0 : pageSwipe.id) !== event.pointerId || pageSwipe.dragged) return;
  let { dx, dy } = localMovement(event, pageSwipe);
  if (verticalFlip) [dx, dy] = [dy, dx];
  if (Math.abs(dx) < 12 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
  pageSwipe.dragged = true;
  bookStage.setPointerCapture(event.pointerId);
});
window.addEventListener("pointercancel", (event) => {
  if ((pageSwipe == null ? void 0 : pageSwipe.id) === event.pointerId) pageSwipe = null;
});
window.addEventListener("pointerup", (event) => {
  if ((pageSwipe == null ? void 0 : pageSwipe.id) !== event.pointerId) return;
  const swipe = pageSwipe;
  pageSwipe = null;
  const dx = verticalFlip ? event.clientY - swipe.y : event.clientX - swipe.x;
  if (swipe.dragged && Math.abs(dx) > 42) flipPage(dx < 0 ? 1 : -1);
});
function halfOfSpread(page, upper) {
  const leaf = document.createElement("div");
  leaf.className = "spread-turn-half turning-sheet " + (upper ? "upper-half" : "lower-half");
  leaf.inert = true;
  page.classList.remove("turning-sheet");
  leaf.append(page);
  return leaf;
}
async function flipPage(direction) {
  if (reducedMotion.matches) {
    shiftDate(direction);
    return;
  }
  turningPage = true;
  const wideTemplate = bookStage.matches(".template-spread,.paper-spread");
  const sheet = (verticalFlip && direction < 0 && !wideTemplate ? $("upper-page") : canvasPage).cloneNode(true);
  sheet.removeAttribute("id");
  sheet.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"));
  sheet.inert = true;
  sheet.setAttribute("aria-hidden", "true");
  sheet.classList.add("turning-sheet");
  sheet.style.transformOrigin = verticalFlip ? "center center" : direction > 0 ? "left center" : "right center";
  const shade = document.createElement("span");
  shade.className = "turning-shade";
  sheet.append(shade);
  const outgoing = wideTemplate ? halfOfSpread(sheet, direction < 0) : sheet;
  canvasPage.parentElement.append(outgoing);
  shiftDate(direction);
  const perspective = "perspective(" + canvasPage.clientWidth * 1.6 + "px) ";
  shade.animate([{ opacity: 0 }, { opacity: 0.8 }, { opacity: 0 }], 610);
  if (verticalFlip) {
    outgoing.style.transformOrigin = direction > 0 ? "center top" : "center bottom";
    sheet.classList.add(direction > 0 ? "lower-turn" : "upper-turn");
    shade.style.background = "linear-gradient(#34261340,transparent 55%,#fff9)";
    await outgoing.animate([0, 45, 90].map((a) => ({
      transform: perspective + "rotateX(" + direction * a + "deg)"
    })), { duration: 330, easing: "ease-in", fill: "forwards" }).finished;
    const newSpread = bookStage.matches(".template-spread,.paper-spread");
    const back = (direction > 0 && !newSpread ? $("upper-page") : canvasPage).cloneNode(true);
    back.removeAttribute("id");
    back.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
    back.inert = true;
    back.classList.add("turning-sheet", direction > 0 ? "upper-turn" : "lower-turn");
    back.style.transformOrigin = direction > 0 ? "center bottom" : "center top";
    const incoming = newSpread ? halfOfSpread(back, direction > 0) : back;
    incoming.style.transformOrigin = back.style.transformOrigin;
    bookStage.append(incoming);
    await incoming.animate([{ transform: perspective + "rotateX(" + -direction * 90 + "deg)", filter: "brightness(.78)" }, { transform: perspective + "rotateX(0deg)", filter: "brightness(1)" }], { duration: 340, easing: "ease-out" }).finished;
    incoming.remove();
  } else await sheet.animate([
    { transform: perspective + "rotateY(0deg)" },
    { transform: perspective + "rotateY(" + -direction * 52 + "deg) skewY(" + direction * 1.5 + "deg)", offset: 0.46 },
    { transform: perspective + "rotateY(" + -direction * 92 + "deg)", opacity: 0.2 }
  ], { duration: 610, easing: "cubic-bezier(.4,.04,.23,1)" }).finished;
  outgoing.remove();
  turningPage = false;
}
function addMaterial(material, shownPage, recordHistory = true) {
  if (book === "lemon") return;
  const isPaper = material.kind === "paper";
  const spreadPaper = isPaper && verticalFlip;
  if (spreadPaper) recordOnUpper = false;
  shownPage != null ? shownPage : shownPage = activePage();
  const paperCount = shownPage.objects.filter((item2) => item2.kind === "paper").length;
  const count = shownPage.objects.length - paperCount;
  const isPhoto = material.kind === "photo";
  const bounds = { width: $("objects").clientWidth, height: $("objects").clientHeight };
  const photoHeight = isPhoto ? 54 * bounds.width / (bounds.height * material.ratio) : 0;
  const photoScale = Math.min(1, 62 / photoHeight);
  const offset = Math.min(paperCount, 3);
  const item = {
    ...material,
    id: uid(),
    x: isPaper ? offset * 4 : 16 + count % 3 * 12,
    y: isPaper ? 4.55 + offset * 3.25 : 23 + count % 4 * 10,
    width: isPaper ? 97.4 - offset * 7 : isPhoto ? 54 * photoScale : 25,
    height: isPaper ? 91.3 - offset * 7 : isPhoto ? photoHeight * photoScale : 19,
    angle: isPaper ? offset ? paperCount % 2 ? -1.8 : 1.8 : 0 : count % 2 ? 5 : -5
  };
  if (recordHistory) checkpoint(shownPage);
  if (isPaper && material.ratio) {
    const ratio = (material.upright ? 1 / material.ratio : material.ratio) * bounds.height / bounds.width;
    item.width = Math.min(item.width, item.height * ratio);
    item.height = item.width / ratio;
    item.x = (100 - item.width) / 2;
    item.y = (100 - item.height) / 2;
  }
  if (material.upright) {
    const w = item.width * bounds.width / bounds.height;
    item.width = item.height * bounds.height / bounds.width;
    item.height = w;
    item.x = (100 - item.width) / 2;
    item.y = (100 - item.height) / 2;
    item.angle += 90;
  }
  if (spreadPaper) {
    Object.assign(item, { spreadPaper: true, x: 0, y: 0, width: 100, height: 100, angle: 0 });
  }
  if (isPaper) shownPage.objects.splice(paperCount, 0, item);
  else shownPage.objects.push(item);
  if (shownPage === activePage()) {
    selected = item.id;
    if (material.template && !shownPage.entries.length) shownPage.entries.push({ id: uid(), text: "" });
    renderObjects(isPaper ? item.id : null);
    if (material.template) renderEntries(true);
  }
  return item;
}
function setSelected(id) {
  selected = id;
  for (const object of bookStage.querySelectorAll(".piece[data-id], .entry[data-id]")) {
    const active = object.dataset.id === id;
    object.classList.toggle("is-selected", active);
    object.setAttribute("aria-selected", String(active));
  }
  const item = selection();
  $("selection-tools").hidden = !(item == null ? void 0 : item.templatePhoto);
  $("replace-photo").hidden = !(item == null ? void 0 : item.templatePhoto);
}
function templateLayers(template) {
  const page = { objects: [], entries: [] };
  const layer = (file, name, x, y, width, height, kind = "decor", angle = 0) => {
    page.objects.push({ id: uid(), src: assets + file, name, kind, x, y, width, height, angle, templatePhoto: kind === "slot" });
  };
  const art = (file, ...options) => layer("template-" + file + ".webp", ...options);
  const note = (text, left, top, width, extras = {}) => {
    page.entries.push({ id: uid(), templateText: true, text, left, top, width, ...extras });
  };
  if (template === "film") {
    art("grid", "\u683C\u7EB9\u886C\u7EB8", 4, 7, 67, 91);
    art("sky", "\u665A\u971E\u7167\u7247", 10.5, 6.9, 51, 20.5, "slot", -2.6);
    art("tree", "\u6811\u51A0\u7167\u7247", 12.3, 26.8, 50.8, 20.2, "slot", -2.6);
    art("cats", "\u5C0F\u732B\u7167\u7247", 13.9, 46.6, 50.8, 20.2, "slot", -2.6);
    art("drink", "\u82F9\u679C\u996E\u54C1\u7167\u7247", 15.5, 66.4, 50.8, 20.2, "slot", -2.6);
    art("film", "\u56DB\u683C\u80F6\u7247\u6846", 7.5, 4.6, 62, 94, "frame-overlay");
    art("clip", "\u7EA2\u8272\u5939\u5B50", 18, -1, 28, 8.5);
    art("today", "Today \u6807\u9898\u8D34", 45, 5, 57, 15);
    art("memo", "\u5976\u6CB9\u8272\u9F7F\u5B54\u4FBF\u7B7E", 61, 26, 37, 24);
    art("cord", "\u6728\u8D28\u7EF3\u6263", 70, 25, 31, 13, "decor", 61);
    art("blue-note", "\u84DD\u8272\u4FBF\u7B7E", 62, 52.6, 39, 43);
    art("seal", "\u7EA2\u8272\u5370\u7AE0", 69, 80, 13, 10);
    note("\u4ECA\u5929\u7684\u665A\u971E\n\u7279\u522B\u7F8E\u3002", 71, 18.1, 26, { fontScale: 1.04 });
    note("\u770B\u5230\u4E00\u9897\u7EFF\u6CB9\u6CB9\u7684\u6811\uFF0C\n\u597D\u65FA\u76DB\u7684\u751F\u547D\u529B\u5440\u3002", 67, 33, 29, { fontScale: 0.84 });
    note("\u53EF\u7231\u5C0F\u732B\u3002", 27, 48, 27, { ink: "#98502b" });
    note("\u4E0B\u5348\u559D\u4E86\u82F9\u679C\u6C14\u6CE1\u6C34\uFF0C\n\u8FD8\u770B\u4E86\u597D\u4E45\u4E4B\u524D\u6CA1\u770B\u5B8C\u7684\u4E66\u3002\n\u597D\u5E78\u798F\u8036\u3002", 72, 57, 25, { vertical: true, fontScale: 0.91 });
    note("\uFF08\u547C\u2026\u2026\u547C\u547C\u2026\u2026\uFF09", 68, 44, 28, { demo: true, duration: 8, fontScale: 0.83, ink: "#77715e" });
    note("\u20142026/12/15\u2014\n\u4E07\u4E8B\u987A\u9042", 33, 89.5, 23, { fontScale: 0.64, ink: "#fff2dc" });
  } else {
    layer("paper-1.webp", "\u6DE1\u9EC4\u6A2A\u7EBF\u7EB8", 0, 9, 97, 87, "paper");
    layer("catalog-blue-clip.webp", "\u6D45\u84DD\u5939\u5B50", 5.6, -3.4, 33.4, 17.5, "sticker");
    art("ribbon", "\u7F0E\u5E26\u7EBD\u6263", 63, 4, 36, 20);
    art("snow", "\u76F8\u673A\u91CC\u7684\u96EA\u666F", 15.6, 40.1, 51, 22.8, "slot", -1.4);
    art("camera", "\u76F8\u673A\u6846", 0, 31.2, 98.2, 36.7, "frame-overlay");
    art("postcard", "\u9F7F\u5B54\u76F8\u7247\u7EB8", 1, 69.5, 62, 30);
    art("portrait", "\u96EA\u5730\u4EBA\u7269\u7167\u7247", 7.2, 74.6, 50.4, 22.25, "slot");
    art("stamp", "\u84DD\u8272\u7EAA\u5FF5\u90AE\u7968", 55.5, 69, 40.5, 30);
    art("tape", "\u84DD\u8272\u7EB8\u80F6\u5E26", 42, 69.5, 32, 9);
    note("\uFF08\u521D\u96EA\u4E5F\u592A\u7F8E\u4E86\u3002\uFF09", 39, 5.4, 37, { demo: true, duration: 3, ink: "#77715e" });
    note("\u508D\u665A\u51FA\u95E8\u7684\u65F6\u5019\uFF0C\u96EA\u6B63\u843D\u5F97\u6E29\u67D4\u3002\n\u6574\u6761\u8857\u9053\u90FD\u88F9\u5728\u767D\u832B\u832B\u7684\u96EA\u91CC\uFF0C\u6811\u679D\u538B\u7740\u539A\u539A\u7684\u79EF\u96EA\u3002\u8857\u8FB9\u697C\u623F\u7684\u6696\u706F\u4E00\u76CF\u76CF\u4EAE\u8D77\u6765\uFF0C\u597D\u50CF\u5168\u4E16\u754C\u90FD\u6162\u4E0B\u6765\u4E86\u3002", 6.5, 16, 86, { fontScale: 0.94 });
    note("\u53EA\u6709\u96EA\u9759\u9759\u98D8\u843D\u3002\u5BD2\u98CE\u6709\u70B9\u51C9\uFF0C\u53EF\u770B\u7740\u8FD9\u4E00\u7247\u6696\u9EC4\u4E0E\u767D\u96EA\uFF0C\u5FC3\u91CC\u5FFD\u7136\u89C9\u5F97\u5B89\u7A33\u3002", 7, 67.1, 86, { fontScale: 0.78 });
    note("\u5317\u6D77\u9053\n\u6D6A\u6F2B\u7684\u51AC\u5929\u3002", 10, 77, 31, { fontScale: 0.86, ink: "#234e83" });
  }
  return page;
}
function placeCaption(row, item) {
  let { left, top, width } = item;
  if (verticalFlip && !item.templateText) {
    if (item.photoId) {
      const size = clamp(width, 27, 48);
      [left, top, width] = [clamp(100 - top - size, 2, 98 - size), clamp(left, 3, 73), size];
    }
    row.classList.add("wide-caption");
  }
  Object.assign(row.style, { left: left + "%", top: top + "%", width: width + "%" });
}
function applyTemplate(template) {
  const page = pageData();
  const layers = templateLayers(template);
  checkpoint(page);
  layers.objects.forEach((item) => {
    item.templateArt = true;
  });
  page.objects.push(...layers.objects);
  page.entries.push(...layers.entries);
  selected = null;
  closeTray();
  renderObjects();
  renderEntries();
  announce("\u6A21\u677F\u5DF2\u8D34\u5165\u3002\u9009\u4E2D\u7167\u7247\u53EF\u4EE5\u6362\u56FE\uFF0C\u6587\u5B57\u53EF\u76F4\u63A5\u4FEE\u6539\u3002", 4500);
}
function position(node, item) {
  Object.assign(node.style, {
    left: item.x + "%",
    top: item.y + "%",
    width: item.width + "%",
    height: item.height + "%",
    transform: "rotate(" + item.angle + "deg)"
  });
}
function resize(item, factor) {
  const min = item.kind === "paper" ? 35 : 11;
  const max = 100;
  const scale = clamp(factor, min / item.width, Math.min(max / item.width, max / item.height));
  item.width *= scale;
  item.height *= scale;
  item.x = clamp(item.x, -item.width * 0.65, 94);
  item.y = clamp(item.y, -item.height * 0.65, 94);
}
async function animatePaper(node, image) {
  var _a;
  const surface = document.createElement("canvas");
  surface.className = "paper-curl";
  let gl;
  try {
    let shader2 = function(type, source) {
      const stage = gl.createShader(type);
      gl.shaderSource(stage, source);
      gl.compileShader(stage);
      if (!gl.getShaderParameter(stage, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(stage));
      gl.attachShader(program, stage);
    };
    var shader = shader2;
    if (reducedMotion.matches) return;
    await image.decode();
    if (!node.isConnected || !node.classList.contains("arriving")) return;
    surface.width = Math.round(node.clientWidth * 2.6);
    surface.height = Math.round(node.clientHeight * 2.6);
    node.append(surface);
    gl = surface.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: false });
    if (!gl) {
      image.style.visibility = "visible";
      await image.animate([
        { transform: "perspective(520px) rotate3d(1,1,0,-60deg)", opacity: 0 },
        { transform: "perspective(520px) rotate3d(1,1,0,0deg)", opacity: 1 }
      ], { duration: 730, easing: "ease-out" }).finished;
      return;
    }
    const program = gl.createProgram();
    shader2(gl.VERTEX_SHADER, "\n      attribute vec2 uv;\n      uniform float aspect, progress;\n      varying vec2 tex;\n      varying float light, bend;\n      void main() {\n        tex = uv;\n        vec2 size = vec2(aspect,1.);\n        vec2 p = uv * size;\n        vec2 axis = normalize(vec2(-.59,.81));\n        float extent = dot(axis,vec2(-aspect,1.));\n        float radius = .086 * (1. - .65 * progress);\n        float d = dot(axis,p-vec2(aspect,0.)) - extent * progress;\n        float a = clamp(d/radius,0.,2.75);\n        float tailLength = max(d-radius*a,0.);\n        float z = radius*(1.-cos(a)) + tailLength*sin(a);\n        p += axis * (radius*sin(a) + tailLength*cos(a) - max(d,0.));\n        vec2 screen = (p / size - .5) * vec2(2.,-2.) / 1.3;\n        gl_Position = vec4(screen,-z,1.-z*.31);\n        bend = a;\n        light = 1. - .25*sin(a) + .15*sin(a*2.) - .13*smoothstep(1.4,2.5,a);\n      }");
    shader2(gl.FRAGMENT_SHADER, "\n      precision mediump float;\n      uniform sampler2D paper;\n      varying vec2 tex;\n      varying float light, bend;\n      void main() {\n        vec4 color = texture2D(paper,tex);\n        if(color.a < .03) discard;\n        color.rgb = mix(color.rgb, vec3(.94,.91,.86),.26*smoothstep(1.4,2.1,bend));\n        gl_FragColor = vec4(color.rgb*light,color.a);\n      }");
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    const mesh = [];
    const n = 72;
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        mesh.push(x, y, x + 1, y, x, y + 1, x, y + 1, x + 1, y, x + 1, y + 1);
      }
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(mesh.map((v) => v / n)), gl.STATIC_DRAW);
    const uv = gl.getAttribLocation(program, "uv");
    gl.vertexAttribPointer(uv, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(uv);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    for (const wrap of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, wrap, gl.CLAMP_TO_EDGE);
    gl.enable(gl.DEPTH_TEST);
    gl.uniform1f(gl.getUniformLocation(program, "aspect"), surface.width / surface.height);
    const progress = gl.getUniformLocation(program, "progress");
    const start = performance.now();
    while (node.isConnected && node.classList.contains("arriving") && !gl.isContextLost()) {
      const now = await new Promise(requestAnimationFrame);
      const t = clamp((now - start) / 1080, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(progress, t * (2 - t));
      gl.drawArrays(gl.TRIANGLES, 0, mesh.length / 2);
      surface.style.filter = "drop-shadow(1px " + (2 + 9 * (1 - t)) + "px " + (1 + 7 * (1 - t)) + "px #2c201944)";
      if (t === 1) break;
    }
  } catch (error) {
    if (node.isConnected) console.warn("\u7EB8\u5F20\u5C55\u5F00\u5931\u8D25", error);
  } finally {
    surface.remove();
    (_a = gl == null ? void 0 : gl.getExtension("WEBGL_lose_context")) == null ? void 0 : _a.loseContext();
    node.classList.remove("arriving");
  }
}
function renderObjects(arriving) {
  updateSpreadLayout();
  renderArtwork($("objects"), pageData(), arriving);
  updateUpper();
  setSelected(selected);
  refreshHistory();
}
function renderArtwork(plane, page, arriving) {
  plane.replaceChildren();
  for (const item of page.objects) {
    const node = document.createElement("div");
    node.className = "piece " + item.kind + (arriving === item.id ? " arriving" : "");
    node.dataset.id = item.id;
    node.tabIndex = 0;
    node.setAttribute("role", "option");
    node.setAttribute("aria-label", item.name);
    const image = document.createElement("img");
    image.src = item.src;
    image.alt = "";
    image.draggable = false;
    if (item.tint) image.style.filter = item.tint + " drop-shadow(1px 1px 1px #39291d55)";
    const grip = handle("resize", "\u62D6\u52A8\u8C03\u6574\u5927\u5C0F");
    const turn = handle("turn", "\u62D6\u52A8\u65CB\u8F6C\u7D20\u6750", "redo");
    node.append(image, grip, turn);
    if (item.kind === "frame-overlay") {
      for (const side of ["top", "left", "right", "bottom"]) {
        const edge = document.createElement("span");
        edge.className = "frame-edge frame-edge-" + side;
        node.append(edge);
      }
    }
    if (arriving === item.id) {
      animatePaper(node, image);
    }
    position(node, item);
    let drag;
    node.onpointerdown = (event) => {
      if (event.button !== 0 || press) return;
      recordOnUpper = plane !== $("objects");
      refreshHistory();
      node.classList.remove("arriving");
      const mode = event.target === grip ? "resize" : event.target === turn ? "turn" : "move";
      const rectangle = node.getBoundingClientRect();
      const center = { x: rectangle.left + rectangle.width / 2, y: rectangle.top + rectangle.height / 2 };
      setSelected(item.id);
      drag = { x: event.clientX, y: event.clientY, left: item.x, top: item.y, width: item.width, height: item.height, angle: item.angle, mode, center, began: false };
      node.setPointerCapture(event.pointerId);
    };
    node.onpointermove = (event) => {
      if (!drag || !startDrag(drag, event, page)) return;
      item.adjusted = true;
      const rotatingArtwork = verticalFlip && (plane !== $("objects") || !bookStage.matches(".template-spread,.paper-spread"));
      const delta = localMovement(event, drag);
      const bounds = {
        width: plane.clientWidth,
        height: plane.clientHeight,
        dx: rotatingArtwork ? delta.dy : delta.dx,
        dy: rotatingArtwork ? -delta.dx : delta.dy
      };
      const dx = bounds.dx * 100 / bounds.width;
      const dy = bounds.dy * 100 / bounds.height;
      if (drag.mode === "resize") {
        const angle = drag.angle * Math.PI / 180;
        const px = bounds.dx, py = bounds.dy;
        const localX = px * Math.cos(angle) + py * Math.sin(angle);
        const localY = py * Math.cos(angle) - px * Math.sin(angle);
        item.width = drag.width;
        item.height = drag.height;
        resize(item, 1 + (localX * 100 / bounds.width / drag.width + localY * 100 / bounds.height / drag.height) / 2);
      } else if (drag.mode === "turn") {
        const base = Math.atan2(drag.y - drag.center.y, drag.x - drag.center.x);
        const next = Math.atan2(event.clientY - drag.center.y, event.clientX - drag.center.x);
        item.angle = ((drag.angle + (next - base) * 180 / Math.PI) % 360 + 360) % 360;
      } else {
        item.x = clamp(drag.left + dx, -item.width * 0.65, 94);
        item.y = clamp(drag.top + dy, -item.height * 0.65, 94);
      }
      node.classList.toggle("leaving", drag.mode === "move" && outsideBook(event));
      position(node, item);
    };
    node.onpointerup = (event) => {
      if ((drag == null ? void 0 : drag.began) && drag.mode === "move") {
        if (outsideBook(event)) removeElement(item.id, true, page);
        else transferSticker(event, item, page, plane);
      }
      node.classList.remove("leaving");
      drag = null;
    };
    node.onlostpointercapture = () => {
      drag = null;
    };
    node.onkeydown = (event) => {
      if (event.key === "Enter") setSelected(item.id);
      if (event.key === "Delete") {
        removeElement(item.id, false, page);
      }
    };
    if (item.templatePhoto) node.ondblclick = () => replacePhoto(item);
    plane.append(node);
  }
}
function transferSticker(event, item, page, plane) {
  if (item.kind !== "sticker" || $("upper-page").hidden) return;
  const upper = $("upper-page");
  const toUpper = event.clientY < upper.getBoundingClientRect().bottom && verticalFlip || !verticalFlip && event.clientX < upper.getBoundingClientRect().right;
  if (toUpper === (plane !== $("objects"))) return;
  const target = toUpper ? upper : canvasPage;
  const rect = target.getBoundingClientRect();
  const x = 100 * (event.clientX - rect.left) / rect.width;
  const y = 100 * (event.clientY - rect.top) / rect.height;
  recordOnUpper = toUpper;
  const destination = activePage();
  checkpoint(destination);
  page.objects = page.objects.filter((object) => object !== item);
  const rotated = verticalFlip && (toUpper || !bookStage.matches(".paper-spread,.template-spread"));
  item.x = clamp((rotated ? y : x) - item.width / 2, 0, Math.max(0, 100 - item.width));
  item.y = clamp((rotated ? 100 - x : y) - item.height / 2, 0, Math.max(0, 100 - item.height));
  destination.objects.push(item);
  renderObjects();
}
function handle(kind, label, icon) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "handle " + kind;
  button.setAttribute("aria-label", label);
  if (icon) {
    const image = document.createElement("img");
    image.alt = "";
    image.src = assets + "icon-" + icon + ".png";
    button.append(image);
  }
  return button;
}
function startDrag(action, event, page = pageData()) {
  if (action.began) return true;
  if (Math.hypot(event.clientX - action.x, event.clientY - action.y) < 3) return false;
  checkpoint(page);
  action.began = true;
  return true;
}
function outsideBook(event) {
  const r = bookStage.getBoundingClientRect();
  return event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom;
}
function removeElement(id, dragged = false, page = activePage()) {
  if (!dragged) checkpoint(page);
  stopPlaying();
  page.objects = page.objects.filter((item) => item.id !== id && item.autoFor !== id);
  page.entries = page.entries.filter((item) => item.id !== id && (item.photoId !== id || item.edited));
  selected = null;
  renderObjects();
  renderEntries();
  announce("\u5DF2\u79FB\u9664\uFF0C\u53EF\u64A4\u56DE\u3002");
}
function templatePreview(template) {
  const preview2 = document.createElement("span");
  preview2.className = "template-preview";
  const { objects, entries } = templateLayers(template);
  for (const item of objects) {
    const layer = document.createElement("span");
    layer.className = "template-preview-layer " + item.kind;
    const image = document.createElement("img");
    image.src = item.src;
    image.alt = "";
    image.draggable = false;
    layer.append(image);
    position(layer, item);
    preview2.append(layer);
  }
  for (const entry of entries) {
    const text = document.createElement("span");
    text.className = "template-preview-note";
    text.textContent = entry.text;
    Object.assign(text.style, {
      left: entry.left + "%",
      top: entry.top + "%",
      width: entry.width + "%",
      color: entry.ink || "",
      fontSize: 4.1 * (entry.fontScale || 1) + unit(),
      writingMode: entry.vertical ? "vertical-rl" : ""
    });
    preview2.append(text);
  }
  return preview2;
}
function closeTray() {
  if (suggestedQuery && $("sticker-query").value === suggestedQuery) $("sticker-query").value = "";
  suggestedQuery = "";
  openedTray = null;
  chosen = null;
  $("tray").hidden = true;
  $("sticker-panel").hidden = true;
  for (const tab of document.querySelectorAll("[aria-controls=tray], [aria-controls=sticker-panel]")) tab.setAttribute("aria-expanded", "false");
}
function raiseCenteredPaper() {
  if ($("tray").hidden) return;
  const scroller = $("swatches");
  const area = scroller.getBoundingClientRect();
  const middle = area.left + area.width / 2;
  let closest, distance = Infinity;
  for (const card of scroller.children) {
    const rect = card.getBoundingClientRect();
    const next = Math.abs(rect.left + rect.width / 2 - middle);
    if (next < distance) {
      closest = card;
      distance = next;
    }
  }
  const cards = [...scroller.children];
  const active = cards.indexOf(closest);
  cards.forEach((card, i) => {
    card.classList.toggle("is-centered", card === closest);
    card.style.zIndex = cards.length - Math.abs(i - active);
  });
}
function openTray(kind, tab) {
  if (openedTray === kind) {
    closeTray();
    return;
  }
  closeTray();
  closeBooks();
  openedTray = kind;
  const choices = kind === "paper" ? papers : templates;
  const scroller = $("swatches");
  scroller.replaceChildren();
  for (const [index, material] of choices.entries()) {
    const button = document.createElement("button");
    button.className = "swatch";
    button.dataset.kind = kind;
    if (material.upright) button.classList.add("upright");
    button.style.setProperty("--index", index);
    button.style.setProperty("--tilt", (index % 2 ? 2 : -2) + "deg");
    button.setAttribute("aria-pressed", "false");
    button.setAttribute("aria-label", material.name);
    button.title = material.name;
    if (material.template) {
      button.append(templatePreview(material.template));
    } else {
      const image = document.createElement("img");
      image.alt = "";
      image.src = material.src;
      image.draggable = false;
      button.append(image);
    }
    button.onclick = () => {
      if (Date.now() < ((trayDrag == null ? void 0 : trayDrag.ignoreUntil) || 0)) return;
      if (chosen === index) {
        if (material.template) {
          applyTemplate(material.template);
          return;
        }
        addMaterial({ ...material, ratio: button.querySelector("img").naturalWidth / button.querySelector("img").naturalHeight });
        closeTray();
        announce("\u5DF2\u8D34\u5165\uFF0C\u53EF\u5728\u89D2\u4E0A\u7F29\u653E\u6216\u65CB\u8F6C\u3002");
        return;
      }
      chosen = index;
      for (const b of scroller.children) b.setAttribute("aria-pressed", String(b === button));
      button.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
      announce("\u518D\u70B9\u4E00\u6B21\uFF0C\u8D34\u5230\u672C\u5B50\u4E0A\u3002");
    };
    scroller.append(button);
  }
  $("tray").hidden = false;
  tab.setAttribute("aria-expanded", "true");
  scroller.scrollLeft = 0;
  requestAnimationFrame(raiseCenteredPaper);
}
for (const tab of document.querySelectorAll("[aria-controls=tray]")) tab.onclick = () => openTray(tab.dataset.tab, tab);
$("swatches").onscroll = raiseCenteredPaper;
$("tray-prev").onclick = () => $("swatches").scrollBy({ left: -105, behavior: "smooth" });
$("tray-next").onclick = () => $("swatches").scrollBy({ left: 105, behavior: "smooth" });
function renderStickerLibrary(resetScroll = true) {
  const query = $("sticker-query").value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const visible = [...customStickers, ...catalog].filter(
    (item) => (stickerColor === "\u5F69\u8272" || item.colors.includes(stickerColor) || stickerColor === "\u6D45\u7EFF" && item.colors.includes("\u7EFF")) && query.every((term) => (item.name + " " + item.tags).toLowerCase().includes(term))
  );
  $("sticker-grid").replaceChildren();
  for (const item of visible) {
    const tile = document.createElement("button");
    tile.className = "sticker-item";
    tile.setAttribute("aria-label", "\u8D34\u5165" + item.name);
    tile.title = item.name;
    const image = document.createElement("img");
    image.alt = "";
    image.src = item.src;
    image.loading = "lazy";
    if (item.tint) image.style.filter = item.tint;
    tile.append(image);
    tile.onclick = () => {
      addMaterial(item);
      closeTray();
      announce("\u8D34\u7EB8\u5DF2\u8D34\u5230\u672C\u9875\u3002");
    };
    $("sticker-grid").append(tile);
  }
  $("sticker-empty").hidden = visible.length > 0;
  if (resetScroll) $("sticker-scroll").scrollTop = 0;
  for (const option of $("palette").children) option.setAttribute("aria-pressed", String(option.dataset.color === stickerColor));
}
for (const [name, color] of palette) {
  const choice = document.createElement("button");
  choice.className = "color-choice";
  choice.dataset.color = name;
  choice.style.setProperty("--swatch", color);
  choice.setAttribute("aria-label", name === "\u5F69\u8272" ? "\u5168\u90E8\u989C\u8272" : name + "\u8272\u8D34\u7EB8");
  choice.onclick = () => {
    stickerColor = stickerColor === name ? "\u5F69\u8272" : name;
    renderStickerLibrary();
  };
  $("palette").append(choice);
}
function showStickerDrawer(key2) {
  stickerDrawer = stickerDrawer === key2 ? "" : key2;
  $("sticker-drawer").hidden = !stickerDrawer;
  for (const [id, name] of [["sticker-search", "search"], ["sticker-import", "import"], ["sticker-generator", "generate"]]) $(id).hidden = stickerDrawer !== name;
  for (const [id, name] of [["search-sticker", "search"], ["add-sticker", "import"], ["generate-sticker", "generate"]]) $(id).setAttribute("aria-expanded", String(stickerDrawer === name));
  if (!stickerBusy) $("sticker-feedback").textContent = "";
  if (stickerDrawer === "search") $("sticker-query").focus();
  if (stickerDrawer === "generate") $("sticker-prompt").focus();
}
const stickerTab = document.querySelector("[data-tab=sticker]");
if ("ResizeObserver" in window) {
  new ResizeObserver(([dock]) => {
    const height = dock.target.offsetHeight;
    if (height) $("sticker-panel").style.setProperty("--dock-height", height + "px");
  }).observe(document.querySelector(".sticker-dock"));
}
stickerTab.onclick = () => {
  const opening = openedTray !== "sticker";
  closeTray();
  if (!opening) return;
  closeBooks();
  openedTray = "sticker";
  stickerTab.setAttribute("aria-expanded", "true");
  $("sticker-panel").hidden = false;
  stickerDrawer = "";
  showStickerDrawer("");
  renderStickerLibrary();
};
$("search-sticker").onclick = () => showStickerDrawer("search");
$("add-sticker").onclick = () => showStickerDrawer("import");
$("generate-sticker").onclick = () => showStickerDrawer("generate");
$("sticker-query").oninput = () => renderStickerLibrary();
$("sticker-search").onsubmit = (event) => {
  event.preventDefault();
  $("sticker-query").blur();
};
$("import-original").onclick = () => {
  cutoutUpload = false;
  $("sticker-file").click();
};
$("import-cutout").onclick = () => {
  cutoutUpload = true;
  $("sticker-file").click();
};
function canvasFor(width, height) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
}
async function bitmapCanvas(blob, size = 650) {
  const url = URL.createObjectURL(blob);
  let source;
  try {
    source = await loadLocalImage(url);
  } finally {
    URL.revokeObjectURL(url);
  }
  const ratio = Math.min(1, size / Math.max(source.width, source.height));
  const canvas = canvasFor(Math.max(1, Math.round(source.width * ratio)), Math.max(1, Math.round(source.height * ratio)));
  canvas.getContext("2d").drawImage(source, 0, 0, canvas.width, canvas.height);
  return canvas;
}
function whiteOutline(image) {
  const radius = Math.max(4, Math.round(Math.max(image.width, image.height) * 0.018));
  const outline = canvasFor(image.width + radius * 4, image.height + radius * 4);
  const ctx = outline.getContext("2d");
  const mask = canvasFor(image.width, image.height);
  const m = mask.getContext("2d");
  m.drawImage(image, 0, 0);
  m.globalCompositeOperation = "source-in";
  m.fillStyle = "#fffdf8";
  m.fillRect(0, 0, mask.width, mask.height);
  const start = radius * 2;
  for (let i = 0; i < 24; i++) {
    const theta = i / 24 * Math.PI * 2;
    ctx.drawImage(mask, start + Math.cos(theta) * radius, start + Math.sin(theta) * radius);
  }
  ctx.drawImage(image, start, start);
  return outline;
}
function stickerColors(canvas) {
  var _a;
  const thumbnail = canvasFor(10, 10);
  const ctx = thumbnail.getContext("2d");
  ctx.drawImage(canvas, 0, 0, 10, 10);
  const data = ctx.getImageData(0, 0, 10, 10).data, histogram = /* @__PURE__ */ new Map();
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 128) continue;
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    const max = Math.max(r, g, b), min = Math.min(r, g, b), diff = max - min;
    const hue = diff ? ((max === r ? (g - b) / diff : max === g ? (b - r) / diff + 2 : (r - g) / diff + 4) * 60 + 360) % 360 : 0;
    const color = max < 61 ? "\u9ED1" : diff < 32 ? max > 213 ? "\u767D" : "\u7070" : hue < 17 ? min > 118 ? "\u7C89" : "\u7EA2" : hue < 45 ? "\u6A59" : hue < 75 ? "\u9EC4" : hue < 165 ? "\u6D45\u7EFF" : hue < 203 ? "\u9752" : hue < 260 ? "\u84DD" : hue < 316 ? "\u7D2B" : "\u7C89";
    histogram.set(color, ((_a = histogram.get(color)) != null ? _a : 0) + 1);
  }
  return [...histogram].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([color]) => color);
}
function cutUniformBackground(canvas) {
  const w = canvas.width, h = canvas.height;
  const ctx = canvas.getContext("2d");
  const image = ctx.getImageData(0, 0, w, h);
  const pixels = image.data;
  const edge = [0, w - 1, (h - 1) * w, h * w - 1, Math.floor(w / 2), (h - 1) * w + Math.floor(w / 2)];
  if (edge.some((index) => pixels[index * 4 + 3] < 30)) return canvas;
  const color = [0, 1, 2].map((i) => edge.map((index) => pixels[index * 4 + i]).sort((a, b) => a - b)[3]);
  const gap = (i) => Math.hypot(pixels[i * 4] - color[0], pixels[i * 4 + 1] - color[1], pixels[i * 4 + 2] - color[2]);
  if (edge.filter((i) => gap(i) < 31).length < 5) return null;
  const queue = new Int32Array(w * h);
  const seen = new Uint8Array(w * h);
  let end = 0;
  const visit = (i) => {
    if (seen[i]) return;
    seen[i] = 1;
    if (gap(i) < 34) queue[end++] = i;
  };
  for (let x = 0; x < w; x++) {
    visit(x);
    visit((h - 1) * w + x);
  }
  for (let y = 0; y < h; y++) {
    visit(y * w);
    visit(y * w + w - 1);
  }
  for (let start = 0; start < end; start++) {
    const i = queue[start];
    pixels[i * 4 + 3] = 0;
    if (i % w > 0) visit(i - 1);
    if (i % w < w - 1) visit(i + 1);
    if (i >= w) visit(i - w);
    if (i < (h - 1) * w) visit(i + w);
  }
  if (end < w * h * 0.06 || end > w * h * 0.93) return null;
  ctx.putImageData(image, 0, 0);
  return canvas;
}
async function cutBackground(file) {
  const small = await bitmapCanvas(file, 540);
  const cutout = cutUniformBackground(small);
  if (!cutout) throw new Error("\u8BF7\u9009\u62E9\u80CC\u666F\u8F83\u5355\u4E00\u7684\u56FE\u7247");
  return cutout;
}
function loadLocalImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}
function addStickerToLibrary({ name, canvas, tags }) {
  customStickers.unshift({ name, tags, src: canvas.toDataURL("image/png"), colors: stickerColors(canvas), kind: "sticker" });
  stickerColor = "\u5F69\u8272";
  $("sticker-query").value = "";
  renderStickerLibrary();
}
$("sticker-file").onchange = async (event) => {
  const file = event.target.files[0];
  const cutout = cutoutUpload;
  event.target.value = "";
  if (!file || stickerBusy) return;
  stickerBusy = true;
  $("sticker-feedback").textContent = cutout ? "\u6B63\u5728\u62A0\u56FE\uFF0C\u6B63\u5728\u5904\u7406\u80CC\u666F\u2026" : "\u6B63\u5728\u5BFC\u5165\u2026";
  try {
    let canvas = cutout ? await cutBackground(file) : await bitmapCanvas(file);
    if (cutout) canvas = whiteOutline(canvas);
    addStickerToLibrary({ name: file.name.replace(/\.[^.]+$/, ""), canvas, tags: "\u6211\u7684\u7D20\u6750 " + (cutout ? "\u62A0\u56FE \u767D\u8FB9" : "\u4E0A\u4F20") });
    $("sticker-feedback").textContent = "\u5DF2\u52A0\u5165\u7D20\u6750\uFF0C\u70B9\u51FB\u53EF\u76F4\u63A5\u8D34\u5165\u3002";
  } catch (e) {
    $("sticker-feedback").textContent = cutout ? "\u672A\u80FD\u81EA\u52A8\u62A0\u56FE\uFF0C\u53EF\u8BD5\u8BD5\u7EAF\u8272\u80CC\u666F\u6216\u76F4\u63A5\u4E0A\u4F20\u3002" : "\u56FE\u7247\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u8BF7\u6362\u4E00\u5F20\u3002";
  } finally {
    stickerBusy = false;
  }
};
$("sticker-generator").onsubmit = async (event) => {
  event.preventDefault();
  const prompt = $("sticker-prompt").value.trim();
  const style = $("sticker-style").value.trim();
  if (!prompt || stickerBusy) return;
  const words = prompt.toLowerCase();
  const subject = /星|star/.test(words) ? catalog[5] : /花|flower/.test(words) ? catalog[8] : /耳机|音乐/.test(words) ? catalog[7] : /胶带/.test(words) ? catalog[2] : /蝴蝶|丝带|纽扣/.test(words) ? catalog[4] : catalog[0];
  const filter = /报纸|黑白/.test(style) ? "grayscale(1) contrast(1.16)" : /做旧|复古|牛皮|撕纸/.test(style) ? "sepia(.52) contrast(.94)" : /粉|柔和|水彩/.test(style) ? "saturate(.72) brightness(1.13)" : "saturate(1.14)";
  stickerBusy = true;
  $("sticker-feedback").textContent = "\u6B63\u5728\u5408\u6210\u793A\u4F8B\u2026";
  try {
    const source = await loadLocalImage(subject.src);
    const canvas = canvasFor(source.width, source.height), ctx = canvas.getContext("2d");
    ctx.filter = filter;
    ctx.drawImage(source, 0, 0);
    addStickerToLibrary({ name: prompt, canvas: whiteOutline(canvas), tags: "\u793A\u4F8B\u751F\u6210 " + style });
    $("sticker-feedback").textContent = "\u793A\u4F8B\u8D34\u7EB8\u5DF2\u52A0\u5165\u7D20\u6750\uFF0C\u70B9\u51FB\u53EF\u8D34\u5165\u3002";
  } catch (e) {
    $("sticker-feedback").textContent = "\u793A\u4F8B\u7D20\u6750\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002";
  } finally {
    stickerBusy = false;
  }
};
$("swatches").onpointerdown = (event) => {
  if (event.pointerType !== "mouse") return;
  trayDrag = { x: event.clientX, left: $("swatches").scrollLeft, down: true, ignoreUntil: 0 };
};
$("swatches").onpointermove = (event) => {
  if (!(trayDrag == null ? void 0 : trayDrag.down) || Math.abs(event.clientX - trayDrag.x) < 7) return;
  $("swatches").scrollLeft = trayDrag.left - (event.clientX - trayDrag.x);
  trayDrag.ignoreUntil = Date.now() + 200;
};
window.addEventListener("pointerup", () => {
  if (trayDrag) trayDrag.down = false;
});
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeBooks();
    closeTray();
    setSelected(null);
    $("voice-help").hidden = true;
  }
});
$("upload").onclick = () => $("file").click();
function replacePhoto(item) {
  replacement = { page: pageData(), id: item.id };
  $("replace-file").click();
}
$("replace-photo").onclick = () => {
  const item = selection();
  if (item == null ? void 0 : item.templatePhoto) replacePhoto(item);
};
$("replace-file").onchange = async (event) => {
  const file = event.target.files[0];
  const request = replacement;
  replacement = void 0;
  event.target.value = "";
  if (!file || !request) return;
  try {
    const canvas = await bitmapCanvas(file, 1100);
    const photo = request.page.objects.find((item) => item.id === request.id);
    if (!photo) return;
    checkpoint(request.page);
    photo.src = canvas.toDataURL("image/webp", 0.88);
    if (request.page === pageData()) renderObjects();
  } catch (e) {
    announce("\u65E0\u6CD5\u8BFB\u53D6\u8FD9\u5F20\u7167\u7247\u3002");
  }
};
let captionQueue = Promise.resolve();
async function captionPhoto(photo, target) {
  if (!target.objects.some((item) => item.id === photo.id)) return;
  const subject = "";
  const currentPhoto = target.objects.find((item) => item.id === photo.id);
  if (!currentPhoto || currentPhoto.src !== photo.src) return;
  const entry = target.entries.find((item) => item.photoId === photo.id);
  if (!entry) return;
  entry.subject = subject;
  const sticker = target.objects.find((item) => item.autoFor === photo.id);
  if (subject && sticker && !sticker.adjusted) {
    const choice = suggestedSticker(subject);
    sticker.src = choice.src;
    sticker.name = choice.name;
  }
  if (!entry.edited) entry.text = diaryText(entry, target.style);
  if (target !== pageData()) return;
  const text = $("writing").querySelector('[data-id="' + entry.id + '"] textarea');
  if (subject && text && !entry.edited) typeCaption(text, entry);
  if (sticker) {
    const part = $("objects").querySelector('[data-id="' + sticker.id + '"]');
    if (part) {
      part.firstElementChild.src = sticker.src;
      part.setAttribute("aria-label", sticker.name);
    }
  }
  announce(subject ? "\u7167\u7247\u65E5\u8BB0\u5DF2\u751F\u6210\uFF0C\u70B9\u6587\u5B57\u5373\u53EF\u4FEE\u6539\u3002" : "\u6682\u672A\u8BC6\u522B\u51FA\u4E3B\u9898\uFF0C\u5DF2\u6309\u753B\u9762\u8272\u8C03\u6392\u7248\u3002");
}
function suggestedSticker(subject) {
  if (/花|绿树|植物|绿植|山景/.test(subject)) return stickers[1];
  if (/书|插画|文字/.test(subject)) return catalog[10];
  if (/猫|狗|鸟|人物/.test(subject)) return catalog[4];
  if (/餐|面条|水果|甜点|饮品/.test(subject)) return catalog[9];
  if (/海|水|天空|云/.test(subject)) return catalog[1];
  return catalog[5];
}
function typeCaption(input, entry, delay = 0) {
  const full = entry.text;
  if (reducedMotion.matches || document.activeElement === input || entry.edited) return;
  const chars = Array.from(full);
  let timer, i = 0;
  function finish() {
    clearTimeout(timer);
    input.removeEventListener("focus", finish);
    if (input.isConnected && !entry.edited && entry.text === full) {
      input.value = full;
      fitText(input);
    }
  }
  function step() {
    if (!input.isConnected || entry.text !== full || entry.edited || i === chars.length) return finish();
    input.value += chars[i++];
    fitText(input);
    timer = setTimeout(step, /[。！？，]/.test(chars[i - 1]) ? 170 : 66);
  }
  input.addEventListener("focus", finish);
  input.value = "";
  timer = setTimeout(step, delay);
}
function animateCaptions(page, photos) {
  page.entries.filter((e) => e.tone && (!photos || photos.some((p) => p.id === e.photoId))).forEach((entry, i) => {
    const input = $("writing").querySelector('[data-id="' + entry.id + '"] textarea');
    if (input) typeCaption(input, entry, i * 350);
  });
}
function diaryText(entry, style) {
  const { subject, tone, light } = entry;
  const detail2 = [
    [/猫/, "\u5C0F\u732B\u4E00\u5165\u955C\uFF0C\u6211\u8FDE\u6309\u5FEB\u95E8\u90FD\u8F7B\u4E86\u4E9B\u3002"],
    [/狗/, "\u955C\u5934\u5BF9\u7740\u5C0F\u72D7\uFF0C\u5634\u89D2\u4E5F\u8DDF\u7740\u7FD8\u8D77\u6765\u3002"],
    [/鸟/, "\u6015\u5B83\u98DE\u8D70\uFF0C\u6084\u6084\u628A\u8FD9\u4E00\u79D2\u7559\u4E0B\u3002"],
    [/霞光/, "\u5929\u8FB9\u90A3\u62B9\u971E\u5149\uFF0C\u820D\u4E0D\u5F97\u7728\u773C\u5C31\u6DE1\u4E86\u3002"],
    [/天空/, "\u4E91\u5728\u5929\u4E0A\u6162\u6162\u8D70\uFF0C\u6211\u4E5F\u4E0D\u6025\u7740\u8D76\u8DEF\u4E86\u3002"],
    [/饮品/, "\u628A\u4ECA\u5929\u7684\u5FD9\u788C\uFF0C\u6682\u65F6\u6401\u5728\u676F\u6CBF\u3002"],
    [/餐|面条|碗面/, "\u8FD9\u4E00\u987F\uFF0C\u5149\u662F\u770B\u7740\u5C31\u89C9\u5F97\u8E0F\u5B9E\u3002"],
    [/甜点|水果/, "\u9694\u7740\u7167\u7247\uFF0C\u597D\u50CF\u8FD8\u5C1D\u5F97\u5230\u90A3\u70B9\u751C\u3002"],
    [/树|绿植/, "\u76EE\u5149\u843D\u8FDB\u90A3\u7247\u7EFF\u91CC\uFF0C\u5FC3\u4E5F\u9759\u4E0B\u6765\u3002"],
    [/花/, "\u60F3\u628A\u8FD9\u675F\u82B1\u5F00\u5F97\u6B63\u597D\u7684\u6837\u5B50\u591A\u7559\u51E0\u5929\u3002"],
    [/山景/, "\u671B\u7740\u8FDC\u5C71\uFF0C\u5FC3\u91CC\u4E5F\u8DDF\u7740\u7A7A\u51FA\u4E00\u5927\u7247\u3002"],
    [/海边|水景/, "\u6C34\u9762\u628A\u76EE\u5149\u5E26\u5230\u8FDC\u5904\uFF0C\u5FC3\u4E8B\u4E5F\u6F02\u8FDC\u4E86\u3002"],
    [/相聚/, "\u597D\u60F3\u628A\u5927\u5BB6\u51D1\u5728\u4E00\u8D77\u7684\u8FD9\u523B\u518D\u8FC7\u4E00\u904D\u3002"],
    [/书页|文字/, "\u5728\u8FD9\u4E00\u9875\u505C\u4E86\u4E00\u4F1A\u513F\uFF0C\u820D\u4E0D\u5F97\u7FFB\u8FC7\u53BB\u3002"],
    [/街边|建筑/, "\u56DE\u5934\u518D\u770B\uFF0C\u8FD9\u4E00\u89D2\u7ADF\u7136\u683C\u5916\u4EB2\u5207\u3002"],
    [/车/, "\u8DEF\u8FD8\u5F88\u957F\uFF0C\u60F3\u628A\u6CBF\u9014\u7684\u5FC3\u60C5\u90FD\u8BB0\u4E0B\u6765\u3002"]
  ].find(([pattern]) => pattern.test(subject));
  if (style === "\u767D\u63CF") return (subject ? "\u955C\u5934\u91CC\u662F" + subject + "\u3002" : "") + light + "\uFF0C\u753B\u9762\u4EE5" + tone + "\u4E3A\u4E3B\u3002";
  if (detail2) return detail2[1];
  const feeling = { "\u7EFF\u8272": "\u8FD9\u4E00\u62B9\u7EFF\uFF0C\u50CF\u662F\u7ED9\u773C\u775B\u653E\u4E86\u4E2A\u5C0F\u5047\u3002", "\u6696\u8272": "\u6696\u878D\u878D\u7684\u989C\u8272\uFF0C\u8BA9\u4EBA\u5FCD\u4E0D\u4F4F\u591A\u770B\u4E86\u4E00\u4F1A\u513F\u3002", "\u51B7\u8272": "\u8FD9\u4E00\u7247\u6E05\u51C9\u7684\u989C\u8272\uFF0C\u628A\u5FC3\u91CC\u7684\u5608\u6742\u4E5F\u51B2\u6DE1\u4E86\u3002", "\u67D4\u548C\u7684\u7070\u8C03": "\u6DE1\u6DE1\u7684\u7070\u8C03\uFF0C\u50CF\u4E00\u53E5\u8BF4\u5F97\u5F88\u8F7B\u7684\u8BDD\u3002" };
  return (subject ? "\u62CD\u4E0B\u4E86" + subject + "\u3002" : light + "\u3002") + feeling[tone];
}
$("diary-style").onclick = () => {
  const page = pageData();
  checkpoint(page);
  page.style = page.style === "\u767D\u63CF" ? "\u7EC6\u817B" : "\u767D\u63CF";
  for (const entry of page.entries) {
    if (entry.tone && !entry.edited) entry.text = diaryText(entry, page.style);
  }
  renderEntries();
  animateCaptions(page);
  announce("\u5DF2\u5207\u6362\u4E3A" + page.style + "\uFF0C\u624B\u52A8\u4FEE\u6539\u8FC7\u7684\u6587\u5B57\u5DF2\u4FDD\u7559\u3002");
};
function arrangePhotos(page, photos, aspect) {
  const existing = page.objects.filter((p) => p.kind === "photo" && p.tone);
  const reflow = existing.length && !page.objects.some((p) => p.adjusted) && !page.entries.some((e) => e.dx || e.dy);
  const group = reflow ? existing.concat(photos) : photos;
  const ids = new Set(group.map((p) => p.id).filter(Boolean));
  const oldNotes = new Map(page.entries.map((e) => [e.photoId, e]));
  const oldDecor = new Map(page.objects.map((o) => [o.autoFor, o]));
  if (reflow) {
    page.objects = page.objects.filter((o) => !ids.has(o.id) && !ids.has(o.autoFor) && !o.autoBase);
    page.entries = page.entries.filter((e) => !ids.has(e.photoId));
  }
  const occupied = page.objects.filter((o) => o.kind !== "paper");
  const top = occupied.length ? clamp(Math.max(...occupied.map((o) => o.y + o.height)) + 6, 8, 55) : 8;
  const count = group.length;
  const simple = !occupied.length && count <= 4;
  if (simple && !page.objects.some((o) => o.kind === "paper")) {
    const cold = group[0].tone === "\u51B7\u8272" || group[0].tone === "\u67D4\u548C\u7684\u7070\u8C03";
    page.objects.push({ id: uid(), kind: "paper", autoBase: true, name: "\u65E5\u8BB0\u886C\u7EB8", src: assets + (cold ? "paper-1.webp" : "template-grid.webp"), x: 2, y: 5, width: 95, height: 92, angle: -0.7 });
    page.objects.push({ id: uid(), kind: "decor", autoBase: true, name: "\u4ECA\u65E5", src: assets + "template-today.webp", x: 4, y: 0, width: 33, height: 11, angle: -4 });
  }
  const columns = count > 4 ? 2 : 1;
  const rows = Math.ceil(count / columns);
  const cellHeight = (96 - top) / rows;
  for (const [i, photo] of group.entries()) {
    const alternate = i % 2;
    const cellWidth = 92 / columns;
    const left = 4 + i % columns * cellWidth;
    const y = top + Math.floor(i / columns) * cellHeight;
    const side = count > 1 && columns === 1;
    const frameWidth = side ? 49 : cellWidth * 0.88;
    const frameHeight = cellHeight * (side ? 0.81 : 0.64);
    const width = Math.min(frameWidth, frameHeight * photo.ratio / aspect);
    const height = width * aspect / photo.ratio;
    const x = side ? (alternate ? 69 : 31) - width / 2 : left + (cellWidth - width) / 2;
    const photoTop = y + (frameHeight - height) / 2 + (side ? cellHeight * 0.09 : 3);
    const fresh = !photo.id;
    Object.assign(photo, { id: photo.id || uid(), kind: "photo", width, height, x, y: photoTop, angle: alternate ? 2.4 : -2.4 });
    page.objects.push(photo);
    const size = Math.min(20, width * 0.43, cellHeight * 0.65);
    const decor = photo.tone === "\u7EFF\u8272" ? stickers[1] : photo.tone === "\u51B7\u8272" ? catalog[10] : catalog[5];
    const sticker = oldDecor.get(photo.id) || { ...decor, id: uid(), autoFor: photo.id };
    if (fresh || oldDecor.has(photo.id)) page.objects.push(Object.assign(sticker, { width: size, height: size * aspect, x: x + width - size * 0.76, y: photoTop - size * aspect * 0.42, angle: alternate ? -11 : 10 }));
    const entry = oldNotes.get(photo.id) || { id: uid(), photoId: photo.id, tone: photo.tone, light: photo.light, subject: "" };
    Object.assign(entry, { left: side ? alternate ? 7 : 59 : left + 4, top: side ? y + cellHeight * 0.23 : photoTop + height + 3, width: side ? 36 : cellWidth - 7, fontScale: side ? count > 2 ? 0.77 : 0.9 : columns === 1 ? 1.05 : 0.7, ink: alternate ? "#72412d" : "#263e52" });
    if (fresh) entry.text = diaryText(entry, page.style);
    if (fresh || oldNotes.has(photo.id)) page.entries.push(entry);
  }
}
$("file").onchange = async (event) => {
  const files = [...event.target.files];
  const target = pageData();
  const aspect = $("objects").clientWidth / $("objects").clientHeight;
  event.target.value = "";
  const photos = [];
  for (const file of files) {
    try {
      const image = await bitmapCanvas(file, 1100);
      const sample = canvasFor(1, 1).getContext("2d");
      sample.drawImage(image, 0, 0, 1, 1);
      const [red, green, blue] = sample.getImageData(0, 0, 1, 1).data;
      const tone = green > Math.max(red, blue) + 10 ? "\u7EFF\u8272" : red > blue + 14 ? "\u6696\u8272" : blue > red + 10 ? "\u51B7\u8272" : "\u67D4\u548C\u7684\u7070\u8C03";
      const light = red + green + blue > 570 ? "\u5149\u7EBF\u660E\u4EAE" : red + green + blue < 285 ? "\u5149\u7EBF\u504F\u6697" : "\u5149\u7EBF\u67D4\u548C";
      photos.push({ light, name: file.name, src: image.toDataURL("image/webp", 0.86), ratio: image.width / image.height, tone });
    } catch (e) {
    }
  }
  if (!photos.length) {
    announce("\u56FE\u7247\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u8BF7\u6362\u4E00\u5F20\u3002");
    return;
  }
  checkpoint(target);
  arrangePhotos(target, photos, aspect);
  if (target === pageData()) {
    selected = null;
    renderObjects();
    renderEntries();
    animateCaptions(target, photos);
    announce("\u5DF2\u6392\u7248\uFF0C\u6B63\u5728\u8BC6\u522B\u7167\u7247\u3002\u70B9\u5DE6\u4E0B\u89D2\u53EF\u5207\u6362\u6587\u98CE\u3002", 6e3);
  }
  for (const photo of photos) {
    captionQueue = captionQueue.then(() => captionPhoto(photo, target)).catch(() => {
      if (target === pageData()) announce("\u8BC6\u522B\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u5DF2\u4FDD\u7559\u6392\u7248\u3002");
    });
  }
};
function wave() {
  const waveform = document.createElement("span");
  waveform.className = "wave";
  waveform.setAttribute("aria-hidden", "true");
  const heights = [9, 12, 8, 17, 28, 33, 23, 46, 73, 49, 83, 66, 42, 61, 34, 52, 85, 61, 41, 67, 88, 48, 30, 47, 28, 56, 41, 26, 17, 10, 8];
  for (const [index, height] of heights.entries()) {
    const bar = document.createElement("i");
    bar.style.setProperty("--height", height + "%");
    bar.style.setProperty("--beat", index % 7 * -65 + "ms");
    waveform.append(bar);
  }
  return waveform;
}
let playbackSource, playbackContext;
async function play(entry, button) {
  const wasPlaying = playingButton === button;
  stopPlaying();
  if (wasPlaying) return;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!entry.audio || !Ctx) {
    announce(entry.text || "\u8BBE\u5907\u4E0D\u652F\u6301\u5F55\u97F3\u56DE\u653E\u3002");
    return;
  }
  const ctx = playbackContext || (playbackContext = new Ctx());
  try {
    const resume = ctx.resume();
    playingButton = button;
    button.classList.add("is-playing");
    const binary = atob(entry.audio.slice(entry.audio.indexOf(",") + 1));
    const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
    const decoded = await new Promise((resolve, reject) => ctx.decodeAudioData(bytes.buffer, resolve, reject));
    await resume;
    if (playingButton !== button) return;
    const source = ctx.createBufferSource();
    playbackSource = source;
    source.buffer = decoded;
    source.connect(ctx.destination);
    source.onended = () => {
      if (playbackSource === source) stopPlaying();
    };
    source.start();
  } catch (e) {
    if (playingButton === button) stopPlaying();
    announce("\u8FD9\u6BB5\u5F55\u97F3\u6682\u65F6\u65E0\u6CD5\u64AD\u653E\u3002");
  }
}
function fitText(input) {
  input.style.height = "32px";
  input.style.height = Math.max(verticalFlip ? 0 : 32, input.scrollHeight) + "px";
}
function positionEntry(row, item, input) {
  var _a, _b, _c;
  row.style.translate = ((_a = item.dx) != null ? _a : 0) * canvasPage.clientWidth / 100 + "px " + ((_b = item.dy) != null ? _b : 0) * canvasPage.clientHeight / 100 + "px";
  input.style.setProperty("--text-scale", (_c = item.fontScale) != null ? _c : 1);
  fitText(input);
}
function attachSuggestions(input, row) {
  let timer, mirror;
  function clear() {
    clearTimeout(timer);
    mirror == null ? void 0 : mirror.remove();
    input.classList.remove("hinting");
  }
  function update(event) {
    clear();
    if (event.isComposing || document.activeElement !== input) return;
    const matches = [...input.value.matchAll(nounPattern)];
    if (!matches.length) return;
    mirror = document.createElement("div");
    mirror.className = "noun-overlay";
    mirror.setAttribute("aria-hidden", "true");
    const css = getComputedStyle(input);
    for (const key2 of ["fontFamily", "fontSize", "fontWeight", "lineHeight", "letterSpacing", "writingMode", "textOrientation", "textAlign", "padding", "color", "wordBreak", "overflowWrap"]) mirror.style[key2] = css[key2];
    Object.assign(mirror.style, { left: input.offsetLeft + "px", top: input.offsetTop + "px", width: input.offsetWidth + "px", height: input.offsetHeight + "px" });
    let start = 0;
    for (const { 0: word, index } of matches) {
      const hint = document.createElement("span");
      hint.textContent = word;
      hint.onpointerdown = (e) => {
        e.preventDefault();
        e.stopPropagation();
        clearTimeout(timer);
        timer = setTimeout(clear, 3e3);
      };
      hint.onclick = (e) => {
        e.stopPropagation();
        input.blur();
        stickerColor = "\u5F69\u8272";
        if (openedTray !== "sticker") stickerTab.click();
        $("sticker-query").value = suggestedQuery = word;
        renderStickerLibrary();
      };
      mirror.append(input.value.slice(start, index), hint);
      start = index + word.length;
    }
    mirror.append(input.value.slice(start));
    row.append(mirror);
    input.classList.add("hinting");
    mirror.scrollTop = input.scrollTop;
    mirror.scrollLeft = input.scrollLeft;
    timer = setTimeout(clear, 2600);
  }
  input.addEventListener("blur", clear);
  input.addEventListener("compositionstart", clear);
  input.addEventListener("compositionend", update);
  input.addEventListener("input", update);
  input.addEventListener("scroll", clear);
}
function renderEntries(focusLast = false, dropping) {
  var _a;
  $("writing").replaceChildren();
  let last;
  const entries = pageData().entries;
  $("diary-style").hidden = !entries.some((entry) => entry.tone);
  $("diary-style").textContent = pageData().style || "\u7EC6\u817B";
  for (const [index, item] of entries.entries()) {
    const row = document.createElement("div");
    row.className = "entry";
    row.dataset.id = item.id;
    row.hidden = !item.photoId && !hasEntryContent(item) && !(focusLast && index === entries.length - 1);
    if (item.photoId || item.templateText) {
      row.classList.add("photo-caption");
      placeCaption(row, item);
    }
    if (item.audio || item.demo) {
      const voice = document.createElement("button");
      voice.className = "voice-pill" + (dropping === item.id ? " dropping" : "");
      voice.setAttribute("aria-label", "\u64AD\u653E\u8BED\u97F3");
      voice.append(String((_a = item.duration) != null ? _a : 1) + "\u2033", wave());
      voice.onclick = () => play(item, voice);
      row.append(voice);
    }
    const input = document.createElement("textarea");
    input.rows = 1;
    input.placeholder = item.photoId ? "\u5199\u4E0B\u8FD9\u5F20\u7167\u7247\u2026" : item.audio ? "\u70B9\u8FD9\u91CC\u8865\u5199\u6587\u5B57\u2026" : "\u8BB0\u70B9\u4EC0\u4E48\u2026";
    input.setAttribute("aria-label", item.photoId ? "\u7F16\u8F91\u7167\u7247\u8BB0\u5F55" : item.audio || item.demo ? "\u7F16\u8F91\u8BED\u97F3\u4E0B\u65B9\u7684\u6587\u5B57" : "\u7F16\u8F91\u6587\u5B57");
    input.value = item.text;
    if (item.ink) input.style.color = item.ink;
    if (item.vertical && !verticalFlip) row.classList.add("vertical-note");
    input.onfocus = () => setSelected(item.id);
    input.oninput = () => {
      if (item.text !== input.value) {
        if ((typing == null ? void 0 : typing.id) !== item.id || Date.now() - typing.time > 650) checkpoint();
        typing = { id: item.id, time: Date.now() };
        item.text = input.value;
        if (item.tone) item.edited = true;
        refreshHistory();
      }
      fitText(input);
    };
    input.onblur = () => {
      if ((typing == null ? void 0 : typing.id) === item.id) typing = null;
      if (!item.photoId && !hasEntryContent(item)) {
        row.hidden = true;
        if (selected === item.id) setSelected(null);
        updateBlank();
      }
    };
    const move = handle("move-text", "\u62D6\u52A8\u6587\u5B57\u4F4D\u7F6E");
    const scale = handle("size-text", "\u62D6\u52A8\u6539\u53D8\u6587\u5B57\u5927\u5C0F");
    row.append(input, move, scale);
    if (book !== "lemon") attachSuggestions(input, row);
    let drag;
    row.onpointerdown = (event) => {
      var _a2, _b, _c;
      if (event.button !== 0 || press || ![move, scale, input].includes(event.target)) return;
      setSelected(item.id);
      if (event.target === input && document.activeElement === input) return;
      event.preventDefault();
      drag = { x: event.clientX, y: event.clientY, left: (_a2 = item.dx) != null ? _a2 : 0, top: (_b = item.dy) != null ? _b : 0, scale: (_c = item.fontScale) != null ? _c : 1, mode: event.target, began: false };
      row.setPointerCapture(event.pointerId);
    };
    row.onpointermove = (event) => {
      if (!drag || !startDrag(drag, event)) return;
      const bounds = localMovement(event, drag);
      const { dx, dy } = bounds;
      if (drag.mode === scale) item.fontScale = clamp(drag.scale + (dx + dy) / 135, 0.55, 2.65);
      else {
        item.dx = clamp(drag.left + dx * 100 / bounds.width, -10, 76);
        item.dy = clamp(drag.top + dy * 100 / bounds.height, -row.offsetTop / bounds.height * 100, 92 - row.offsetTop / bounds.height * 100);
      }
      positionEntry(row, item, input);
    };
    row.onpointerup = (event) => {
      if ((drag == null ? void 0 : drag.began) && drag.mode !== scale && outsideBook(event)) removeElement(item.id, true);
      if (drag && !drag.began && drag.mode === input) input.focus();
      drag = null;
    };
    row.onlostpointercapture = () => {
      drag = null;
    };
    $("writing").append(row);
    positionEntry(row, item, input);
    last = input;
  }
  updateBlank();
  setSelected(selected);
  refreshHistory();
  if (focusLast) last == null ? void 0 : last.focus();
}
$("blank").onclick = () => {
  if (!pageData().entries.length) pageData().entries.push({ id: uid(), text: "" });
  renderEntries(true);
};
document.querySelector("[data-tab=save]").onclick = () => {
  closeTray();
  announce("\u5F53\u524D\u4E3A\u6D4B\u8BD5\u7248\uFF0C\u5185\u5BB9\u4FDD\u7559\u5230\u672C\u6B21\u4F7F\u7528\u7ED3\u675F\u3002");
};
function readLeaf(leaf, volume, offset, { editable = false, fullTemplate = false } = {}) {
  const date = dateAt(offset).join("/");
  const id = pageKey(volume.id, offset);
  const data = notebook.get(id);
  leaf.classList.toggle("portrait-template", fullTemplate);
  leaf.replaceChildren();
  leaf.setAttribute("aria-label", date);
  const art = document.createElement("div");
  art.className = "read-art";
  const notes = document.createElement("div");
  notes.className = "read-notes";
  leaf.append(art, notes);
  if (leaf.tagName === "SECTION") {
    const folio = document.createElement("small");
    folio.className = "folio";
    folio.textContent = date;
    leaf.append(folio);
  }
  if (editable && data) renderArtwork(art, data);
  for (const item of editable ? [] : (data == null ? void 0 : data.objects) || []) {
    const box = document.createElement("div");
    box.className = "piece " + item.kind;
    position(box, item);
    const img = new Image();
    img.src = item.src;
    img.alt = item.name;
    if (item.tint) img.style.filter = item.tint;
    box.append(img);
    art.append(box);
  }
  for (const entry of (data == null ? void 0 : data.entries) || []) {
    if (!hasEntryContent(entry)) continue;
    const row = document.createElement("div");
    row.className = "read-note";
    if (entry.photoId || entry.templateText) {
      row.style.position = "absolute";
      placeCaption(row, entry);
    }
    const size = (entry.photoId || entry.templateText ? 4.25 : 5) * (entry.fontScale || 1);
    row.style.fontSize = size + unit();
    row.style.color = entry.ink || "#333";
    row.style.translate = (entry.dx || 0) + "cqw " + (entry.dy || 0) + heightUnit();
    if (entry.vertical && !verticalFlip) row.style.writingMode = "vertical-rl";
    if (entry.audio || entry.demo) {
      const button = document.createElement("button");
      button.className = "voice-pill";
      button.append((entry.duration || 1) + "\u2033", wave());
      button.onclick = () => play(entry, button);
      row.append(button);
    }
    if (editable && !entry.demo) {
      row.append(upperInput(entry, data));
    } else {
      row.append(entry.text || "");
    }
    notes.append(row);
  }
  if (editable) {
    const add = document.createElement("button");
    add.className = "upper-add";
    add.textContent = (data == null ? void 0 : data.entries.some(hasEntryContent)) ? "\uFF0B" : "\u8BB0\u70B9\u4EC0\u4E48\u2026";
    add.setAttribute("aria-label", "\u5728\u4E0A\u9875\u8BB0\u4E00\u7B14");
    add.onclick = () => {
      const page = notebook.get(id) || { objects: [], entries: [], style: "\u7EC6\u817B" };
      notebook.set(id, page);
      const entry = { id: uid(), text: "" };
      const input = upperInput(entry, page);
      const row = document.createElement("div");
      row.className = "read-note upper-draft";
      row.append(input);
      add.before(row);
      add.hidden = true;
      input.addEventListener("blur", () => {
        if (!entry.text) row.remove();
        add.hidden = false;
        add.textContent = page.entries.some(hasEntryContent) ? "\uFF0B" : "\u8BB0\u70B9\u4EC0\u4E48\u2026";
      }, { once: true });
      input.focus();
    };
    notes.append(add);
  }
  return date;
}
function upperInput(entry, page) {
  const input = document.createElement("textarea");
  input.rows = 1;
  input.className = "upper-input";
  input.setAttribute("aria-label", "\u7F16\u8F91\u4E0A\u9875\u6587\u5B57");
  input.value = entry.text || "";
  input.onfocus = () => {
    recordOnUpper = true;
    fitText(input);
  };
  input.oninput = () => {
    if ((typing == null ? void 0 : typing.id) !== entry.id || Date.now() - typing.time > 650) checkpoint(page);
    if (!page.entries.includes(entry)) page.entries.push(entry);
    typing = { id: entry.id, time: Date.now() };
    entry.text = input.value;
    fitText(input);
  };
  input.addEventListener("blur", () => {
    if ((typing == null ? void 0 : typing.id) === entry.id) typing = null;
  });
  requestAnimationFrame(() => {
    if (input.isConnected) fitText(input);
  });
  return input;
}
function updateUpper() {
  const upper = $("upper-page");
  updateSpreadLayout();
  if (!upper.hidden) readLeaf(upper, books.find((v) => v.id === book), dateOffset - 1, { editable: true });
  else upper.replaceChildren();
}
let readerVolume, readerOffset, readerDrag;
function drawReader(direction = 0) {
  const spread = $("spread");
  const dates = [];
  const oldLeaf = direction > 0 ? spread.children[1] : spread.children[0];
  const oldPaper = oldLeaf == null ? void 0 : oldLeaf.cloneNode(true);
  spread.style.setProperty("--binding", readerVolume.color);
  const ratio = readerVolume.cover[2] / readerVolume.cover[3];
  spread.style.setProperty("--ratio", verticalFlip ? 1 / (2 * ratio) : 2 * ratio);
  spread.classList.toggle("stacked", verticalFlip);
  spread.dataset.volume = readerVolume.id;
  spread.replaceChildren();
  const data = notebook.get(pageKey(readerVolume.id, readerOffset));
  const fullTemplate = verticalFlip && (hasTemplate(data) || hasSpreadPaper(data));
  for (const [index, offset] of [readerOffset - 1, readerOffset].entries()) {
    const leaf = document.createElement("section");
    leaf.className = "reader-page";
    dates.push(dateAt(offset).join("/"));
    if (fullTemplate) {
      const layout = document.createElement("div");
      layout.className = "spread-template-layout";
      layout.classList.toggle("bottom-half", index === 1);
      readLeaf(layout, readerVolume, readerOffset, { fullTemplate: true });
      leaf.classList.add("template-leaf");
      leaf.setAttribute("aria-label", dates[index]);
      leaf.append(layout);
    } else {
      readLeaf(leaf, readerVolume, offset);
    }
    spread.append(leaf);
  }
  $("read-dates").textContent = dates.join(" \u2014 ");
  if (direction && oldPaper && !reducedMotion.matches) {
    const incoming = direction > 0 ? spread.children[0] : spread.children[1];
    incoming.classList.add("receiving-leaf");
    curlPreviewLeaf(spread, oldPaper, incoming.cloneNode(true), direction, verticalFlip).finally(() => incoming.classList.remove("receiving-leaf"));
  }
}
function curlPreviewLeaf(spread, front, back, direction, stacked) {
  const surface = document.createElement("div");
  surface.className = "preview-turn " + (direction > 0 ? "from-end" : "from-start");
  surface.inert = true;
  spread.append(surface);
  const width = surface.offsetWidth;
  const height = surface.offsetHeight;
  const extent = stacked ? height : width;
  const count = extent > 245 ? 12 : 9;
  const step = extent / count;
  const strips = Array.from({ length: count }, (_, index) => {
    const strip = document.createElement("div");
    strip.className = "curl-strip";
    const start = direction > 0 ? index * step : extent - (index + 1) * step;
    Object.assign(strip.style, stacked ? { width: width + "px", height: step + 0.65 + "px" } : { width: step + 0.65 + "px", height: height + "px" });
    const pages = [front, back].map((source, side) => {
      const copy = source.cloneNode(true);
      copy.classList.remove("receiving-leaf");
      const offset = side ? extent - start - step : start;
      Object.assign(copy.style, {
        width: width + "px",
        height: height + "px",
        left: (stacked ? 0 : -offset) + "px",
        top: (stacked ? -offset : 0) + "px"
      });
      strip.append(copy);
      return copy;
    });
    surface.append(strip);
    return { strip, pages };
  });
  return new Promise((resolve) => {
    let startTime;
    function frame(now) {
      if (!surface.isConnected) {
        resolve();
        return;
      }
      startTime != null ? startTime : startTime = now;
      const progress = Math.min(1, (now - startTime) / 730);
      const eased = progress * progress * (3 - 2 * progress);
      const sweep = Math.PI * (25 + 130 * eased) / 180;
      const curl = Math.sin(Math.PI * progress) * 0.94;
      let distance = 0, depth = 0;
      strips.forEach(({ strip, pages }, i) => {
        const angle = sweep + curl * (i / (count - 1) - 0.47);
        const sign = direction;
        const backVisible = Math.cos(angle) < 0;
        const shift = (sign < 0 ? extent - step : 0) + sign * distance;
        const axis = stacked ? "X" : "Y";
        const yaw = (stacked ? 1 : -1) * sign * angle;
        const x = stacked ? 0 : shift;
        const y = stacked ? shift : 0;
        strip.style.transformOrigin = stacked ? "center " + (sign > 0 ? "top" : "bottom") : (sign > 0 ? "left" : "right") + " center";
        strip.style.transform = "translate3d(" + x + "px," + y + "px," + depth + "px) rotate" + axis + "(" + yaw + "rad)";
        pages[1].style.transform = stacked ? "scaleY(-1)" : "scaleX(-1)";
        pages[1].style.transformOrigin = stacked ? "center " + extent / 2 + "px" : extent / 2 + "px center";
        pages[0].hidden = backVisible;
        pages[1].hidden = !backVisible;
        strip.style.filter = "brightness(" + (0.84 + 0.16 * Math.abs(Math.cos(angle))) + ")";
        distance += Math.cos(angle) * step;
        depth += Math.sin(angle) * step;
      });
      if (progress < 1) requestAnimationFrame(frame);
      else {
        surface.remove();
        resolve();
      }
    }
    requestAnimationFrame(frame);
  });
}
function sizeReader() {
  const frame = $("journal").getBoundingClientRect();
  $("reader").style.width = frame.width + "px";
  $("reader").style.height = frame.height + "px";
}
window.addEventListener("resize", () => {
  if ($("reader").open) sizeReader();
});
function preview(volume) {
  if (shelfBusy || turningPage || press) return;
  stopPlaying();
  closeTray();
  readerVolume = volume;
  readerOffset = dateOffset;
  sizeReader();
  if (!$("reader").open) $("reader").showModal();
  renderPreviewBooks();
  drawReader();
  animatePreviewOpening();
}
function renderPreviewBooks() {
  const row = $("reader").querySelector(".reader-row");
  row.replaceChildren();
  const center = books.indexOf(readerVolume);
  for (let i = -5; i <= 5; i++) {
    if (!i) continue;
    const volume = books[(center + i + books.length) % books.length];
    const button = document.createElement("button");
    button.type = "button";
    button.className = "reader-volume";
    button.setAttribute("aria-label", "\u9884\u89C8" + volume.title);
    button.append(coverFace(volume, "spine", volume.spine));
    button.onclick = () => {
      stopPlaying();
      readerVolume = volume;
      renderPreviewBooks();
      drawReader();
      animatePreviewOpening();
      const exit = $("read-close");
      exit.focus({ preventScroll: true });
    };
    row.append(button);
  }
}
function animatePreviewOpening() {
  if (reducedMotion.matches) return;
  const spread = $("spread");
  const stacked = spread.classList.contains("stacked");
  const leaf = spread.firstElementChild;
  const opening = document.createElement("div");
  opening.className = "preview-opening";
  opening.inert = true;
  const inside = leaf.cloneNode(true);
  const outside = coverFace(readerVolume, "front", readerVolume.cover);
  outside.classList.add("opening-skin");
  opening.append(inside, outside);
  spread.append(opening);
  leaf.classList.add("opening-hidden");
  const axis = stacked ? "X" : "Y";
  const sign = stacked ? -1 : 1;
  opening.animate(
    [174, 98, 25].map((deg) => ({ transform: "rotate" + axis + "(" + sign * deg + "deg)" })),
    { duration: 950, easing: "cubic-bezier(.21,.64,.21,1)", fill: "both" }
  ).finished.finally(() => {
    opening.remove();
    leaf.classList.remove("opening-hidden");
  });
}
function readTurn(direction) {
  if ($("spread").querySelector(".preview-turn,.preview-opening")) return;
  stopPlaying();
  readerOffset += direction * 2;
  drawReader(direction);
}
$("preview").onclick = () => preview($("books-menu").hidden ? books.find((v) => v.id === book) : books[shelfIndex]);
$("shelf-preview").onclick = () => preview(books[shelfIndex]);
$("read-prev").onclick = () => readTurn(-1);
$("read-next").onclick = () => readTurn(1);
$("read-close").onclick = () => $("reader").close();
$("reader").onclose = () => {
  stopPlaying();
  readerDrag = null;
};
$("read-edit").onclick = () => {
  $("reader").close();
  dateOffset = readerOffset;
  if (!$("books-menu").hidden || readerVolume.id !== book) openVolume(readerVolume);
  else showPage();
};
$("reader").onkeydown = (e) => {
  if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) {
    e.preventDefault();
    readTurn(["ArrowRight", "ArrowDown"].includes(e.key) ? 1 : -1);
  }
};
$("spread").onpointerdown = (e) => {
  if (e.target.closest("button")) return;
  readerDrag = verticalFlip ? e.clientY : e.clientX;
  $("spread").setPointerCapture(e.pointerId);
};
$("spread").onpointerup = (e) => {
  if (readerDrag == null) return;
  const delta = (verticalFlip ? e.clientY : e.clientX) - readerDrag;
  readerDrag = null;
  if (Math.abs(delta) > 30) readTurn(delta < 0 ? 1 : -1);
};
$("spread").onpointercancel = () => {
  readerDrag = null;
};
function resetMic() {
  $("mic").dataset.recording = "false";
  $("mic").dataset.keep = "false";
  $("gesture").textContent = "";
}
function releaseStream(session) {
  var _a;
  clearTimeout(session.limit);
  (_a = session.stream) == null ? void 0 : _a.getTracks().forEach((track) => track.stop());
}
function blobData(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}
async function beginRecording(session) {
  session.long = true;
  $("gesture").textContent = "\u51C6\u5907\u5F55\u97F3\u2026";
  try {
    const audio = await navigator.mediaDevices.getUserMedia({ audio: true });
    if (press !== session) {
      audio.getTracks().forEach((track) => track.stop());
      return;
    }
    session.stream = audio;
    const recorder = new MediaRecorder(audio);
    const chunks = [];
    session.recorder = recorder;
    session.audioReady = new Promise((resolve) => {
      recorder.ondataavailable = (event) => {
        if (event.data.size) chunks.push(event.data);
      };
      recorder.onstop = () => resolve(new Blob(chunks, { type: recorder.mimeType }));
      recorder.onerror = () => resolve(null);
    });
    recorder.start();
    session.began = Date.now();
    $("mic").dataset.recording = "true";
    $("gesture").textContent = "\u4E0A\u6ED1\u4FDD\u7559\u8BED\u97F3";
    session.limit = setTimeout(() => finishRecording(session), 6e4);
  } catch (e) {
    releaseStream(session);
    if (press === session) {
      press = null;
      resetMic();
      announce("\u65E0\u6CD5\u4F7F\u7528\u9EA6\u514B\u98CE\uFF0C\u53EF\u4EE5\u8BD5\u64AD\u793A\u4F8B\u3002", 4500);
      $("voice-help").hidden = false;
    }
  }
}
async function finishRecording(session, cancelled = false) {
  if (press !== session) return;
  press = null;
  clearTimeout(session.timer);
  resetMic();
  if (!session.recorder) {
    if (session.long && !cancelled) announce("\u9EA6\u514B\u98CE\u5C31\u7EEA\u540E\uFF0C\u8BF7\u91CD\u65B0\u6309\u4F4F\u8BF4\u8BDD\u3002");
    else if (!cancelled) $("voice-help").hidden = !$("voice-help").hidden;
    return;
  }
  const elapsed = Date.now() - session.began;
  if (session.recorder.state !== "inactive") session.recorder.stop();
  if (session.recognition) {
    try {
      cancelled ? session.recognition.abort() : session.recognition.stop();
    } catch (e) {
    }
  }
  if (cancelled || elapsed < 180) {
    releaseStream(session);
    return;
  }
  if (session.recognition) announce("\u6B63\u5728\u8F6C\u5199\u2026", 2300);
  const [blob] = await Promise.all([Promise.race([session.audioReady, new Promise((resolve) => setTimeout(() => resolve(null), 3e3))]), session.recognition ? Promise.race([session.transcriptionEnd, new Promise((resolve) => setTimeout(resolve, 1900))]) : Promise.resolve()]);
  releaseStream(session);
  const text = session.transcript || "";
  let audio = "";
  if ((session.keep || !text) && (blob == null ? void 0 : blob.size)) {
    try {
      audio = await blobData(blob);
    } catch (e) {
    }
  }
  if (!text && !audio) {
    announce("\u6CA1\u6709\u5F55\u5230\u53EF\u7528\u5185\u5BB9\uFF0C\u8BF7\u518D\u8BD5\u4E00\u6B21\u3002");
    return;
  }
  const entry = { id: uid(), text, audio, duration: Math.max(1, Math.round(elapsed / 1e3)) };
  checkpoint(session.page);
  session.page.entries.push(entry);
  if (session.page === pageData() || session.upperKey === pageKey(book, dateOffset - 1) && !$("upper-page").hidden) {
    if (session.upperKey) updateUpper();
    else renderEntries(false, audio ? entry.id : null);
    announce(text ? audio ? "\u8BED\u97F3\u548C\u6587\u5B57\u5DF2\u653E\u4E0A\u7EB8\u5F20\u3002" : "\u6587\u5B57\u5DF2\u5199\u5230\u7EB8\u4E0A\u3002" : "\u8F6C\u5199\u672A\u8FD4\u56DE\u6587\u5B57\uFF0C\u5DF2\u4FDD\u7559\u5F55\u97F3\uFF0C\u53EF\u8865\u5199\u3002", 5e3);
  }
}
function holdMic(pointer, y) {
  if (press) return;
  stopPlaying();
  $("voice-help").hidden = true;
  let page = pageData();
  let upperKey;
  if (recordOnUpper && !$("upper-page").hidden) {
    upperKey = pageKey(book, dateOffset - 1);
    page = notebook.get(upperKey) || { objects: [], entries: [], style: "\u7EC6\u817B" };
    notebook.set(upperKey, page);
  }
  const session = { pointer, y, page, upperKey, keep: false };
  press = session;
  session.timer = setTimeout(() => beginRecording(session), 230);
}
function updateGesture(event) {
  if ((press == null ? void 0 : press.pointer) !== event.pointerId) return;
  press.keep = press.y - event.clientY >= 45;
  $("mic").dataset.keep = String(press.keep && press.long);
  if (press.recorder) $("gesture").textContent = press.keep ? "\u677E\u624B\uFF0C\u4FDD\u7559\u8BED\u97F3\u548C\u6587\u5B57" : "\u4E0A\u6ED1\u4FDD\u7559\u8BED\u97F3";
}
$("mic").onpointerdown = (event) => {
  if (event.button !== 0) return;
  event.preventDefault();
  holdMic(event.pointerId, event.clientY);
  $("mic").setPointerCapture(event.pointerId);
};
$("mic").onpointermove = updateGesture;
$("mic").onpointerup = (event) => {
  if ((press == null ? void 0 : press.pointer) !== event.pointerId) return;
  updateGesture(event);
  finishRecording(press);
};
$("mic").onlostpointercapture = () => {
  if (press) finishRecording(press, true);
};
$("mic").oncontextmenu = (event) => event.preventDefault();
$("mic").onkeydown = (event) => {
  if (event.code !== "Space") return;
  event.preventDefault();
  if (!event.repeat) holdMic("keyboard", 0);
};
$("mic").onkeyup = (event) => {
  if (event.code !== "Space" || (press == null ? void 0 : press.pointer) !== "keyboard") return;
  event.preventDefault();
  press.keep = event.shiftKey;
  finishRecording(press);
};
$("demo").onclick = () => {
  $("voice-help").hidden = true;
  const demo = { id: uid(), demo: true, text: "\u4ECA\u5929\u4E5F\u592A\u51B7\u4E86\uFF0C\u7B49\u4F1A\u8981\u53BB\u5403\u7897\u725B\u8089\u9762\u3002", duration: 5 };
  checkpoint();
  pageData().entries.push(demo);
  renderEntries(false, demo.id);
};
showPage();
