// Self-contained examples. State lasts only for the current visit.
export function initDemos() {
  const dialog = document.querySelector<HTMLDialogElement>('#demos')!;
  const tabs = dialog.querySelectorAll<HTMLButtonElement>('[data-switch]');
  const pages = dialog.querySelectorAll<HTMLElement>('.demo-page');

  function select(slug: string) {
    for (const tab of tabs) tab.setAttribute('aria-pressed', String(tab.dataset.switch === slug));
    for (const page of pages) page.hidden = page.id !== `demo-${slug}`;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    dialog.querySelector<HTMLButtonElement>('[data-switch][aria-pressed=true]')?.focus({ preventScroll: true });
  }

  document.querySelectorAll<HTMLElement>('[data-demo]').forEach(b => {
    b.addEventListener('click', () => select(b.dataset.demo!));
  });
  tabs.forEach(b => b.addEventListener('click', () => select(b.dataset.switch!)));
  dialog.querySelectorAll<HTMLButtonElement>('[data-next]').forEach(b => {
    b.addEventListener('click', () => select(b.dataset.next!));
  });

  deployment(dialog.querySelector('#demo-tisiops')!);
  billing(dialog.querySelector('#demo-hims')!);
  alertPreview(dialog.querySelector('#demo-civicpulse')!);
}

function deployment(page: HTMLElement) {
  const services = page.querySelectorAll<HTMLButtonElement>('[data-service]');
  const steps = page.querySelectorAll('ol li');
  const action = page.querySelector<HTMLButtonElement>('[data-deploy]')!;
  const status = page.querySelector<HTMLElement>('.demo-status')!;
  const image = page.querySelector<HTMLElement>('[data-image]')!;
  const phases = [
    ['Validate plan', 'Ready to check the plan. Production stays untouched.'],
    ['Approve & run', 'Checks passed. Review the target and image before approving.'],
    ['Verify deployment', 'The worker deployed the approved image. Check that the service responds.'],
    ['Start again', 'Health check passed. The new version is serving staging traffic.'],
  ];
  let phase = 0;
  function update(next: number) {
    phase = next;
    page.classList.toggle('complete', phase === phases.length - 1);
    const completed = [1, 2, 4, 5][phase];
    steps.forEach((step, i) => step.classList.toggle('done', i < completed));
    action.textContent = phases[phase][0];
    status.textContent = phases[phase][1];
  }
  function choose(service: string) {
    services.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.service === service)));
    image.textContent = service + ':v2';
    update(0);
  }
  services.forEach(b => b.addEventListener('click', () => choose(b.dataset.service!)));
  action.addEventListener('click', () => update((phase + 1) % phases.length));
  page.querySelector('[data-reset]')!.addEventListener('click', () => choose('api'));
  update(0);
}

function billing(page: HTMLElement) {
  const partial = page.querySelector<HTMLButtonElement>('[data-partial]')!;
  const settle = page.querySelector<HTMLButtonElement>('[data-settle]')!;
  const discharge = page.querySelector<HTMLButtonElement>('[data-discharge]')!;
  const status = page.querySelector<HTMLElement>('.demo-status')!;
  const bill = page.querySelector<HTMLElement>('.bill')!;
  const total = 1500;
  let due = total;
  const currency = (value: number) => '₹' + value.toLocaleString('en-IN');
  function render(message: string, released = false) {
    page.classList.toggle('complete', released);
    bill.style.setProperty('--paid', String(1 - due / total));
    page.querySelector('[data-paid]')!.textContent = currency(total - due);
    page.querySelector('[data-due]')!.textContent = currency(due);
    page.querySelector('[data-bed]')!.textContent = released ? 'Available' : 'Occupied';
    partial.disabled = settle.disabled = due === 0;
    discharge.disabled = released;
    status.textContent = message;
  }
  function pay(amount: number) {
    due -= amount;
    render(due ? `Payment recorded. ${currency(due)} left to settle.` : 'Bill settled. Confirm discharge to release bed 12.');
  }
  partial.addEventListener('click', () => pay(500));
  settle.addEventListener('click', () => pay(due));
  discharge.addEventListener('click', () => {
    if (due) render(`Discharge blocked. Collect the remaining ${currency(due)} first.`);
    else render('Discharge complete. Bed 12 is ready for the next admission.', true);
  });
  page.querySelector('[data-reset]')!.addEventListener('click', () => {
    due = total;
    render('The bed is reserved until discharge is confirmed.');
  });
}

function alertPreview(page: HTMLElement) {
  const issues = page.querySelector<HTMLSelectElement>('[data-issue]')!;
  const languages = page.querySelectorAll<HTMLButtonElement>('[data-language]');
  const preview = page.querySelector<HTMLElement>('.mail-preview')!;
  const hindi: Record<string, string> = { pothole: 'सड़क पर गड्ढा', light: 'खराब स्ट्रीट लाइट', bin: 'भरा हुआ कूड़ादान' };
  let language = 'en';
  function render(lang: string) {
    language = lang;
    languages.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.language === lang)));
    const issue = issues.selectedOptions[0];
    if (page.closest('dialog[open]') && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      preview.animate([{ transform: 'translateY(6px) rotate(-1deg)', opacity: 0.5 }, { transform: 'none', opacity: 1 }], { duration: 220 });
    }
    const id = '#' + (218 + issues.selectedIndex);
    const subject = preview.querySelector<HTMLElement>('[data-subject]')!;
    const body = preview.querySelector<HTMLElement>('[data-message]')!;
    subject.lang = body.lang = lang;
    subject.textContent = lang === 'hi' ? `शिकायत ${id} आपको सौंपी गई है` : `Issue ${id} assigned to you`;
    body.textContent = lang === 'hi'
      ? `वार्ड ५ · ${hindi[issue.value]}। काम स्वीकार करने के लिए फ़ील्ड वर्क खोलें।`
      : `Ward 5 · ${issue.text}. Open your field work to accept this assignment.`;
  }
  languages.forEach(b => b.addEventListener('click', () => render(b.dataset.language!)));
  issues.addEventListener('change', () => render(language));
  page.querySelector('[data-reset]')!.addEventListener('click', () => {
    issues.selectedIndex = 0;
    render('en');
  });
  render('en');
}
