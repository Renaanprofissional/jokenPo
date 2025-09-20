const optionImages = document.querySelectorAll(".option-image");
const container = document.querySelector(".container");
const resultText = document.querySelector(".result-text");
const computerResult = document.querySelector(".computer-result img");
const userResult = document.querySelector(".user-result img");

const computerSrcImages = ["img/pedra.png", "img/papel.png", "img/tesoura.png"];

const winner = {
  RR: "Empate: ",
  RP: "Computador: ",
  RS: "Você: ",
  PP: "Empate: ",
  PR: "Você: ",
  PS: "Computador: ",
  SS: "Empate: ",
  SR: "Computador: ",
  SP: "Você: ",
};
/*
(R)0 Rock - pedra
(P)1 Paper - papel
(S)2 Scissors - tesoura

pedra - ganha de tesoura, perde para papel.
papel - ganha de pedra, perde para tesoura.
tesoura - ganha de papel, perde para pedra
*/

function handleOptionClick(event) {
  const clickImage = event.currentTarget;
  const userIndex = Array.from(optionImages).indexOf(clickImage);

  container.classList.add("start");
  resultText.textContent = "...";

  userResult.src = computerResult.src = "img/pedra.png";

  setTimeout(() => {
    container.classList.remove("start");

    userResult.src = computerSrcImages[userIndex];

    const randoNumber = Math.floor(Math.random() * computerSrcImages.length);
    computerResult.src = computerSrcImages[randoNumber];

    const userValue = ["R", "P", "S"][userIndex];
    const computerValue = ["R", "P", "S"][randoNumber];
    const userComputerResult = userValue + computerValue;
    const finalResult = winner[userComputerResult];

    console.log(finalResult);

    resultText.textContent =
      userValue === computerValue ? "Empate" : finalResult + "Ganhou";
  }, 2000); // 1000ms = 1s
}

optionImages.forEach((img) => {
  img.addEventListener("click", handleOptionClick);
});
