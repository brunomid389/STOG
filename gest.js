document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. SISTEMA DE NAVEGAÇÃO POR ABAS ---
    const tabs = document.querySelectorAll(".tab-btn");
    const contents = document.querySelectorAll(".tab-content");

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(t => t.classList.remove("active"));
            contents.forEach(c => c.classList.remove("active"));

            tab.classList.add("active");
            const targetContent = document.getElementById(tab.dataset.tab);
            targetContent.classList.add("active");

            // Força a renderização das linhas se a aba do mapa for aberta
            if(tab.dataset.tab === "mapa") {
                drawNetworkLines();
            }
        });
    });

    // --- 2. MAPA MENTAL: SISTEMA DE REDE E CONEXÕES ---
    const nodes = document.querySelectorAll(".node");
    const svg = document.getElementById("networkLines");
    const filterButtons = document.querySelectorAll(".filter-btn");

    function drawNetworkLines() {
        if (!svg) return;
        svg.innerHTML = ''; // Limpa as linhas existentes
        
        const coreNode = document.getElementById("node-core");
        const coreRect = coreNode.getBoundingClientRect();
        const containerRect = document.getElementById("networkNodes").getBoundingClientRect();

        // Ponto central do nó Core relativo ao container
        const x1 = coreRect.left - containerRect.left + coreRect.width / 2;
        const y1 = coreRect.top - containerRect.top + coreRect.height / 2;

        nodes.forEach(node => {
            if (node.id === "node-core" || node.classList.contains("fade")) return;

            const nodeRect = node.getBoundingClientRect();
            const x2 = nodeRect.left - containerRect.left + nodeRect.width / 2;
            const y2 = nodeRect.top - containerRect.top + nodeRect.height / 2;

            // Cria elemento de linha SVG
            const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
            line.setAttribute("x1", x1);
            line.setAttribute("y1", y1);
            line.setAttribute("x2", x2);
            line.setAttribute("y2", y2);
            line.setAttribute("stroke", "rgba(0, 242, 254, 0.25)");
            line.setAttribute("stroke-width", "1.5");
            line.setAttribute("stroke-dasharray", "4");
            
            svg.appendChild(line);
        });
    }

    // Filtros do Mapa Neural
    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filterValue = btn.dataset.filter;

            nodes.forEach(node => {
                if (filterValue === "all" || node.id === "node-core") {
                    node.classList.remove("fade");
                } else if (node.dataset.cat !== filterValue) {
                    node.classList.add("fade");
                } else {
                    node.classList.remove("fade");
                }
            });
            drawNetworkLines();
        });
    });

    // Iniciar linhas na primeira renderização
    setTimeout(drawNetworkLines, 200);
    window.addEventListener("resize", drawNetworkLines);


    // --- 3. INVENTÁRIO: SELEÇÃO E PAINEL LATERAL ---
    const itemCards = document.querySelectorAll(".item-card");
    const panelPlaceholder = document.querySelector(".panel-placeholder");
    const panelContent = document.querySelector(".panel-content");
    const detailTitle = document.getElementById("detailTitle");
    const detailCount = document.getElementById("detailCount");
    const detailDesc = document.getElementById("detailDesc");

    // Função para atualizar o painel
    function updateInventoryPanel(card) {
        itemCards.forEach(c => c.classList.remove("active-item"));
        card.classList.add("active-item");

        panelPlaceholder.style.display = "none";
        panelContent.style.display = "block";

        // Mapeia dados dos atributos customizados do HTML (data-*)
        detailTitle.textContent = card.dataset.title;
        detailCount.textContent = card.dataset.count;
        detailDesc.textContent = card.dataset.desc;
    }

    itemCards.forEach(card => {
        card.addEventListener("click", () => {
            updateInventoryPanel(card);
        });
    });

    // Inicializa o painel com o primeiro item ativo por padrão
    const initialActiveItem = document.querySelector(".item-card.active-item");
    if(initialActiveItem) {
        updateInventoryPanel(initialActiveItem);
    }
});