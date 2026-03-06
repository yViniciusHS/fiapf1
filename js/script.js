// Banco de dados de produtos para alimentar a lógica (mantendo os dados do seu HTML)
const produtos = [
    { id: 1, nome: "Sip Happens 2020", preco: 165.00 },
    { id: 2, nome: "Velvet Tempest 2019", preco: 650.00 },
    { id: 3, nome: "Sapphire Sunset Rosé", preco: 125.00 }
];

let carrinho = JSON.parse(localStorage.getItem('carrinho_agnello')) || [];

// 1. Inicialização ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    atualizarInterfaceCarrinho();
    configurarBotoesCompra();
});

// 2. Configura os ouvintes de clique nos botões "Comprar"
function configurarBotoesCompra() {
    const botoes = document.querySelectorAll('.btn-buy');
    
    botoes.forEach(botao => {
        botao.addEventListener('click', (e) => {
            const id = e.target.getAttribute('data-id');
            const nome = e.target.getAttribute('data-name');
            const preco = parseFloat(e.target.getAttribute('data-price'));
            const img = e.target.getAttribute('data-img');

            adicionarAoCarrinho(id, nome, preco, img);
            
            // Feedback visual no botão
            const textoOriginal = botao.innerText;
            botao.innerText = "Adicionado! ✓";
            botao.classList.add('added');
            
            setTimeout(() => {
                botao.innerText = textoOriginal;
                botao.classList.remove('added');
            }, 2000);
        });
    });
}

// 3. Lógica de adicionar ao carrinho
function adicionarAoCarrinho(id, nome, preco, img) {
    const itemExistente = carrinho.find(item => item.id === id);

    if (itemExistente) {
        itemExistente.quantidade += 1;
    } else {
        carrinho.push({
            id,
            nome,
            preco,
            img,
            quantidade: 1
        });
    }

    localStorage.setItem('carrinho_agnello', JSON.stringify(carrinho));
    atualizarInterfaceCarrinho();
}

// 4. Atualiza os valores no Header (Total e Contador)
function atualizarInterfaceCarrinho() {
    const cartCountEl = document.getElementById('cart-count');
    const cartTotalEl = document.getElementById('cart-total');

    const totalItens = carrinho.reduce((acc, item) => acc + item.quantidade, 0);
    const valorTotal = carrinho.reduce((acc, item) => acc + (item.preco * item.quantidade), 0);

    if (cartCountEl) cartCountEl.innerText = totalItens;
    if (cartTotalEl) cartTotalEl.innerText = `R$ ${valorTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
}

// 5. Função para o "Sommelier Digital" (Pode ser chamada pelos links de Tinto/Branco)
function filtrarPorTipo(tipo) {
    console.log(`Filtrando por: ${tipo}`);
    // Aqui você pode implementar a lógica de esconder/mostrar cards baseada nas tags
    const cards = document.querySelectorAll('.col-md-4');
    cards.forEach(card => {
        const tag = card.querySelector('.wine-tag').innerText;
        if (tipo === 'TODOS' || tag === tipo.toUpperCase()) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}