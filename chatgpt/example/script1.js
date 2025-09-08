const sections = document.querySelectorAll('.section');

// Create a timeline for the animations
const tl = gsap.timeline({ paused: true });

// Define the animations for each section
sections.forEach((section, index) => {
  tl.fromTo(
    section,
    { opacity: 0, y: 100 },
    { opacity: 1, y: 0, duration: 1 },
    `-=${1 - index * 0.2}`
  );
});

// Function to play the animations when triggered
function playAnimations() {
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const triggerPoint = sectionTop + sectionHeight / 2 - window.innerHeight / 2;

    if (window.pageYOffset > triggerPoint) {
      section.classList.add('active');
    } else {
      section.classList.remove('active');
    }
  });
}

// Attach the scroll event listener
window.addEventListener('scroll', playAnimations);
