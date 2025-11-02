let currentSlide = 0;
const slides = document.querySelectorAll(".slide");

function changeSlide() {
  slides[currentSlide].classList.remove("active");
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add("active");
}
setInterval(changeSlide, 3000);

function displayPoem(response) {
  new Typewriter("#poem", {
    strings: response.data.answer,
    autoStart: true,
    delay: 1,
    cursor: "",
  });
}

function generatePoem(event) {
  event.preventDefault();
  let instructionsInput = document.querySelector("#user-instructions");
  let apiKey = "0e93e42412aact309f35c9990ed8oba3";
  let prompt = `User instructions: Write a quote about ${instructionsInput.value} in English`;
  let context =
    "You are an expert writing quotes. Your mission is to generate a 4 line in basic HTML poem divide by <br/>. Do not put the word html. Make sure to follow the user instructions.";
  let apiUrl = `https://api.shecodes.io/ai/v1/generate?prompt=${prompt}&context=${context}&key=${apiKey}`;

  let poemElement = document.querySelector("#poem");
  poemElement.classList.remove("hidden");
  poemElement.innerHTML = `<div class="generating"> Generating a nice quote for you ⏳ </div>`;
  axios.get(apiUrl).then(displayPoem);
}
let poemFormElement = document.querySelector("#instructions");
poemFormElement.addEventListener("submit", generatePoem);

function join() {
  alert("Thank you for joining the Warrior Spirit!");
}