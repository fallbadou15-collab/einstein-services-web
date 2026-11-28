/* ===== Einstein Services — code.js ===== */

// FAQ accordéon
document.querySelectorAll(".faq-q").forEach((q) => {
  q.addEventListener("click", () => {
    const answer = q.nextElementSibling;
    const isOpen = q.classList.contains("open");
    // Fermer tous les autres
    document.querySelectorAll(".faq-q").forEach((other) => {
      other.classList.remove("open");
      other.nextElementSibling.style.maxHeight = null;
    });
    if (!isOpen) {
      q.classList.add("open");
      answer.style.maxHeight = answer.scrollHeight + "px";
    }
  });
});

document.querySelectorAll(".form-services-dropdown").forEach((dropdown) => {
  const count = dropdown.querySelector(".form-services-count");
  if (!count) return;

  const updateCount = () => {
    const selectedCount = dropdown.querySelectorAll(
      'input[name="service"]:checked',
    ).length;
    count.textContent =
      selectedCount === 0
        ? dropdown.dataset.emptyLabel
        : `${selectedCount} ${
            selectedCount === 1
              ? dropdown.dataset.oneLabel
              : dropdown.dataset.manyLabel
          }`;
  };

  dropdown
    .querySelectorAll('input[name="service"]')
    .forEach((input) => input.addEventListener("change", updateCount));

  const form = dropdown.closest("form");
  if (form) {
    form.addEventListener("reset", () => window.setTimeout(updateCount, 0));
  }

  updateCount();
});

const WHATSAPP_NUMBER = "221787927373";

window.EINSTEIN_EMAIL_CONFIG = {
  recipient: "contact@einstein-services.com",
  serviceId: "",
  templateId: "",
  publicKey: "",
};

function openWhatsAppFallback(message) {
  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
    "_blank",
  );
}

async function sendContactRequest(form) {
  const data = new FormData(form);
  const isEnglish = document.documentElement.lang === "en";
  const name = data.get("nom") || data.get("name") || "";
  const email = data.get("email") || "";
  const phone = data.get("tel") || data.get("phone") || "";
  const country = data.get("country") || "";
  const destination = data.get("destination") || "";
  const services = data
    .getAll("service")
    .filter((value) => typeof value === "string" && value.trim());
  const otherService = String(data.get("service_other") || "").trim();
  if (otherService) {
    services.push(isEnglish ? `Other: ${otherService}` : `Autre : ${otherService}`);
  }
  const service = services.join(", ");
  const termsAccepted = data.get("terms") === "accepted";
  const privacyConsent = data.get("privacy_consent") === "accepted";
  const newsletterOptIn = data.get("newsletter") === "yes";
  const message = data.get("message") || "";

  const content = isEnglish
    ? `Hello Einstein Services,\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nCountry: ${country}\nDestination: ${destination || "not specified"}\nServices: ${service || "not specified"}\nTerms accepted: ${termsAccepted ? "Yes" : "No"}\nData processing consent: ${privacyConsent ? "Yes" : "No"}\nNewsletter opt-in: ${newsletterOptIn ? "Yes" : "No"}\n\nMessage:\n${message}`
    : `Bonjour Einstein Services,\n\nNom : ${name}\nEmail : ${email}\nTéléphone : ${phone || "non renseigné"}\nPays : ${country}\nDestination : ${destination || "non précisée"}\nServices : ${service || "non précisé"}\nConditions générales acceptées : ${termsAccepted ? "Oui" : "Non"}\nConsentement au traitement des données : ${privacyConsent ? "Oui" : "Non"}\nInscription à la newsletter : ${newsletterOptIn ? "Oui" : "Non"}\n\nMessage :\n${message}`;

  const config = window.EINSTEIN_EMAIL_CONFIG;
  if (config.serviceId && config.templateId && config.publicKey) {
    if (!window.emailjs) {
      await new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/index.min.js";
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });
    }
    window.emailjs.init({ publicKey: config.publicKey });
    await window.emailjs.send(config.serviceId, config.templateId, {
      from_name: name,
      from_email: email,
      phone,
      country,
      destination,
      service,
      terms_accepted: termsAccepted ? "yes" : "no",
      privacy_consent: privacyConsent ? "yes" : "no",
      newsletter_optin: newsletterOptIn ? "yes" : "no",
      message,
      to_email: config.recipient,
    });
    return "email";
  }

  openWhatsAppFallback(content);
  return "whatsapp";
}

