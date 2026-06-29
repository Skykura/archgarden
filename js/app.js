let images=[
"images/gallery/lounge.jpg",
"images/gallery/kitchen.jpg",
"images/gallery/bedroom1.jpg",
"images/gallery/bathroom.jpg",
"images/gallery/toilet.jpg",
"images/gallery/entrance.jpg",
"images/gallery/parking.jpg"
];

let current=0;

function openLightbox(i){
current=i;
document.getElementById("lightbox").style.display="flex";
document.getElementById("lightbox-img").src=images[i];
}

function closeLightbox(){
document.getElementById("lightbox").style.display="none";
}

function toggleMenu(){
document.getElementById("navLinks").classList.toggle("active");
}

function closeMenu(){
document.getElementById("navLinks").classList.remove("active");
}

/* LANGUAGE */
let lang="en";

function toggleLanguage(){
lang=lang==="en"?"jp":"en";

document.querySelectorAll("[data-en]").forEach(el=>{
let v=el.getAttribute("data-"+lang);
if(v) el.innerText=v;
});
}