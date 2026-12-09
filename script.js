/* ==========================================================================
   ALVA Saúde e Terapias — interações do site
   ========================================================================== */

(() => {
  "use strict";

  const doc = document;
  doc.documentElement.classList.add("js");
  const body = doc.body;
  const header = doc.querySelector(".site-header");
  const navToggle = doc.querySelector(".nav-toggle");
  const nav = doc.getElementById("menu-principal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const desktopQuery = window.matchMedia("(min-width: 901px)");

  /* Navegação móvel
     ====================================================================== */

  const closeNav = ({ returnFocus = false } = {}) => {
    if (!header || !navToggle) return;
    const wasOpen = header.classList.contains("nav-open");

    header.classList.remove("nav-open");
    body.classList.remove("nav-open");
    doc.documentElement.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Abrir menu");

    if (wasOpen && returnFocus) {
      navToggle.focus();
    }
  };

  const openNav = () => {
    if (!header || !navToggle) return;
    header.classList.add("nav-open");
    body.classList.add("nav-open");
    doc.documentElement.classList.add("nav-open");
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "Fechar menu");
  };

  if (header && navToggle && nav) {
    navToggle.addEventListener("click", () => {
      if (header.classList.contains("nav-open")) {
        closeNav();
      } else {
        openNav();
      }
    });

    header.addEventListener("click", (event) => {
      if (event.target.closest('a[href^="#"]')) {
        closeNav();
      }
    });

    doc.addEventListener("click", (event) => {
      if (
        header.classList.contains("nav-open") &&
        !header.contains(event.target)
      ) {
        closeNav();
      }
    });

    doc.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && header.classList.contains("nav-open")) {
        closeNav({ returnFocus: true });
      }
    });

    const onViewportChange = (event) => {
      if (event.matches) closeNav();
    };

    if (typeof desktopQuery.addEventListener === "function") {
      desktopQuery.addEventListener("change", onViewportChange);
    } else {
      desktopQuery.addListener(onViewportChange);
    }
  }

  /* Cabeçalho, secção ativa e ano
     ====================================================================== */

  const navLinks = [...doc.querySelectorAll("[data-nav]")];
  const trackedSections = [...doc.querySelectorAll("main section[id]")].filter(
    (section) => navLinks.some((link) => link.dataset.nav === section.id)
  );

  let scrollTicking = false;

  const updateOnScroll = () => {
    scrollTicking = false;

    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    }

    if (!trackedSections.length) return;

    const marker = (header ? header.offsetHeight : 0) + 130;
    let activeId = "";

    trackedSections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= marker && rect.bottom > marker) {
        activeId = section.id;
      }
    });

    const atPageEnd =
      window.innerHeight + window.scrollY >=
      doc.documentElement.scrollHeight - 16;

    if (atPageEnd) activeId = "contactos";

    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.nav === activeId);
    });
  };

  const requestScrollUpdate = () => {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(updateOnScroll);
  };

  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate, { passive: true });
  updateOnScroll();

  doc.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  /* Animações de entrada
     ====================================================================== */

  const revealElements = [...doc.querySelectorAll("[data-reveal]")];

  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -8% 0px",
      }
    );

    revealElements.forEach((element) => revealObserver.observe(element));
  }

  /* Perguntas frequentes: apenas uma resposta aberta
     ====================================================================== */

  const faqItems = [...doc.querySelectorAll(".faq details")];

  faqItems.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;
      faqItems.forEach((other) => {
        if (other !== item) other.open = false;
      });
    });
  });

  /* Botão flutuante: esconder sobre marcações e rodapé
     ====================================================================== */

  const floatButton = doc.querySelector(".whatsapp-float");
  const floatRegions = [
    doc.querySelector(".booking"),
    doc.querySelector(".footer"),
  ].filter(Boolean);

  if (floatButton && floatRegions.length && "IntersectionObserver" in window) {
    const visibleRegions = new Set();
    const floatObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleRegions.add(entry.target);
          } else {
            visibleRegions.delete(entry.target);
          }
        });

        floatButton.classList.toggle("is-hidden", visibleRegions.size > 0);
      },
      { threshold: 0 }
    );

    floatRegions.forEach((region) => floatObserver.observe(region));
  }

  /* Formulário de marcação
     ====================================================================== */

  const form = doc.getElementById("booking-form");
  const formStatus = doc.getElementById("form-status");
  const formWrap = doc.querySelector(".booking__form-wrap");
  const nameField = doc.getElementById("name");
  const phoneField = doc.getElementById("phone");
  const emailField = doc.getElementById("email");
  const serviceField = doc.getElementById("service");
  const professionalField = doc.getElementById("professional");
  const dateField = doc.getElementById("date");
  const messageField = doc.getElementById("message");
  const consentField = doc.getElementById("consent");

  const CLINIC_WHATSAPP = "351912345678";
  const CLINIC_EMAIL = "ola@alva-clinica.pt";

  const clean = (value) => String(value || "").replace(/\s+/g, " ").trim();

  const setSelectValue = (select, value) => {
    if (!select || !value) return false;
    const option = [...select.options].find(
      (item) => item.value === value || clean(item.textContent).startsWith(value)
    );
    if (!option) return false;
    select.value = option.value;
    select.setCustomValidity("");
    select.dispatchEvent(new Event("change", { bubbles: true }));
    return true;
  };

  if (dateField) {
    const now = new Date();
    const localToday = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getDate()).padStart(2, "0"),
    ].join("-");
    dateField.min = localToday;
  }

  if (formWrap && serviceField) {
    doc.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-book-service]");
      if (!trigger) return;

      const service = trigger.dataset.bookService;
      const professional = trigger.dataset.bookProfessional;
      const serviceSelected = setSelectValue(serviceField, clean(service));

      if (professionalField) {
        if (professional) {
          setSelectValue(professionalField, clean(professional));
        } else {
          professionalField.value = "Sem preferência";
          professionalField.setCustomValidity("");
        }
      }

      if (!serviceSelected) return;

      formWrap.classList.add("is-prefilled");
      window.setTimeout(() => {
        formWrap.classList.remove("is-prefilled");
      }, 2200);

      if (formStatus) {
        formStatus.textContent = `Serviço selecionado: ${serviceField.value}. Complete os seus dados para enviar o pedido.`;
      }
    });
  }

  if (form) {
    const fields = [
      nameField,
      phoneField,
      emailField,
      serviceField,
      professionalField,
      dateField,
      messageField,
      consentField,
    ].filter(Boolean);

    const customMessages = {
      name: "Indique o seu nome.",
      phone: "Indique um número de telefone válido.",
      email: "Introduza um endereço de email válido.",
      service: "Escolha o serviço pretendido.",
      date: "Escolha uma data válida, a partir de hoje.",
      consent:
        "Para enviar o pedido, autorize o contacto da ALVA e a consulta da Política de Privacidade.",
    };

    const messageFor = (field) => {
      if (field.validity.valueMissing) {
        return customMessages[field.id] || "Preencha este campo.";
      }
      if (field.validity.typeMismatch) {
        return customMessages[field.id] || "Verifique o valor introduzido.";
      }
      if (field.validity.patternMismatch) {
        return customMessages[field.id] || "Verifique o formato do valor.";
      }
      if (field.validity.tooShort) {
        return customMessages[field.id] || "O valor é demasiado curto.";
      }
      if (field.validity.rangeUnderflow) {
        return customMessages[field.id] || "Escolha uma data válida.";
      }
      return "Verifique este campo.";
    };

    fields.forEach((field) => {
      field.addEventListener("invalid", () => {
        field.setCustomValidity(messageFor(field));
      });

      const clearValidity = () => {
        field.setCustomValidity("");
        if (formStatus) formStatus.textContent = "";
      };

      field.addEventListener("input", clearValidity);
      field.addEventListener("change", clearValidity);
    });

    const showStatus = (html) => {
      if (!formStatus) return;
      formStatus.innerHTML = html;
    };

    const buildMessage = () => {
      const data = new FormData(form);
      const value = (key) => clean(data.get(key));
      const period = value("period") || "Indiferente";
      const rawDate = value("date");
      const prettyDate = rawDate
        ? rawDate.split("-").reverse().join("/")
        : "A combinar";

      const lines = [
        "Olá, gostaria de fazer um pedido de marcação na ALVA Saúde e Terapias.",
        "",
        `Nome: ${value("name")}`,
        `Telefone: ${value("phone")}`,
      ];

      if (value("email")) lines.push(`Email: ${value("email")}`);

      lines.push(`Serviço: ${value("service")}`);

      if (value("professional") && value("professional") !== "Sem preferência") {
        lines.push(`Profissional: ${value("professional")}`);
      }

      lines.push(`Data preferida: ${prettyDate}`, `Período: ${period}`);

      if (value("message")) {
        lines.push("", `Nota: ${value("message")}`);
      }

      lines.push(
        "",
        "Pedido preparado através do site. A marcação fica sujeita a confirmação por parte da equipa."
      );

      return lines.join("\n");
    };

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      if (formStatus) formStatus.textContent = "";

      fields.forEach((field) => field.setCustomValidity(""));

      if (!form.checkValidity()) {
        form.reportValidity();
        const firstInvalid = form.querySelector(
          "input:invalid, select:invalid, textarea:invalid"
        );
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const method = event.submitter ? event.submitter.dataset.method : "whatsapp";
      const message = buildMessage();
      const service = serviceField ? serviceField.value : "Marcação";

      if (method === "email") {
        const subject = `Pedido de marcação — ${service}`;
        const mailto = `mailto:${CLINIC_EMAIL}?subject=${encodeURIComponent(
          subject
        )}&body=${encodeURIComponent(message)}`;

        window.location.href = mailto;

        showStatus(
          `O seu pedido foi preparado no programa de email. Se nada abrir, <a href="${mailto}">clique aqui para tentar novamente</a> ou <a href="https://wa.me/${CLINIC_WHATSAPP}?text=${encodeURIComponent(
            message
          )}" target="_blank" rel="noopener">envie por WhatsApp</a>.`
        );
      } else {
        const whatsappUrl = `https://wa.me/${CLINIC_WHATSAPP}?text=${encodeURIComponent(
          message
        )}`;

        window.open(whatsappUrl, "_blank", "noopener");

        showStatus(
          `O seu pedido foi preparado no WhatsApp. Se a janela não abrir, <a href="${whatsappUrl}" target="_blank" rel="noopener">clique aqui para abrir o WhatsApp</a> ou ligue para <a href="tel:+351912345678">912 345 678</a>.`
        );
      }
    });
  }
})();
