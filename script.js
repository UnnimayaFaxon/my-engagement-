
// ===================== PERSONALISE YOUR INVITATION =====================

const CONFIG = {
  coupleNames: "UNNIMAYA & FAXON",
  engagementDate: "2026-12-28T11:45:00+03:00",
  mapUrl: https://maps.app.goo.gl/zTwB6Qj2vxMS61em6
  rsvpEmail: "manusutheesh867@gmail.com",
  shareText: "You're warmly invited to celebrate the wedding of UNNIMAYA & FAXON. We would love to celebrate with you!"
};


// ===================== INITIALISE WEBSITE =====================

document.addEventListener("DOMContentLoaded", () => {

  const intro = document.getElementById("intro");
  const invitation = document.getElementById("invitation");
  const envelope = document.getElementById("openInvite");
  const openText = document.getElementById("openText");

  let opened = false;


  // ===================== SCROLL REVEAL =====================

  const observer = ("IntersectionObserver" in window)
    ? new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 })
    : null;


  function activateReveal() {
    document.querySelectorAll(".reveal").forEach(element => {
      if (observer) {
        observer.observe(element);
      } else {
        element.classList.add("in-view");
      }
    });
  }


  // ===================== OPEN INVITATION =====================

  function openInvitation() {

    if (opened) return;

    if (!intro || !invitation || !envelope) {
      console.error("Invitation elements are missing. Check index.html IDs.");
      return;
    }

    opened = true;

    envelope.classList.add("open");

    setTimeout(() => {

      intro.classList.add("hide");

      invitation.classList.add("visible");

      invitation.setAttribute("aria-hidden", "false");

      document.body.style.overflow = "";

      activateReveal();

    }, 1150);
  }


  if (envelope) {
    envelope.addEventListener("click", openInvitation);
  }

  if (openText) {
    openText.addEventListener("click", openInvitation);
  }


  // ===================== COUNTDOWN =====================

  const targetDate = new Date(CONFIG.engagementDate).getTime();

  function updateCountdown() {

    if (Number.isNaN(targetDate)) {
      console.error("Invalid engagement date in CONFIG.");
      return;
    }

    const diff = Math.max(0, targetDate - Date.now());

    const values = {
      days: Math.floor(diff / 86400000),
      hours: Math.floor(diff / 3600000) % 24,
      minutes: Math.floor(diff / 60000) % 60,
      seconds: Math.floor(diff / 1000) % 60
    };

    Object.entries(values).forEach(([id, value]) => {

      const element = document.getElementById(id);

      if (element) {
        element.textContent =
          id === "days"
            ? String(value).padStart(3, "0")
            : String(value).padStart(2, "0");
      }

    });
  }

  updateCountdown();

  setInterval(updateCountdown, 1000);


  // ===================== GOOGLE MAPS =====================

  const mapLink = document.getElementById("mapLink");

  if (mapLink) {
    mapLink.href = CONFIG.mapUrl;
    mapLink.target = "_blank";
    mapLink.rel = "noopener noreferrer";
  }


  // ===================== RSVP FORM =====================

  const rsvpForm = document.getElementById("rsvpForm");

  if (rsvpForm) {

    rsvpForm.addEventListener("submit", event => {

      event.preventDefault();

      const data = new FormData(event.currentTarget);

      const body = [
        "Wedding RSVP",
        `Name: ${data.get("name") || ""}`,
        `Contact: ${data.get("contact") || ""}`,
        `Attendance: ${data.get("attendance") || ""}`,
        `Guests: ${data.get("guests") || ""}`,
        `Message: ${data.get("message") || "—"}`
      ].join("\n");

      const email = CONFIG.rsvpEmail;

      if (!email || email === "your-email@example.com") {

        const note = document.getElementById("formNote");

        if (note) {
          note.textContent = "Please configure the RSVP email address.";
        }

        return;
      }

      window.location.href =
        `mailto:${email}?subject=${encodeURIComponent("Wedding RSVP")}&body=${encodeURIComponent(body)}`;

    });

  }


  // ===================== WHATSAPP SHARING =====================

  const whatsappShare = document.getElementById("whatsappShare");

  if (whatsappShare) {

    const shareUrl = window.location.href;

    const shareMessage = `${CONFIG.shareText}\n${shareUrl}`;

    whatsappShare.href =
      `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;

    whatsappShare.target = "_blank";

    whatsappShare.rel = "noopener noreferrer";
  }


  // ===================== GALLERY LIGHTBOX =====================

  const lightbox = document.getElementById("lightbox");

  const lightboxImage = document.getElementById("lightboxImage");

  const closeLightboxButton = document.getElementById("closeLightbox");


  function closeLightbox() {

    if (!lightbox) return;

    lightbox.classList.remove("show");

    lightbox.setAttribute("aria-hidden", "true");

    if (lightboxImage) {
      lightboxImage.src = "";
    }

  }


  if (lightbox && lightboxImage) {

    document.querySelectorAll(".gallery-item").forEach(item => {

      item.addEventListener("click", () => {

        lightboxImage.src = item.dataset.full || item.querySelector("img")?.src || "";

        lightbox.classList.add("show");

        lightbox.setAttribute("aria-hidden", "false");

      });

    });


    lightbox.addEventListener("click", event => {

      if (event.target === lightbox) {
        closeLightbox();
      }

    });

  }


  if (closeLightboxButton) {
    closeLightboxButton.addEventListener("click", closeLightbox);
  }


  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
      closeLightbox();
    }

  });


  console.log("Wedding invitation website initialised successfully.");
// ===== WEDDING BACKGROUND MUSIC =====

const weddingMusic = document.getElementById("weddingMusic");
const musicToggle = document.getElementById("musicToggle");

async function startWeddingMusic() {
  if (!weddingMusic) return;

  try {
    weddingMusic.volume = 0.35;
    await weddingMusic.play();

    if (musicToggle) {
      musicToggle.classList.add("playing");
      musicToggle.textContent = "♫";
      musicToggle.setAttribute("aria-label", "Pause music");
    }
  } catch (error) {
    console.log("Music could not start:", error);
  }
}

if (envelope) {
  envelope.addEventListener("click", startWeddingMusic, { once: true });
}

if (openText) {
  openText.addEventListener("click", startWeddingMusic, { once: true });
}

if (musicToggle && weddingMusic) {
  musicToggle.addEventListener("click", async () => {

    if (weddingMusic.paused) {
      await startWeddingMusic();
    } else {
      weddingMusic.pause();
      musicToggle.classList.remove("playing");
      musicToggle.textContent = "♪";
      musicToggle.setAttribute("aria-label", "Play music");
    }

  });
}
});

