// 1. Mobile Navigation Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// 2. Interactive Prompt Demo Sandbox
const runDemoBtn = document.getElementById('runDemoBtn');
const promptSelect = document.getElementById('promptSelect');
const demoOutput = document.getElementById('demoOutput');

const sampleResponses = {
  saas: "🚀 'Ship your next SaaS in days, not months—automated workflows built for modern teams.'",
  email: "Subject: Quick question about your workflow\n\nHi Alex, noticed your team is scaling fast. We help founders cut manual reporting by 60%. Open to a 5-min look?",
  code: "Pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/\nExplanation: Validates standard email formatting with username, @ symbol, domain, and top-level extension."
};

runDemoBtn.addEventListener('click', () => {
  const selected = promptSelect.value;
  demoOutput.textContent = "Generating response...";
  
  setTimeout(() => {
    demoOutput.textContent = sampleResponses[selected];
  }, 400);
});

// 3. Monthly / Yearly Pricing Toggle
const billingToggle = document.getElementById('billingToggle');
const priceAmounts = document.querySelectorAll('.amount');

billingToggle.addEventListener('change', () => {
  const isYearly = billingToggle.checked;
  priceAmounts.forEach(el => {
    el.textContent = isYearly ? el.dataset.yearly : el.dataset.monthly;
  });
});

// 4. FAQ Accordion
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    item.classList.toggle('active');
    const icon = btn.querySelector('span');
    icon.textContent = item.classList.contains('active') ? '−' : '+';
  });
});
