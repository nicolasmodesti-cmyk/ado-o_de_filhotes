document.getElementById("AdocaoFilhote").addEventListener("submit", Function (e) {e,preventDefault();

    let resp = document.getElementById("resp").value;
    let email = document.getElementById("email").value;
    let tel = document.getElementById("tel").value;
    let idade = document.getElementById("idade").value;
    let cid = document.getElementById("cid").vaue;
    let casa = document.querySelector('input[name="casa"]:checked');
    let hr = document.querySelector('input[name="hr"]:checked');
    let quint = document.getElementById("quint").value;
    let pet = document.getElementById("pet").value;
    let mtv = document.getElementById("mtv").value;
    let termo_resp = document.getElementById("termo_resp").value;

    if(nome.lenght < 3) return alert("Nome inválido");

    document.getElementById("resultado").innerHTML = "Cadastro realizado com sucesso!<br>" + "nome: " + nome;
});