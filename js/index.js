const annonces = [

{

titre: "Vente de Maïs",

image: "images/OIP (1).webp",

description: "Maïs disponible à Thiès"

},

{

titre: "Vente de Mil",

image: "images/OIP mil.webp",

description: "Mil bio disponible"

}

];

const container = document.getElementById("recent-container");

annonces.forEach(a => {

container.innerHTML += `

<div class="card">

<img src="${a.image}">

<h3>${a.titre}</h3>

<p>${a.description}</p>

</div>

`;

});