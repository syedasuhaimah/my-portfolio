// Smooth scroll effect for navigation
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});

// Form submission simulation
const form = document.getElementById("contactForm");
const message = document.getElementById("formMessage");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  message.textContent = "✅ Thank you! Your message has been sent.";
  form.reset();
});
// Copy email to clipboard
document.getElementById('copyEmail').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('syedasuhaimah@gmail.com');
    const btn = document.getElementById('copyEmail');
    const prev = btn.innerText;
    btn.innerText = 'Copied!';
    setTimeout(() => (btn.innerText = prev), 1800);
  } catch (e) {
    alert('Could not copy. Please copy manually: syedasuhaimah@gmail.com');
  }
});

// Handle contact form
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const message = document.getElementById('message').value.trim();
  const subject = encodeURIComponent(
    name ? `Website inquiry from ${name}` : 'Website inquiry'
  );
  const body = encodeURIComponent(message + '\n\n— Sent from portfolio site');
  window.location.href = `mailto:syedasuhaimah@gmail.com?subject=${subject}&body=${body}`;
});
