const contadorCarrinho = document.querySelector("#contador-carrinho");

const botoesCarrinho = document.querySelectorAll(".adicionar-carrinho");

let carrinho = JSON.parse(localStorage.getItem("miauau-carrinho")) || [];
   
function atualizarCarrinho() {

    const itensCarrinho = document.querySelector("#itens-carrinho");

localStorage.setItem("miauau-carrinho", JSON.stringify(carrinho));

if (itensCarrinho) {
    itensCarrinho.innerHTML = "";
}
    let total = 0;
    let quantidadeTotal = 0;

    carrinho.forEach(function(produto) {

        // Criar a linha do produto

        const linha = document.createElement("div");
        if (itensCarrinho) {
        linha.classList.add("linha-carrinho");


        // Nome e preço unitário

        const detalhes = document.createElement("div");

        detalhes.classList.add("detalhes-produto");

        const nomeProduto = document.createElement("strong");

        nomeProduto.textContent = produto.nome;

        const precoUnitario = document.createElement("span");

        precoUnitario.classList.add("preco-unitario");

        precoUnitario.textContent =
            "R$ " + produto.preco.toFixed(2).replace(".", ",");

        detalhes.appendChild(nomeProduto);

        detalhes.appendChild(precoUnitario);


        // Controle de quantidade

        const controleQuantidade = document.createElement("div");

        controleQuantidade.classList.add("controle-quantidade");

        const botaoDiminuir = document.createElement("button");

        botaoDiminuir.textContent = "−";

        botaoDiminuir.addEventListener("click", function() {

            if (produto.quantidade > 1) {

                produto.quantidade--;

            } else {

                carrinho.splice(carrinho.indexOf(produto), 1);

            }

            atualizarCarrinho();

        });

        const quantidade = document.createElement("span");

        quantidade.classList.add("quantidade-produto");

        quantidade.textContent = produto.quantidade;

        const botaoAumentar = document.createElement("button");

        botaoAumentar.textContent = "+";

        botaoAumentar.addEventListener("click", function() {

            produto.quantidade++;

            atualizarCarrinho();

        });

        controleQuantidade.appendChild(botaoDiminuir);

        controleQuantidade.appendChild(quantidade);

        controleQuantidade.appendChild(botaoAumentar);


        // Subtotal do produto

        const subtotal = document.createElement("span");

        subtotal.classList.add("subtotal-produto");

        subtotal.textContent =
            "R$ " + (produto.preco * produto.quantidade)
            .toFixed(2).replace(".", ",");


        // Botão para remover o produto inteiro

        const botaoRemover = document.createElement("button");

        botaoRemover.textContent = "🗑️";

        botaoRemover.classList.add("botao-remover");

        botaoRemover.addEventListener("click", function() {

            const indice = carrinho.indexOf(produto);

            carrinho.splice(indice, 1);

            atualizarCarrinho();

        });


        // Colocar tudo na linha do carrinho

        linha.appendChild(detalhes);

        linha.appendChild(controleQuantidade);

        linha.appendChild(subtotal);

        linha.appendChild(botaoRemover);

        itensCarrinho.appendChild(linha);
        
        }

        // Calcular total e quantidade de unidades

        total += produto.preco * produto.quantidade;

        quantidadeTotal += produto.quantidade;

    });

    if (contadorCarrinho) {
    contadorCarrinho.textContent = quantidadeTotal;
}

    // Atualizar total da compra

  const valorTotal = document.querySelector("#valor-total");

if (valorTotal) {
    valorTotal.textContent =
        "Total: R$ " + total.toFixed(2).replace(".", ",");
}

    // Atualizar resumo do pedido

const resumoPedido = document.querySelector("#resumo-pedido");

if (resumoPedido) {
    resumoPedido.innerHTML = "";

    carrinho.forEach(function(produto) {

    const itemResumo = document.createElement("p");

    itemResumo.textContent =
        produto.nome +
        " | " +
        produto.quantidade +
        " un. | R$ " +
        produto.preco.toFixed(2).replace(".", ",") +
        " | Subtotal: R$ " +
        (produto.preco * produto.quantidade)
        .toFixed(2).replace(".", ",");

    resumoPedido.appendChild(itemResumo);

});

const totalResumo = document.createElement("strong");

totalResumo.textContent =
    "Total do pedido: R$ " + total.toFixed(2).replace(".", ",");

resumoPedido.appendChild(totalResumo);
}
}

