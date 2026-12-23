const reasons = document.querySelectorAll(".reason");

reasons.forEach((reason) => {
  reason.addEventListener("click", () => {
    reason.classList.toggle("open");
  });
});

const gardenPlots = document.querySelector(".garden-plots");
const gardenFlowerTypes = [
  ...Array(5).fill("stargazer"),
  ...Array(5).fill("lily-valley"),
  ...Array(5).fill("daisy"),
  ...Array(4).fill("rose"),
  ...Array(3).fill("tulip"),
  ...Array(3).fill("sunflower")
];
for (let i = gardenFlowerTypes.length - 1; i > 0; i -= 1) {
  const j = Math.floor(Math.random() * (i + 1));
  [gardenFlowerTypes[i], gardenFlowerTypes[j]] = [gardenFlowerTypes[j], gardenFlowerTypes[i]];
}
const flowerLabels = {
  stargazer: "Stargazer lily",
  "lily-valley": "lily of the valley",
  daisy: "daisy",
  rose: "rose",
  tulip: "tulip",
  sunflower: "sunflower"
};
const flowerArt = {
  stargazer: `<svg viewBox="0 0 100 130" aria-hidden="true"><path class="plant-stem" d="M50 118C52 94 51 77 50 55"/><path class="plant-leaf" d="M49 95C22 86 18 70 21 63c21 0 34 12 31 30Z"/><path class="plant-leaf" d="M52 108c27-12 34-27 29-34-22 3-33 17-29 34Z"/><path class="plant-leaf" d="M49 85c-21-17-20-30-14-35 18 7 24 18 14 35Z"/><g class="stargazer-petals"><ellipse cx="50" cy="29" rx="10" ry="24"/><ellipse cx="50" cy="29" rx="10" ry="24" transform="rotate(60 50 42)"/><ellipse cx="50" cy="29" rx="10" ry="24" transform="rotate(120 50 42)"/><ellipse cx="50" cy="29" rx="10" ry="24" transform="rotate(180 50 42)"/><ellipse cx="50" cy="29" rx="10" ry="24" transform="rotate(240 50 42)"/><ellipse cx="50" cy="29" rx="10" ry="24" transform="rotate(300 50 42)"/><circle cx="50" cy="42" r="7" class="stargazer-center"/><circle cx="47" cy="40" r="1.2" class="stargazer-speck"/><circle cx="53" cy="39" r="1.2" class="stargazer-speck"/><circle cx="50" cy="46" r="1.2" class="stargazer-speck"/><circle cx="44" cy="43" r="1.2" class="stargazer-speck"/><circle cx="56" cy="44" r="1.2" class="stargazer-speck"/></g></svg>`,
  "lily-valley": `<svg viewBox="0 0 100 130" aria-hidden="true"><path class="plant-leaf valley-leaf" d="M50 122C15 109 12 73 24 42c22 15 35 49 26 80Z"/><path class="plant-leaf valley-leaf" d="M51 122c3-39 24-71 46-78 1 34-11 66-46 78Z"/><path class="valley-stem" d="M52 122c1-42-10-72-26-91M50 122c6-42 8-67 8-95M51 122c15-34 27-50 39-61"/><g class="valley-bells"><path d="M25 33c-7 0-10 5-9 11l4 7c2 4 8 4 10 0l4-7c1-6-2-11-9-11Z"/><path d="M40 50c-7 0-10 5-9 11l4 7c2 4 8 4 10 0l4-7c1-6-2-11-9-11Z"/><path d="M57 34c-7 0-10 5-9 11l4 7c2 4 8 4 10 0l4-7c1-6-2-11-9-11Z"/><path d="M67 53c-7 0-10 5-9 11l4 7c2 4 8 4 10 0l4-7c1-6-2-11-9-11Z"/><path d="M82 48c-7 0-10 5-9 11l4 7c2 4 8 4 10 0l4-7c1-6-2-11-9-11Z"/></g></svg>`,
  daisy: `<svg viewBox="0 0 100 130" aria-hidden="true"><path class="plant-stem" d="M50 120V47"/><path class="plant-leaf" d="M49 95c-20-15-30-12-33-7 10 17 22 22 33 7ZM51 109c21-16 30-13 33-8-10 17-22 22-33 8Z"/><g class="daisy-petals"><ellipse cx="50" cy="31" rx="7" ry="19"/><ellipse cx="50" cy="31" rx="7" ry="19" transform="rotate(45 50 50)"/><ellipse cx="50" cy="31" rx="7" ry="19" transform="rotate(90 50 50)"/><ellipse cx="50" cy="31" rx="7" ry="19" transform="rotate(135 50 50)"/><ellipse cx="50" cy="31" rx="7" ry="19" transform="rotate(180 50 50)"/><ellipse cx="50" cy="31" rx="7" ry="19" transform="rotate(225 50 50)"/><ellipse cx="50" cy="31" rx="7" ry="19" transform="rotate(270 50 50)"/><ellipse cx="50" cy="31" rx="7" ry="19" transform="rotate(315 50 50)"/><circle cx="50" cy="50" r="10" class="daisy-center"/></g></svg>`,
  rose: `<svg viewBox="0 0 100 130" aria-hidden="true"><path class="plant-stem" d="M50 120c2-26-1-45 0-62"/><path class="plant-leaf" d="M49 96c-22-17-31-12-33-7 10 18 23 22 33 7ZM51 109c22-17 31-12 33-7-10 18-23 22-33 7Z"/><path class="rose-petal" d="M50 17c-19 0-28 15-25 30 2 13 13 23 25 23 13 0 25-10 26-24 2-17-9-29-26-29Zm0 14c9 0 14 6 13 13-1 8-7 13-14 13-7 0-13-6-13-13s5-13 14-13Z"/><path class="rose-core" d="M50 35c-7 0-11 4-11 9 0 5 5 8 11 8 6 0 11-4 11-9 0-5-5-8-11-8Z"/></svg>`,
  tulip: `<svg viewBox="0 0 100 130" aria-hidden="true"><path class="plant-stem" d="M50 121c2-31 0-52 0-70"/><path class="plant-leaf" d="M49 111C22 96 20 72 24 60c18 12 28 28 25 51ZM51 115c23-17 25-39 20-52-16 14-25 31-20 52Z"/><path class="tulip-head" d="M27 49c-2-14 3-25 11-31l12 15 12-16c9 7 14 18 11 32-2 15-12 23-23 23S29 64 27 49Z"/><path class="tulip-line" d="M50 31v32"/></svg>`,
  sunflower: `<svg viewBox="0 0 100 130" aria-hidden="true"><path class="plant-stem" d="M50 121V52"/><path class="plant-leaf" d="M49 98c-23-17-31-12-34-7 11 19 23 24 34 7ZM51 109c23-17 31-12 34-7-11 19-23 24-34 7Z"/><g class="sunflower-petals"><ellipse cx="50" cy="29" rx="6" ry="22"/><ellipse cx="50" cy="29" rx="6" ry="22" transform="rotate(30 50 50)"/><ellipse cx="50" cy="29" rx="6" ry="22" transform="rotate(60 50 50)"/><ellipse cx="50" cy="29" rx="6" ry="22" transform="rotate(90 50 50)"/><ellipse cx="50" cy="29" rx="6" ry="22" transform="rotate(120 50 50)"/><ellipse cx="50" cy="29" rx="6" ry="22" transform="rotate(150 50 50)"/><ellipse cx="50" cy="29" rx="6" ry="22" transform="rotate(180 50 50)"/><ellipse cx="50" cy="29" rx="6" ry="22" transform="rotate(210 50 50)"/><ellipse cx="50" cy="29" rx="6" ry="22" transform="rotate(240 50 50)"/><ellipse cx="50" cy="29" rx="6" ry="22" transform="rotate(270 50 50)"/><ellipse cx="50" cy="29" rx="6" ry="22" transform="rotate(300 50 50)"/><ellipse cx="50" cy="29" rx="6" ry="22" transform="rotate(330 50 50)"/><circle cx="50" cy="50" r="12" class="sunflower-center"/></g></svg>`
};
const flowerFragment = document.createDocumentFragment();
gardenFlowerTypes.forEach((flower) => {
  const button = document.createElement("button");
  button.className = "garden-flower";
  button.type = "button";
  button.dataset.flower = flower;
  button.setAttribute("aria-label", `Find ${flowerLabels[flower]}`);
  button.setAttribute("aria-pressed", "false");
  button.innerHTML = flowerArt[flower];
  button.style.setProperty("--plant-tilt", `${Math.round(Math.random() * 16 - 8)}deg`);
  button.style.setProperty("--plant-size", (0.86 + Math.random() * 0.2).toFixed(2));
  flowerFragment.append(button);
});
gardenPlots.append(flowerFragment);
const pots = document.querySelectorAll(".garden-flower");
const gameStatus = document.querySelector(".game-status");
const stargazerCount = document.querySelector(".stargazer-count");
const valleyCount = document.querySelector(".valley-count");
const bouquetMessage = document.querySelector(".bouquet-message");
const bouquetPopup = document.querySelector(".bouquet-popup");
const found = { stargazer: 0, "lily-valley": 0 };
let bouquetShown = false;

