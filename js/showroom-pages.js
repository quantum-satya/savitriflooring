// Loaded with defer on supporting pages only.
const menuToggle = document.querySelector('.showroom-toggle');
const navigation = document.getElementById('navigation');
menuToggle.hidden = false;
menuToggle.addEventListener('click', () => {
  menuToggle.setAttribute('aria-expanded', menuToggle.getAttribute('aria-expanded') !== 'true');
});
navigation.addEventListener('click', () => menuToggle.setAttribute('aria-expanded', 'false'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.focus();
  }
});

const sectionDrawing = document.querySelector('.guide-diagram');
if (sectionDrawing) {
  const layers = sectionDrawing.querySelectorAll('rect');
  const controls = document.querySelectorAll('.guide-layers button');
  const narrow = matchMedia('screen and (max-width: 720px)');
  sectionDrawing.querySelectorAll('text').forEach((label, index) => {
    const fullLabel = label.textContent;
    const fitLabel = () => {
      label.textContent = narrow.matches ? controls[index].textContent : fullLabel;
    };
    narrow.addEventListener('change', fitLabel);
    fitLabel();
  });

  controls.forEach((control, index) => {
    control.addEventListener('click', () => {
      const select = control.getAttribute('aria-pressed') === 'false';
      controls.forEach((button, i) => {
        const active = select && i === index;
        button.setAttribute('aria-pressed', active);
        layers[i].classList.toggle('selected', active);
      });
    });
    layers[index].addEventListener('click', () => control.click());
  });
}

// Copy and WhatsApp are explicit user actions, independent of form endpoints.
function bindSharing(key, getMessage, form) {
  const status = document.getElementById(`${key}-status`);
  const message = () => {
    status.textContent = '';
    if (form && !form.reportValidity()) return '';
    return getMessage();
  };
  document.getElementById(`btn-copy-${key}`).addEventListener('click', async () => {
    const text = message();
    if (!text) return;
    try {
      await copyToClipboard(text, status);
    } catch {
      status.textContent = 'Unable to copy. Check clipboard permissions and try again.';
    }
  });
  document.getElementById(`btn-whatsapp-${key}`).addEventListener('click', () => {
    const text = message();
    if (!text) return;
    const url = generateWhatsAppUrl(SITE_CONFIG.whatsappNumber, text);
    status.textContent = openWhatsApp(url) ? 'Opening WhatsApp…' : 'WhatsApp is unavailable. Use Copy instead.';
  });
}

if (document.getElementById('boq-status')) {
  bindSharing('boq', () => {
    const state = formatCalcStateForBOQ();
    // Use the separate metric figures already calculated for each area.
    for (const area of ['net', 'gross']) {
      const display = document.getElementById(`out-${area}-sqft`).textContent;
      state[`${area}AreaM`] = display.match(/\(([\d.]+) m²\)/)[1];
    }
    return generateBOQMessage(state);
  });
}

document.querySelectorAll('.guide-contact form').forEach(form => {
  const project = form.id === 'project-form';
  const prefix = project ? 'project-' : 'sample-';
  const field = name => form.elements.namedItem(prefix + name).value.trim();
  const endpoint = project ? SITE_CONFIG.projectFormEndpoint : SITE_CONFIG.sampleKitFormEndpoint;
  const key = project ? 'inquiry' : 'sample';
  function values() {
    const contact = {
      name: field('name'), organization: field('organization'),
      email: field('email'), phone: field('phone'), notes: field('notes')
    };
    return project ? {
      ...contact, location: field('location'), sport: field('sport'), timber: field('species'),
      area: field('area'), requirement: field('requirement')
    } : {
      ...contact, city: field('city'), timberSample: field('timber'), subfloorSample: field('subfloor')
    };
  }
  bindSharing(key, () => project
    ? generateProjectInquiryMessage(values())
    : generateSampleKitInquiryMessage(values()), form);

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!endpoint || form.getAttribute('aria-busy') === 'true') return;
    const status = document.getElementById(`${key}-status`);
    form.setAttribute('aria-busy', 'true');
    status.textContent = 'Submitting…';
    try {
      const response = await fetch(endpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values())
      });
      if (!response.ok) throw new Error('Submission failed');
      status.textContent = 'Inquiry submitted successfully.';
      form.reset();
    } catch {
      status.textContent = 'Submission failed. Try again or use WhatsApp or Copy.';
    } finally {
      form.removeAttribute('aria-busy');
    }
  });
  if (endpoint) {
    const submit = document.createElement('button');
    submit.type = 'submit';
    submit.className = 'showroom-button';
    submit.textContent = 'Submit inquiry';
    form.querySelector('.showroom-actions').append(submit);
  }
});