// Atualiza o carrinho ao carregar a página
atualizarCarrinho();

// Mensagem de confirmação ao adicionar produto
function mostrarMensagemCarrinho(nomeProduto) {

    const mensagem = document.createElement("div");

    mensagem.classList.add("mensagem-carrinho");

    mensagem.textContent = "✓ " + nomeProduto + " adicionado ao carrinho!";

    document.body.appendChild(mensagem);

    setTimeout(function() {
        mensagem.remove();
    }, 2500);

}

if (botoesCarrinho.length > 0) {

    botoesCarrinho.forEach(function(botao) {

    botao.addEventListener("click", function() {

        const nome = botao.dataset.nome;

        const preco = Number(botao.dataset.preco);

        const produtoExistente = carrinho.find(function(produto) {

            return produto.nome === nome;

        });

        if (produtoExistente) {

            produtoExistente.quantidade++;

        } else {

            carrinho.push({
                nome: nome,
                preco: preco,
                quantidade: 1
            });

        }

        atualizarCarrinho();

        mostrarMensagemCarrinho(nome);
        
    });

});
}

// CONSULTA DE CEP

const campoCep = document.querySelector("#cep-cliente");
const mensagemCep = document.querySelector("#mensagem-cep");
const botaoFinalizar = document.querySelector("#finalizar-compra");

if (campoCep && mensagemCep && botaoFinalizar) {

// FUNÇÃO PARA CONSULTAR O CEP

async function consultarCep() {

    const cep = campoCep.value.replace(/\D/g, "");

    mensagemCep.textContent = "";

    if (cep.length !== 8) {
        mensagemCep.textContent = "Digite um CEP válido com 8 números.";
        return;
    }

    const url = "https://viacep.com.br/ws/" + cep + "/json/";

    try {

        mensagemCep.textContent = "Consultando CEP...";

        const resposta = await fetch(url);

        if (!resposta.ok) {
            throw new Error("Falha na consulta.");
        }

        const dados = await resposta.json();

        if (dados.erro) {
            mensagemCep.textContent = "CEP não encontrado. Confira os números.";
            return;
        }

        document.querySelector("#endereco-cliente").value = dados.logradouro;
        document.querySelector("#bairro-cliente").value = dados.bairro;
        document.querySelector("#cidade-cliente").value = dados.localidade;
        document.querySelector("#estado-cliente").value = dados.uf;

        mensagemCep.textContent = "";

    } catch (erro) {

        mensagemCep.textContent = "Não foi possível consultar o CEP. Verifique sua conexão e tente novamente.";

        console.error("Erro ao consultar CEP:", erro);

    }

}

// Consulta quando o usuário sai do campo CEP
campoCep.addEventListener("blur", consultarCep);
// Consulta quando o usuário pressiona Enter
campoCep.addEventListener("keydown", function(evento) {

    if (evento.key === "Enter") {

        evento.preventDefault();

        consultarCep();

    }

});

// VALIDAÇÃO DO CHECKOUT

botaoFinalizar.addEventListener("click", function() {

    if (carrinho.length === 0) {
    alert("Seu carrinho está vazio. Adicione produtos antes de finalizar a compra.");
    return;
}
    const nome = document.querySelector("#nome-cliente").value.trim();
    const email = document.querySelector("#email-cliente").value.trim();
    const telefone = document.querySelector("#telefone-cliente").value.trim();
    const cep = document.querySelector("#cep-cliente").value.trim();
    const endereco = document.querySelector("#endereco-cliente").value.trim();
    const numero = document.querySelector("#numero-cliente").value.trim();
    const bairro = document.querySelector("#bairro-cliente").value.trim();
    const cidade = document.querySelector("#cidade-cliente").value.trim();
    const estado = document.querySelector("#estado-cliente").value.trim();

if (nome === "") {
    alert("Por favor, informe seu nome completo.");
    return;
}

if (email === "") {
    alert("Por favor, informe seu e-mail.");
    return;
}

if (telefone === "") {
    alert("Por favor, informe seu telefone.");
    return;
}

const numerosTelefone = telefone.replace(/\D/g, "");

if (numerosTelefone.length < 10 || numerosTelefone.length > 11) {
    alert("Digite um telefone válido com DDD.");
    return;
}
// Validação do CEP
const numerosCep = cep.replace(/\D/g, "");

if (numerosCep.length !== 8) {
    alert("Informe um CEP válido com 8 números.");
    return;
}
// Validação do endereço
if (endereco === "") {
    alert("Informe o nome da rua ou avenida.");
    return;
}

// Validação do número
if (numero === "") {
    alert("Informe o número da residência ou S/N.");
    return;
}
// Validação do bairro
if (bairro === "") {
    alert("Informe o bairro.");
    return;
}

// Validação da cidade
if (cidade === "") {
    alert("Informe a cidade.");
    return;
}

// Validação do estado
if (estado === "") {
    alert("Informe o estado.");
    return;
}
    // Verifica o formato do e-mail
    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formatoEmail.test(email)) {
        alert("Digite um e-mail válido.");
        return;
    }

    alert("Pedido recebido com sucesso! Obrigado por comprar na MiauAu Pet Shop!");
    carrinho.length = 0;
    atualizarCarrinho();
    document.querySelector("#nome-cliente").value = "";
    document.querySelector("#email-cliente").value = "";
    document.querySelector("#telefone-cliente").value = "";
    document.querySelector("#cep-cliente").value = "";
    document.querySelector("#endereco-cliente").value = "";
    document.querySelector("#numero-cliente").value = "";
    document.querySelector("#bairro-cliente").value = "";
    document.querySelector("#cidade-cliente").value = "";
    document.querySelector("#estado-cliente").value = "";

mensagemCep.textContent = "";

});
}