function showDialog(dialog, focusTarget) {
  dialog._returnFocus = document.activeElement;
  dialog.hidden = false;
  document.body.style.overflow = "hidden";
  requestAnimationFrame(() => focusTarget.focus());
}

function hideDialog(dialog) {
  dialog.hidden = true;
  document.body.style.overflow = "";
  dialog._returnFocus?.focus();
}

pots.forEach((pot) => {
  pot.addEventListener("click", () => {
    if (pot.getAttribute("aria-pressed") === "true") return;
    const flower = pot.dataset.flower;
    if (flower !== "stargazer" && flower !== "lily-valley") {
      gameStatus.textContent = `A lovely ${flowerLabels[flower]}. Keep looking for Stargazers and lilies of the valley. Progress: ${found.stargazer}/5 Stargazers and ${found["lily-valley"]}/5 lilies of the valley.`;
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        pot.animate([{ transform: "scale(1)" }, { transform: "scale(.9)" }, { transform: "scale(1)" }], { duration: 220 });
      }
      return;
    }

    pot.classList.add("found");
    pot.setAttribute("aria-pressed", "true");
    pot.setAttribute("aria-label", `Found ${flowerLabels[flower]}`);
    found[flower] += 1;
    stargazerCount.textContent = `${Math.min(found.stargazer, 5)}/5`;
    valleyCount.textContent = `${Math.min(found["lily-valley"], 5)}/5`;
    gameStatus.textContent = `Stargazer ${Math.min(found.stargazer, 5)}/5 · Lily of the valley ${Math.min(found["lily-valley"], 5)}/5`;
    burstAt(pot, flower === "stargazer" ? "\u2738" : "\u2740");

    if (!bouquetShown && found.stargazer >= 5 && found["lily-valley"] >= 5) {
      bouquetShown = true;
      gameStatus.textContent = "5 / 5 Stargazer lilies and 5 / 5 lily of the valley found — your garden is complete ♡";
      setTimeout(() => bouquetMessage.classList.add("show"), 550);
      setTimeout(() => {
        bouquetMessage.classList.remove("show");
        showDialog(bouquetPopup, bouquetPopup.querySelector(".bouquet-popup-close"));
      }, 2200);
    }
  });
});

