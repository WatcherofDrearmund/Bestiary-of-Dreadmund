"use strict";
const entries = {
  goblins: {
    title: "Гоблины", image: "bestiary/goblins.webp", meta: "90–130 см · Уровень 3: низкая опасность (одиночка) · Уровень 4: средняя опасность (группа)",
    sections: [
      ["Происхождение", "Гоблины — дальние родственники орков. В эпоху Древних произошло событие, получившее название «Зов Крови»: все оркарны — орки, гоблины, хобгоблины и другие родственные им народы — впали в безумие. Во время Зова Крови орки начали истреблять гоблинов. Спасаясь от уничтожения, те бежали в подземные пещеры, где со временем деградировали и приобрели свой нынешний облик."],
      ["Среда обитания", "Невысокие существа, обитающие в тёмных подземных пещерах. Они держатся большими группами и редко выходят на солнечный свет: их кожа получает ожоги от солнца."],
      ["Внешность", "Худощавое, жилистое тело, короткие заострённые уши и хищные зелёные глаза. Лицо круглое, с дыхательными отверстиями вместо выступающего носа. Зубы острые и кривые, пальцы оканчиваются когтями. Цвет кожи варьируется от салатового до изумрудного."],
      ["Рацион и повадки", "Предпочитают мясо и грибы. Кровожадны и, в отличие от орков, никогда не берут пленников. Среди гоблинов распространён шаманизм."],
      ["Вооружение и опасность", "Предпочитают луки и примитивную броню. Одиночная особь представляет низкую опасность, но большая группа — среднюю."]
    ]
  },
  kobolds: {
    title: "Кобольды", image: "bestiary/kobolds.webp", meta: "70–100 см · Уровень 2: малая опасность",
    sections: [
      ["Среда обитания", "Живут стаями в пещерах, ещё глубже, чем гоблины. Уступают гоблинам в интеллекте. При выходе на солнечный свет кобольды каменеют."],
      ["Происхождение", "Давным-давно кобольды были питомцами Древних. Когда их хозяева были низвергнуты ангелами и демонами в Йехримм, кобольды стали служить огненным драконам и испили драконьей крови, которая преобразила их облик."],
      ["Внешность", "Тёмно-красные существа с вытянутой мордой, небольшими рожками, хвостом, острыми зубами и когтями. Тело покрыто мелкой чешуёй. Могут передвигаться на двух ногах, но предпочитают использовать все четыре конечности."],
      ["Повадки и вооружение", "Характер хаотичный и непредсказуемый. Охотятся стаями, используют камни и пращи. Получив достаточно сильный удар, могут обратиться в бегство. Степень опасности малая."]
    ]
  },
  vargs: {
    title: "Варги", image: "bestiary/vargs.webp", meta: "160–190 см · Уровни 4–5: средняя — высокая опасность (зависит от возраста)",
    sections: [
      ["Происхождение", "Варги — потомки Фенрира, первого волка. Кровожадные монстры, которых орки обычно используют как ездовых зверей."],
      ["Внешность", "Размеры варгов варьируются от 160 до 190 см. Мех бывает чёрным, коричневым, серым, белым или тёмно-синим. Глаза обычно жёлтые, реже багровые. Варги — саблезубые хищники, обладающие мощными удлинёнными клыками и острыми когтями на лапах."],
      ["Язык и разум", "Варги обладают собственным языком, который понимают только они. Могут понимать орочий и всеобщий языки, но не способны отвечать на них."],
      ["Характер и приручение", "Характер варгов хаотичный. Приручить их могут только очень злые и сильные существа."],
      ["Опасность", "Степень опасности варьируется от средней (уровень 4) до высокой (уровень 5) в зависимости от возраста варга."]
    ]
  },
  orcs: {
    title: "Орки", image: "bestiary/orcs.webp", meta: "До 210 см · Уровни 4–5: средняя — высокая опасность",
    sections: [
      ["Происхождение", "Орки — высокие кровожадные существа из вида оркарнов, самая многочисленная из полуразумных и, возможно, разумных рас Дредмунда. Смотрящий создал их последними из разумных рас, но они не захотели жить мирно и начали воевать с другими расами. После Зова Крови их войны и вражда усилились."],
      ["Среда обитания", "Орки обычно живут под землёй, но, в отличие от гоблинов, не имеют слабости к солнечному свету."],
      ["Внешность", "Орки достигают роста 210 см. Кожа бывает светло-коричневой, коричневой, тёмно-коричневой, тёмно-серой и тёмно-зелёной. Имеют выраженные клыки на нижней челюсти и заострённые уши. Глаза обычно сероватых оттенков; у шаманов встречаются насыщенно-красные глаза. Орки могут наносить боевую раскраску на лицо."],
      ["Характер и общество", "Орки злобны и кровожадны. Они обладают собственным языком, знают всеобщий язык и имеют подобие дипломатии. Часто воюют как между собой, так и с другими расами. Мужчины составляют треть населения, остальные две трети — орчихи. Они не менее кровожадны, но чаще остаются в пещерах."],
      ["Кузнечное ремесло и геральдика", "В отличие от гоблинов и кобольдов, орки умеют ковать оружие и броню среднего качества. У них есть собственная геральдика, хотя она непонятна и зачастую внутренне противоречива."],
      ["Крепости", "Известны три орочьи крепости: Даркхолд, Вирмхолд и Закришар."],
      ["Родственные расы", "Именно от орков произошли полуорки, но это уже другая история."],
      ["Опасность", "От средней (уровень 4) до высокой (уровень 5)."]
    ]
  },
  trolls: {
    title: "Тролли", image: "bestiary/trolls.webp", meta: "Уровень 5: высокая опасность",
    sections: [
      ["Происхождение", "Тролли — огромные монстры, состоящие в родстве с гоблинами и орками. Троллей иногда используют в качестве боевых зверей."],
      ["Внешность", "Массивные, обычно пузатые существа с горбатой спиной, длинными мощными руками, очень широкой мордой, острыми клыками и небольшими заострёнными ушами. Носят грубые набедренные повязки, иногда доспехи."],
      ["Разновидности", "Холмистые тролли имеют серо-зелёную кожу, горные — светло-серую кожу и мех, а пещерные — серую кожу."],
      ["Среда обитания и повадки", "Под солнечным светом тролли превращаются в камень. На поверхность выходят ночью или в дождливую погоду. Любят устраивать засады у мостов."],
      ["Интеллект и размножение", "Интеллект троллей ниже, чем у гоблинов и орков. Некоторые особи способны говорить на очень ломаном всеобщем языке, например: «Моя ни давать тибя пройти чирез мост! Моя моставой тролль!» Однако это редкость. Тролли редко размножаются."],
      ["Вооружение и опасность", "Используют выкорчеванные деревья, камни и оружие, выданное орками. Представляют высокую опасность (уровень 5)."]
    ]
  }
};
const cards = [...document.querySelectorAll("[data-creature]")];
const search = document.querySelector("#search");
const filters = [...document.querySelectorAll("[data-filter]")];
let filter = "all";
function update() {
  const q = search.value.trim().toLocaleLowerCase("ru");
  let count = 0;
  cards.forEach(card => {
    const visible = (!q || card.dataset.search.includes(q)) && (filter === "all" || card.dataset.risk.split(" ").includes(filter));
    card.hidden = !visible; if (visible) count++;
  });
  document.querySelector("#result-count").textContent = count + " " + (count % 100 >= 11 && count % 100 <= 14 ? "видов" : count % 10 === 1 ? "вид" : count % 10 >= 2 && count % 10 <= 4 ? "вида" : "видов");
  document.querySelector("#empty").hidden = count !== 0;
}
function setFilter(value) {
  filter = value;
  filters.forEach(button => { const selected = button.dataset.filter === value; button.classList.toggle("active",selected); button.setAttribute("aria-pressed",String(selected)); });
  update();
}
search.addEventListener("input", update);
filters.forEach(button => button.addEventListener("click", () => setFilter(button.dataset.filter)));
document.querySelector("#reset").addEventListener("click", () => {search.value = "";setFilter("all");search.focus();});
const dialog = document.querySelector("#reader");
const readerTitle = document.querySelector("#reader-title");
const readerImage = document.querySelector("#reader-image");
const readerMeta = document.querySelector("#reader-meta");
const readerBody = document.querySelector("#reader-body");
let trigger = null;
function openEntry(id, source) {
  const entry = entries[id]; if (!entry) return;
  if (source) trigger = source;
  readerTitle.textContent = entry.title;
  readerImage.src = entry.image; readerImage.alt = "Иллюстрированная страница: " + entry.title;
  document.querySelector("#open-image").href = entry.image;
  readerMeta.textContent = entry.meta;
  readerBody.replaceChildren();
  entry.sections.forEach(([heading,body]) => {
    const h = document.createElement("h3"); h.textContent = heading;
    const p = document.createElement("p"); p.textContent = body; readerBody.append(h,p);
  });
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0; document.body.style.overflow = "hidden";
  document.querySelector("#close-reader").focus();
}
document.querySelectorAll("[data-open]").forEach(link => link.addEventListener("click", e => {
  e.preventDefault(); const id = link.dataset.open;
  if (location.hash !== "#" + id) history.pushState(null,"","#"+id);
  openEntry(id,link);
}));
document.querySelector("#close-reader").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", e => { if (e.target === dialog) { const r = dialog.getBoundingClientRect(); if(e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close(); } });
dialog.addEventListener("close", () => {
  document.body.style.overflow = "";
  if (entries[location.hash.slice(1)]) history.replaceState(null,"","#catalog");
  if (trigger) trigger.focus({preventScroll:true});
  trigger = null;
});
function syncHash() { const id = location.hash.slice(1); if (entries[id]) openEntry(id); else if (dialog.open) dialog.close(); }
window.addEventListener("popstate", syncHash);
window.addEventListener("hashchange",syncHash);
syncHash();
