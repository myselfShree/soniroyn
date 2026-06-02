const services = {
  voice: {
    title: "AI Voice Receptionist",
    intro: "For businesses that lose revenue when calls go unanswered, especially after hours, during rush periods, or when staff is busy.",
    steps: ["Inbound call", "Intent and details captured", "Calendar or CRM checked", "Summary and handoff sent"],
    includes: ["Natural call handling for common questions", "Appointment booking or call routing", "WhatsApp or email call summaries", "Fallback to human for sensitive requests"]
  },
  whatsapp: {
    title: "WhatsApp Sales Automation",
    intro: "For stores, resellers, local services, and sales teams that already close conversations on WhatsApp but spend too much time repeating updates.",
    steps: ["Customer message", "Product/order question handled", "Payment or status confirmed", "Team sees clean record"],
    includes: ["FAQ and catalogue guidance", "Order intake and payment confirmation flow", "Abandoned enquiry follow-up", "Human handoff for negotiation or exceptions"]
  },
  leads: {
    title: "Lead Capture & Qualification",
    intro: "For teams running ads, forms, landing pages, or inbound enquiries where speed-to-lead decides who wins the customer.",
    steps: ["Lead arrives", "AI replies instantly", "Lead scored and routed", "Follow-up sequence starts"],
    includes: ["Lead source tracking", "Qualification questions", "CRM updates", "Hot lead alerts to sales team"]
  },
  ops: {
    title: "Back-Office Workflow Automation",
    intro: "For teams doing repetitive admin across spreadsheets, CRMs, invoices, emails, calendars, and approval messages.",
    steps: ["Trigger event", "Data validated", "Tools updated", "Approval or report sent"],
    includes: ["CRM and spreadsheet sync", "Invoice and document routing", "Reminder workflows", "Daily or weekly reporting automation"]
  },
  support: {
    title: "Customer Support Assistant",
    intro: "For businesses with repeat questions about orders, appointments, refunds, policies, availability, or service status.",
    steps: ["Customer asks", "Knowledge base checked", "Answer or ticket created", "Complex issue escalated"],
    includes: ["Order status and FAQ support", "Ticket creation", "Context-rich escalation", "Support analytics for recurring issues"]
  },
  custom: {
    title: "Custom AI Agents & Integrations",
    intro: "For niche workflows where a template is not enough and your tools need a specific automation layer.",
    steps: ["Workflow mapped", "Agent rules designed", "APIs connected", "Monitored launch"],
    includes: ["Custom workflow design", "Tool and API integrations", "Guardrails and approval points", "Iteration after real usage"]
  },
  website: {
    title: "Service Website Creation & Publishing",
    intro: "For businesses that need a professional online presence that explains the offer clearly and brings leads into one place.",
    steps: ["Offer and pages planned", "Mobile-first website built", "Forms and tracking connected", "Domain and publishing support"],
    includes: ["Service page copy and structure", "SEO basics and fast loading pages", "Contact forms and WhatsApp CTA", "Launch support for domain and hosting"]
  },
  launch: {
    title: "Complete Online System Package",
    intro: "For offline businesses that want to come online with a complete setup instead of separate disconnected pieces.",
    steps: ["Brand and offer mapped", "Website and creatives prepared", "Ads and lead capture launched", "Follow-up automation connected"],
    includes: ["Website creation and publishing", "Social media ads setup", "Promotion video ad direction", "WhatsApp, CRM, and follow-up automation"]
  }
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const modal = document.querySelector(".modal");
const modalContent = document.querySelector(".modal-content");
const closeModal = document.querySelector(".modal-close");

function openService(serviceKey) {
  const service = services[serviceKey];
  if (!service) return;

  modalContent.innerHTML = `
    <p class="eyebrow">Service workflow</p>
    <h2 id="modal-title">${service.title}</h2>
    <p>${service.intro}</p>
    <div class="diagram" aria-label="${service.title} flowchart">
      ${service.steps.map((step, index) => `
        <div class="diagram-step">
          <strong>Step ${index + 1}</strong>
          <span>${step}</span>
        </div>
      `).join("")}
    </div>
    <ul class="modal-list">
      ${service.includes.map((item) => `<li>${item}</li>`).join("")}
    </ul>
  `;

  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  closeModal.focus();
}

function hideModal() {
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

document.querySelectorAll(".service-card").forEach((card) => {
  card.addEventListener("click", () => openService(card.dataset.service));
});

closeModal.addEventListener("click", hideModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) hideModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.getAttribute("aria-hidden") === "false") {
    hideModal();
  }
});

const founderPhoto = document.querySelector(".founder-photo");

if (founderPhoto) {
  founderPhoto.addEventListener("error", () => {
    founderPhoto.hidden = true;
  });
}
