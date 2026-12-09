// PERSONALIZAÇÃO: coloque o número da barbearia com código do país e DDD.
// Exemplo: 5511999999999 (55 = Brasil, 11 = DDD).
const WHATSAPP_NUMBER = "5511999999999";

const form = document.getElementById("booking-form");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

document.getElementById("year").textContent = new Date().getFullYear();

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("customer-name").value.trim();
  const service = document.getElementById("service").value;
  const preferredTime = document.getElementById("preferred-time").value.trim();

  if (!name || !service) {
    alert("Por favor, informe seu nome e escolha um serviço.");
    return;
  }

  if (WHATSAPP_NUMBER === "5511991814185") {
    alert("Este é um número demonstrativo. Para testar o agendamento, substitua WHATSAPP_NUMBER no arquivo script.js pelo WhatsApp real da barbearia.");
    return;
  }

  const message = `Olá! Meu nome é ${name}. Gostaria de agendar: ${service}. ${preferredTime ? `Minha preferência: ${preferredTime}.` : ""}`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});
