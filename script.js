const typingText = document.getElementById('typing');
const words = ['Front-end Developer','Software Developer','Creative Media Creator','AI & Technology Enthusiast','Photographer & Event Media'];
let wordIndex = 0, charIndex = 0, deleting = false;
function typeEffect(){
  const current = words[wordIndex];
  charIndex += deleting ? -1 : 1;
  typingText.textContent = current.substring(0,charIndex);
  if(!deleting && charIndex === current.length){ deleting = true; setTimeout(typeEffect,1200); return; }
  if(deleting && charIndex === 0){ deleting = false; wordIndex = (wordIndex + 1) % words.length; }
  setTimeout(typeEffect, deleting ? 45 : 85);
}
typeEffect();

const reveals = document.querySelectorAll('.reveal');
function revealOnScroll(){
  reveals.forEach(el=>{
    if(el.getBoundingClientRect().top < window.innerHeight - 90) el.classList.add('active');
  });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

const glow = document.querySelector('.cursor-glow');
window.addEventListener('mousemove', e=>{
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
});