document.getElementById("AdocaoFilhote").addEventListener("submit", function (e) {
    e.preventDefault();

    let nome = document.getElementById("nome").value.trim(); 
    let email = document.getElementById("email").value.trim();
    let tel = document.getElementById("tel").value.trim();
    let idade = parseInt(document.getElementById("idade").value); 
    let cid = document.getElementById("cid").value; 
    let casa = document.querySelector('input[name="casa"]:checked');
    let hr = document.querySelector('input[name="hr"]:checked');
    let quint = document.getElementById("quint").value;
    let pet = document.getElementById("pet").value;
    let mtv = document.getElementById("mtv").value;
    let termo_resp = document.getElementById("termo_resp").checked; 

    if (nome.length < 3) {
        return alert("Por favor, insira um nome válido (mínimo 3 caracteres).");
    }

    if (tel.length < 8) {
        return alert("Telefone inválido.");
    }

    if (isNaN(idade) || idade < 18) {
        return alert("Apenas maiores de 18 anos podem adotar.");
    }

    if (!casa || !hr) {
        return alert("Por favor, responda todas as perguntas do formulário.");
    }

let moradia = document.querySelector('input[name="moradia"]:checked');

   if (moradia && moradia.value === "apart") {

    let permitido = confirm("Em seu condomínio é permitido animais?");

    if (!permitido) {
        return alert("infelizmente não podemos prosseguir com a adoção sem a permissão do condomínio");
    }
   }
        
    const resultadoDiv = document.getElementById("resultado");
    resultadoDiv.style.color = "green";
    resultadoDiv.innerHTML = `<strong>Cadastro realizado com sucesso!</strong><br>Nome: ${nome}`;
    
});