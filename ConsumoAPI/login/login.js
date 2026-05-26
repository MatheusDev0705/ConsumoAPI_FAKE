function loja () {
    let nome = document.getElementById("nome").value;
    let sobrenome = document.getElementById("sobrenome").value;
    let email = document.getElementById("email").value;
    let senha = document.getElementById("senha").value;
    let mensagem = document.getElementById("msg")
    

    mensagem.innerText = "preencha todos os campos"

    if(!nome || !sobrenome || !email || !senha) {
        mensagem.innerText = 'Preencha todos os campos'
        mensagem.style.color = "red"
    }else if (nome === 'Admin' && sobrenome === 'Admin' && email === 'Admin@123' && senha === '123'){
            setTimeout(() => {
                window.location.href = "/ConsumoAPI/loja/index.html";
            }, 1500);
               mensagem.innerText = 'Login com sucesso'
        mensagem.style.color = 'green'
        
    }
 
      
}