document.querySelector(".bouquet-popup-close").addEventListener("click", () => hideDialog(bouquetPopup));
document.querySelector(".bouquet-popup-backdrop").addEventListener("click", () => hideDialog(bouquetPopup));

const meterButton = document.querySelector("#meterButton");
const meterFill = document.querySelector(".meter-fill");
const meterHeart = document.querySelector(".meter-heart");
const meterTrack = document.querySelector(".meter-track");
const meterResult = document.querySelector(".meter-result");
let meterLevel = 0;
const meterMessages = [
  "A little smile detected.",
  "This is becoming scientifically adorable.",
  "Warning: cuteness levels rising.",
  "The smile meter is asking for overtime.",
  "MAXIMUM EVANGIE EFFECT."
];

meterButton.addEventListener("click", () => {
  meterLevel = Math.min(100, meterLevel + 20);
  meterFill.style.width = `${meterLevel}%`;
  meterHeart.style.left = `calc(${meterLevel}% - 14px)`;
  meterTrack.setAttribute("aria-valuenow", meterLevel);
  meterResult.textContent = meterMessages[Math.ceil(meterLevel / 20) - 1];

  if (meterLevel === 100) {
    meterButton.textContent = "Effect confirmed!";
    burstAt(meterButton, "♡");
  }
});

