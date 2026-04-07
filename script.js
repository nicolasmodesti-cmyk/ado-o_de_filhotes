document.getElementById("AdocaoFilhote").addEventListener("submit", function (e) {
    e.preventDefault();

    let nome = document.getElementById("nome").value; 
    let email = document.getElementById("email").value;
    let tel = document.getElementById("tel").value;
    let idade = document.getElementById("idade").value;
    let cid = document.getElementById("cid").value; 
    let casa = document.querySelector('input[name="casa"]:checked');
    let hr = document.querySelector('input[name="hr"]:checked');
    let quint = document.getElementById("quint").value;
    let pet = document.getElementById("pet").value;
    let mtv = document.getElementById("mtv").value;
    let termo_resp = document.getElementById("termo_resp").value;

    if(nome.length < 3) return alert("Nome inválido"); 
    if(tel.length < 8) return alert("Telefone inválido"); 
    if(idade.length < 18) return alert("menores de idade não podem adotar"); 

    document.getElementById("resultado").innerHTML = "Cadastro realizado com sucesso!<br>" + "nome: " + nome;
});