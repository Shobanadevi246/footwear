// ===== 0. Menu and footer: written once, used on every page =====
document.getElementById("header").outerHTML = `
  <header>
    <a href="index.html" class="logo"><img src="logo-shield.png" alt=""><span>LAX360<b>.</b></span><br><h6>Royal Footwear</h6></a>
    <nav id="menu">
      <a href="index.html">Home</a>
      <a href="shop.html">Shop</a>
      <a href="collections.html">Collections</a>
      <a href="new-in.html">New In</a>
      <a href="about.html">About</a>
      <a href="contact.html">Contact Us</a>
    </nav>
    <div class="tools">
      <a href="shop.html#search" id="searchIcon" aria-label="Search"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></a>
      <button id="menuButton" aria-label="Menu">&#9776;</button>
    </div>
  </header>`;

document.getElementById("footer").outerHTML = `
  <footer>
    <div class="foot">
      <div><h3>LAX360.</h3><p>Style, comfort and performance for your everyday moves.</p><p>comfort and performance for your everyday moves</p></div>
      <div><h4>Pages</h4><a href="index.html">Home</a><a href="shop.html">Shop</a><a href="collections.html">Collections</a></div>
      <div><h4>More</h4><a href="new-in.html">New In</a><a href="about.html">About Us</a></div>
      <div><h4>Contact</h4><p>lax360@gmail.com</p><p>123 Fashion Street, Style City</p></div>
    </div>
    <p class="copy">&copy; 2026 LAX360. All rights reserved.</p>
  </footer>`;

// Search icon: on the shop page jump to the search box
document.getElementById("searchIcon").addEventListener("click", function (e) {
  const box = document.getElementById("search");
  if (box) { e.preventDefault(); box.focus(); box.scrollIntoView({ block: "center" }); }
});
if (location.hash === "#search" && document.getElementById("search")) document.getElementById("search").focus();

// Highlight the current page in the menu
const pageName = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll("#menu a").forEach(function (link) {
  if (link.getAttribute("href") === pageName) link.classList.add("current");
});

// ===== 1. Photos (to use your own, write a file name like "shoe1.jpg") =====
function photo(id) {
  return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=900&q=80";
}

// ===== 2. Data: change names and photos here =====
const featured = [
  { name: "Green Racer", image: photo("1606107557195-0e29a4b5b4aa") },
  { name: "Red Runner",  image: photo("1542291026-7eec264c27ff") },
  { name: "White Court", image: photo("1600269452121-4f2416e55c28") }
];

const collections = [
  { name: "Lifestyle Sneakers", image: photo("1549298916-b41d501d3772") },
  { name: "Running Shoes",      image: photo("1560769629-975ec94e6a86") },
  { name: "Street Sneakers",    image: photo("1595950653106-6c9ebd614d3a") },
  { name: "Casual Shoes",       image: photo("1525966222134-fcfa99b8ae77") }
];

const products = [
  { name: "Court Classic", tag: "best",    image: photo("1600185365483-26d7a4cc7519") },
  { name: "Night Black",   tag: "new",     image: photo("1543508282-6319a3e2621f") },
  { name: "Cloud White",   tag: "best",    image: photo("1608231387042-66d1773070a5") },
  { name: "Retro Brown",   tag: "limited", image: photo("1549298916-b41d501d3772") },
  { name: "Green Racer",   tag: "new",     image: photo("1606107557195-0e29a4b5b4aa") },
  { name: "Red Runner",    tag: "new",     image: photo("1542291026-7eec264c27ff") },
  { name: "White Court",   tag: "limited", image: photo("1600269452121-4f2416e55c28") },
  { name: "Maroon Casual", tag: "new",     image: photo("1525966222134-fcfa99b8ae77") }
];

// Put photos into every <img data-photo="...">
document.querySelectorAll("img[data-photo]").forEach(function (img) {
  img.src = photo(img.dataset.photo);
});
document.querySelectorAll("#dropImage").forEach(function (img) {
  img.src = photo("1595950653106-6c9ebd614d3a");
});

// ===== 3. Banner slider =====
if (document.getElementById("heroImage")) {
  const heroImage = document.getElementById("heroImage");
  const thumbs = document.getElementById("thumbs");
  let current = 0;

  function showHero(number) {
    current = number;
    heroImage.src = featured[number].image;
    document.getElementById("heroName").textContent = featured[number].name;
    document.querySelectorAll(".thumb").forEach(function (t, i) {
      t.classList.toggle("active", i === number);
    });
  }

  featured.forEach(function (shoe, i) {
    const button = document.createElement("button");
    button.className = "thumb";
    button.innerHTML = `<img src="${shoe.image}" alt="${shoe.name}">`;
    button.onclick = function () { showHero(i); };
    thumbs.appendChild(button);
  });

  showHero(0);
  setInterval(function () { showHero((current + 1) % featured.length); }, 4000);
}