// CARROSSEL AUTOMÁTICO DE OFERTAS
const ofertas = document.querySelectorAll(".ofertas-container .oferta");
const indicadores = document.querySelector(".ofertas-indicadores");

let ofertaAtual = 0;
let intervaloOfertas;

if (ofertas.length > 0 && indicadores) {

    ofertas.forEach((oferta, indice) => {
        const botao = document.createElement("button");

        botao.setAttribute("aria-label", `Ver oferta ${indice + 1}`);

        botao.addEventListener("click", () => {
            mostrarOferta(indice);
            reiniciarIntervalo();
        });

        indicadores.appendChild(botao);
    });

    const botoesIndicadores = indicadores.querySelectorAll("button");

    function mostrarOferta(indice) {
        ofertas[ofertaAtual].classList.remove("active");
        botoesIndicadores[ofertaAtual].classList.remove("active");

        ofertaAtual = indice;

        ofertas[ofertaAtual].classList.add("active");
        botoesIndicadores[ofertaAtual].classList.add("active");
    }

    function proximaOferta() {
        const proxima = (ofertaAtual + 1) % ofertas.length;
        mostrarOferta(proxima);
    }

    function reiniciarIntervalo() {
        clearInterval(intervaloOfertas);
        intervaloOfertas = setInterval(proximaOferta, 4000);
    }

    mostrarOferta(0);
    reiniciarIntervalo();
}


// Navegação pelas categorias de produtos
document.querySelectorAll("[data-categoria]").forEach((botao) => {
    botao.addEventListener("click", () => {
        const categoria = botao.dataset.categoria;

        const paginas = {
            "caes": "caes.html",
            "gatos": "gatos.html",
            "aves": "aves.html",
            "pequenos-pets": "pequenos-pets.html"
        };

        if (paginas[categoria]) {
            window.location.href = paginas[categoria];
        }
    });
});
