/* ================= CORE STATS ================= */

let money = 0;
let perSecond = 0;
let perClick = 1;
let prestigeMultiplier = 1;

let allTimeCats = 0;
let runCats = 0;
let totalPrestiges = 0;
let totalBuildings = 0;

/* ================= DOM ================= */

const moneyEl = document.getElementById("money");
const perSecondEl = document.getElementById("perSecond");
const cat = document.getElementById("cat");
const shopDiv = document.getElementById("shop");
const prestigeBtn = document.getElementById("prestigeBtn");

/* ================= NUMBER FORMAT ================= */

function format(num) {
  if (num >= 1e15) return (num / 1e15).toFixed(2) + "Qa";
  if (num >= 1e12) return (num / 1e12).toFixed(2) + "T";
  if (num >= 1e9) return (num / 1e9).toFixed(2) + "B";
  if (num >= 1e6) return (num / 1e6).toFixed(2) + "M";
  if (num >= 1e3) return (num / 1e3).toFixed(2) + "K";
  return Math.floor(num);
}

/* ================= MIXED BALANCED SHOP SYSTEM ================= */

const upgrades = [];

const upgradeData = [
  { name: "Farm", type: "idle", power: 0.5 },
  { name: "Factory", type: "idle", power: 2 },
  { name: "Facility", type: "click", power: 1 },
  { name: "Cat Shelter", type: "idle", power: 10 },
  { name: "New Dimensions", type: "click", power: 5 },
  { name: "Portals", type: "idle", power: 60 },
  { name: "Cat Fuse", type: "click", power: 25 },
  { name: "Soggy Cat Cloner", type: "idle", power: 400 },
  { name: "Soggy Cat Empire", type: "click", power: 150 },
  { name: "Black Holes", type: "idle", power: 3000 },
  { name: "Dark Matter Enfusers", type: "click", power: 800 },
  { name: "Sun God Empire", type: "idle", power: 25000 },
  { name: "Soggy Cat Island", type: "click", power: 4000 },
  { name: "Soggy Cat Black Hole Cloner Enfuser", type: "idle", power: 200000 },
  { name: "Soggy Cat Black Hole Empire Enfuser Duplicates ∞", type: "click", power: 25000 }
];

for (let i = 0; i < upgradeData.length; i++) {

  let baseCost = 20 * Math.pow(7, i);

  upgrades.push({
    name: upgradeData[i].name,
    type: upgradeData[i].type,
    basePower: upgradeData[i].power,
    baseCost: baseCost,
    cost: baseCost,
    owned: 0
  });
}

/* ================= RENDER SHOP ================= */

function renderShop() {
  shopDiv.innerHTML = "";

  upgrades.forEach((u, i) => {

    const div = document.createElement("div");
    div.className = "upgrade";

    let powerText =
      u.type === "idle"
        ? `+${format(u.basePower)} /s each`
        : `+${format(u.basePower)} per click each`;

    div.innerHTML = `
      <strong>${u.name}</strong><br>
      ${powerText}<br>
      Cost: ${format(u.cost)}<br>
      Owned: ${u.owned}
    `;

    div.onclick = () => buyUpgrade(i);
    shopDiv.appendChild(div);
  });
}

/* ================= BUY UPGRADE ================= */

function buyUpgrade(i) {

  let u = upgrades[i];

  if (money >= u.cost) {

    money -= u.cost;
    u.owned++;

    if (u.type === "idle") {
      perSecond += u.basePower;
    }

    if (u.type === "click") {
      perClick += u.basePower;
    }

    u.cost = Math.floor(u.baseCost * Math.pow(1.15, u.owned));

    totalBuildings++;

    update();
    renderShop();
  }
}

/* ================= CLICK SYSTEM ================= */

cat.onclick = () => {

  let gain = (perClick + perSecond * 0.03) * prestigeMultiplier;

  money += gain;
  runCats += gain;
  allTimeCats += gain;

  showFloat(gain);
  update();
};

function showFloat(amount) {

  const div = document.createElement("div");
  div.className = "floatText";
  div.textContent = "+" + format(amount);

  div.style.left = (45 + Math.random() * 10) + "%";
  div.style.top = "45%";

  document.querySelector(".clickArea").appendChild(div);

  setTimeout(() => div.remove(), 1000);
}

/* ================= AUTO INCOME ================= */

setInterval(() => {

  let gain = perSecond * prestigeMultiplier;

  money += gain;
  runCats += gain;
  allTimeCats += gain;

  update();

}, 1000);

/* ================= PRESTIGE SYSTEM ================= */

prestigeBtn.onclick = () => {

  if (money >= 1000000) {

    prestigeMultiplier += 0.25 + (runCats / 1e9);

    money = 0;
    runCats = 0;
    perSecond = 0;
    perClick = 1;

    upgrades.forEach(u => {
      u.owned = 0;
      u.cost = u.baseCost;
    });

    totalPrestiges++;

    renderShop();
    update();
  }
};

/* ================= TAB SYSTEM ================= */

document.querySelectorAll(".bottomNav button").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
  };
});

/* ================= UPDATE ================= */

function update() {
  moneyEl.textContent = format(money) + " Cats";
  perSecondEl.textContent =
    format(perSecond * prestigeMultiplier) + " per second";
}

renderShop();
update();
