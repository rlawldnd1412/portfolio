const revealTargets = document.querySelectorAll(
  '.section-title, .about-content, .project-card, .design-box, .contact-message'
);

revealTargets.forEach((item) => item.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealTargets.forEach((item) => observer.observe(item));



const sweetie = document.querySelector('.walking-sweetie');
sweetie.addEventListener('click', function (e) {
  for (let i = 0; i < 8; i++) {
    const sparkle = document.createElement('span');

    sparkle.classList.add('sweetie-sparkle');
    sparkle.innerHTML = '✦';

    sparkle.style.left =
      (e.clientX + (Math.random() * 80 - 40)) + 'px';

    sparkle.style.top =
      (e.clientY + (Math.random() * 80 - 40)) + 'px';

    document.body.appendChild(sparkle);

    setTimeout(() => {
      sparkle.remove();
    }, 800);
  }
});