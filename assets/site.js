/* Colégio Paraquett · comportamento do site */
var WHATSAPP = "5521995702684"; // WhatsApp da secretaria (só números, com 55 e DDD)

(function(){
  var root = document.documentElement;
  var reduz = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- Menu no celular ----------
  var botao = document.querySelector(".abre-menu");
  if (botao) {
    botao.addEventListener("click", function(){
      var aberto = root.classList.toggle("menu-aberto");
      botao.setAttribute("aria-expanded", aberto ? "true" : "false");
    });
    document.querySelectorAll(".menu a").forEach(function(a){
      a.addEventListener("click", function(){ root.classList.remove("menu-aberto"); botao.setAttribute("aria-expanded", "false"); });
    });
    addEventListener("keydown", function(e){ if (e.key === "Escape") { root.classList.remove("menu-aberto"); botao.setAttribute("aria-expanded", "false"); } });
  }

  // ---------- Sombra no topo ao rolar ----------
  var topo = document.querySelector(".topo");
  function sombra(){ if (topo) topo.classList.toggle("rolou", scrollY > 8); }
  addEventListener("scroll", sombra, { passive: true }); sombra();

  // ---------- Números que contam ----------
  function contar(n){
    var alvo = +n.dataset.conta; if (reduz || !alvo || n.dataset.contou) return;
    n.dataset.contou = "1";
    var ini = null, dur = 1100;
    function passo(ts){ if (!ini) ini = ts; var p = Math.min(1, (ts - ini) / dur); n.textContent = p < 1 ? Math.round(alvo * (1 - Math.pow(1 - p, 3))) : alvo; if (p < 1) requestAnimationFrame(passo); }
    requestAnimationFrame(passo);
  }

  // ---------- Aparecer ao rolar ----------
  var rvs = document.querySelectorAll(".rv");
  function ativar(e){ e.classList.add("on"); e.querySelectorAll("[data-conta]").forEach(contar); if (e.dataset.conta) contar(e); }
  if (!("IntersectionObserver" in window) || reduz) rvs.forEach(function(e){ e.classList.add("on"); });
  else {
    var io = new IntersectionObserver(function(es){ es.forEach(function(en){ if (en.isIntersecting) { ativar(en.target); io.unobserve(en.target); } }); }, { rootMargin: "0px 0px -8% 0px", threshold: .12 });
    rvs.forEach(function(e){ io.observe(e); });
  }
  // Rede de segurança: o que está na tela nunca fica invisível
  setTimeout(function(){ rvs.forEach(function(e){ var r = e.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) ativar(e); }); }, 2500);

  // ---------- Ano no rodapé ----------
  document.querySelectorAll("[data-ano]").forEach(function(n){ n.textContent = new Date().getFullYear(); });

  // ---------- Formulário de contato: abre o WhatsApp com a mensagem pronta ----------
  var form = document.getElementById("formContato");
  if (form) {
    form.addEventListener("submit", function(e){
      e.preventDefault();
      if (!form.reportValidity()) return;
      var d = new FormData(form);
      var linhas = [
        "Olá! Vim pelo site do Colégio Paraquett.",
        "Assunto: " + d.get("assunto"),
        "Nome: " + d.get("nome"),
        "Telefone: " + d.get("telefone")
      ];
      if (d.get("email")) linhas.push("E-mail: " + d.get("email"));
      linhas.push("", String(d.get("mensagem") || "").trim());
      window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(linhas.join("\n")), "_blank", "noopener");
    });
  }
})();
