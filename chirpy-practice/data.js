// Chirpy plan data
// TASK 3: fix the free plan price
// TASK 6: fix the free plan chat limit

const plans = [
  {
    id: "nest",
    name: "Nest",
    price: "A$29/month",   // BUG: should be "Free"
    tagline: "Try the whole thing.",
    popular: false,
    features: [
      "1 assistant",
      "50 chats / month",  // NOTE: also reflected in chatLimit below
      "1 MB of knowledge",
      "Email support"
    ],
    chatLimit: 500,        // BUG: should be 50
    ctaLabel: "Start free →"
  },
  {
    id: "flock",
    name: "Flock",
    price: "A$29/month",
    tagline: "For growing businesses.",
    popular: true,
    features: [
      "5 assistants",
      "2,000 chats / month",
      "10 MB of knowledge",
      "Priority support",
      "Remove Chirpy branding"
    ],
    chatLimit: 2000,
    ctaLabel: "Start 14-day trial →"
  }
];

// Render pricing cards
const grid = document.getElementById("pricing-cards");
if (grid) {
  plans.forEach(plan => {
    const card = document.createElement("div");
    card.className = `pricing-card${plan.popular ? " popular" : ""}`;
    card.innerHTML = `
      <h3>${plan.name}</h3>
      <div class="price">${plan.price}</div>
      <p>${plan.tagline}</p>
      <ul>${plan.features.map(f => `<li>${f}</li>`).join("")}</ul>
      <button>${plan.ctaLabel}</button>
    `;
    grid.appendChild(card);
  });
}