const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;

    const submitButton = form.querySelector('[type="submit"]');
    if (submitButton) {
      submitButton.disabled = true;
    }

    const isEnglish = document.documentElement.lang === "en";
    const status =
      document.getElementById("formOk") ||
      document.getElementById("formMsg");

    try {
      const sentBy = await sendContactRequest(form);
      if (status) {
        status.hidden = false;
        status.className = status.className.replace(/\bko\b/g, "").trim() + " ok";
        status.textContent =
          sentBy === "email"
            ? (isEnglish
                ? "Your request has been sent. A member of Einstein Services will contact you."
                : "Votre demande a été envoyée. Un conseiller Einstein Services vous contactera.")
            : (isEnglish
                ? "WhatsApp is open with your request. Send the message to complete it."
                : "WhatsApp est ouvert avec votre demande. Envoyez le message pour la transmettre.");
      }
      if (sentBy === "email") form.reset();
    } catch (_error) {
      if (status) {
        status.hidden = false;
        status.className = status.className.replace(/\bok\b/g, "").trim() + " ko";
        status.textContent =
          isEnglish
            ? "The request could not be sent. Please use WhatsApp or call our team."
            : "Votre demande n’a pas pu être envoyée. Utilisez WhatsApp ou appelez notre équipe.";
      }
    } finally {
      if (submitButton) submitButton.disabled = false;
    }
  });
}

// Animations d'apparition au scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);
document
  .querySelectorAll(".card, .dest, .temoin, .step, .steps, .trust")
  .forEach((el) => observer.observe(el));

// ===== Formulaire d'évaluation de profil =====
// Envoi vers WhatsApp (même mécanique que le formulaire de contact)
const profilForm = document.getElementById("profilForm");
if (profilForm) {
  profilForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(profilForm);
    const msg =
      `Bonjour Einstein Services ! 👋\n\n` +
      `📋 Évaluation de profil :\n` +
      `• Niveau : ${d.get("niveau")}\n` +
      `• Moyenne : ${d.get("moyenne")}/20\n` +
      `• Destination : ${d.get("destination")}\n` +
      `• Budget annuel : ${d.get("budget")}\n` +
      `• Domaine : ${d.get("domaine")}\n` +
      `• Téléphone : ${d.get("tel")}\n\n` +
      `Je souhaite échanger avec un conseiller au sujet de mon projet.`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
      "_blank",
    );
    document.getElementById("profilOk").hidden = false;
    profilForm.reset();
  });
}

// Ombre de la navbar au scroll
const navbar = document.querySelector(".navbar");
if (navbar) {
  const onScroll = () =>
    navbar.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

if (!document.querySelector(".lang-switch")) {
  const fileName = window.location.pathname.split("/").pop() || "index.html";
  const isEnglish = document.documentElement.lang === "en" || fileName.endsWith("-en.html");
  const frenchPage = isEnglish
    ? (fileName === "index-en.html" ? "index.html" : fileName.replace("-en.html", ".html"))
    : fileName;
  const englishPage = isEnglish
    ? fileName
    : (fileName === "index.html" ? "index-en.html" : fileName.replace(".html", "-en.html"));

  const switcher = document.createElement("div");
  switcher.className = "lang-switch";
  switcher.setAttribute("aria-label", isEnglish ? "Language switch" : "Choix de la langue");
  switcher.innerHTML = `
    <a href="${frenchPage}" class="lang-opt${isEnglish ? "" : " active"}" hreflang="fr" title="Français" aria-label="Français">
      <img src="img/flags/fr.svg" alt="Français" width="22" height="16">
    </a>
    <a href="${englishPage}" class="lang-opt${isEnglish ? " active" : ""}" hreflang="en" title="English" aria-label="English">
      <img src="img/flags/gb.svg" alt="English" width="22" height="16">
    </a>`;

  const inner = document.querySelector(".nav-inner, .u-nav-inner, header.site .wrap");
  if (inner) {
    const burger = inner.querySelector("#burger, .u-burger, .burger, .site-menu-toggle");
    if (burger) inner.insertBefore(switcher, burger);
    else inner.appendChild(switcher);
  }
}
