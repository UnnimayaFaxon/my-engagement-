// ===================== PERSONALISE YOUR INVITATION =====================
const CONFIG = {
  coupleNames: "FAXON & UNNIMAYA",
  engagementDate: "2026-12-28T11:45:00+03:00",
  // Replace with your real venue and Google Maps search/location URL.
  mapUrl: "https://www.google.com/maps/search/?api=1&query=St+Marys+Church+Kerala",
  // Add your email address here. RSVP opens the visitor's email app.
  rsvpEmail: "manusutheesh867@gmail.com",
  shareText: "You're warmly invited to celebrate the wedding of Alex & Maya on 18 April 2027. We would love to celebrate with you!"
};

const intro = document.getElementById("intro");
const invitation = document.getElementById("invitation");
const envelope = document.getElementById("openInvite");
let opened = false;

function openInvitation() {
  if (opened) return;
  opened = true;
  envelope.classList.add("open");
  setTimeout(() => {
    intro.classList.add("hide");
    invitation.classList.add("visible");
    invitation.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "";
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
  }, 1150);
}
document.getElementById("openInvite").addEventListener("click", openInvitation);
document.getElementById("openText").addEventListener("click", openInvitation);

// Countdown
const targetDate = new Date(CONFIG.weddingDate).getTime();
function updateCountdown() {
  const diff = Math.max(0, targetDate - Date.now());
  const values = {
    days: Math.floor(diff / 86400000),
    hours: Math.floor(diff / 3600000) % 24,
    minutes: Math.floor(diff / 60000) % 60,
    seconds: Math.floor(diff / 1000) % 60
  };
  Object.entries(values).forEach(([id, value]) => {
    document.getElementById(id).textContent = id === "days" ? String(value).padStart(3, "0") : String(value).padStart(2, "0");
  });
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Scroll reveal
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

// Google Maps link
document.getElementById("mapLink").href = CONFIG.mapUrl;

// RSVP: GitHub Pages is static, so this creates an email draft rather than storing submissions.
// For automatic online collection, connect Formspree or Google Forms (setup notes in README).
document.getElementById("rsvpForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const body = [
    "Wedding RSVP",
    `Name: ${data.get("name")}`,
    `Contact: ${data.get("contact")}`,
    `Attendance: ${data.get("attendance")}`,
    `Guests: ${data.get("guests")}`,
    `Message: ${data.get("message") || "—"}`
  ].join("\n");
  const email = CONFIG.rsvpEmail;
  if (email === "your-email@example.com") {
    document.getElementById("formNote").textContent = "Setup needed: open script.js and replace rsvpEmail with your email address. Then RSVP submissions will open as an email draft.";
    return;
  }
  window.location.href = `mailto:${email}?subject=${encodeURIComponent("Wedding RSVP")}&body=${encodeURIComponent(body)}`;
});

// WhatsApp sharing
const shareUrl = window.location.href;
const shareMessage = `${CONFIG.shareText}\n${shareUrl}`;
document.getElementById("whatsappShare").href = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;

// Gallery lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
document.querySelectorAll(".gallery-item").forEach(item => {
  item.addEventListener("click", () => {
    lightboxImage.src = item.dataset.full;
    lightbox.classList.add("show");
    lightbox.setAttribute("aria-hidden", "false");
  });
});
function closeLightbox() {
  lightbox.classList.remove("show");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
}
document.getElementById("closeLightbox").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeLightbox(); });
