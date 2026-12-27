// MENU DATA. Each dish: [English name, Nepali name, price or variants, English text, Nepali text]
const set = (p) => ({ Veg: p[0], Egg: p[1], Buff: p[2], Chili: p[3], Mix: p[4] });
const menu = [
 ["Newari Specials","नेवारी विशेष",[
  ["Fokso Fry","फोक्सो फ्राई",195,"Fried buffalo lung.","तारेको फोक्सो।"],
  ["Sapu Michha","सापु म्हिचा",195,"Leaf tripe filled with bone marrow.","मासी भरेको भुँडी।"],
  ["Mae","मे",195,"Sliced, fried buffalo tongue.","तारेको जिब्रो।"],
  ["Khago","खागो",195,"A traditional Newa preparation.","परम्परागत नेवारी परिकार।"],
  ["Bhuton","भुटन",185,"Crisp fried mixed innards.","भुटेको भुटन।"]]],
 ["Snacks","खाजा",[
  ["Chatamari","चतामरी",set([100,140,170,190,190]),"Thin rice flour crepe.","चामलको पिठोको रोटी।"],
  // Edit momo prices here
  ["Steamed Momo","स्टिम मम",{Chicken:180,Buff:150},"Freshly steamed dumplings.","ताजा बाफमा पकाएको मम।"],
  ["Jhol Momo","झोल मम",{Chicken:200,Buff:180},"Momo served in spiced broth.","झोलसहितको मम।"]]],
 ["Traditional Sets","परम्परागत सेट",[
  ["Samay Baji","समय बजी",{Veg:275,Buff:305,Chicken:335},"Beaten rice platter with traditional sides.","चिउरासहितको परम्परागत सेट।"],
  // PLACEHOLDER PRICES for Thakali: confirm with the restaurant
  ["Thakali Khana Set","थकाली खाना सेट",{Chicken:550,Buff:500,Veg:400},"A traditional Thakali meal served in a metal thali.","धातुको थालीमा परम्परागत थकाली खाना।"]]],
 ["Choila","छोइला",[
  ["Haku Choila","हाकु छोइला",195,"Roasted, diced and marinated buffalo.","पोलेको राँगाको मासु।"],
  ["Chicken Choila","चिकेन छोइला",235,"Spiced grilled chicken.","मसलेदार पोलेको कुखुरा।"]]],
 ["Traditional Dishes","परम्परागत परिकार",[
  ["Baji","बजी",80,"Beaten rice.","चिउरा।"],
  ["Alu Tama","आलु तामा",80,"Potato and bamboo shoot curry.","आलु र तामाको तरकारी।"],
  ["Nhāpyu","न्ह्यपु",195,"Boiled, sliced and fried brain.","तारेको गिदी।"]]],
 ["Sukuti","सुकुटी",[
  ["Buff Sukuti","बफ सुकुटी",{Fry:195,Sandeko:210},"Dried buffalo meat, fried or tossed with onion and chilli.","राँगाको सुकुटी, तारेको वा साँधेको।"],
  ["Chicken Sukuti","चिकेन सुकुटी",{Fry:235,Sandeko:250},"Dried chicken, fried or tossed with onion and chilli.","कुखुराको सुकुटी, तारेको वा साँधेको।"]]],
 ["Dessert","मिठाई",[["Jujju Dhau (Dahi)","जुजु धौ (दही)",100,"Creamy sweet curd.","गुलियो बाक्लो दही।"],
  ["Jerry (Jalebi)","जेरी",50,"Crisp golden swirls soaked in syrup.","चास्नीमा डुबाएको कुरकुरे जेरी।"]]],
 ["Special","विशेष",[["Special Local Aila","स्पेशल लोकल ऐला",100,"Traditional Newa spirit.","परम्परागत नेवारी ऐला।"]]]
];

// Photo for each dish: local files, momo photos live in images/momos
const pictures = {
 "Mae": "images/mae.webp",
 "Khago": "images/khago.jpg",
 "Bhuton": "images/bhutton.jpg",
 "Chatamari": "images/chatamari.webp",
 "Samay Baji": "images/samay-baji.jpg",
 "Baji": "images/baji.webp",
 "Haku Choila": "https://commons.wikimedia.org/wiki/Special:FilePath/Chhwela.jpg?width=600",
 "Chicken Choila": "images/chicken_choila.webp",
 "Alu Tama": "images/aalu_tama.jpg",
 "Nhāpyu": "images/nhyapu.jpg",
 "Jujju Dhau (Dahi)": "images/jujudhau.webp",
 "Special Local Aila": "images/special_aila.jpg",
 "Chicken Choila": "images/chicken_choila.webp",
 "Jhol Momo": "images/momos/jhol_momo.jpg",
 "Steamed Momo": "images/momos/buff_momo.jpg",
 "Thakali Khana Set": "https://commons.wikimedia.org/wiki/Special:FilePath/Thakali_Khana.jpg?width=600",
 "Jerry (Jalebi)": "images/jerry.webp",
 // Restored dishes
 "Fokso Fry": "images/fokso_fry.jpg",
 "Sapu Michha": "images/sapu_micha.webp",
 "Buff Sukuti": "images/buff_sukuti.webp",
 "Chicken Sukuti": "images/chicken_sukuti.webp"
};
// If a photo is not found, try the same name with other endings before giving up
const endings = [".jpg", ".avif", ".jpeg", ".webp", ".png", ".JPG", ".JPEG", ".jfif", ".jpg.jpg"];
function retry(img) {
  const path = img.getAttribute("src");
  if (!path.startsWith("images/")) return img.remove();
  img.dataset.base ??= path.slice(0, path.lastIndexOf("."));
  const next = Number(img.dataset.next || 0);
  if (next === endings.length) { console.warn("Photo not found: " + img.dataset.base); return img.remove(); }
  img.dataset.next = next + 1;
  img.src = img.dataset.base + endings[next];
}
const slug = n => n.toLowerCase().replace(/[^a-z]+/g, "-").replace(/-$/, "");
const words = (en, ne) => `<span class="words" data-en="${en}" data-ne="${ne}"></span>`;
const photo = (en, ne) => `<div class="photo">${words(en, ne)}<img src="${pictures[en]}" alt="${en}" loading="lazy" onerror="retry(this)"></div>`;
const all = menu.flatMap(c => c[2]);
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);

