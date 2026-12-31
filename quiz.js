"use strict";

const questions = [
  {
    descriptor: "стары",
    clues: [
      "Рэвалюцыя дала мне працу",
      "Майму суперніку патрэбна цэлая каманда, а мне толькі дапамога маіх жывёл і блізкага чалавека.",
    ],
    image: "dedmoroz.gif",
  },
  {
    descriptor: "кароль",
    clues: [
      "Мая галоўная перамога не здарылася бы без кааперацыі маіх супраціўнікаў.",
      "Я правёў больш часу ў падарожжы, чым на троне.",
    ],
    image: "odyssey.gif",
  },
  {
    descriptor: "каралева",
    clues: [
      "Месцам майго спакою было поле бітвы, дзе армія супраціўніка раўнялася маёй.",
      "Мой страх гэта столь, якая ўсяго толькі столь.",
    ],
    image: "bethharmon.gif",
  },
  {
    descriptor: "палюбоўніца",
    clues: [
      "Я з'явілася ў яго снах нашмат раней да нашай першай  сустрэчы.",
      "Я навучыла цябе хадзіць без рытму, ты навучыў нас маршыраваць.",
    ],
    image: "chani.gif",
  },
  {
    descriptor: "прынцэса",
    clues: [
      "Мая гісторыя пачынаецца там, дзе скончваецца маё жыццё.",
      "Я насіла карону ў горадзе поўным таямніц. Большасць таямніц была пра мяне.",
    ],
    image: "laurapalmer.gif",
  },
  {
    descriptor: "рыцар",
    clues: [
      "Я вырашыў шматгадовае суперніцтва паміж днём і ноччу. Ноч перамагла.",
      "Мой сябра і я абодва знайшлі каханне ў адным будынку. Я абраў вязніцу, мой сябра ахоўніцу.",
    ],
    image: "shrek.gif",
  },
  {
    descriptor: "блазан",
    clues: [
      "Аднойчы я паставіў адзіную манету на сваё жыццё. Яна акупілася, калі мяне працялі мячом.",
      "Аднойчы я прайграў выбары, не атрымаўшы ні адзінага голасу. Адначасова я быў тым, хто вырашыў іх вынік.",
    ],
    image: "jacksparrow.gif",
  },
  {
    descriptor: "кат",
    clues: [
      "Мая прылада прызначана для істот, якія ніколі не задаюць пытанняў.",
      "Аднойчы чалавек выйграў у мяне сваё жыццё. Я параіў яму асобна аднесціся да сваёй узнагароды.",
    ],
    image: "chigurh.gif",
  },
  {
    descriptor: "чараўнік",
    clues: [
      "Я памёр, каб правесці болей часу з лепшым сябрам.",
      "Я абы-каму скажу, што з ім не так. І абы-хто скажа, што не так са мной.",
    ],
    image: "house.webp",
  },
];

const lastSlide = questions.length * 4 + 1;
let slide = 0;
const rules = document.querySelector("#rules");
const question = document.querySelector("#question");
const clues = document.querySelector("#clues");
const [first, second] = clues.querySelectorAll("li");
const reveal = document.querySelector("#reveal");
const closing = document.querySelector("#closing");
const video = closing.querySelector("video");
const back = document.querySelector("#back");
const next = document.querySelector("#next");
const fullscreen = document.querySelector("#fullscreen");
const current = document.querySelector("#current");
document.querySelector("#total").textContent = lastSlide + 1;

function showAnswer(filename, index) {
  const image = new Image();
  image.alt = `Адказ на пытанне ${index}`;
  image.onerror = () => image.replaceWith("Не ўдалося загрузіць выяву.");
  reveal.append(image);
  image.src = `./media/${filename}`;
}

function showSlide(number) {
  if (number < 0 || number > lastSlide) return;
  const advancing = number > slide;
  if (slide === lastSlide) {
    video.pause();
    video.currentTime = 0;
  }
  slide = number;
  current.textContent = String(slide + 1).padStart(2, "0");
  back.disabled = slide === 0;
  next.disabled = slide === lastSlide;

  const index = Math.floor((slide - 1) / 4);
  const stage = (slide - 1) % 4;
  rules.hidden = slide !== 0;
  closing.hidden = slide !== lastSlide;
  question.hidden = slide === lastSlide || stage !== 0;
  clues.hidden = stage !== 1 && stage !== 2;
  reveal.hidden = stage !== 3;
  reveal.replaceChildren();
  if (slide === 0) return;
  if (!closing.hidden) {
    video.play().catch(error => {
      if (error.name !== "AbortError") video.controls = true;
    });
    return;
  }

  const item = questions[index];
  const title = `Пытанне ${index}`;
  if (stage === 0) {
    question.querySelector("h2").textContent = title;
    document.querySelector("#descriptor").textContent = `(${item.descriptor})`;
  } else if (stage === 3) {
    showAnswer(item.image, index);
  } else {
    clues.querySelector("h2").textContent = title;
    first.firstElementChild.textContent = item.clues[0];
    second.hidden = stage === 1;
    second.firstElementChild.textContent = stage === 2 ? item.clues[1] : "";
    first.classList.toggle("revealing", advancing && stage === 1);
    second.classList.toggle("revealing", advancing && stage === 2);
  }
}

back.onclick = () => showSlide(slide - 1);
next.onclick = () => showSlide(slide + 1);

document.addEventListener("keydown", event => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.code === "KeyC" && !event.repeat) {
    document.querySelector("nav").classList.toggle("controls-visible");
    return;
  }
  if (!["ArrowLeft", "ArrowRight", " "].includes(event.key)) return;
  // Leave Space on a focused button to its native click handler.
  if (event.key === " " && event.target instanceof HTMLButtonElement) return;
  event.preventDefault();
  if (!event.repeat) showSlide(slide + (event.key === "ArrowLeft" ? -1 : 1));
});

fullscreen.hidden = !document.fullscreenEnabled;
fullscreen.onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
    fullscreen.blur();
  } catch {
    fullscreen.title = "Не ўдалося змяніць рэжым экрана";
  }
};

document.addEventListener("fullscreenchange", () => {
  fullscreen.title = document.fullscreenElement ? "Выйсці з поўнаэкраннага рэжыму" : "На ўвесь экран";
  fullscreen.setAttribute("aria-label", fullscreen.title);
});

showSlide(0);
