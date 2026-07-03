const form = document.getElementById("loginForm");

form.addEventListener("submit", function(e){

e.preventDefault();

let email = document.getElementById("email").value;

let password = document.getElementById("password").value;

let pesan = document.getElementById("pesan");

if(email==""){

pesan.style.color="red";

pesan.innerHTML="Email wajib diisi.";

return;

}

if(password==""){

pesan.style.color="red";

pesan.innerHTML="Password wajib diisi.";

return;

}

let akun = JSON.parse(localStorage.getItem("akun"));

if(akun==null){

pesan.style.color="red";

pesan.innerHTML="Belum ada akun, silakan daftar.";

return;

}

if(email==akun.email && password==akun.password){

pesan.style.color="green";

pesan.innerHTML="Login berhasil...";

setTimeout(function(){

window.location="index.html";

},1000);

}

else{

pesan.style.color="red";

pesan.innerHTML="Email atau Password salah.";

}

});