function card([en, ne, price, textEn, textNe], i, seasonal) {
  const variants = price && typeof price === "object" ? Object.entries(price) : [];
  return `<article class="dish reveal" style="--delay:${(i % 2) * 120}ms">${photo(en, ne)}
    <h3>${words(en, ne)}</h3><p>${words(textEn, textNe)}</p>
    ${seasonal ? `<span class="season">${words("Seasonal", "मौसमी")}</span>` : ""}
    ${variants.length ? `<div class="variants">${variants.map(([v, p], n) => `<button type="button" aria-pressed="${!n}" data-price="${p}">${v}</button>`).join("")}</div>` : ""}
    <strong class="price">${price ? "NPR " + (variants.length ? variants[0][1] : price) : words("Price to be added", "मूल्य थपिनेछ")}</strong></article>`;
}

menu.forEach(([en, ne, dishes]) => {
  $("#nav").insertAdjacentHTML("beforeend", `<a href="#${slug(en)}">${words(en, ne)}</a>`);
  $("#menu").insertAdjacentHTML("beforeend", `<section class="category" id="${slug(en)}"><h2>${words(en, ne)}</h2>
    <div class="grid">${dishes.map((d, i) => card(d, i, en === "Seasonal")).join("")}</div></section>`);
});
$("#showcase").innerHTML = ["Samay Baji", "Chatamari", "Chicken Choila", "Jujju Dhau (Dahi)"].map(name => {
  const [en, ne] = all.find(d => d[0] === name);
  return `<article class="slide">${photo(en, ne)}<h3>${words(en, ne)}</h3></article>`;
}).join("");

// Language switch: fade out, change the words, fade in
let lang = "en";
const write = () => { $$("[data-en]").forEach(el => el.textContent = el.dataset[lang]); document.documentElement.lang = lang; };
write();
$("#lang").onclick = () => {
  document.body.classList.add("switching");
  setTimeout(() => {
    lang = lang === "en" ? "ne" : "en";
    write();
    $("#lang").textContent = lang === "en" ? "नेपाली" : "English";
    document.body.classList.remove("switching");
    update();
  }, 250);
};

// Variant buttons update the price
$("#menu").onclick = e => {
  const button = e.target.closest("button");
  if (!button) return;
  const dish = button.closest(".dish"), price = dish.querySelector(".price");
  dish.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b === button));
  price.textContent = "NPR " + button.dataset.price;
  price.classList.remove("changed"); void price.offsetWidth; price.classList.add("changed");
};

// Reveal cards as they scroll into view
const reveal = new IntersectionObserver(list => list.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("show"); reveal.unobserve(e.target); }
}));
$$(".reveal").forEach(el => reveal.observe(el));

// Move the underline to the category on screen
let active = null;
function update() {
  const sections = [...$$(".category")].filter(s => !s.hidden);
  if (!sections.length) return;
  let now = sections.filter(s => s.getBoundingClientRect().top < 140).pop() || sections[0];
  if (innerHeight + scrollY >= document.body.scrollHeight - 5) now = sections.at(-1);
  const link = $(`#nav a[href="#${now.id}"]`);
  $$("#nav a").forEach(a => a.classList.toggle("active", a === link));
  $("#bar").style.width = link.offsetWidth + "px";
  $("#bar").style.transform = `translateX(${link.offsetLeft}px)`;
  if (link !== active) $("#nav").scrollTo({ left: link.offsetLeft - 30, behavior: "smooth" });
  active = link;
}
addEventListener("scroll", update, { passive: true });
addEventListener("resize", update);
document.fonts.ready.then(update);

// Highlight the featured slide in the middle
const focus = new IntersectionObserver(list => list.forEach(e =>
  e.target.classList.toggle("current", e.intersectionRatio > .7)), { root: $("#showcase"), threshold: .7 });
$$(".slide").forEach(s => focus.observe(s));

// Search: matches English or Nepali names and descriptions
const search = $("#search");
function filter() {
  const term = search.value.trim().toLowerCase();
  $$(".category").forEach(section => {
    section.querySelectorAll(".dish").forEach(dish => {
      const text = [...dish.querySelectorAll("h3 .words, p .words")].map(w => w.dataset.en + " " + w.dataset.ne).join(" ");
      dish.hidden = !text.toLowerCase().includes(term);
    });
    section.hidden = !section.querySelector(".dish:not([hidden])");
    $(`#nav a[href="#${section.id}"]`).hidden = section.hidden;
  });
  $("#empty").hidden = !!$(".category:not([hidden])");
  update();
}
search.addEventListener("input", filter);