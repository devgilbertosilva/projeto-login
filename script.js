 // banco de dados simulados
 const bancoUsuarios = [
    {email:"gilberto@email.com", senha:"112233"},
    {email:"iza@email.com", senha:"445566"}
 ];

 // modal criado dinamicamente

 const loginContainer = document.querySelector(".login-container");
 const modal = document.createElement("div");
 modal.classList.add("modal");
 modal.innerText = "Acesso negado! Email ou senha incorretos.";
 loginContainer.appendChild(modal);

 // Estilo do modal (inline para simplicidade)
modal.style.position = "absolute";
modal.style.top = "50%";
modal.style.left = "50%";
modal.style.transform = "translate(-50%, -50%)";
modal.style.backgroundColor = "#fff0f0";
modal.style.border = "1px solid #ff4d4d";
modal.style.padding = "1.5rem 2rem";
modal.style.borderRadius = "10px";
modal.style.color = "#ff0000";
modal.style.fontWeight = "bold";
modal.style.boxShadow = "0 5px 15px rgba(0,0,0,0.2)";
modal.style.display = "none";
modal.style.textAlign = "center";

const form = document.getElementById("login-form");

form.addEventListener("submit", function(e){
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value.trim();

    const usuarioValido = bancoUsuarios.find( u => u.email === email && u.senha === senha);

    if(usuarioValido){
        window.location.href = "bem-vindo.html";
    } else {
        modal.style.display = "block";
        setTimeout(() => {
            modal.style.display = "none";
        }, 3000);
    }

    
});