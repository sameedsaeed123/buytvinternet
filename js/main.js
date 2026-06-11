/**
 * buytvphoneinternet.com — site behaviour.
 * Renders the shared header + footer (keeps 10 pages in sync from one place),
 * wires the mobile menu, FAQ accordion, scroll-reveal, sticky-header state,
 * and centralises the contact details (phone / email / address).
 */

const SITE = {
	name: "buytvphoneinternet.com",
	phoneDisplay: "+1 (888) 555-0199",
	phoneHref: "+18885550199",
	email: "support@buytvphoneinternet.com",
	address: "240 Fiber Way, Suite 500, Columbus, OH 43230",
	hours: "Mon–Sun · 8AM – 9PM EST",
};

const PROVIDERS = [
	{ name: "Frontier", href: "frontier.html", tag: "Fiber", icon: "fa-bolt" },
	{ name: "Optimum", href: "optimum.html", tag: "Cable", icon: "fa-wifi" },
	{ name: "DirecTV", href: "directv.html", tag: "TV", icon: "fa-satellite-dish" },
	{ name: "EarthLink", href: "earthlink.html", tag: "Fiber", icon: "fa-globe" },
	{ name: "Viasat", href: "viasat.html", tag: "Satellite", icon: "fa-satellite" },
];

const NAV_LINKS = [
	{ label: "Home", href: "index.html" },
	{ label: "Plans", href: "index.html#plans" },
	{ label: "About", href: "about.html" },
	{ label: "Contact", href: "contact.html" },
];

function currentPage() {
	const path = window.location.pathname.split("/").pop();
	return path === "" ? "index.html" : path;
}

