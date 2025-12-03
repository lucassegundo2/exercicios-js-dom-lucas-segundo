function validarFormulario() {
    const nome = document.getElementById("nome").value;
    const cpf = document.getElementById("cpf").value;
    const mensagem = document.getElementById("mensagem");

    // Campos obrigatórios
    if (nome === "" || cpf === "") {
        mensagem.style.color = "red";
        mensagem.innerText = "Os campos Nome e CPF são obrigatórios.";
        return;
    }

    // Regex para CPF
    const cpfValido = /^\d{3}\.\d{3}\.\d{3}\-\d{2}$/;

    if (!cpfValido.test(cpf)) {
        mensagem.style.color = "red";
        mensagem.innerText = "CPF inválido! Use o formato 000.000.000-00.";
        return;
    }

    // Sucesso
    mensagem.style.color = "green";
    mensagem.innerText = "Cadastro validado com sucesso!";
}
