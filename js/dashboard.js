document.addEventListener("DOMContentLoaded", function(){

let nb = localStorage.getItem("abonnements") || 0;

document.getElementById("nb").textContent = nb;

});