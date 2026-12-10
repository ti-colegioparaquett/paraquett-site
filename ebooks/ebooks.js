/* Edite o catálogo aqui e atualize o HTML estático correspondente em index.html.
   preco: valor numérico em BRL; checkout: URL HTTPS da plataforma de pagamento.
   Sem preço e checkout válidos, a compra permanece desativada. */
var ebooks = [
  {
    "id": "meu-filho-so-fica-no-quarto",
    "title": "Meu filho só fica no quarto",
    "subtitle": "Um guia para reaproximar a família, com escuta e presença.",
    "author": "Colégio Paraquett",
    "publico": [
      "Famílias"
    ],
    "paginas": 21,
    "formato": "PDF",
    "destaques": [
      "15 dicas práticas",
      "Frases prontas",
      "Combinados de celular",
      "Plano de 7 dias"
    ],
    "capa": "/ebooks/capa-meu-filho.svg",
    "preco": "[PREENCHER]",
    "checkout": "[PREENCHER]",
    "status": "disponivel"
  }
];
(function(){
  function escapeText(value){return String(value).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function checkoutValido(book){try{return book.status==='disponivel' && typeof book.preco==='number' && Number.isFinite(book.preco) && book.preco>0 && new URL(book.checkout).protocol==='https:';}catch(e){return false;}}
  function comprar(book,classe){return checkoutValido(book)?'<a class="btn '+classe+'" href="'+escapeText(book.checkout)+'" target="_blank" rel="noopener noreferrer">Comprar</a>':'<button class="btn '+classe+'" type="button" disabled>Em breve</button>';}
  function preco(book){return typeof book.preco==='number' && Number.isFinite(book.preco)?book.preco.toLocaleString('pt-BR',{style:'currency',currency:'BRL'}):'';}
  var grade=document.getElementById('ebooks-grade');
  function render(publico){grade.innerHTML=ebooks.filter(function(b){return publico==='Todos'||b.publico.indexOf(publico)>=0;}).map(function(b){return '<article class="card ebook-card"><img src="'+escapeText(b.capa)+'" alt="Capa de '+escapeText(b.title)+'" width="600" height="800" loading="lazy"><h3>'+escapeText(b.title)+'</h3><p>'+escapeText(b.subtitle)+'</p><p>'+escapeText(b.formato)+' · '+escapeText(b.paginas)+' páginas</p>'+(preco(b)?'<p class="ebook-preco">'+escapeText(preco(b))+'</p>':'')+comprar(b,'btn-red')+'</article>';}).join('');}
  render('Todos');
  var filtros=document.getElementById('ebooks-filtros');filtros.hidden=ebooks.length<2;
  filtros.addEventListener('change',function(e){render(e.target.value);});
  document.querySelectorAll('[data-compra]').forEach(function(el){el.innerHTML=comprar(ebooks[0],el.dataset.compra);});
  document.querySelectorAll('[data-preco]').forEach(function(el){var v=preco(ebooks[0]);el.textContent=v;el.hidden=!v;});
  var schema=document.getElementById('ebook-schema');var data=JSON.parse(schema.textContent);var b=ebooks[0];data.name=b.title;data.author.name=b.author;data.numberOfPages=b.paginas;delete data.offers;if(typeof b.preco==='number'&&Number.isFinite(b.preco)&&b.preco>0){data.offers={'@type':'Offer',price:b.preco,priceCurrency:'BRL'};if(checkoutValido(b))data.offers.url=b.checkout;}schema.textContent=JSON.stringify(data);
  var contato=document.getElementById('ebook-whatsapp');if(typeof WHATSAPP!=='undefined')contato.href='https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent('Olá! Tenho uma dúvida sobre os ebooks do Paraquett.');
})();
