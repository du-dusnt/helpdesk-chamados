async function carregar() {
  const resposta = await fetch('/chamados');
  const chamados = await resposta.json();
  const lista = document.getElementById('lista');
  lista.innerHTML = '';
  if (chamados.length === 0) {
    lista.textContent = 'Nenhum chamado aberto.';
    return;
  }
  for (const c of chamados.slice().reverse()) {
    const classe = c.prioridade.toLowerCase();
    const div = document.createElement('div');
    div.className = 'chamado ' + classe;

    const titulo = document.createElement('h3');
    titulo.textContent = '#' + c.id + ' - ' + c.titulo;

    const descricao = document.createElement('p');
    descricao.textContent = c.descricao;

    const prioridade = document.createElement('span');
    prioridade.className = 'etiqueta ' + classe;
    prioridade.textContent = c.prioridade;

    const status = document.createElement('span');
    status.className = 'etiqueta status';
    status.textContent = c.status;

    const data = document.createElement('small');
    data.textContent = new Date(c.dataAbertura).toLocaleString('pt-BR');

    div.append(titulo, descricao, prioridade, status, data);
    lista.appendChild(div);
  }
}

document.getElementById('form').addEventListener('submit', async (e) => {
  e.preventDefault();
  await fetch('/chamados', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      titulo: document.getElementById('titulo').value,
      descricao: document.getElementById('descricao').value,
      prioridade: document.getElementById('prioridade').value
    })
  });
  e.target.reset();
  carregar();
});

carregar();
