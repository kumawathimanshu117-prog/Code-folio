// index js
var typed1 = new Typed("#element", {
  strings: [
    "Student",
    "Web Designer",
    "Video Editor",
    "Content Creator",
    "Photography"
  ],
  typeSpeed: 80,
});
// button js
document.addEventListener("DOMContentLoaded", function () {
  const btn = document.getElementById("exploreBtn");

  btn.addEventListener("click", function () {
    window.location.href = "about.html";
  });
});


//contect

document.getElementById("phone").addEventListener("click",function(){
window.location.href="tel:+919602955385";
});

document.getElementById("email").addEventListener("click",function(){
window.location.href="mailto:kumawathimanshu117@email.com";
});

document.getElementById("location").addEventListener("click",function(){
window.open("https://www.google.com/maps?q=Gujarat,India","_blank");
});


//nav
const toggle=document.querySelector(".menu-toggle");
const menu=document.querySelector(".right");

toggle.addEventListener("click",()=>{
menu.classList.toggle("active");
});

document.querySelectorAll(".bar").forEach(bar=>{
bar.addEventListener("click",()=>{
bar.classList.toggle("active");
});
});

//Downloade CV

function downloadPDF() {
    const link = document.createElement('a');
    link.href = 'Himanshu_Kumawat_CV.pdf';
    link.download = 'Himanshu_Kumawat_CV.pdf';
    link.click();
}

