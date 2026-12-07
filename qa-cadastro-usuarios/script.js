
const formulario = document.querySelector("#form-cadastro");

const usuariosExistentes = ["maximo@email.com"];

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.querySelector("#nome").value.trim();
    const email = document.querySelector("#email").value.trim();
    const senha = document.querySelector("#senha").value;

    const mensagem = document.querySelector("#mensagem");

    if (!nome || !email || !senha) {
        mensagem.textContent = "Preencha todos os campos!";
        return;
    }

    if (senha.length <= 5) {
        mensagem.textContent = "A senha precisa ter no minimo 6 caracteres!";
        return;
    }

    if (usuariosExistentes.includes(email)) {
        mensagem.textContent = "Este e-mail já está cadastrado!";
        return;
    }

    usuariosExistentes.push(email);

    mensagem.textContent = "Cadastro realizado com sucesso!";

});
