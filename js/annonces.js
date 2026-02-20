// récupérer la valeur existante depuis localStorage
let abonnements = localStorage.getItem("abonnements");

// si rien n'existe → mettre 0
if(abonnements === null){
    abonnements = 0;
}

// convertir en nombre
abonnements = parseInt(abonnements);

const annonces = [

{
titre: "Maïs",
image: "images/OIP (1).webp",
description: "Maïs frais"
},

{
titre: "Mil",
image: "images/mil.webp",
description: "Mil disponible"
},

{
titre: "Outils",
image: "images/Outils.webp",
description: "Outils agricoles"
}

];

const container = document.getElementById("annonces-container");

annonces.forEach((a,index)=>{

container.innerHTML += `

<div class="card">

<img src="${a.image}">

<h3>${a.titre}</h3>

<p>${a.description}</p>

<button onclick="sabonner(${index})">

S'abonner

</button>

</div>

`;

});

function sabonner(i){

abonnements++;

// sauvegarder dans localStorage
localStorage.getItem("abonnements")
alert("Abonnement réussi");

}