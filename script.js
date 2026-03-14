const menuToggle=document.getElementById("menuToggle")
const navLinks=document.getElementById("navLinks")

menuToggle.addEventListener("click",function(){
navLinks.classList.toggle("show")
})

const form=document.getElementById("contactForm")
const message=document.getElementById("formMessage")

form.addEventListener("submit",function(e){
e.preventDefault()
message.innerText="Your message has been sent successfully!"
form.reset()
})

const text="Hi, I'm Priyanshu"
let index=0

function typing(){
if(index<text.length){
document.getElementById("typing").innerHTML+=text.charAt(index)
index++
setTimeout(typing,80)
}
}

typing()

const reveals=document.querySelectorAll(".reveal")

function revealOnScroll(){
for(let i=0;i<reveals.length;i++){
const windowHeight=window.innerHeight
const elementTop=reveals[i].getBoundingClientRect().top
const visible=100
if(elementTop<windowHeight-visible){
reveals[i].classList.add("active")
}
}
}

window.addEventListener("scroll",revealOnScroll)
