// Mobile Navbar

const menu = document.querySelector(".menu-toggle")
const nav = document.querySelector(".nav-links")
const links = document.querySelectorAll(".nav-links a")

menu.addEventListener("click", () => {

nav.classList.toggle("active")

document.body.classList.toggle("no-scroll")

})

links.forEach(link => {

link.addEventListener("click", () => {

nav.classList.remove("active")
document.body.classList.remove("no-scroll")

})

})


// Scroll Progress Bar

window.onscroll = function(){

let scrollTop = document.documentElement.scrollTop
let height = document.documentElement.scrollHeight - document.documentElement.clientHeight
let scrolled = (scrollTop/height)*100

document.getElementById("progress").style.width = scrolled + "%"

}


// Scroll Reveal Animation

const sections = document.querySelectorAll(".section")

window.addEventListener("scroll", () => {

let triggerBottom = window.innerHeight * 0.85

sections.forEach(sec => {

let sectionTop = sec.getBoundingClientRect().top

if(sectionTop < triggerBottom){

sec.style.opacity = "1"
sec.style.transform = "translateY(0)"

}else{

sec.style.opacity = "0"
sec.style.transform = "translateY(100px)"

}

})

})


// Typing Animation

const typing = document.querySelector(".typing")

const words = [
"Python Developer",
"Full Stack Web Developer"
]

let wordIndex = 0
let charIndex = 0

function type(){

if(charIndex < words[wordIndex].length){

typing.textContent += words[wordIndex].charAt(charIndex)

charIndex++

setTimeout(type,100)

}

else{

setTimeout(erase,1500)

}

}

function erase(){

if(charIndex > 0){

typing.textContent = words[wordIndex].substring(0,charIndex-1)

charIndex--

setTimeout(erase,50)

}

else{

wordIndex++

if(wordIndex >= words.length) wordIndex = 0

setTimeout(type,500)

}

}

type()
