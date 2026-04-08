document.getElementById("AdocaoFilhote").addEventListener("submit", function (e) {
    e.preventDefault();

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let tel = document.getElementById("tel").value;
    let cpf = document.getElementById("cpf").value;
    let casa = document.getElementById("casa").value;
    let idade = document.getElementById("idade").value;
    let quint = document.querySelector('input[name="quint"]:checked')

    if(nome.length < 3) return alert("Nome inválido")

    if(tel.length < 8) return alert("Número inválido")

    if(cpf.length < 11) return alert("CPF inválido")

    if(idade.length < 18) return alert("Somente maiores de 18 anos")

        if(quint)

        document.getElementById("resultado").innerHTML = "cadastro realizado com sucesso!<br>" + "Nome: " + nome;
})