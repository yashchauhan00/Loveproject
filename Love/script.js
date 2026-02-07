function goNext() {
  document.getElementById("page1").classList.remove("active");
  document.getElementById("page2").classList.add("active");

  startTyping();
}

function goFinal() {
  document.getElementById("page2").classList.remove("active");
  document.getElementById("page3").classList.add("active");
}

let text =
  "I just want to say... 💖\n\n" +
  "You are the most beautiful part of my life 😍\n" +
  "You make me smile, you make me happy 🥰\n\n" +
  "I love you so much ❤️\n\n" +
  "Will you stay with me forever? 💍💕";

let index = 0;

function startTyping() {
  let typingText = document.getElementById("typingText");
  typingText.innerHTML = "";
  index = 0;
  typeEffect();
}

function typeEffect() {
  let typingText = document.getElementById("typingText");

  if (index < text.length) {
    let char = text.charAt(index);

    if (char === "\n") {
      typingText.innerHTML += "<br>";
    } else {
      typingText.innerHTML += char;
    }

    index++;
    setTimeout(typeEffect, 40);
  } else {
    document.getElementById("nextBtn").style.display = "inline-block";
  }
}

function moveNo() {
  let noBtn = document.getElementById("noBtn");

  let x = Math.random() * 250 - 120;
  let y = Math.random() * 250 - 120;

  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

function yesClicked() {
  document.getElementById("popup").style.display = "flex";
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}
