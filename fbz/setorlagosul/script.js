// Aguarda o conteúdo da página carregar completamente
document.addEventListener('DOMContentLoaded', () => {

    // --- VARIÁVEIS ---
    // Substitua este número pelo seu número de WhatsApp com código do país e DDD
    const numeroWhatsapp = '5564981213050'; // Exemplo: 55 (País) 64 (DDD) 999999999 (Número)
    const scriptURL = 'https://script.google.com/macros/s/AKfycbxZCEt4swutw7lPUqdP0SD6XyBjPl_YiB8zG0-Flcm_5YsBUCI1LQhSV8V_7wE4MAPj/exec'

    // Selecionando os elementos do formulário e do popup
    const leadForm = document.getElementById('lead-form');
    const popup = document.getElementById('popup-agradecimento');
    const closePopupButton = document.getElementById('close-popup');
    const whatsappLink = document.getElementById('whatsapp-link');
    const nomeInput = document.getElementById('nome');
    
    // --- FUNÇÕES ---

    // Função para mostrar o popup
    function mostrarPopup() {
        // Pega o primeiro nome do usuário para a mensagem
        const nomeUsuario = nomeInput.value.split(' ')[0]; 

        // Cria a mensagem personalizada para o WhatsApp
        const mensagem = `Olá! Me cadastrei no site do Loteamento Lago Sul e gostaria de mais informações. Meu nome é ${nomeUsuario}.`;
        
        // Codifica a mensagem para ser usada em uma URL
        const mensagemCodificada = encodeURIComponent(mensagem);

        // Define o link do botão do WhatsApp
        whatsappLink.href = `https://api.whatsapp.com/send?phone=${numeroWhatsapp}&text=${mensagemCodificada}`;

        // Mostra o popup
        popup.classList.remove('hidden');
        // Adiciona um timeout para a animação CSS acontecer antes de realmente 'exibir'
        setTimeout(() => popup.style.display = 'flex', 10);
    }

    // Função para fechar o popup
    function fecharPopup() {
        popup.classList.add('hidden');
        // Adiciona um timeout para a animação de saída acontecer
        setTimeout(() => popup.style.display = 'none', 300);
    }

    // --- EVENTOS ---

    // Evento que acontece quando o formulário é enviado
    leadForm.addEventListener('submit', (event) => {
        // 1. Previne o comportamento padrão do formulário (que é recarregar a página)
        event.preventDefault(); 
        
        // 2. Mostra o nosso popup customizado
        mostrarPopup();
        
        // 3. (Opcional) Aqui você poderia adicionar o código PHP para enviar o lead para o seu email/banco de dados.
        // Por enquanto, vamos apenas limpar o formulário.
        leadForm.reset();
    });

    // Evento para fechar o popup ao clicar no 'X'
    closePopupButton.addEventListener('click', () => {
        fecharPopup();
    });

    // Evento para fechar o popup ao clicar fora do card
    popup.addEventListener('click', (event) => {
        if (event.target === popup) {
            fecharPopup();
        }
    });

});

document.getElementById('lead-form').addEventListener('submit', function(event) {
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