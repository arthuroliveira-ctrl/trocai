// Trocaí - JavaScript básico

// Marca o botão clicado e desmarca os outros do mesmo grupo
// (Login: Aluno Dom Helder / Já fui aluno | Anunciar: Troca / Venda / Doação)
function escolher(botao) {
  var botoes = botao.parentNode.querySelectorAll(".btn");
  for (var i = 0; i < botoes.length; i++) {
    botoes[i].classList.remove("selecionado");
  }
  botao.classList.add("selecionado");
}

// Início: filtros Todos / Livros / Trocas
function filtrar(tipo, botao) {
  var botoes = document.querySelectorAll(".filtros .btn");
  for (var i = 0; i < botoes.length; i++) {
    botoes[i].classList.remove("ativo");
  }
  botao.classList.add("ativo");

  var cards = document.querySelectorAll(".card");
  for (var j = 0; j < cards.length; j++) {
    if (tipo == "todos" || cards[j].getAttribute("data-tipo") == tipo) {
      cards[j].style.display = "block";
    } else {
      cards[j].style.display = "none";
    }
  }
}

// Início: busca pelo nome do item
function buscar() {
  var texto = document.getElementById("busca").value.toLowerCase();
  var cards = document.querySelectorAll(".card");
  for (var i = 0; i < cards.length; i++) {
    var nome = cards[i].querySelector(".nome").textContent.toLowerCase();
    if (nome.indexOf(texto) >= 0) {
      cards[i].style.display = "block";
    } else {
      cards[i].style.display = "none";
    }
  }
}

// Anunciar: publicar anúncio
function publicar() {
  alert("Anúncio publicado!");
  window.location.href = "inicio.html";
}

// Chat: enviar mensagem
function enviar() {
  var campo = document.getElementById("texto");
  if (campo.value == "") {
    return;
  }
  var nova = document.createElement("div");
  nova.className = "msg minha";
  nova.textContent = campo.value;
  document.getElementById("mensagens").appendChild(nova);
  campo.value = "";
}
