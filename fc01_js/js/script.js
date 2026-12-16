// Clube de Programação · JavaScript (T05, 16 de dezembro de 2026)

// ---------- 1. Modo escuro (em todas as páginas) ----------
const botaoTema = document.querySelector("#botao-tema");

botaoTema.addEventListener("click", function () {
    const html = document.documentElement;   // o elemento <html>
    if (html.getAttribute("data-bs-theme") === "dark") {
        html.setAttribute("data-bs-theme", "light");
        botaoTema.textContent = "Modo escuro";
    } else {
        html.setAttribute("data-bs-theme", "dark");
        botaoTema.textContent = "Modo claro";
    }
});

// ---------- 2. Saudação conforme a hora (só no index) ----------
const saudacao = document.querySelector("#saudacao");

if (saudacao) {
    const hora = new Date().getHours();
    if (hora < 12) {
        saudacao.textContent = "Bom dia! Bem-vindo ao clube.";
    } else if (hora < 20) {
        saudacao.textContent = "Boa tarde! Bem-vindo ao clube.";
    } else {
        saudacao.textContent = "Boa noite! Bem-vindo ao clube.";
    }
}

// ---------- 3. Mostrar e esconder (só no index) ----------
const botaoMais = document.querySelector("#botao-mais");
const mais = document.querySelector("#mais");

if (botaoMais) {
    botaoMais.addEventListener("click", function () {
        mais.classList.toggle("d-none");
        if (mais.classList.contains("d-none")) {
            botaoMais.textContent = "Mostrar contactos";
        } else {
            botaoMais.textContent = "Esconder contactos";
        }
    });
}

// ---------- 4. Formulário de contacto (só no contactos) ----------
const form = document.querySelector("#form-contacto");
const resposta = document.querySelector("#resposta");
const mensagem = document.querySelector("#mensagem");
const contador = document.querySelector("#contador");

if (form) {
    // contador de caracteres: corre a cada tecla
    mensagem.addEventListener("input", function () {
        contador.textContent = mensagem.value.length + " / 500 caracteres";
    });

    // ao enviar: não sai da página, mostra uma mensagem
    form.addEventListener("submit", function (evento) {
        evento.preventDefault();
        const nome = document.querySelector("#nome").value;
        resposta.textContent = "Obrigado, " + nome + "! Respondemos em breve.";
        resposta.classList.remove("d-none");
        form.reset();
        contador.textContent = "0 / 500 caracteres";
    });
}
