// =========================

// SEARCH

// =========================

const search=document.querySelector(".search input");

if(search){

search.addEventListener("keyup",function(){

let keyword=search.value.toLowerCase();

let card=document.querySelectorAll(".card");

card.forEach(function(item){

let text=item.innerText.toLowerCase();

if(text.indexOf(keyword)>-1){

item.style.display="block";

}else{

item.style.display="none";

}

});

});

}

// =========================

// FILTER KATEGORI

// =========================

const tombol=document.querySelectorAll(".kategori button");

tombol.forEach(function(btn){

btn.addEventListener("click",function(){

let kategori=this.innerText.toLowerCase();

let card=document.querySelectorAll(".card");

card.forEach(function(item){

let isi=item.innerText.toLowerCase();

if(kategori=="semua"){

item.style.display="block";

}

else if(isi.includes(kategori)){

item.style.display="block";

}

else{

item.style.display="none";

}

});

});

});

// =========================

// DETAIL

// =========================

function detailJasa(judul,rating,harga){

localStorage.setItem("judul",judul);

localStorage.setItem("rating",rating);

localStorage.setItem("harga",harga);

window.location="detail.html";

}

if(document.getElementById("judul")){

document.getElementById("judul").innerHTML=

localStorage.getItem("judul");

document.getElementById("rating").innerHTML=

localStorage.getItem("rating");

document.getElementById("harga").innerHTML=

localStorage.getItem("harga");

}
// ==========================

// MENAMPILKAN USER LOGIN

// ==========================

const akun = JSON.parse(localStorage.getItem("akun"));

if (akun && document.getElementById("username")) {

    document.getElementById("username").innerHTML =

        "Halo, " + akun.nama;

}

// ==========================

// LOGOUT

// ==========================

const logout = document.getElementById("logout");

if (logout) {

logout.onclick = function () {

localStorage.removeItem("akun");

alert("Logout berhasil");

window.location = "login.html";

}

}

// ==========================

// FAVORITE

// ==========================

const favorite = document.querySelectorAll(".favorite");

favorite.forEach(function(item){

item.onclick=function(){

if(item.innerHTML=="❤"){

item.innerHTML="❤️";

}

else{

item.innerHTML="❤";

}

}

});