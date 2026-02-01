import './style.css'
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { SecurityDisplay } from './components/SecurityDisplay';
import { TechStack } from './components/TechStack';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { ScrollCharacter, initScrollCharacter } from './components/ScrollCharacter';

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div class="bg-slate-950 min-h-screen text-slate-50 overflow-x-hidden">
    ${Navbar()}
    <main>
      ${Hero()}
      ${Services()}
      ${SecurityDisplay()}
      ${TechStack()}
      ${WhyChooseUs()}
      ${ContactForm()}
    </main>
    ${Footer()}
    ${ScrollCharacter()}
  </div>
`;

// Initialize Character
initScrollCharacter();

// Logic for Mobile Menu
const menuBtn = document.getElementById('mobile-menu-btn');
const closeBtn = document.getElementById('close-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

function toggleMenu() {
  mobileMenu?.classList.toggle('translate-x-full');
}

menuBtn?.addEventListener('click', toggleMenu);
closeBtn?.addEventListener('click', toggleMenu);
mobileLinks.forEach(link => link.addEventListener('click', toggleMenu));

// Logic for Sticky Navbar
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar?.classList.add('shadow-lg', 'bg-slate-950/95');
    navbar?.classList.remove('bg-slate-950/80');
  } else {
    navbar?.classList.remove('shadow-lg', 'bg-slate-950/95');
    navbar?.classList.add('bg-slate-950/80');
  }
});

// Logic for Form Submission
const form = document.getElementById('contact-form') as HTMLFormElement;
const submitBtn = document.getElementById('submit-btn') as HTMLButtonElement;

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  if (submitBtn) {
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = 'Enviando...';
    submitBtn.disabled = true;

    // Simulate API call
    setTimeout(() => {
      submitBtn.innerHTML = '¡Mensaje Enviado!';
      submitBtn.classList.remove('btn-primary');
      submitBtn.classList.add('bg-green-600', 'text-white');
      form.reset();

      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        submitBtn.classList.add('btn-primary');
        submitBtn.classList.remove('bg-green-600', 'text-white');
      }, 3000);
    }, 1500);
  }
});

// Logic for Animations (Intersection Observer)
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-slide-up');
      entry.target.classList.remove('opacity-0');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Select elements to animate
// We can modify the components to include a specific class or just select sections
document.querySelectorAll('section > div > div, .glass-card, h2').forEach(el => {
  el.classList.add('opacity-0', 'transition-all', 'duration-700');
  observer.observe(el);
});
