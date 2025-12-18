let itens = JSON.parse(localStorage.getItem('itens')) || [];


function salvarOrcamento() {
const campo = document.getElementById('orcamento');
if (!campo) return;
orcamento = parseFloat(campo.value) || 0;
localStorage.setItem('orcamento', orcamento);
atualizar();
}


function adicionarItem() {
const produto = document.getElementById('produto').value;
const qtd = parseFloat(document.getElementById('qtd').value);
const valorInput = document.getElementById('valor').value;
const valor = valorInput ? parseFloat(valorInput) : null;
const categoria = document.getElementById('categoria').value;


if (!produto || !qtd) {
alert('Informe pelo menos Produto e Quantidade');
return;
}


itens.push({ produto, qtd, valor, categoria, comprado:false });
salvar();
}


function marcar(index) {
itens[index].comprado = !itens[index].comprado;
salvar();
}


function excluir(index) {
itens.splice(index,1);
salvar();
}


function salvar() {
localStorage.setItem('itens', JSON.stringify(itens));
atualizar();
}


function atualizar() {
const lista = document.getElementById('lista');
lista.innerHTML = '';


let total = 0;
itens.forEach((i, idx) => {
const subtotal = i.valor !== null ? i.qtd * i.valor : 0;
if (i.valor !== null) total += subtotal;


const li = document.createElement('li');
if (i.comprado) li.classList.add('comprado');


const valorTexto = i.valor === null
? '<em>valor não informado</em>'
: `${i.qtd} x R$ ${i.valor.toFixed(2)} = R$ ${subtotal.toFixed(2)}`;


li.innerHTML = `
<span>
<input type="checkbox" ${i.comprado?'checked':''} onchange="marcar(${idx})" />
[${i.categoria}] ${i.produto} - ${valorTexto}
</span>
<span class="excluir" onclick="excluir(${idx})">❌</span>
`;
lista.appendChild(li);
});


document.getElementById('total').innerText = total.toFixed(2);
document.getElementById('totalFooter').innerText = total.toFixed(2);
document.getElementById('saldo').innerText = (orcamento - total).toFixed(2);
document.getElementById('orcamento').value = orcamento || '';
}


atualizar();