// Estado reativo simples para a UI
let currentBalance = 1250;

document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
});

/**
 * 1. Sistema Base de Abas de Navegação
 */
function initNavigation() {
    const navButtons = document.querySelectorAll(".nav-btn");
    const sections = document.querySelectorAll(".market-section");

    navButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const target = btn.dataset.target;

            // Altera estado ativo dos botões
            navButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            // Altera visibilidade das seções
            sections.forEach(sec => {
                if (sec.id === target) {
                    sec.classList.add("active");
                } else {
                    sec.classList.remove("active");
                }
            });
        });
    });
}

/**
 * 2. Simulação de Fluxo de Checkout e Compra de Itens
 */
function processPurchase(itemId, itemName, price, currencyType) {
    if (currencyType === 'virtual') {
        // Fluxo com moeda virtual do jogo
        if (currentBalance >= price) {
            currentBalance -= price;
            updateBalanceUI();
            showToast(`Sucesso! '${itemName}' adicionado ao inventário.`);
        } else {
            showToast("Erro: Saldo insuficiente de moedas STOG.", true);
        }
    } else {
        // Fluxo com moeda real (Gateway Simulado)
        showToast(`Redirecionando para checkout seguro... [${itemName}]`);
        setTimeout(() => {
            showToast(`Compra aprovada! Obrigado pelo suporte.`);
        }, 2000);
    }
}

/**
 * 3. Resgate de Recompensas de Parceiros com Moedas Virtuais
 */
function redeemReward(buttonElement, partnerName, cost) {
    if (currentBalance >= cost) {
        currentBalance -= cost;
        updateBalanceUI();
        
        // Feedbacks Visuais e Desativação do Item já resgatado
        showToast(`Cupom Gerado! O código foi enviado para seu E-mail.`);
        buttonElement.textContent = "RESGATADO";
        buttonElement.disabled = true;
        buttonElement.style.opacity = "0.5";
        buttonElement.style.pointerEvents = "none";
    } else {
        showToast("Saldo de moedas insuficiente para resgatar este benefício.", true);
    }
}

/**
 * 4. Validador de Chaves de Liberação (Simulação com feedback de Sucesso/Erro)
 */
function validateKey() {
    const inputField = document.getElementById("activationCode");
    const btn = document.getElementById("btnValidate");
    const feedback = document.getElementById("validationFeedback");
    const codeValue = inputField.value.trim().toUpperCase();

    if (!codeValue) return;

    // Reseta estados anteriores do botão e texto
    btn.disabled = true;
    btn.textContent = "PROCESSANDO...";
    btn.className = ""; 
    feedback.className = "feedback-msg";

    setTimeout(() => {
        // Validação simulada simples para testes: código correto deve conter "STOG"
        if (codeValue.includes("STOG") && codeValue.length >= 8) {
            btn.textContent = "SUCESSO!";
            btn.classList.add("success");
            
            feedback.textContent = "Código aceito! +250 Moedas creditadas na sua conta.";
            feedback.classList.add("success");
            
            // Adiciona recompensa de moedas
            currentBalance += 250;
            updateBalanceUI();
            
            inputField.value = "";
        } else {
            btn.textContent = "FALHOU";
            btn.classList.add("error");
            
            feedback.textContent = "Chave inválida, expirada ou já utilizada.";
            feedback.classList.add("error");
        }

        // Restaura o botão após 3 segundos
        setTimeout(() => {
            btn.disabled = false;
            btn.textContent = "VALIDAR CHAVE";
            btn.className = "";
        }, 3000);

    }, 1200); // delay intencional simulando requisição de rede
}

/**
 * Auxiliares de Atualização da Interface
 */
function updateBalanceUI() {
    const balanceDisplay = document.getElementById("userBalance");
    if (balanceDisplay) {
        balanceDisplay.textContent = currentBalance.toLocaleString('pt-BR');
    }
}

function showToast(message, isError = false) {
    const toast = document.getElementById("toastNotification");
    toast.textContent = message;
    
    // Altera cor de acento do toast baseado no tipo do aviso
    toast.style.borderColor = isError ? "var(--neon-pink)" : "var(--neon-cyan)";
    
    toast.classList.add("show");
    
    setTimeout(() => {
        toast.classList.remove("show");
    }, 4000);
}