function renderHeader() {
	const mount = document.getElementById("site-header");
	if (!mount) {
		return;
	}

	const active = currentPage();
	const isProviderActive = PROVIDERS.some((provider) => provider.href === active);

	const linkBase = "font-mono text-[11px] uppercase tracking-[0.18em] border-b-2 pb-0.5 transition-colors";
	const linkOn = "text-ink-900 border-accent-400";
	const linkOff = "text-ink-900/55 border-transparent hover:text-ink-900 hover:border-ink-900/30";

	const navLink = (href, label, isActive) =>
		`<a href="${href}" class="${linkBase} ${isActive ? linkOn : linkOff}">${label}</a>`;

	const providerItems = PROVIDERS.map(
		(provider) => `
			<a href="${provider.href}" class="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-ink-900/5 group/item">
				<span class="grid h-9 w-9 place-items-center rounded-md bg-ink-900 text-accent-400 text-sm"><i class="fa-solid ${provider.icon}"></i></span>
				<span class="flex flex-col">
					<span class="text-sm font-bold text-ink-900">${provider.name}</span>
					<span class="font-mono text-[10px] uppercase tracking-wider text-ink-800/45">${provider.tag}</span>
				</span>
				<i class="fa-solid fa-arrow-right ml-auto text-xs text-brand-600 opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all"></i>
			</a>`
	).join("");

	const mobileProviderItems = PROVIDERS.map(
		(provider) => `<a href="${provider.href}" class="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-bold text-ink-900 hover:bg-ink-900/5"><span class="grid h-8 w-8 place-items-center rounded-md bg-ink-900 text-accent-400 text-xs"><i class="fa-solid ${provider.icon}"></i></span>${provider.name}</a>`
	).join("");

	const mobileLinks = NAV_LINKS.map(
		(link) => `<a href="${link.href}" class="block rounded-lg px-3 py-3 font-mono text-xs uppercase tracking-[0.18em] text-ink-900 hover:bg-ink-900/5">${link.label}</a>`
	).join("");

	mount.innerHTML = `
	<header id="header" class="site-header sticky top-0 z-50">
		<div class="hidden bg-ink-950 text-white/65 sm:block">
			<div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] sm:px-6 lg:px-8">
				<span class="flex items-center gap-2"><span class="h-1.5 w-1.5 rounded-full bg-accent-400"></span> Authorized retailer · America's top networks</span>
				<span class="flex items-center gap-5">
					<span class="hidden md:inline">${SITE.hours}</span>
					<a href="tel:${SITE.phoneHref}" class="flex items-center gap-2 text-accent-400 hover:text-accent-300"><i class="fa-solid fa-phone-volume"></i><span data-phone-display>${SITE.phoneDisplay}</span></a>
				</span>
			</div>
		</div>

		<div id="header-bar" class="border-b-2 border-ink-900/10 bg-paper/90 backdrop-blur-md transition-[border-color,box-shadow]">
			<div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 h-16 sm:px-6 lg:px-8">
				<a href="index.html" class="flex items-center gap-2.5 shrink-0" aria-label="${SITE.name}">
					<span class="grid h-10 w-10 place-items-center rounded-lg bg-ink-900 text-accent-400 border-2 border-ink-900"><i class="fa-solid fa-tower-broadcast"></i></span>
					<span class="font-display text-base font-bold tracking-tight text-ink-900 sm:text-lg">buytvphoneinternet<span class="text-brand-600">.com</span></span>
				</a>

				<nav class="hidden lg:flex items-center gap-7" aria-label="Primary">
					${navLink("index.html", "Home", active === "index.html")}
					<div class="has-dropdown relative">
						<button class="${linkBase} flex items-center gap-1.5 ${isProviderActive ? linkOn : linkOff}" aria-haspopup="true">Providers <i class="fa-solid fa-chevron-down text-[9px]"></i></button>
						<div class="dropdown-panel absolute left-1/2 top-full -translate-x-1/2 pt-4 w-72">
							<div class="rounded-xl border-2 border-ink-900 bg-paper p-2 shadow-hard">
								<p class="kicker px-3 pt-2 pb-1 text-[10px] text-ink-800/40">Top providers</p>
								${providerItems}
							</div>
						</div>
					</div>
					${navLink("index.html#plans", "Plans", false)}
					${navLink("about.html", "About", active === "about.html")}
					${navLink("contact.html", "Contact", active === "contact.html")}
				</nav>

				<div class="flex items-center gap-2">
					<a href="tel:${SITE.phoneHref}" class="hidden items-center gap-2 rounded-full border-2 border-ink-900 bg-ink-900 px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-brand-600 hover:border-brand-600 sm:inline-flex">
						<i class="fa-solid fa-phone-volume text-accent-400"></i><span data-phone-display>${SITE.phoneDisplay}</span>
					</a>
					<button id="menu-toggle" class="lg:hidden grid h-11 w-11 place-items-center rounded-lg border-2 border-ink-900 text-ink-900" aria-label="Open menu" aria-expanded="false">
						<i class="fa-solid fa-bars text-lg"></i>
					</button>
				</div>
			</div>
		</div>

		<div id="mobile-menu" class="lg:hidden hidden border-b-2 border-ink-900 bg-paper">
			<div class="mx-auto max-w-7xl px-4 py-4 space-y-1">
				${mobileLinks}
				<p class="kicker px-3 pt-3 pb-1 text-[10px] text-ink-800/40">Providers</p>
				${mobileProviderItems}
				<a href="tel:${SITE.phoneHref}" class="mt-3 flex items-center justify-center gap-2 rounded-full border-2 border-ink-900 bg-ink-900 px-4 py-3 text-sm font-bold text-white">
					<i class="fa-solid fa-phone-volume text-accent-400"></i><span data-phone-display>${SITE.phoneDisplay}</span>
				</a>
			</div>
		</div>
	</header>`;

	wireHeaderInteractions();
}

function wireHeaderInteractions() {
	const header = document.getElementById("header");
	const toggle = document.getElementById("menu-toggle");
	const menu = document.getElementById("mobile-menu");

	const bar = document.getElementById("header-bar");
	const applyHeaderState = () => {
		if (!bar) {
			return;
		}
		const scrolled = window.scrollY > 12;
		bar.classList.toggle("border-ink-900", scrolled);
		bar.classList.toggle("shadow-soft", scrolled);
		bar.classList.toggle("border-ink-900/10", !scrolled);
	};
	applyHeaderState();
	window.addEventListener("scroll", applyHeaderState, { passive: true });

	if (toggle && menu) {
		toggle.addEventListener("click", () => {
			const isOpen = !menu.classList.contains("hidden");
			menu.classList.toggle("hidden");
			toggle.setAttribute("aria-expanded", String(!isOpen));
			toggle.innerHTML = isOpen
				? '<i class="fa-solid fa-bars text-lg"></i>'
				: '<i class="fa-solid fa-xmark text-lg"></i>';
		});
		menu.querySelectorAll("a").forEach((link) => {
			link.addEventListener("click", () => {
				menu.classList.add("hidden");
				toggle.setAttribute("aria-expanded", "false");
				toggle.innerHTML = '<i class="fa-solid fa-bars text-lg"></i>';
			});
		});
	}
}