const moodToggle = document.querySelector(".mood-toggle");
moodToggle.addEventListener("click", () => {
  const night = document.body.classList.toggle("night-garden");
  moodToggle.setAttribute("aria-pressed", String(night));
  moodToggle.textContent = night ? "☀ Day garden" : "☾ Night garden";
});

const mainBeautifulEpal = document.querySelector(".main-beautiful-epal");
const mainSomeoneElse = document.querySelector(".main-someone-else");
const mainEpalResult = document.querySelector(".main-epal-result");
const epalDialog = document.querySelector(".epal-dialog");
let mainSomeoneElseAttempts = 0;

mainBeautifulEpal.addEventListener("click", () => {
  mainBeautifulEpal.disabled = true;
  mainSomeoneElse.disabled = true;
  mainEpalResult.textContent = "";
  const kissTransition = document.querySelector(".kiss-transition");
  const particleArea = kissTransition.querySelector(".kiss-particles");
  kissTransition.hidden = false;

  ["💋", "♡", "♥", "✿", "♡", "💋", "♥", "✿", "♡", "💋", "♥", "✿"].forEach((symbol, index) => {
    const particle = document.createElement("span");
    particle.className = "kiss-particle";
    particle.textContent = symbol;
    particle.style.left = `${8 + Math.random() * 84}%`;
    particle.style.animationDelay = `${index * 0.11}s`;
    particle.style.animationDuration = `${2.15 + Math.random() * .8}s`;
    particleArea.appendChild(particle);
  });

  setTimeout(() => epalDialog.classList.add("closed"), 500);
  setTimeout(() => kissTransition.hidden = true, 2900);
});

mainSomeoneElse.addEventListener("mouseenter", () => {
  const area = mainSomeoneElse.parentElement;
  const evangieButton = mainBeautifulEpal;
  const areaWidth = area.clientWidth;
  const evangieRight = evangieButton.offsetLeft + evangieButton.offsetWidth;
  const movableWidth = mainSomeoneElse.offsetWidth;
  const gap = 18;
  const minLeft = evangieRight + gap;
  const maxLeft = Math.max(minLeft, areaWidth - movableWidth);

  let nextLeft = minLeft + Math.random() * Math.max(0, maxLeft - minLeft);
  if (nextLeft < minLeft) nextLeft = minLeft;
  if (nextLeft + movableWidth > areaWidth) nextLeft = areaWidth - movableWidth;

  mainSomeoneElseAttempts += 1;
  mainSomeoneElse.style.right = "auto";
  mainSomeoneElse.style.left = `${nextLeft}px`;
  mainSomeoneElse.style.top = `${Math.random() * 18 - 9}px`;
  mainEpalResult.textContent = mainSomeoneElseAttempts % 2
    ? "That answer seems to have run away."
    : "The imaginary Epal authorities have denied that option.";
});
mainSomeoneElse.addEventListener("click", () => {
  mainEpalResult.textContent = "Wrong answer. Evangie is the most beautiful Epal. ♡";
});

