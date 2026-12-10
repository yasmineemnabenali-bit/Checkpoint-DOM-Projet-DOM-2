document.addEventListener("DOMContentLoaded", function () {
  let colorBox = document.getElementById("color-box");
  let changeColorBtn = document.getElementById("change-color-btn");

  function getRandomColor() {
    const randomColor = Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    return "#" + randomColor;
  }

  changeColorBtn.addEventListener("click", function () {
    colorBox.style.backgroundColor = getRandomColor();
  });
  console.log(getRandomColor());
});