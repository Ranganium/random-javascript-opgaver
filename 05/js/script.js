"use strict";

const changeImgBtn = document.getElementById("changeImage");
const getImage = document.getElementById("imagePlaceholder");

changeImgBtn.addEventListener("click", function () {
  if (this.textContent === "full ap soraka") {
    getImage.src = "img/aphelios-cromas.png";
    this.textContent = "aphelios cromas";
  } else {
    getImage.src = "img/full-ap-soraka.png";
    this.textContent = "full ap soraka";
  }
});