const generatedReasons = [
  "Cute and friendly pa lang, nahulog na ako. Yung maldita side mo, bonus plot twist na lang.",
  "Your sipag and talino got you through the LPT. Proud na proud ako sa'yo, Teacher Baby.",
  "You remember the little things, and I want to get better at appreciating every one.",
  "Your lambing can erase my whole 'huwag ko na lang ituloy' speech in seconds.",
  "You are my Baby, asawa, best friend, and soulmate, all in one wonderfully ikaw person.",
  "Your baliw-baliw moments make our story even more ours.",
  "Even after a tampuhan, ikaw pa rin ang gusto kong kausapin at piliin.",
  "Ang cute mo pa rin kahit mabilis kang mairita. Paano ako lalaban diyan?"
];
const generateReasonButton = document.querySelector("#generateReason");
const generatedReason = document.querySelector("#generatedReason");
let generatedIndex = -1;

generateReasonButton.addEventListener("click", () => {
  let nextIndex = generatedIndex;
  while (nextIndex === generatedIndex) nextIndex = Math.floor(Math.random() * generatedReasons.length);
  generatedIndex = nextIndex;
  generatedReason.textContent = generatedReasons[nextIndex];
  burstAt(generateReasonButton, "♡");
});

document.querySelectorAll(".coupon").forEach((coupon) => {
  coupon.addEventListener("click", () => {
    coupon.classList.toggle("redeemed");
    const redeemed = coupon.classList.contains("redeemed");
    coupon.querySelector("small").textContent = redeemed ? "Redeemed ♡" : "Tap to redeem";
    document.querySelector(".coupon-result").textContent = redeemed ? coupon.dataset.coupon : "Coupon returned to the drawer.";
    if (redeemed) burstAt(coupon, "✿");
  });
});

const countdownDays = document.querySelector("#countdownDays");
const countdownHours = document.querySelector("#countdownHours");
const countdownMinutes = document.querySelector("#countdownMinutes");

function updateCountdown() {
  const now = new Date();
  let target = new Date(now.getFullYear(), 3, 20, 0, 0, 0);
  if (target.getTime() <= now.getTime()) {
    target = new Date(now.getFullYear() + 1, 3, 20, 0, 0, 0);
  }
  const diff = Math.max(0, target.getTime() - Date.now());
  countdownDays.textContent = String(Math.floor(diff / 86400000));
  countdownHours.textContent = String(Math.floor((diff % 86400000) / 3600000));
  countdownMinutes.textContent = String(Math.floor((diff % 3600000) / 60000));
}
updateCountdown();
setInterval(updateCountdown, 60000);

const epalTaunts = [
  "TABI NGA DYAN EPAL",
  "OH ANO EPAL",
  "TAYO KANA",
  "OH ANO YON EPAL",
  "IHH~PAL MOO",
  "I LOVE YOU NA SAYO",
  "IKAW LANG ASAWA KO EPAL"
];
let epalTauntIndex = -1;
document.querySelector("#epalTaunt").addEventListener("click", () => {
  epalTauntIndex = (epalTauntIndex + 1) % epalTaunts.length;
  document.querySelector(".epal-result").textContent = epalTaunts[epalTauntIndex];
  burstAt(document.querySelector("#epalTaunt"), "✿");
});

document.querySelectorAll(".surprise-box").forEach((box) => {
  box.addEventListener("click", () => {
    if (box.classList.contains("opened")) {
      box.animate([
        { transform: "rotate(0) scale(1)" },
        { transform: "rotate(-3deg) scale(.97)" },
        { transform: "rotate(3deg) scale(1)" }
      ], { duration: 320 });
      return;
    }

    box.classList.add("opened");
    box.querySelector("strong").textContent = "For Evangie";
    box.querySelector("small").textContent = box.dataset.surprise;
    document.querySelector(".surprise-result").textContent = box.dataset.surprise;
    burstAt(box, box.querySelector(".gift").textContent);
  });
});

