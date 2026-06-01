document.addEventListener("DOMContentLoaded", () => {
    initLeaderboardTabs();
});

/**
 * 1. Controle das Abas da Tabela de Classificação (Leaderboards)
 */
function initLeaderboardTabs() {
    const tabButtons = document.querySelectorAll(".tab-btn");
    const tabContents = document.querySelectorAll(".tab-content");

    tabButtons.forEach(button => {
        button.addEventListener("click", () => {
            const targetTabId = button.dataset.tab;

            // Remove a classe 'active' de todos os botões e conteúdos
            tabButtons.forEach(btn => btn.classList.remove("active"));
            tabContents.forEach(content => content.classList.remove("active"));

            // Ativa o botão atual e seu respectivo contêiner de tabela
            button.classList.add("active");
            const targetContainer = document.getElementById(targetTabId);
            if (targetContainer) {
                targetContainer.classList.add("active");
            }
        });
    });
}

/**
 * 2. Controle de Interação Social (Like/Curtir Simulado)
 */
function toggleLike(button) {
    const likeCountElement = button.querySelector(".like-count");
    let currentLikes = parseInt(likeCountElement.textContent, 10);
    
    // Verifica se o botão já foi clicado analisando a classe stateful
    if (button.classList.contains("liked")) {
        button.classList.remove("liked");
        currentLikes -= 1;
    } else {
        button.classList.add("liked");
        currentLikes += 1;
        
        // Dispara um leve efeito físico tátil através do Haptic se disponível em mobile
        if (navigator.vibrate) {
            navigator.vibrate(10);
        }
    }
    
    // Atualiza o contador na tela
    likeCountElement.textContent = currentLikes;
}