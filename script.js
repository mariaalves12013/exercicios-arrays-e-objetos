// 1 LISTA DE COMPRAS
function ex1(){

let lista=[]

for(let i=0;i<5;i++){
let item = prompt("Digite um item da lista")
lista.push(item)
}

alert("Lista: " + lista)
alert("Total de itens: " + lista.length)

let remover = prompt("Qual item deseja remover?")

let index = lista.indexOf(remover)

if(index !== -1){
lista.splice(index,1)
alert("Lista atualizada: " + lista)
}else{
alert("Item não encontrado")
}

}



// 2 CADASTRO DE CONTATO
function ex2(){

let contato={
nome: prompt("Nome"),
telefone: prompt("Telefone"),
email: prompt("Email")
}

console.log(contato)

let opcao = prompt("Atualizar telefone ou email?")

if(opcao === "telefone"){
contato.telefone = prompt("Novo telefone")
}

if(opcao === "email"){
contato.email = prompt("Novo email")
}

console.log("Atualizado:",contato)

let limpar = prompt("Deseja limpar cadastro? (sim/nao)")

if(limpar === "sim"){
contato.nome=""
contato.telefone=""
contato.email=""
}

console.log(contato)

}



// 3 FILTRAR ADULTOS
function ex3(){

let idades=[]
let maiores=[]
let menores=0

for(let i=0;i<5;i++){
idades.push(Number(prompt("Digite uma idade")))
}

for(let i=0;i<idades.length;i++){

if(idades[i] >=18){
maiores.push(idades[i])
}else{
menores++
}

}

console.log("Todas:",idades)
console.log("Maiores de 18:",maiores)
console.log("Total maiores:",maiores.length)
console.log("Total menores:",menores)

}



// 4 CALCULADORA DE PREÇO
function ex4(){

let precos=[]

for(let i=0;i<4;i++){
precos.push(Number(prompt("Digite um preço")))
}

let soma=0

for(let p of precos){
soma += p
}

let media = soma/precos.length

console.log("Total:",soma)
console.log("Média:",media)

let maior = Math.max(...precos)

let index = precos.indexOf(maior)

precos.splice(index,1)

let soma2=0

for(let p of precos){
soma2+=p
}

console.log("Nova média:", soma2/precos.length)

}



// 5 INVENTÁRIO
function ex5(){

let produto={
nome: prompt("Nome do produto"),
quantidade: Number(prompt("Quantidade"))
}

if(produto.quantidade > 0){
alert("Em estoque")
}else{
alert("Fora de estoque")
}

let opcao = prompt("repor ou retirar")

let valor = Number(prompt("Quantidade"))

if(opcao === "repor"){
produto.quantidade += valor
}

if(opcao === "retirar"){
produto.quantidade -= valor
}

console.log(produto)

}



// 6 BUSCAR USUÁRIO
function ex6(){

let usuarios=[
{nome:"Ana", email:"ana@email.com"},
{nome:"Carlos", email:"carlos@email.com"},
{nome:"Maria", email:"maria@email.com"}
]

let busca = prompt("Digite o email")

let encontrado = usuarios.find(u => u.email === busca)

if(encontrado){
alert("Usuário: " + encontrado.nome)

let remover = prompt("Deseja remover? sim/nao")

if(remover === "sim"){

let index = usuarios.indexOf(encontrado)

usuarios.splice(index,1)

}

}else{
alert("Não encontrado")
}

console.log(usuarios)

}



// 7 MARCAR TAREFAS
function ex7(){

let tarefas=[]

for(let i=0;i<3;i++){

let t = prompt("Digite uma tarefa")

tarefas.push({
texto:t,
feita:false
})

}

console.log("Antes:",tarefas)

let indice = Number(prompt("Qual tarefa marcar como feita? (0-2)"))

tarefas[indice].feita = true

let remover = Number(prompt("Qual tarefa remover?"))

tarefas.splice(remover,1)

console.log("Depois:",tarefas)

let concluidas = tarefas.filter(t => t.feita)

console.log("Concluídas:", concluidas.length)

}



// 8 CONTAGEM POR CATEGORIA
function ex8(){

let itens=[]

for(let i=0;i<6;i++){

let nome = prompt("Nome item")
let categoria = prompt("Categoria")

itens.push({
nome,
categoria
})

}

let contagem={}

for(let item of itens){

if(contagem[item.categoria]){
contagem[item.categoria]++
}else{
contagem[item.categoria]=1
}

}

console.log(contagem)

let remover = prompt("Remover qual categoria?")

itens = itens.filter(i => i.categoria !== remover)

console.log("Itens restantes:",itens)

}



// 9 RANKING
function ex9(){

let ranking=[]

for(let i=0;i<4;i++){

let nome = prompt("Nome")
let pontos = Number(prompt("Pontos"))

ranking.push({nome,pontos})

}

let maior = ranking[0]

for(let r of ranking){

if(r.pontos > maior.pontos){
maior = r
}

}

console.log("Vencedor:",maior)

let atualizar = prompt("Atualizar pontuação? sim/nao")

if(atualizar === "sim"){

let nome = prompt("Nome do jogador")

let jogador = ranking.find(j => j.nome === nome)

if(jogador){
jogador.pontos = Number(prompt("Nova pontuação"))
}

}

console.log("Ranking:",ranking)

}



// 10 CARRINHO
function ex10(){

let carrinho=[]

for(let i=0;i<5;i++){

let nome = prompt("Produto")
let preco = Number(prompt("Preço"))

carrinho.push({nome,preco})

}

let total = 0

for(let p of carrinho){
total += p.preco
}

console.log("Total:",total)

if(total > 100){
console.log("Frete grátis")
}else{
console.log("Frete: R$10")
}

let remover = prompt("Produto para remover")

carrinho = carrinho.filter(p => p.nome !== remover)

total = 0

for(let p of carrinho){
total += p.preco
}

console.log("Novo total:",total)

}