// ===== Banco de dados simulado (inicial ou carregado do localStorage) =====
let bancoUsuarios = JSON.parse(localStorage.getItem("bancoUsuarios")) || [
    { email: "gilberto@email.com", senha: "112233" },
    { email: "iza@email.com", senha: "445566" }
];

// ===== Modal de erro de login =====
const loginContainer = document.querySelector(".login-container");
const modal = document.createElement("div");
modal.classList.add("modal");
modal.innerText = "Acesso negado! Email ou senha incorretos.";
loginContainer.appendChild(modal);
Object.assign(modal.style, {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    backgroundColor: "#fff0f0",
    border: "1px solid #ff4d4d",
    padding: "1.5rem 2rem",
    borderRadius: "10px",
    color: "#ff0000",
    fontWeight: "bold",
    boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
    display: "none",
    textAlign: "center"
});

// ===== Login =====
const form = document.getElementById("login-form");
form.addEventListener("submit", function(e){
    e.preventDefault();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value.trim();
    const usuarioValido = bancoUsuarios.find(u => u.email === email && u.senha === senha);
    if(usuarioValido){
        window.location.href = "bem-vindo.html";
    } else {
        modal.style.display = "block";
        setTimeout(() => { modal.style.display = "none"; }, 3000);
    }
});

// ===== Modal de Cadastro =====
const botaoInscreva = document.getElementById("inscreva");
const modalCadastro = document.getElementById("modal-cadastro");
const formCadastro = document.getElementById("form-cadastro");
const mensagemCadastro = document.getElementById("mensagemCadastro");
const cancelarCadastro = document.getElementById("fecharCadastro");

// Abrir modal de cadastro
botaoInscreva.addEventListener("click", (e) => {
    e.preventDefault();
    modalCadastro.style.display = "flex";
    mensagemCadastro.textContent = "";
    formCadastro.reset();
});

// Fechar modal
cancelarCadastro.addEventListener("click", (e) => {
    e.preventDefault();
    modalCadastro.style.display = "none";
});

// Cadastro de novo usuário
formCadastro.addEventListener("submit", (e) => {
    e.preventDefault();
    const novoEmail = document.getElementById("emailCadastro").value.trim();
    const novaSenha = document.getElementById("senhaCadastro").value.trim();
    const confirmaSenha = document.getElementById("confirmarSenha").value.trim();

    if (novaSenha !== confirmaSenha){
        mensagemCadastro.style.color = "red";
        mensagemCadastro.textContent = "As senhas não coincidem!";
        return;
    }

    if (bancoUsuarios.some(u => u.email === novoEmail)){
        mensagemCadastro.style.color = "red";
        mensagemCadastro.textContent = "Este e-mail já está cadastrado!";
        return;
    }

    bancoUsuarios.push({ email: novoEmail, senha: novaSenha });
    localStorage.setItem("bancoUsuarios", JSON.stringify(bancoUsuarios));

    mensagemCadastro.style.color = "green";
    mensagemCadastro.textContent = "Cadastro realizado com sucesso!";
    console.log("Usuários cadastrados:", bancoUsuarios);

    setTimeout(() => { modalCadastro.style.display = "none"; }, 2000);
});

