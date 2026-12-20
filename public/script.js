const fallbackProjects = [
  { title: "Project One", summary: "Short one-line summary of your first project.", description: "Describe your first project here: what it does and what you used to build it." },
  { title: "Project Two", summary: "Short one-line summary of your second project.", description: "Describe your second project here: what it does and what you used to build it." },
  { title: "Project Three", summary: "Short one-line summary of your third project.", description: "Describe your third project here: what it does and what you used to build it." }
];

function makeCard(title, hint, body) {
  const b = document.createElement("button");
  b.className = "card";
  b.setAttribute("aria-expanded", "false");
  const t = document.createElement("span"); t.className = "card-title"; t.textContent = title;
  const h = document.createElement("span"); h.className = "card-hint"; h.textContent = hint;
  const d = document.createElement("span"); d.className = "card-body"; d.textContent = body;
  b.append(t, h, d);
  return b;
}

document.querySelectorAll("#buildCards .card").forEach(toggleOnClick);
function toggleOnClick(card) {
  card.addEventListener("click", () => {
    const open = card.getAttribute("aria-expanded") === "true";
    card.setAttribute("aria-expanded", String(!open));
  });
}

async function loadProjects() {
  const box = document.getElementById("projectCards");
  let projects;
  try {
    const res = await fetch("/api/projects");
    if (!res.ok) throw new Error("API error");
    projects = await res.json();
  } catch (e) {
    projects = fallbackProjects;
  }
  box.replaceChildren();
  projects.forEach(p => {
    const card = makeCard(p.title, p.summary, p.description);
    toggleOnClick(card);
    box.appendChild(card);
  });
}
loadProjects();

document.getElementById("contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.target;
  const status = document.getElementById("formStatus");
  const data = Object.fromEntries(new FormData(form));
  if (!data.name || !data.email || !data.message) {
    status.textContent = "Enter your name, email and message.";
    return;
  }
  status.textContent = "Sending…";
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const out = await res.json();
    if (!res.ok) throw new Error(out.error);
    status.textContent = "Message sent. Thanks for reaching out.";
    form.reset();
  } catch (err) {
    status.textContent = err.message || "Could not send your message. Try again.";
  }
});
