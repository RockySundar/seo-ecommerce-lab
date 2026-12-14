
console.log("SEO & E-commerce Lab loaded!");

const projectCards = document.querySelectorAll(".projects a");

projectCards.forEach((card) => {
  card.addEventListener("click", () => {
    console.log("Opening project:", card.querySelector("h3").textContent);
  });
});