// ===== 4. 3D tilt: the box turns towards the mouse =====
function addTilt(box) {
  box.addEventListener("mousemove", function (e) {
    const area = box.getBoundingClientRect();
    const x = (e.clientX - area.left) / area.width - 0.5;
    const y = (e.clientY - area.top) / area.height - 0.5;
    box.style.transform = `perspective(900px) rotateY(${x * 18}deg) rotateX(${-y * 18}deg)`;
  });
  box.addEventListener("mouseleave", function () { box.style.transform = ""; });
}

// ===== 5. Show collections and products =====
const collectionList = document.getElementById("collectionList");
if (collectionList) collectionList.innerHTML = collections.map(function (c) {
  return `<a href="shop.html" class="card tilt">
            <div class="photo"><img src="${c.image}" alt="${c.name}"></div>
            <h3>${c.name} &rarr;</h3>
          </a>`;
}).join("");

// Each card's shoe slides in when you scroll to it
const cardWatcher = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) entry.target.classList.add("in");
  });
});
document.querySelectorAll("#collectionList .card").forEach(function (card) { cardWatcher.observe(card); });

const activeFilter = document.querySelector(".filter.active");
let tag = activeFilter ? activeFilter.dataset.tag : "all";
const productList = document.getElementById("productList");
const search = document.getElementById("search");

function showProducts() {
  if (!productList) return; // this page has no products
  const list = productList;
  const word = search ? search.value.toLowerCase() : "";

  list.innerHTML = products.map(function (p, i) {
    if (tag !== "all" && p.tag !== tag) return "";
    if (!p.name.toLowerCase().includes(word)) return "";
    return `<div class="card tilt">
              <div class="photo"><img src="${p.image}" alt="${p.name}"></div>
              <h3>${p.name}</h3>
            </div>`;
  }).join("") || "<p>No shoes found.</p>";

  list.querySelectorAll(".tilt").forEach(addTilt);
  list.querySelectorAll(".card").forEach(function (card) { cardWatcher.observe(card); });
}

document.querySelectorAll(".filter").forEach(function (button) {
  button.onclick = function () {
    document.querySelector(".filter.active").classList.remove("active");
    button.classList.add("active");
    tag = button.dataset.tag;
    showProducts();
  };
});

if (search) search.oninput = showProducts;
showProducts();
document.querySelectorAll(".stage, .about-photo, .drop-photo, #collectionList .tilt").forEach(addTilt);

// ===== 6. Mobile menu =====
const menu = document.getElementById("menu");
document.getElementById("menuButton").onclick = function () { menu.classList.toggle("open"); };
menu.onclick = function () { menu.classList.remove("open"); };

// ===== 7. Scroll animation and number counting =====
const watcher = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("show");
    entry.target.querySelectorAll("[data-count]").forEach(countUp);
    watcher.unobserve(entry.target);
  });
}, { threshold: 0.1 });

document.querySelectorAll(".reveal").forEach(function (s) { watcher.observe(s); });

function countUp(element) {
  const target = Number(element.dataset.count);
  let number = 0;
  const timer = setInterval(function () {
    number = Math.min(number + Math.ceil(target / 50), target);
    element.textContent = number + "+";
    if (number === target) clearInterval(timer);
  }, 30);
}

// ===== 8. Shoe cursor (only for computers with a mouse) =====
const shoeIcon = `<svg viewBox="0 0 300 180"><path d="M30 120 L40 55 Q70 40 95 65 Q120 85 150 70 L205 105 Q275 110 275 140 L30 140 Z" fill="#4d7c2f" stroke="white" stroke-width="10"/><rect x="25" y="135" width="255" height="22" rx="11" fill="#141414"/><path d="M135 82 L120 105 M158 87 L143 112 M180 97 L167 118" stroke="white" stroke-width="9" stroke-linecap="round"/></svg>`;

if (matchMedia("(pointer: fine)").matches) {
  const cursor = document.createElement("div");
  cursor.id = "shoeCursor";
  cursor.innerHTML = shoeIcon;
  document.body.appendChild(cursor);
  document.body.classList.add("has-shoe");

  document.addEventListener("mousemove", function (e) {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
    cursor.classList.toggle("big", Boolean(e.target.closest("a, button")));
  });
}

// ===== 9. A shoe runs along the bottom while you scroll =====
const runner = document.createElement("div");
runner.id = "runner";
runner.innerHTML = shoeIcon;
document.body.appendChild(runner);

function moveRunner() {
  const max = document.documentElement.scrollHeight - innerHeight;
  const done = max > 0 ? scrollY / max : 0;           // 0 = top, 1 = bottom
  runner.style.left = done * (document.documentElement.clientWidth - 70) + "px";
  runner.style.rotate = Math.sin(scrollY / 40) * 12 + "deg"; // walking movement
}
addEventListener("scroll", moveRunner);
moveRunner();
