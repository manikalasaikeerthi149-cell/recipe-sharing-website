const search=document.getElementById("search");

search.addEventListener("keyup",()=>{

let filter=search.value.toLowerCase();

let cards=document.querySelectorAll(".card");

cards.forEach(card=>{

let title=card.querySelector("h2").textContent.toLowerCase();

if(title.includes(filter))

card.style.display="block";

else

card.style.display="none";

});

});

document.querySelectorAll(".fav").forEach(button=>{

button.addEventListener("click",()=>{

button.classList.toggle("liked");

if(button.classList.contains("liked")){

button.innerHTML="❤️ Added";

}

else{

button.innerHTML='<i class="fa-regular fa-heart"></i> Favorite';

}

});

});