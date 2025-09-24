document.addEventListener('DOMContentLoaded', function() {

    // --- FUNCIONALIDADE DOS FILTROS DE EMPREENDIMENTOS ---
    const filtroContainer = document.querySelector('.filtros');
    const cards = document.querySelectorAll('.card');

    filtroContainer.addEventListener('click', (event) => {
        if (event.target.tagName !== 'BUTTON') {
            return;
        }

        // Ativa/desativa o botão
        const activeBtn = filtroContainer.querySelector('.active');
        activeBtn.classList.remove('active');
        event.target.classList.add('active');

        const filter = event.target.dataset.filter;

        cards.forEach(card => {
            const category = card.dataset.category;
            // Mostra ou esconde o card com base na categoria
            if (filter === 'todos' || filter === category) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });


    // --- FUNCIONALIDADE DO CARROSSEL DE PARCEIROS ---
    // Esta versão usa uma animação CSS para o scroll automático.
    // Os botões podem ser implementados para pausar/controlar a animação se desejado.
    const track = document.querySelector('.logos-track');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    // Pausa a animação ao passar o mouse sobre o carrossel
    track.addEventListener('mouseenter', () => {
        track.style.animationPlayState = 'paused';
    });

    // Retoma a animação ao tirar o mouse
    track.addEventListener('mouseleave', () => {
        track.style.animationPlayState = 'running';
    });

    // A funcionalidade dos botões para um carrossel animado pode ser complexa.
    // Esta versão mantém o scroll automático como foco principal.
    // Para um controle manual, a animação CSS seria removida e o JS faria o scroll.
    // Exemplo simples de controle manual (descomente se preferir e remova a animação do CSS):
    /*
    let currentPosition = 0;
    const scrollAmount = 280; // Largura de uma logo + margem

    nextBtn.addEventListener('click', () => {
        currentPosition -= scrollAmount;
        // Lógica para loop infinito
        if (currentPosition < -(track.scrollWidth / 2)) {
            currentPosition = 0;
        }
        track.style.transform = `translateX(${currentPosition}px)`;
        track.style.transition = 'transform 0.5s ease';
    });

    prevBtn.addEventListener('click', () => {
        currentPosition += scrollAmount;
        if (currentPosition > 0) {
            currentPosition = -(track.scrollWidth / 2) + scrollAmount;
        }
        track.style.transform = `translateX(${currentPosition}px)`;
        track.style.transition = 'transform 0.5s ease';
    });
    */

});

document.addEventListener('DOMContentLoaded', function() {

    // (seu código de filtro e carrossel já existente fica aqui)
    
    // --- CÓDIGO NOVO PARA O BOTÃO FLUTUANTE DO WHATSAPP ---
    const whatsappBtn = document.querySelector('.whatsapp-flutuante');
    const heroSection = document.querySelector('.hero');

    // Verifica se os elementos existem na página para evitar erros
    if (whatsappBtn && heroSection) {
        // Pega a altura da seção hero
        const heroHeight = heroSection.offsetHeight;

        window.addEventListener('scroll', () => {
            // Se a posição do scroll for maior que a altura da seção hero...
            if (window.scrollY > heroHeight) {
                whatsappBtn.classList.add('show'); // ...mostra o botão.
            } else {
                whatsappBtn.classList.remove('show'); // ...esconde o botão.
            }
        });
    }
    // --- FIM DO CÓDIGO NOVO ---
});