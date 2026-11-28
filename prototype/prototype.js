const element = (id) => document.getElementById(id);
const screens = [...document.querySelectorAll('main > section')];
let selectedCase;
let timer;

function show(id) {
  screens.forEach((screen) => { screen.hidden = screen.id !== id; });
  element(id).querySelector('h1').focus();
}

function renderResult() {
  const contract = contracts[selectedCase];
  element('contract-name').textContent = contract.name;
  for (const [category, summary, page, paragraph] of contract.findings) {
    const card = document.createElement('article');
    card.className = 'panel';
    const title = document.createElement('h2');
    title.textContent = category;
    const text = document.createElement('p');
    text.textContent = summary;
    const source = document.createElement('button');
    source.type = 'button';
    source.className = 'secondary';
    source.textContent = 'Conferir fonte · página ' + page;
    source.setAttribute('aria-label', category + ': ' + source.textContent);
    source.addEventListener('click', () => {
      element('source-title').textContent = category + ' · Página ' + page;
      element('source-text').textContent = contract.pages[page - 1][paragraph];
      element('source-link').href = 'contrato.html?caso=' + selectedCase + '#pagina-' + page;
      element('source').showModal();
    });
    card.append(title, text, source);
    element('findings').append(card);
  }
  const absence = document.createElement('p');
  absence.className = 'note';
  absence.textContent = 'Reajuste de preço: não localizado no texto analisado.';
  element('findings').append(absence);
  show('result');
}

element('sample-form').addEventListener('submit', (event) => {
  event.preventDefault();
  selectedCase = element('sample').value;
  if (selectedCase === 'error') {
    element('upload-error').textContent = 'PDF digitalizado. Selecione um exemplo com texto selecionável.';
    element('sample').setAttribute('aria-invalid', 'true');
    element('sample').focus();
    return;
  }
  element('filename').textContent = 'contrato-' + selectedCase + '.pdf';
  show('confirm');
});
element('sample').addEventListener('change', () => {
  element('upload-error').textContent = '';
  element('sample').removeAttribute('aria-invalid');
});
element('back').addEventListener('click', () => show('upload'));
element('analyze').addEventListener('click', () => {
  show('processing');
  timer = setTimeout(renderResult, 900);
});
element('cancel').addEventListener('click', () => {
  clearTimeout(timer);
  show('confirm');
});
element('end').addEventListener('click', () => {
  selectedCase = undefined;
  element('findings').replaceChildren();
  for (const id of ['filename', 'contract-name', 'source-title', 'source-text']) {
    element(id).textContent = '';
  }
  element('source-link').removeAttribute('href');
  element('sample-form').reset();
  show('ended');
});
element('restart').addEventListener('click', () => show('upload'));
