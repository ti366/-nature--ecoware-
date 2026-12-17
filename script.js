const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

const form = document.querySelector("#quote-form");
form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const status = form.querySelector(".form-status");
  const data = new FormData(form);
  const name = data.get("name");
  const contact = data.get("contact");
  const product = data.get("product");
  const subject = encodeURIComponent(`Natura Ecoware enquiry - ${product}`);
  const body = encodeURIComponent(`Name: ${name}\nPhone / Email: ${contact}\nProduct: ${product}`);
  status.innerHTML = `Thank you, ${name}. <a href="mailto:naturaecoware@gmail.com?subject=${subject}&body=${body}">Send your enquiry by email</a>.`;
});
