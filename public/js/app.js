// Funzione per popolare la picklist dei campi DataExtension
async function loadDEFields() {
  const res = await fetch('/de-fields');
  const fields = await res.json();
  const select = document.getElementById('deFields');
  select.innerHTML = '';
  fields.forEach(field => {
    const option = document.createElement('option');
    option.value = field;
    option.textContent = field;
    select.appendChild(option);
  });
}

window.addEventListener('DOMContentLoaded', loadDEFields);

function log(msg){
  const el = document.getElementById('log');
  el.textContent += msg + '\n';
}

// Aggiorna i payload con i nuovi input
function getPayload() {
  return {
    title: document.getElementById('title').value,
    dashboard: document.getElementById('dashboard').value,
    ctaLabel: document.getElementById('ctaLabel').value,
    ctaLink: document.getElementById('ctaLink').value,
    deField: document.getElementById('deFields').value
  };
}

document.getElementById('saveBtn').addEventListener('click', async ()=>{
  const payload = getPayload();
  const res = await fetch('/save', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const json = await res.json();
  log('save -> ' + JSON.stringify(json));
});

document.getElementById('publishBtn').addEventListener('click', async ()=>{
  const payload = getPayload();
  const res = await fetch('/publish', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const json = await res.json();
  log('publish -> ' + JSON.stringify(json));
});

document.getElementById('validateBtn').addEventListener('click', async ()=>{
  const payload = getPayload();
  const res = await fetch('/validate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const json = await res.json();
  log('validate -> ' + JSON.stringify(json));
});
