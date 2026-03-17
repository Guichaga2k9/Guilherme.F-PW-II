window.onload = function() {
    const botao = document.getElementById('enviar');
    const campoData = document.getElementById('data');
    const campoNome = document.getElementById('nome');
    const display = document.getElementById('resultado');

    botao.addEventListener('click', function() {
        const nome = campoNome.value;
        const dataNascimento = new Date(campoData.value);
        const hoje = new Date();
        
        if (!campoData.value) {
            display.innerHTML = "Por favor, selecione uma data!";
            return;
        }

        let idade = hoje.getFullYear() - dataNascimento.getFullYear();
        const mes = hoje.getMonth() - dataNascimento.getMonth();


        if (mes < 0 || (mes === 0 && hoje.getDate() < dataNascimento.getDate())) {
            idade--;
        }

        display.innerHTML = `Olá <strong>${nome}</strong>, você tem <strong>${idade}</strong> anos!`;
    });
};