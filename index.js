const yes = document.getElementById("yesButton");
const no = document.getElementById("noButton");
const tryAgain = document.getElementById("tryButton");
const next = document.getElementById("nextButton");
const box1 = document.getElementById("first-box");
const box2 = document.getElementById("second-box");
const box3 = document.getElementById("third-box");
const title = document.getElementById("title");
const subtitle = document.getElementById("subtitle");
const image = document.getElementById("bubu-img");
const headings = document.querySelectorAll(".heading");
let counter = 0;
const heading1 = "Ready for 7 days of love?";
const heading2 = "Why did you click no?";

const loveMessages = [
  {
    title: "Phool for my fool!",
    subtitle: "Happy Rose Day!",
    image: "./dudu-giving-flowers-bubu-flowers.gif",
  },
  {
    title: "Will you be mine?",
    subtitle: "Happy Propose Day!",
    image: "./loveyou.gif",
  },
  {
    title: "I ate your chochlate btw",
    subtitle: "Happy Chocolate Day!",
    image: "./chocolate.gif",
  },
  {
    title: "I promise to stay by your side",
    subtitle: "Happy Promise Day!",
    image: "./stay.gif",
  },
  {
    title: "Virtual hug for you",
    subtitle: "Happy Hug Day!",
    image: "./hug.gif",
  },
  {
    title: "you wear my kisses better than me",
    subtitle: "Happy kiss Day!",
    image: "./kiss.gif",
  },
  {
    title: "I Love You Bubu",
    subtitle: "Happy Valentine's Day!",
    image: "./last.gif",
  },
];

let typing = null;
function typeWriterEffect(element, text) {
  if (typing) {
    clearInterval(typing);
  }

  let i = 0;
  element.textContent = "";
  typing = setInterval(() => {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
    } else {
      clearInterval(typing);
      typing = null;
    }
  }, 100);
}
typeWriterEffect(box1.querySelector(".typewriter"), heading1);

function showContent() {
  title.textContent = loveMessages[counter].title;
  subtitle.textContent = loveMessages[counter].subtitle.toUpperCase();
  image.src = loveMessages[counter].image;
}
showContent();

function showBox(show, ...hide) {
  hide.forEach((b) => b.classList.remove("active"));
  show.classList.add("active");
}

no.addEventListener("click", () => {
  showBox(box2, box1, box3);
  typeWriterEffect(box2.querySelector(".typewriter"), heading2);
});

tryAgain.addEventListener("click", () => {
  showBox(box1, box2, box3);
  typeWriterEffect(box1.querySelector(".typewriter"), heading1);
});

yes.addEventListener("click", () => {
  showBox(box3, box1, box2);
  typeWriterEffect(
    box3.querySelector(".typewriter"),
    loveMessages[counter].title,
  );
});

next.addEventListener("click", () => {
  if (counter >= loveMessages.length) {
    next.disabled = true;
    return;
  }
  counter++;
  showContent();
  typeWriterEffect(
    box3.querySelector(".typewriter"),
    loveMessages[counter].title,
  );
});
