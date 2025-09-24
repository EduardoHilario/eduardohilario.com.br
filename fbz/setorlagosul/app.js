document.getElementById('cadastroForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Impede o envio padrão do formulário

    const webhookUrl = 'https://etl.commartec.com.br/webhook-test/eduardo'; // **Substitua pela sua URL do Webhook**

    const formData = new FormData(this);
    const data = {};
    formData.forEach((value, key) => {
        data[key] = value;
    });

    fetch(webhookUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    })
    .then(response => {
        if (response.ok) {
            alert('Cadastro enviado com sucesso!');
            this.reset(); // Limpa o formulário
        } else {
            alert('Ocorreu um erro ao enviar o cadastro.');
        }
    })
    .catch(error => {
        console.error('Erro:', error);
        alert('Ocorreu um erro ao enviar o cadastro.');
    });
});