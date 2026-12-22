const reasons = document.querySelectorAll(".reason");

reasons.forEach((reason) => {
  reason.addEventListener("click", () => {
    reason.classList.toggle("open");
  });
});

const pots = document.querySelectorAll(".garden-flower");
const gameStatus = document.querySelector(".game-status");
const stargazerCount = document.querySelector(".stargazer-count");
const valleyCount = document.querySelector(".valley-count");
const bouquetMessage = document.querySelector(".bouquet-message");
const bouquetPopup = document.querySelector(".bouquet-popup");
const found = { stargazer: 0, "lily-valley": 0 };

pots.forEach((pot) => {
  pot.addEventListener("click", () => {
    if (pot.classList.contains("grown")) {
      pot.animate([
        { transform: "rotate(0)" },
        { transform: "rotate(-8deg)" },
        { transform: "rotate(8deg)" },
        { transform: "rotate(0)" }
      ], { duration: 280 });
      return;
    }

    pot.classList.add("grown");
    const flower = pot.dataset.flower;
    found[flower] += 1;
    stargazerCount.textContent = `${Math.min(found.stargazer, 5)}/5`;
    valleyCount.textContent = `${Math.min(found["lily-valley"], 5)}/5`;
    gameStatus.textContent = `Stargazer ${Math.min(found.stargazer, 5)}/5 · Lily of the valley ${Math.min(found["lily-valley"], 5)}/5`;
    burstAt(pot, flower === "stargazer" ? "✺" : "❀");

    if (found.stargazer >= 5 && found["lily-valley"] >= 5) {
      gameStatus.textContent = "5 / 5 Stargazer lilies and 5 / 5 lily of the valley found — your garden is complete ♡";
      setTimeout(() => bouquetMessage.classList.add("show"), 550);
      setTimeout(() => {
        bouquetMessage.classList.remove("show");
        bouquetPopup.hidden = false;
        document.body.style.overflow = "hidden";
      }, 2200);
    }
  });
});

document.querySelector(".bouquet-popup-close").addEventListener("click", () => {
  bouquetPopup.hidden = true;
  document.body.style.overflow = "";
});
document.querySelector(".bouquet-popup-backdrop").addEventListener("click", () => {
  bouquetPopup.hidden = true;
  document.body.style.overflow = "";
});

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
  "The way you work toward your goals, and still somehow remain warm enough to make other people feel safe.",
  "How a normal day becomes a favorite memory simply because you are part of it.",
  "The tiny habits I notice because apparently I pay entirely too much attention to you.",
  "Your laugh, especially the one that appears when you are trying not to laugh.",
  "How easily you can look focused and beautiful at the same time, which feels unfair.",
  "The way 'Epal' is somehow both an argument and an entire love language with us.",
  "Two LPTs, one very lucky guy, and a relationship I am not taking for granted.",
  "Your smile is doing suspicious things to my composure."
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

document.querySelectorAll(".petal-picker button").forEach((petal) => {
  petal.addEventListener("click", () => {
    document.querySelector(".petal-result").textContent = petal.dataset.reason;
    burstAt(petal, "♡");
  });
});

const countdownDate = document.querySelector("#countdownDate");
const countdownDays = document.querySelector("#countdownDays");
const countdownHours = document.querySelector("#countdownHours");
const countdownMinutes = document.querySelector("#countdownMinutes");

function updateCountdown() {
  if (!countdownDate.value) {
    countdownDays.textContent = "--";
    countdownHours.textContent = "--";
    countdownMinutes.textContent = "--";
    return;
  }
  const target = new Date(`${countdownDate.value}T00:00:00`);
  const diff = Math.max(0, target.getTime() - Date.now());
  countdownDays.textContent = String(Math.floor(diff / 86400000));
  countdownHours.textContent = String(Math.floor((diff % 86400000) / 3600000));
  countdownMinutes.textContent = String(Math.floor((diff % 3600000) / 60000));
}
countdownDate.addEventListener("change", updateCountdown);
countdownDate.addEventListener("input", updateCountdown);
setInterval(updateCountdown, 60000);

const epalTaunts = [
  "Epal mo? Sorry, I only accept Epal from the most beautiful girl.",
  "Tabi Epal: please move closer. The rule says I get cuddles.",
  "Official Epal notice: Evangie is required to smile now.",
  "Epal radar detected... and unfortunately it's adorable.",
  "Counterattack: Evangie is still the prettiest Epal in the room."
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
  "I should warn you: you are occupying more than your fair share of my thoughts.",
  "If being charming around you is a crime, please expect me to keep committing the offense.",
  "You have really ruined other people's pictures for me—none of them are as nice to look at as you.",
  "I like you in that dangerous, 'save me a seat everywhere' kind of way.",
  "Your smile is doing suspicious things to my composure.",
  "I think the universe had very good taste the day it made you.",
  "I would like to be the reason your next day is slightly more difficult to stop thinking about.",
  "Okay, Evangie, please keep being effortlessly lovely. The rest of us need witnesses."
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
  letterModal.hidden = true;
  document.body.style.overflow = "";
  cabinetButton.focus();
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
    cabinetPhotoModal.hidden = false;
    document.body.style.overflow = "hidden";
    cabinetPhotoClose.focus();
  });
});

document.querySelector(".target-letter").addEventListener("click", () => {
  if (!cabinetOpened) cabinetButton.click();
  setTimeout(() => {
    letterModal.hidden = false;
    document.body.style.overflow = "hidden";
    letterClose.focus();
  }, cabinetOpened ? 0 : 900);
});

function closeCabinetPhoto() {
  cabinetPhotoModal.hidden = true;
  document.body.style.overflow = "";
  cabinetButton.focus();
}
cabinetPhotoClose.addEventListener("click", closeCabinetPhoto);
cabinetPhotoBackdrop.addEventListener("click", closeCabinetPhoto);

letterClose.addEventListener("click", closeBabyLetter);
letterBackdrop.addEventListener("click", closeBabyLetter);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !letterModal.hidden) closeBabyLetter();
  if (event.key === "Escape" && !cabinetPhotoModal.hidden) closeCabinetPhoto();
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
