
function cadastrar() {

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;
    const confirmaSenha = document.getElementById("confirma-senha").value;

    if (nome == "" || email == "" || senha == "" || confirmaSenha == "") {
    alert("Preencha todos os campos!");
    return;
    }
    if (senha !== confirmaSenha) {
        alert("Digite senhas iguais!");
        return;
    }
    if (senha.length < 8) {
        alert("Senha fraca! Digite pelo menos 8 caracteres.");
        return;
    }
    try {
        const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
        usuarios.push({nome: nome,email: email,senha: senha});
        localStorage.setItem("usuarios", JSON.stringify(usuarios));
        alert("Cadastro Realizado,Seja Bem-vindo à Floricultura Sakura!");
        document.getElementById("formCadastro").reset();
    } catch (error) {

        alert("Erro no cadastro!Tente Novamente");
    }
}
document.getElementById("formCadastro").addEventListener("submit", cadastrar);
