



const nav = document.getElementById("site-nav");
const hamburger = document.querySelector(".hamburger");
const menuLinks = document.querySelectorAll("#site-nav .nav-menu a, #site-nav .button");
const mobileQuery = window.matchMedia("(max-width: 478px)");

function openMenu() {
	nav.classList.add("nav-open");
	hamburger.setAttribute("aria-expanded", "true");
	hamburger.setAttribute("aria-label", "Close menu");
}

function closeMenu() {
	nav.classList.remove("nav-open");
	hamburger.setAttribute("aria-expanded", "false");
	hamburger.setAttribute("aria-label", "Open menu");
}

hamburger.addEventListener("click", function () {
	if (nav.classList.contains("nav-open")) {
		closeMenu();
	} else {
		openMenu();
	}
});

menuLinks.forEach(function (link) {
	link.addEventListener("click", closeMenu);
});

mobileQuery.addEventListener("change", function (event) {
	if (!event.matches) {
		closeMenu();
	}
});