function renderFooter() {
	const mount = document.getElementById("site-footer");
	if (!mount) {
		return;
	}

	const providerLinks = PROVIDERS.map(
		(provider) => `<li><a href="${provider.href}" class="text-white/55 hover:text-white transition-colors">${provider.name}</a></li>`
	).join("");

	mount.innerHTML = `
	<footer class="relative overflow-hidden bg-ink-950 text-white">
		<div class="absolute inset-0 bg-mesh opacity-30"></div>
		<div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
			<div class="grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
				<div class="lg:pr-6">
					<a href="index.html" class="flex items-center gap-2.5">
						<span class="grid h-10 w-10 place-items-center rounded-lg border-2 border-white/15 bg-white/5 text-accent-400"><i class="fa-solid fa-tower-broadcast text-lg"></i></span>
						<span class="font-display text-lg font-bold">buytvphoneinternet<span class="text-accent-400">.com</span></span>
					</a>
					<p class="mt-4 text-sm leading-relaxed text-white/55">Compare exclusive fiber, cable, and satellite deals from America's top providers — faster speeds, lower prices, no surprises.</p>
					<div class="mt-5 flex gap-3">
						${["facebook-f", "x-twitter", "instagram", "linkedin-in"].map((social) => `<a href="#" aria-label="${social}" class="grid h-10 w-10 place-items-center rounded-lg border-2 border-white/10 text-white/70 transition-colors hover:bg-accent-400 hover:text-ink-900 hover:border-accent-400"><i class="fa-brands fa-${social}"></i></a>`).join("")}
					</div>
				</div>

				<div>
					<h3 class="kicker text-xs text-accent-400">Providers</h3>
					<ul class="mt-4 space-y-2.5 text-sm">${providerLinks}</ul>
				</div>

				<div>
					<h3 class="kicker text-xs text-accent-400">Company</h3>
					<ul class="mt-4 space-y-2.5 text-sm">
						<li><a href="about.html" class="text-white/55 hover:text-white transition-colors">About Us</a></li>
						<li><a href="index.html#plans" class="text-white/55 hover:text-white transition-colors">Plans &amp; Pricing</a></li>
						<li><a href="index.html#faq" class="text-white/55 hover:text-white transition-colors">FAQ</a></li>
						<li><a href="contact.html" class="text-white/55 hover:text-white transition-colors">Contact</a></li>
						<li><a href="privacy.html" class="text-white/55 hover:text-white transition-colors">Privacy Policy</a></li>
						<li><a href="terms.html" class="text-white/55 hover:text-white transition-colors">Terms of Service</a></li>
					</ul>
				</div>

				<div>
					<h3 class="kicker text-xs text-accent-400">Get in touch</h3>
					<ul class="mt-4 space-y-3.5 text-sm text-white/55">
						<li class="flex gap-3"><i class="fa-solid fa-phone-volume mt-0.5 text-accent-400"></i><a href="tel:${SITE.phoneHref}" class="hover:text-white" data-phone-display>${SITE.phoneDisplay}</a></li>
						<li class="flex gap-3"><i class="fa-solid fa-envelope mt-0.5 text-accent-400"></i><a href="mailto:${SITE.email}" class="hover:text-white break-all">${SITE.email}</a></li>
						<li class="flex gap-3"><i class="fa-solid fa-location-dot mt-0.5 text-accent-400"></i><span>${SITE.address}</span></li>
						<li class="flex gap-3"><i class="fa-solid fa-clock mt-0.5 text-accent-400"></i><span>${SITE.hours}</span></li>
					</ul>
				</div>
			</div>

			<div class="flex flex-col gap-4 border-t border-white/10 py-6 text-sm text-white/45 md:flex-row md:items-center md:justify-between">
				<p>© <span data-year></span> buytvphoneinternet.com · All rights reserved.</p>
				<p class="text-xs leading-relaxed md:max-w-xl md:text-right">buytvphoneinternet.com is an authorized retailer. Speeds, pricing, and availability vary by location and provider. Advertised prices require eligible auto-pay &amp; paperless billing.</p>
			</div>
		</div>
		<div aria-hidden="true" class="pointer-events-none select-none overflow-hidden">
			<p class="-mb-4 -mt-2 whitespace-nowrap text-center font-display text-[14vw] font-bold leading-none text-white/[0.04]">buytvphoneinternet</p>
		</div>
	</footer>`;
}

