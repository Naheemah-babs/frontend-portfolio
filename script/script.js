// =============================
// NAHEEMOT BABATUNDE PORTFOLIO
// =============================

// --- Navbar scroll effect ---
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// --- Mobile hamburger menu ---
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  }
});

// --- Active nav link on scroll ---
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

function updateActiveNav() {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 100) {
      current = section.getAttribute('id');
    }
  });
  navItems.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}
window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();

// --- Scroll fade-in with stagger ---
const animatables = document.querySelectorAll(
  '.hero-text, .hero-img-wrap, .tech-item, .project-card, .section-title, .section-sub, .section-eyebrow, .contact-card, .resume-card, .resume-instructions, .hero-stats, .scroll-hint'
);
animatables.forEach(el => el.classList.add('fade-up'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const siblings = [...(entry.target.parentElement?.querySelectorAll('.fade-up') || [])];
      const idx = siblings.indexOf(entry.target);
      const delay = idx >= 0 ? idx * 80 : 0;
      setTimeout(() => entry.target.classList.add('visible'), delay);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

animatables.forEach(el => observer.observe(el));

// --- Resume: Upload + Download logic ---
const resumeUpload = document.getElementById('resume-upload');
const resumeDownloadBtn = document.getElementById('resume-download-btn');
const resumeFilename = document.getElementById('resume-filename');
const resumeHint = document.getElementById('resume-hint');
const uploadStatus = document.getElementById('resume-upload-status');

// Check if a resume file exists at the default path by trying to fetch it
async function checkDefaultResume() {
  try {
    const res = await fetch('resume.pdf', { method: 'HEAD' });
    if (res.ok) {
      resumeHint.textContent = 'Resume ready to download';
      resumeHint.style.color = '#26c280';
    }
  } catch (e) {
    // File doesn't exist yet — hint text stays as default
  }
}
checkDefaultResume();

// Handle file upload (creates a temporary blob URL for download in-session)
if (resumeUpload) {
  resumeUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    const maxSize = 10 * 1024 * 1024; // 10MB

    if (!allowedTypes.includes(file.type)) {
      uploadStatus.textContent = '⚠ Please upload a PDF or Word document.';
      uploadStatus.style.color = '#e74c3c';
      return;
    }
    if (file.size > maxSize) {
      uploadStatus.textContent = '⚠ File too large. Maximum size is 10MB.';
      uploadStatus.style.color = '#e74c3c';
      return;
    }

    // Create a temporary object URL for download
    const objectUrl = URL.createObjectURL(file);
    resumeDownloadBtn.href = objectUrl;
    resumeDownloadBtn.setAttribute('download', file.name);

    // Update UI
    resumeFilename.textContent = file.name;
    resumeHint.textContent = 'Ready to download ✓';
    resumeHint.style.color = '#26c280';
    uploadStatus.textContent = `✓ "${file.name}" loaded successfully!`;
    uploadStatus.style.color = '#26c280';

    // Clear status after 4s
    setTimeout(() => { uploadStatus.textContent = ''; }, 4000);
  });
}
