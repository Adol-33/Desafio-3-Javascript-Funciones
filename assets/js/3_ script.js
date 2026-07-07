//? Se tiene como base el siguiente ejercicio que cambia el color de fondo de un elemento de HTML al hacerle click

// function pintar() {
//   ele.style.backgroundColor = "yellow";
// }
// const ele = document.getElementById("ele1");
// ele.addEventListener("click", pintar);

const $elemento = document.querySelector("#ele1");

const pintar = (ele, color = "green") => {
  ele.style.backgroundColor = color;
  ele.addEventListener("click", () => {
    ele.style.backgroundColor = "yellow";
  });
};

pintar($elemento);
