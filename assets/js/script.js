
document.addEventListener("DOMContentLoaded", function () {

  /* =====================
     COVER OPEN
  ======================*/
  const btn = document.getElementById("openInvitation");
  const cover = document.getElementById("cover");
  const content = document.getElementById("main-content");
  const music = document.getElementById("music");

  if (btn) {
    btn.addEventListener("click", function () {

      cover.style.transition = "all 1s ease";
      cover.style.opacity = "0";

      setTimeout(() => {
        cover.style.display = "none";
        content.style.display = "block";

        if (window.AOS) {
          AOS.refreshHard();
        }

      }, 1000);

      if (music) music.play();

    });
  }

  /* =====================
     LIGHTBOX GALLERY
  ======================*/
  const images = document.querySelectorAll(".gallery-item img");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const closeBtn = document.getElementById("closeLightbox");

  if (lightbox && lightboxImage && closeBtn) {

    images.forEach(img => {
      img.addEventListener("click", function () {
        lightbox.style.display = "flex";
        lightboxImage.src = this.src;
      });
    });

    closeBtn.addEventListener("click", () => {
      lightbox.style.display = "none";
    });

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        lightbox.style.display = "none";
      }
    });

  }


  /* =====================
     COPY REKENING
  ======================*/
  const copyButton = document.getElementById("copyRekening");

  if (copyButton) {
    copyButton.addEventListener("click", () => {
      const rekening = document.getElementById("rekening").innerText;
      navigator.clipboard.writeText(rekening);
      alert("Nomor rekening berhasil disalin");
    });
  }

  /* =====================
     COUNTDOWN
  ======================*/
  const weddingDate = new Date("2026-06-04T09:00:00+08:00").getTime();

  function updateCountdown() {

    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance < 0) return;

    document.getElementById("days").innerText =
      String(Math.floor(distance / (1000 * 60 * 60 * 24))).padStart(2, "0");

    document.getElementById("hours").innerText =
      String(Math.floor((distance / (1000 * 60 * 60)) % 24)).padStart(2, "0");

    document.getElementById("minutes").innerText =
      String(Math.floor((distance / (1000 * 60)) % 60)).padStart(2, "0");

    document.getElementById("seconds").innerText =
      String(Math.floor((distance / 1000) % 60)).padStart(2, "0");

  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* =====================
     GUEST NAME
  ======================*/
  const params = new URLSearchParams(window.location.search);
  const guest = params.get("to");

  if (guest) {
    const guestElement = document.getElementById("guestName");
    if (guestElement) guestElement.innerHTML = decodeURIComponent(guest);
  }

  /* =====================
     CALENDAR
  ======================*/
  const btnCal = document.getElementById("addToCalendar");

  if (btnCal) {
    btnCal.addEventListener("click", function (e) {
      e.preventDefault();

      const title = "Pernikahan Safruddin & Salmiah";
      const location = "Pulau Kerasian, Kalimantan Selatan";
      const details = "Undangan Pernikahan Safruddin & Salmiah";

      const start = "20260604T010000Z";
      const end = "20260604T050000Z";

      const url =
        "https://www.google.com/calendar/render?action=TEMPLATE" +
        "&text=" + encodeURIComponent(title) +
        "&dates=" + start + "/" + end +
        "&details=" + encodeURIComponent(details) +
        "&location=" + encodeURIComponent(location) +
        "&sf=true&output=xml";

      window.open(url, "_blank");
    });
  }

});

const bottomNav = document.getElementById("bottom-nav");
const bottomFooter = document.getElementById("bottomFooter");

function toggleNav() {
  if (!bottomNav || !bottomFooter) return;

  const rect = bottomFooter.getBoundingClientRect();

  const isVisible = rect.top <= window.innerHeight;

  if (isVisible) {
    bottomNav.classList.add("hide-nav");
  } else {
    bottomNav.classList.remove("hide-nav");
  }
}

window.addEventListener("scroll", toggleNav);
window.addEventListener("load", toggleNav);


