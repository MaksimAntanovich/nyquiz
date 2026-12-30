"use strict";

const questions = [
  {
    descriptor: "стары",
    clues: [
      "Рэвалюцыя дала мне працу",
      "Майму суперніку патрэбна цэлая каманда, а мне толькі дапамога маіх жывёл і блізкага чалавека.",
    ],
    answer: "Дзед Мароз",
  },
  {
    descriptor: "кароль",
    clues: [
      "Мая галоўная перамога не здарылася бы без кааперацыі маіх супраціўнікаў.",
      "Я правёў больш часу ў падарожжы, чым на троне.",
    ],
    gif: "odyssey.gif",
  },
  {
    descriptor: "каралева",
    clues: [
      "Месцам майго спакою было поле бітвы, дзе армія супраціўніка раўнялася маёй.",
      "Мой страх гэта столь, якая ўсяго толькі столь.",
    ],
    gif: "bethharmon.gif",
  },
  {
    descriptor: "палюбоўніца",
    clues: [
      "Я з'явілася ў яго снах нашмат раней да нашай першай  сустрэчы.",
      "Я навучыла цябе хадзіць без рытму, ты навучыў нас маршыраваць.",
    ],
    gif: "chani.gif",
  },
  {
    descriptor: "прынцэса",
    clues: [
      "Мая гісторыя пачынаецца там, дзе скончваецца маё жыццё.",
      "Мяне знайшоў чалавек, які збіраўся лавіць рыбу.",
    ],
    gif: "laurapalmer.gif",
  },
  {
    descriptor: "рыцар",
    clues: [
      "Я вырашыў шматгадовую суперніцтва паміж днём і ноччу. Ноч перамагла.",
      "Мой сябра і я абодва знайшлі каханне ў адным будынку. Я абраў вязніцу, мой сябра ахоўніцу.",
    ],
    gif: "shrek.gif",
  },
  {
    descriptor: "блазан",
    clues: [
      "Аднойчы я паставіў адзіную манету на сваё жыццё. Яна акупілася, калі мяне працялі мячом.",
      "Аднойчы я прайграў выбары, не атрымаўшы ні адзінага голасу. Адначасова я быў тым, хто вырашыў іх вынік.",
    ],
    gif: "jacksparrow.gif",
  },
  {
    descriptor: "кат",
    clues: [
      "Мая прылада прызначана для істот, якія ніколі не задаюць пытанняў.",
      "Аднойчы чалавек выйграў у мяне сваё жыццё. Я параіў яму асобна аднесціся да сваёй узнагароды.",
    ],
    gif: "chigurh.gif",
  },
];

const lastSlide = questions.length * 4;
let slide = 0;
const rules = document.querySelector("#rules");
const question = document.querySelector("#question");
const clues = document.querySelector("#clues");
const [first, second] = clues.querySelectorAll("li");
const reveal = document.querySelector("#reveal");
const back = document.querySelector("#back");
const next = document.querySelector("#next");
const fullscreen = document.querySelector("#fullscreen");
const current = document.querySelector("#current");
document.querySelector("#total").textContent = lastSlide + 1;

function showAnswer({ gif, answer }, index) {
  if (answer) {
    const heading = document.createElement("h2");
    heading.textContent = answer;
    reveal.append(heading);
    return;
  }

  const image = new Image();
  image.alt = `Адказ на пытанне ${index}`;
  image.onerror = () => image.replaceWith("Не ўдалося загрузіць выяву.");
  reveal.append(image);
  image.src = `./media/${gif}`;
}

function showSlide(number) {
  if (number < 0 || number > lastSlide) return;
  slide = number;
  current.textContent = String(slide + 1).padStart(2, "0");
  back.disabled = slide === 0;
  next.disabled = slide === lastSlide;

  const index = Math.floor((slide - 1) / 4);
  const stage = (slide - 1) % 4;
  rules.hidden = slide !== 0;
  question.hidden = stage !== 0;
  clues.hidden = stage !== 1 && stage !== 2;
  reveal.hidden = stage !== 3;
  reveal.replaceChildren();
  if (slide === 0) return;

  const item = questions[index];
  const title = `Пытанне ${index}`;
  if (stage === 0) {
    question.querySelector("h2").textContent = title;
    document.querySelector("#descriptor").textContent = `(${item.descriptor})`;
  } else if (stage === 3) {
    showAnswer(item, index);
  } else {
    clues.querySelector("h2").textContent = title;
    first.textContent = item.clues[0];
    second.hidden = stage === 1;
    second.textContent = stage === 2 ? item.clues[1] : "";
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