const secretCard = document.querySelector(".secret-card");
const secretCover = document.querySelector(".secret-cover");
const secretDots = document.querySelectorAll(".reveal-dots i");
let secretTaps = 0;

secretCard.addEventListener("click", () => {
  if (secretTaps >= 5) return;
  secretTaps += 1;
  secretDots[secretTaps - 1].classList.add("filled");
  if (secretTaps === 5) {
    secretCover.classList.add("revealed");
    burstAt(secretCard, "♡");
  }
});

const complimentCards = [
  "I fell for the cute and friendly girl at work. I stayed for the whole maldita, lambing, baliw-baliw Evangie package.",
  "Teacher Baby, your LPT pass made me so proud. Your sipag and talino deserve all the celebration.",
  "I know you remember so many little things for me. I want to remember to thank you for them, too.",
  "My favorite roles of yours: Baby, asawa, best friend, soulmate, and part-time nanay ko.",
  "Your lambing is dangerously effective against all my dramatic plans to give up.",
  "Even when you are mabilis mairita, you are still my favorite person to come home to.",
  "You make ordinary workdays, silly arguments, and quiet moments feel like our story.",
  "Mahal na mahal kita, Evangie. No plot twist could make me love you less."
];
const drawCardButton = document.querySelector("#drawCard");
const loveCard = document.querySelector(".love-card");
const cardMessage = document.querySelector(".card-message");
const cardNumber = document.querySelector(".card-number");
let lastCard = -1;

drawCardButton.addEventListener("click", () => {
  let nextCard = lastCard;
  while (nextCard === lastCard) nextCard = Math.floor(Math.random() * complimentCards.length);
  lastCard = nextCard;
  cardMessage.textContent = complimentCards[nextCard];
  cardNumber.textContent = `${String(nextCard + 1).padStart(2, "0")} / ${String(complimentCards.length).padStart(2, "0")}`;
  loveCard.classList.remove("drawn");
  void loveCard.offsetWidth;
  loveCard.classList.add("drawn");
  burstAt(loveCard, "♡");
});

const cabinetButton = document.querySelector(".cabinet-open-button");
const cabinetStage = document.querySelector(".cabinet-stage");
const cabinet = document.querySelector(".cabinet");
const cabinetStatus = document.querySelector(".cabinet-status");
const letterModal = document.querySelector(".letter-modal");
const letterClose = document.querySelector(".letter-close");
const letterBackdrop = document.querySelector(".letter-modal-backdrop");
let cabinetOpened = false;

function closeBabyLetter() {
  hideDialog(letterModal);
}

cabinetButton.addEventListener("click", () => {
  if (cabinetOpened) {
    cabinetButton.textContent = "Cabinet open";
    cabinetStatus.textContent = "Choose a letter or memory.";
    return;
  }
  cabinetOpened = true;
  cabinetButton.setAttribute("aria-expanded", "true");
  cabinetButton.textContent = "Cabinet open";
  cabinetStatus.textContent = "Opening the cabinet...";
  cabinet.classList.add("opening");
  setTimeout(() => cabinetStatus.textContent = "Choose a letter or memory.", 900);
});

const cabinetPhotoModal = document.querySelector(".cabinet-photo-modal");
const cabinetPhoto = cabinetPhotoModal.querySelector("img");
const cabinetPhotoCaption = cabinetPhotoModal.querySelector("figcaption");
const cabinetPhotoClose = cabinetPhotoModal.querySelector(".cabinet-photo-close");
const cabinetPhotoBackdrop = cabinetPhotoModal.querySelector(".cabinet-photo-backdrop");