function wireFaq() {
	document.querySelectorAll(".faq-item").forEach((item) => {
		const trigger = item.querySelector(".faq-trigger");
		if (!trigger) {
			return;
		}
		trigger.addEventListener("click", () => {
			const isOpen = item.classList.contains("open");
			item.parentElement?.querySelectorAll(".faq-item.open").forEach((openItem) => {
				if (openItem !== item) {
					openItem.classList.remove("open");
				}
			});
			item.classList.toggle("open", !isOpen);
		});
	});
}

function wireReveal() {
	const items = document.querySelectorAll(".reveal");
	if (!items.length) {
		return;
	}
	if (!("IntersectionObserver" in window)) {
		items.forEach((item) => item.classList.add("is-visible"));
		return;
	}
	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					const delay = entry.target.getAttribute("data-delay") ?? "0";
					entry.target.style.transitionDelay = `${delay}ms`;
					entry.target.classList.add("is-visible");
					observer.unobserve(entry.target);
				}
			});
		},
		{ threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
	);
	items.forEach((item) => observer.observe(item));
}

function wirePlanToggle() {
	const groups = document.querySelectorAll("[data-plan-tabs]");
	groups.forEach((group) => {
		const buttons = group.querySelectorAll("[data-plan-target]");
		const panels = group.querySelectorAll("[data-plan-panel]");
		buttons.forEach((button) => {
			button.addEventListener("click", () => {
				const target = button.getAttribute("data-plan-target");
				buttons.forEach((other) => {
					const isActive = other === button;
					other.classList.toggle("bg-ink-900", isActive);
					other.classList.toggle("text-white", isActive);
					other.classList.toggle("text-ink-900/55", !isActive);
				});
				panels.forEach((panel) => {
					panel.classList.toggle("hidden", panel.getAttribute("data-plan-panel") !== target);
				});
			});
		});
	});
}

function wireContactForm() {
	const form = document.getElementById("contact-form");
	if (!form) {
		return;
	}
	const result = document.getElementById("contact-result");

	const showError = (field, show) => {
		const message = form.querySelector(`[data-error-for='${field}']`);
		message?.classList.toggle("hidden", !show);
		const input = form.querySelector(`[name='${field}']`);
		input?.classList.toggle("border-rose-400", show);
	};

	form.addEventListener("submit", (event) => {
		event.preventDefault();
		const name = (form.querySelector("[name='name']")?.value ?? "").trim();
		const email = (form.querySelector("[name='email']")?.value ?? "").trim();
		const message = (form.querySelector("[name='message']")?.value ?? "").trim();

		const nameInvalid = name.length < 2;
		const emailInvalid = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
		const messageInvalid = message.length < 5;

		showError("name", nameInvalid);
		showError("email", emailInvalid);
		showError("message", messageInvalid);

		if (!result) {
			return;
		}
		if (nameInvalid || emailInvalid || messageInvalid) {
			result.className = "text-sm font-semibold text-rose-500";
			result.textContent = "Please fix the highlighted fields and try again.";
			return;
		}

		result.className = "text-sm font-semibold text-emerald-600";
		result.innerHTML = `<i class="fa-solid fa-circle-check"></i> Thanks, ${name.split(" ")[0]}! Your message is on its way — we'll be in touch within one business day.`;
		form.reset();
	});
}

function applyContactDetails() {
	document.querySelectorAll("[data-phone-display]").forEach((node) => {
		node.textContent = SITE.phoneDisplay;
	});
	document.querySelectorAll("[data-phone-link]").forEach((node) => {
		node.setAttribute("href", `tel:${SITE.phoneHref}`);
	});
	document.querySelectorAll("[data-year]").forEach((node) => {
		node.textContent = String(new Date().getFullYear());
	});
}

document.addEventListener("DOMContentLoaded", () => {
	renderHeader();
	renderFooter();
	applyContactDetails();
	wireFaq();
	wireReveal();
	wirePlanToggle();
	wireContactForm();
});
