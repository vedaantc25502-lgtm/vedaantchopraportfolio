(() => {
  const $ = (s) => document.querySelector(s);

  /* theme toggle */
  $("#themeBtn").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    $('meta[name="theme-color"]').setAttribute("content", next === "dark" ? "#0f0f11" : "#fafaf9");
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  /* mobile menu */
  const links = $("#navLinks"), menuBtn = $("#menuBtn");
  menuBtn.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  links.addEventListener("click", (e) => {
    if (e.target.closest("a")) { links.classList.remove("is-open"); menuBtn.setAttribute("aria-expanded", "false"); }
  });

  /* contact form -> WhatsApp */
  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.currentTarget, note = $("#formNote");
    let ok = true;
    ["name", "email", "message"].forEach((n) => {
      const el = f.elements[n];
      const valid = el.value.trim() && (n !== "email" || /^\S+@\S+\.\S+$/.test(el.value.trim()));
      el.classList.toggle("invalid", !valid);
      if (!valid) ok = false;
    });
    if (!ok) { note.textContent = "Please fill in all fields with a valid email."; note.style.color = "var(--accent)"; return; }
    const text = `Hi Vedaant, I'm ${f.elements.name.value.trim()} (${f.elements.email.value.trim()}).\n\n${f.elements.message.value.trim()}\n\nSent from vedaantchopra.me`;
    const url = `https://wa.me/918178254059?text=${encodeURIComponent(text)}`;
    if (!window.open(url, "_blank", "noopener")) window.location.href = url;
    note.textContent = "WhatsApp should open with your message ready. Just hit send.";
    note.style.color = "var(--green)";
  });
})();
