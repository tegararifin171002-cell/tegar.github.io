const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function(e){

e.preventDefault();

let nama=document.getElementById("nama").value.trim();

let email=document.getElementById("email").value.trim();

let telepon=document.getElementById("telepon").value.trim();

let password=document.getElementById("password").value;

let konfirmasi=document.getElementById("konfirmasi").value;

let pesan=document.getElementById("pesan");

if(nama==""){

pesan.style.color="red";

pesan.innerHTML="Nama harus diisi.";

return;

}

if(email==""){

pesan.style.color="red";

pesan.innerHTML="Email harus diisi.";

return;

}

if(telepon==""){

pesan.style.color="red";

pesan.innerHTML="Nomor HP harus diisi.";

return;

}

if(password.length<8){

pesan.style.color="red";

pesan.innerHTML="Password minimal 8 karakter.";

return;

}

if(password!=konfirmasi){

pesan.style.color="red";

pesan.innerHTML="Konfirmasi password tidak sama.";

return;

}

const akun={

nama:nama,

email:email,

telepon:telepon,

password:password

};

localStorage.setItem("akun",JSON.stringify(akun));

pesan.style.color="green";

pesan.innerHTML="Pendaftaran berhasil.";

setTimeout(function(){

window.location="login.html";

},1500);

});