document.querySelectorAll(".cabinet-item").forEach((item) => {
  item.addEventListener("click", () => {
    if (!cabinetOpened) {
      cabinetButton.click();
    }
    cabinetPhoto.src = item.dataset.photo;
    cabinetPhoto.alt = item.dataset.caption;
    cabinetPhotoCaption.textContent = item.dataset.caption;
    showDialog(cabinetPhotoModal, cabinetPhotoClose);
  });
});

document.querySelector(".target-letter").addEventListener("click", () => {
  if (!cabinetOpened) cabinetButton.click();
  setTimeout(() => {
    showDialog(letterModal, letterClose);
  }, cabinetOpened ? 0 : 900);
});

function closeCabinetPhoto() {
  hideDialog(cabinetPhotoModal);
}
cabinetPhotoClose.addEventListener("click", closeCabinetPhoto);
cabinetPhotoBackdrop.addEventListener("click", closeCabinetPhoto);

letterClose.addEventListener("click", closeBabyLetter);
letterBackdrop.addEventListener("click", closeBabyLetter);
document.addEventListener("keydown", (event) => {
  const openDialog = [bouquetPopup, cabinetPhotoModal, letterModal].find((dialog) => !dialog.hidden);
  if (!openDialog) return;
  if (event.key === "Escape") {
    event.preventDefault();
    if (openDialog === bouquetPopup) hideDialog(bouquetPopup);
    else if (openDialog === cabinetPhotoModal) closeCabinetPhoto();
    else closeBabyLetter();
    return;
  }
  if (event.key === "Tab") {
    const focusable = [...openDialog.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')];
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    else if (!openDialog.contains(document.activeElement)) { event.preventDefault(); first.focus(); }
  }
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: .16 });

document.querySelectorAll("section, .photo").forEach((element) => {
  element.classList.add("reveal");
  revealObserver.observe(element);
});

let lastTrail = 0;
document.addEventListener("pointermove", (event) => {
  if (event.pointerType === "touch" || Date.now() - lastTrail < 90) return;
  lastTrail = Date.now();
  const petal = document.createElement("span");
  petal.className = "trail-petal";
  petal.textContent = "❀";
  petal.style.left = `${event.clientX}px`;
  petal.style.top = `${event.clientY}px`;
  document.body.appendChild(petal);
  petal.addEventListener("animationend", () => petal.remove());
});

function burstAt(origin, symbol) {
  const rect = origin.getBoundingClientRect();
  for (let i = 0; i < 12; i += 1) {
    const element = document.createElement("span");
    element.className = "floating-heart";
    element.textContent = symbol;
    element.style.left = `${rect.left + rect.width / 2}px`;
    element.style.top = `${rect.top + rect.height / 2}px`;
    element.style.fontSize = `${14 + Math.random() * 16}px`;
    element.style.color = i % 2 ? "#71816d" : "#c99e98";
    element.style.setProperty("--drift", `${-160 + Math.random() * 320}px`);
    element.style.animationDelay = `${i * 0.025}s`;
    document.body.appendChild(element);
    element.addEventListener("animationend", () => element.remove());
  }
}

const surpriseButton = document.querySelector("#surpriseButton");
const toast = document.querySelector(".toast");
let toastTimer;

surpriseButton.addEventListener("click", () => {
  const hearts = ["♡", "✿", "❀", "♡", "✿"];

  hearts.forEach((heart, index) => {
    const element = document.createElement("span");
    element.className = "floating-heart";
    element.textContent = heart;
    element.style.left = `${42 + Math.random() * 16}%`;
    element.style.top = `${78 + Math.random() * 8}%`;
    element.style.fontSize = `${18 + Math.random() * 18}px`;
    element.style.color = index % 2 ? "#71816d" : "#c99e98";
    element.style.setProperty("--drift", `${-120 + Math.random() * 240}px`);
    element.style.animationDelay = `${index * 0.09}s`;
    document.body.appendChild(element);
    element.addEventListener("animationend", () => element.remove());
  });

  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
});
