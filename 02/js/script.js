"use strict";

const nightColorBtn = document.getElementById("nightColorBtn");
const lightColorBtn = document.getElementById("lightColorBtn");
const betweenColorBtn = document.getElementById("betweenColorBtn");
const body = document.body;

nightColorBtn.addEventListener("click", () => {
  body.style = "background: #121212";
});

betweenColorBtn.addEventListener("click", () => {
  body.style = "background: #888888";
});

lightColorBtn.addEventListener("click", () => {
  body.style = "background: #FFFFFF";
});

// LAV NY KNAP
