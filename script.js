/* ==========================================
        PORTFOLIO JAVASCRIPT
========================================== */

/* ==========================================
        PAGE LOADER
========================================== */
window.addEventListener("load",()=>{
    const loader=document.getElementById("loader");
    if(loader){
        loader.style.opacity="0";
        setTimeout(()=>{
            loader.style.display="none";
        },500);
    }
});

/* ==========================================
        PROJECT ACCORDION
========================================== */
const projectButtons=document.querySelectorAll(".project-btn");
projectButtons.forEach(button=>{
    button.innerHTML="▶ "+button.textContent.trim();
    button.addEventListener("click",function(){
        const details=this.nextElementSibling;
        const isOpen=details.classList.contains("show");

        // close all
        document.querySelectorAll(".project-details")
        .forEach(item=>{
            item.classList.remove("show");
        });

        document.querySelectorAll(".project-btn")
        .forEach(btn=>{
            btn.classList.remove("active");
            btn.innerHTML=
            "▶ "+btn.textContent
            .replace("▶","")
            .replace("▼","")
            .trim();
        });

        // open clicked
        if(!isOpen){
            details.classList.add("show");
            this.classList.add("active");
            this.innerHTML=
            "▼ "+
            this.textContent
            .replace("▶","")
            .trim();
        }
    });
});

/* ==========================================
        BACK TO TOP BUTTON
========================================== */

const topBtn=document.getElementById("topBtn");
if(topBtn){
window.addEventListener("scroll",()=>{
    if(window.scrollY>300){
        topBtn.classList.add("show");
    }

    else{
        topBtn.classList.remove("show");
    }
});

topBtn.addEventListener("click",()=>{
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
});
}

/* ==========================================
        CONTACT FORM
========================================== */
const contactForm=document.querySelector("#contact form");
if(contactForm){
contactForm.addEventListener("submit",(e)=>{
    e.preventDefault();
    alert(
    "Thank you! Your message has been received."
    );
    contactForm.reset();
});
}

/* ==========================================
        ACTIVE NAVBAR
========================================== */
const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll("nav a");
window.addEventListener("scroll",()=>{
let current="";
sections.forEach(section=>{

const sectionTop=
section.offsetTop-150;

if(scrollY>=sectionTop){
current=section.getAttribute("id");
}
});

navLinks.forEach(link=>{

link.classList.remove("active");

if(
link.getAttribute("href")
===
"#"+current
){

link.classList.add("active");
}
});
});


/* ==========================================
        TYPING ANIMATION
========================================== */
const typingText=
document.getElementById("typing");

if(typingText){
const words=[
"Frontend Developer",
"Computer Science Student",
"Web Designer",
"Problem Solver"
];

let wordIndex=0;
let charIndex=0;
let deleting=false;
function typeEffect(){
let currentWord=
words[wordIndex];

if(!deleting){
typingText.textContent=
currentWord.substring(
0,
charIndex++
);

if(charIndex>
currentWord.length){
deleting=true;
setTimeout(typeEffect,1000);
return;
}
}

else{
typingText.textContent=
currentWord.substring(
0,
charIndex--
);

if(charIndex===0){
deleting=false;
wordIndex=
(wordIndex+1)%words.length;
}
}

setTimeout(typeEffect,100);
}

typeEffect();
}

/* ==========================================
        SCROLL REVEAL ANIMATION
========================================== */
const revealElements=
document.querySelectorAll(".reveal");

function reveal(){

revealElements.forEach(element=>{

const windowHeight=
window.innerHeight;

const elementTop=
element.getBoundingClientRect().top;

if(elementTop<
windowHeight-100){

element.classList.add("active");
}
});
}

window.addEventListener(
"scroll",
reveal
);

reveal()

/* ==========================================
        MOBILE NAV READY
========================================== */

const menuBtn=
document.querySelector(".menu-btn");

const navMenu=
document.querySelector("nav ul");
if(menuBtn && navMenu){
menuBtn.addEventListener("click",()=>{
navMenu.classList.toggle("open");
});
}