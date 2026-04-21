const TOKEN = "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"; 
const REPO = "clevio/LaPEQ siite";
const FILE = "experimentos.json";

// ===== TABS =====
function showTab(tab) {
  document.querySelectorAll(".tab").forEach(t => t.style.display = "none");
  document.getElementById(tab).style.display = "block";
}

showTab("exp");

// ===== CARREGAR =====
async function load() {
  const url = `https://raw.githubusercontent.com/${REPO}/main/${FILE}`;

  try {
    const res = await fetch(url);

    // se arquivo não existir ou estiver vazio
    if (!res.ok) throw new Error("Erro ao carregar arquivo JSON");

    const text = await res.text();

    let data = [];

    if (text) {
      data = JSON.parse(text);
    }

    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    data.forEach(e => {
      lista.innerHTML += `
        <div class="card">
          ${e.midia ? `<img src="${e.midia}">` : ""}
          <div class="card-content">
            <h2>${e.titulo}</h2>
            <p><strong>Categoria:</strong> ${e.categoria}</p>

            <p><strong>Problema:</strong> ${e.problema}</p>
            <p><strong>Objetivo:</strong> ${e.objetivo}</p>
            <p><strong>Tempo:</strong> ${e.tempo}</p>

            <p><strong>Materiais:</strong> ${e.materiais}</p>
            <p><strong>Procedimento:</strong> ${e.procedimento}</p>

            <p><strong>Explicação:</strong> ${e.explicacao}</p>
            <p><strong>Aplicação:</strong> ${e.aplicacao}</p>

            <p><strong>EPIs:</strong> ${e.epis}</p>
            <p><strong>Riscos:</strong> ${e.riscos}</p>
          </div>
        </div>
      `;
    });

  } catch (err) {
    console.error("Erro ao carregar:", err);
  }
}

// ===== SALVAR =====
async function add() {
  console.log("BOTÃO CLICADO");

  const novo = {
    titulo: document.getElementById("titulo").value,
    categoria: document.getElementById("categoria").value,
    problema: document.getElementById("problema").value,
    objetivo: document.getElementById("objetivo").value,
    tempo: document.getElementById("tempo").value,
    materiais: document.getElementById("materiais").value,
    procedimento: document.getElementById("procedimento").value,
    explicacao: document.getElementById("explicacao").value,
    midia: document.getElementById("midia").value,
    aplicacao: document.getElementById("aplicacao").value,
    epis: document.getElementById("epis").value,
    riscos: document.getElementById("riscos").value
  };

  console.log("NOVO OBJETO:", novo);

  const url = `https://api.github.com/repos/${REPO}/contents/${FILE}`;

  try {
    const get = await fetch(url, {
      headers: {
        Authorization: `token ${TOKEN}`,
        Accept: "application/vnd.github.v3+json"
      }
    });

    console.log("GET STATUS:", get.status);

    const data = await get.json();
    console.log("DATA RECEBIDA:", data);

    let conteudo = [];

    if (data.content) {
      conteudo = JSON.parse(atob(data.content.replace(/\n/g, "")));
    }

    conteudo.push(novo);

    console.log("CONTEUDO FINAL:", conteudo);

    const update = await fetch(url, {
      method: "PUT",
      headers: {
        Authorization: `token ${TOKEN}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: "novo experimento",
        content: btoa(JSON.stringify(conteudo, null, 2)),
        sha: data.sha
      })
    });

    console.log("UPDATE STATUS:", update.status);

    const result = await update.json();
    console.log("RESULT:", result);

    if (!update.ok) {
      alert("Erro ao salvar: " + result.message);
      return;
    }

    alert("Salvo com sucesso!");
    load();

  } catch (err) {
    console.error("ERRO GERAL:", err);
  }
}