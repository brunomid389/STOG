document.addEventListener("DOMContentLoaded", () => {
    initAccordion();
    initToggleTrackers();
});

/**
 * 1. Gerenciador de Animação e Fluxo do Acordeão (FAQ)
 */
function initAccordion() {
    const triggers = document.querySelectorAll(".accordion-trigger");

    triggers.forEach(trigger => {
        trigger.addEventListener("click", () => {
            const currentItem = trigger.parentElement;
            const contentPanel = currentItem.querySelector(".accordion-content");
            const isOpen = currentItem.classList.contains("open");

            // Fecha outros acordeões abertos (comportamento de colapso único exclusivo)
            document.querySelectorAll(".accordion-item").forEach(item => {
                if (item !== currentItem) {
                    item.classList.remove("open");
                    item.querySelector(".accordion-content").style.maxHeight = null;
                }
            });

            // Alterna o estado do item clicado
            if (isOpen) {
                currentItem.classList.remove("open");
                contentPanel.style.maxHeight = null;
            } else {
                currentItem.classList.add("open");
                // Calcula a altura real de rolagem interna do elemento para criar a transição CSS perfeita
                contentPanel.style.maxHeight = contentPanel.scrollHeight + "px";
            }
        });
    });
}

/**
 * 2. Monitoramento de Estados dos Switches de Configuração
 */
function initToggleTrackers() {
    const toggles = document.querySelectorAll(".toggle-switch input[type='checkbox']");

    toggles.forEach(toggle => {
        toggle.addEventListener("change", (e) => {
            const targetId = e.target.id;
            const isChecked = e.target.checked;
            
            // Simulação de persistência em bancos de dados locais/LocalStorage
            console.log(`[Configuração Modificada] ID: ${targetId} | Ativo: ${isChecked}`);
            
            // Exemplo de comportamento imediato na UI caso necessário
            if (targetId === "toggle-location" && isChecked) {
                alert("Atenção: O ofuscamento de localização reduzirá levemente a precisão nos checks de bônus regionais.");
            }
        });
    });
}

/**
 * 3. Gatilhos do Painel Administrativo de Segurança
 */
function triggerAccountAction(actionType) {
    if (actionType === 'alterarSenha') {
        const confirmAction = confirm("Deseja receber um link de redefinição de segurança em seu e-mail cadastrado?");
        if (confirmAction) {
            alert("Sucesso: Instruções de redefinição enviadas.");
        }
    } else if (actionType === 'excluirConta') {
        const typedConfirmation = prompt("Esta ação é IRREVERSÍVEL. Todos os seus artefatos serão perdidos.\nDigite 'DELETAR' para prosseguir:");
        
        if (typedConfirmation === "DELETAR") {
            alert("Conta encerrada. Redirecionando para a tela de registro inicial...");
        } else if (typedConfirmation !== null) {
            alert("Ação cancelada: Confirmação de texto incorreta.");
        }
    }
}