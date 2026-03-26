const card = document.querySelector(".card");

let startX = 0;
let startY = 0;
let newY = 0;
let newX = 0;

card.addEventListener("mousedown", mousedown);

function mousedown(e) {
  startX = e.clientX;
  startY = e.clientY;

  document.addEventListener("mousemove", mousemove);
  document.addEventListener("mouseup",mouseup)
}

function mousemove(e) {
  newX =  startX - e.clientX;
  newY =   startY - e.clientY;

  startX = e.clientX;
  startY = e.clientY;

  card.style.top = card.offsetTop - newY + "px";
  card.style.left = card.offsetLeft - newX + "px";
}

function mouseup(){

document.removeEventListener("mousemove",mousemove)

}



