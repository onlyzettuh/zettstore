/* =====================================
   ZETT STORE - SERVICE DATA
===================================== */

const services = {
    freefire: {
        category: "01 / LAYANAN GAMING",
        title: "Free Fire",
        icon: "fa-solid fa-gamepad",

        description:
            "Butuh layanan untuk Free Fire? ZETT STORE menyediakan berbagai layanan digital untuk membantu memenuhi kebutuhan permainanmu. Hubungi kami untuk mengetahui pilihan layanan yang tersedia.",

        items: [
            "Layanan digital Free Fire",
            "Informasi layanan yang tersedia",
            "Konsultasi langsung melalui WhatsApp"
        ],

        message:
            "Halo ZETT STORE, saya ingin bertanya tentang layanan Free Fire."
    },

    mobilelegends: {
        category: "02 / LAYANAN GAMING",
        title: "Mobile Legends",
        icon: "fa-solid fa-gamepad",

        description:
            "Temukan berbagai pilihan layanan digital untuk kebutuhan Mobile Legends. Silakan hubungi kami untuk mendapatkan informasi lebih lanjut.",

        items: [
            "Layanan digital Mobile Legends",
            "Informasi pilihan layanan",
            "Konsultasi langsung melalui WhatsApp"
        ],

        message:
            "Halo ZETT STORE, saya ingin bertanya tentang layanan Mobile Legends."
    },

    sosmed: {
        category: "03 / LAYANAN MEDIA SOSIAL",
        title: "Suntik Sosmed",
        icon: "fa-solid fa-chart-line",

        description:
            "Layanan media sosial untuk membantu memenuhi kebutuhan akun digitalmu. Tersedia pilihan layanan untuk beberapa platform media sosial.",

        items: [
            "Layanan Instagram",
            "Layanan TikTok",
            "Layanan Facebook",
            "Layanan media sosial lainnya",
            "Konsultasi pilihan layanan"
        ],

        message:
            "Halo ZETT STORE, saya ingin bertanya tentang layanan sosial media."
    },

    website: {
        category: "04 / JASA WEBSITE",
        title: "Website Development",
        icon: "fa-solid fa-laptop-code",

        description:
            "Punya ide website untuk kebutuhan pribadi atau bisnis? ZETT STORE menyediakan jasa pembuatan website dengan tampilan menarik, fitur sesuai kebutuhan, serta desain responsif agar nyaman digunakan melalui HP maupun komputer.",

        items: [
            "Website toko online / web store",
            "Website top up game",
            "Website company profile",
            "Website portofolio pribadi",
            "Website landing page promosi",
            "Website organisasi atau sekolah",
            "Pembuatan website sesuai kebutuhan"
        ],

        message:
            "Halo ZETT STORE, saya ingin konsultasi tentang jasa pembuatan website."
    }
};


/* =====================================
   LOADING SCREEN
===================================== */

const loadingScreen = document.getElementById("loadingScreen");

function hideLoadingScreen() {
    if (!loadingScreen || loadingScreen.classList.contains("loaded")) {
        return;
    }

    loadingScreen.classList.add("loaded");

    setTimeout(() => {
        loadingScreen.style.display = "none";
    }, 850);
}

window.addEventListener("load", () => {
    setTimeout(hideLoadingScreen, 700);
});

setTimeout(hideLoadingScreen, 5000);


/* =====================================
   SERVICE MODAL
===================================== */

const modal = document.getElementById("serviceModal");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalClose = document.getElementById("modalClose");

const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalList = document.getElementById("modalList");
const modalIcon = document.getElementById("modalIcon");
const modalPolicy = document.getElementById("modalPolicy");
const modalWhatsapp = document.getElementById("modalWhatsapp");

let lastFocusedElement = null;


function openService(key) {
    const service = services[key];

    if (!service || !modal) return;

    lastFocusedElement = document.activeElement;

    modalCategory.textContent = service.category;
    modalTitle.textContent = service.title;
    modalDescription.textContent = service.description;

    /* GANTI IKON MODAL */
    modalIcon.replaceChildren();

    const icon = document.createElement("i");
    icon.className = service.icon;

    modalIcon.appendChild(icon);

    /* DAFTAR LAYANAN */
    modalList.replaceChildren();

    service.items.forEach(item => {
        const row = document.createElement("div");

        const check = document.createElement("i");
        check.className = "fa-solid fa-check";

        const text = document.createElement("span");
        text.textContent = item;

        row.append(check, text);
        modalList.appendChild(row);
    });

    /* KEBIJAKAN WEBSITE */
    modalPolicy.hidden = key !== "website";

    /* WHATSAPP */
    modalWhatsapp.href =
        "https://wa.me/6285762334701?text=" +
        encodeURIComponent(service.message);

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");

    modalClose.focus();
}


function closeService() {
    if (!modal || !modal.classList.contains("active")) return;

    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("modal-open");

    if (lastFocusedElement) {
        lastFocusedElement.focus();
    }
}


/* KLIK KARTU */
document.querySelectorAll(".service-card").forEach(card => {
    card.addEventListener("click", () => {
        openService(card.dataset.service);
    });
});


/* TUTUP MODAL */
modalClose.addEventListener("click", closeService);
modalBackdrop.addEventListener("click", closeService);

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeService();
    }
});


/* =====================================
   MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});


document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
    });
});


/* =====================================
   CONTACT - ANIMASI PER HURUF
===================================== */

const contactSection = document.querySelector(".contact-section");

document.querySelectorAll(".animated-line").forEach(line => {
    const text = line.textContent.trim();

    line.textContent = "";
    line.setAttribute("aria-label", text);

    [...text].forEach((char, index) => {
        const span = document.createElement("span");

        span.className = "animated-char";
        span.textContent = char === " " ? "\u00A0" : char;

        span.style.setProperty(
            "--char-delay",
            `${index * 0.055}s`
        );

        line.appendChild(span);
    });
});


/* ANIMASI SAAT CONTACT TERLIHAT */
if (contactSection && "IntersectionObserver" in window) {

    const contactObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                contactSection.classList.add("in-view");
                contactObserver.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.25
    });

    contactObserver.observe(contactSection);

} else if (contactSection) {

    contactSection.classList.add("in-view");

}