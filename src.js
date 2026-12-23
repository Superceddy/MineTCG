const panel = document.querySelector("#page-panel");
const navButtons = [...document.querySelectorAll("[data-page]")];
const pages = {
  home: null,
  collection: {
    tag: "DEINE KARTEN", title: "Sammlung", text: "Hier entsteht dein Kartenalbum. Sobald Karten und Grafiken eingebaut sind, kannst du sie hier sortieren und genauer ansehen.", icon: "▦"
  },
  boosters: {
    tag: "NEUE ENTDECKUNGEN", title: "Booster", text: "Der Booster-Bereich ist vorbereitet. Später kannst du hier Booster auswählen und öffnen – inklusive Kartenanimation und Seltenheitsstufen.", icon: "✧"
  },
  battle: {
    tag: "BEREIT FÜR DAS DUELL?", title: "Kämpfe", text: "Das Kampfsystem ist noch in Entwicklung. Hier bauen wir später Kämpfe gegen Freunde, andere Spieler oder die KI ein.", icon: "⚔"
  }
};
function showPage(page) {
  document.querySelectorAll(".nav-link").forEach(button => button.classList.toggle("active", button.dataset.page === page));
  document.querySelectorAll(".feature-card").forEach(card => card.classList.remove("selected"));
  if (page === "home") {
    panel.hidden = true;
    return;
  }
  const data = pages[page];
  panel.innerHTML = `<div class="panel-icon">${data.icon}</div><div><div class="eyebrow">${data.tag}</div><h2>${data.title}</h2><p>${data.text}</p><span class="coming-soon">IN ENTWICKLUNG</span></div>`;
  panel.hidden = false;
  document.querySelector(".feature-" + (page === "collection" ? "collection" : page === "boosters" ? "booster" : "battle") + "-card")?.classList.add("selected");
  panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}
navButtons.forEach(button => button.addEventListener("click", () => showPage(button.dataset.page)));
