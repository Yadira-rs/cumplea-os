const fotos = [

"yazmin.jpeg",
"yaz.jpeg",
"with.jpeg",
"me.jpeg",
"birthday.jpeg",
"beacouse.jpeg"

];

const descripciones = [

"Hoy celebramos tus hermosos 15 años 💖",
"Un cumpleaños lleno de alegría, ya que desde pequeña siempre quise tener una hermana, que me acompañara en mis risas, enojos, alegrias por que la soledad no es bonito y no puedes compartir con nadie el deseo de tener a alguien con quien apoyarse 🎂",
"Momentos especiales con personas importantes, a lado de nuestra familia, tu eres una pieza importantre en nuestra vida, tu haces, compartes alegria en  nuestras familias o las haces enojar, pero aun asi te amamos hermana ✨",
"Un recuerdo para toda la vida, en el futuro, espero que siempre nos llevemos bien y compartamos todo lo que viene en el futuro, aun con nuestras peleas 👑",
"Nunca cambies hermana, tu forma de ser hace que seamos mejores personas, a pesar de los regaños que nos das sis...",
"Eres una persona muy inteligente, que eres capaz de hacer cualquier cosa para lograr lo que quieres y no te desanimes, yo que tu eres valiente como David con Goliat"

];

let index = 0;

const img = document.getElementById("foto");
const texto = document.getElementById("descripcion");
const final = document.getElementById("pantallaFinal");

const siguiente = document.getElementById("siguiente");
const anterior = document.getElementById("anterior");

siguiente.addEventListener("click", () => {

index++;

if(index < fotos.length){

img.style.display = "block";
texto.style.display = "block";
final.style.display = "none";

img.src = fotos[index];
texto.textContent = descripciones[index];

}else{

img.style.display = "none";
texto.style.display = "none";
final.style.display = "block";

}

});

anterior.addEventListener("click", () => {

index--;

if(index < 0){
index = 0;
}

img.style.display = "block";
texto.style.display = "block";
final.style.display = "none";

img.src = fotos[index];
texto.textContent = descripciones[index];

});

const musica = document.getElementById("musica");
const boton = document.getElementById("musicBtn");

let reproduciendo = false;

document.body.addEventListener("click", () => {

if(!reproduciendo){

musica.play();
reproduciendo = true;

}

});

boton.addEventListener("click", (e) => {

e.stopPropagation();

if(musica.paused){

musica.play();
boton.textContent = "⏸ Pausar música";

}else{

musica.pause();
boton.textContent = "▶ Reanudar música";

}

});