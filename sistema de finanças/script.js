let listaFinanca=[]
let idFinanca=1

const formulario=document.getElementById('formulario')
const valor=document.getElementById('valor')
const descricao=document.getElementById('descricao')
const tipo=document.getElementById('tipo')
const data=document.getElementById('data')
const adicionar=document.getElementById('adicionar')
const receita=document.getElementById('receita')
const despesa=document.getElementById('despesa')
const mostrar_tudo=document.getElementById('mostrar_tudo')
const menorvalor=document.getElementById('menorvalor')
const maiorvalor=document.getElementById('maiorvalor')
const datafiltro=document.getElementById('datafiltro')
const alfabetica=document.getElementById('alfabetica')
const editarcampor=document.getElementById('editarcampor')
const editar=document.getElementById('editar')
const listahtml=document.getElementById('listahtml')
const total_geral=document.getElementById('total-geral')
const total_receita=document.getElementById('total-receitas')
const total_despesas=document.getElementById('total-despesas')
const saldo_final=document.getElementById('saldo-final')
const contedolista=document.getElementById('contedolista')
const alertas =document.getElementById('alertas')
const buscar = document.getElementById('buscar')
const btnBuscar = document.getElementById('btn-buscar')



const dadosalvo=localStorage.getItem('financas')
if(dadosalvo){
    listaFinanca=JSON.parse(dadosalvo)
    if(listaFinanca.length>0){
        const ultimoid=listaFinanca[listaFinanca.length-1].id
        idFinanca=ultimoid+1
    }
    atualizar()
}




function salvarnolocalstorage() {
    localStorage.setItem('financas', JSON.stringify(listaFinanca))
}
function limparcampos(){
    valor.value=''
    descricao.value=''
    data.value=''
}



function atualizarestatisticas(){
  
    let receitas=listaFinanca.filter(receita=>receita.tipo==='receita')
    let despesas=listaFinanca.filter(despesa=>despesa.tipo==='despesa')
    let totaReceitas=0
    let totaldespesas=0
    

   if(listaFinanca.length === 0){
    alertas.innerHTML = 'SEM DESPESAS OU RECEITA'
    
    total_geral.innerText = 'R$ 0,00'
    total_receita.innerText = 'R$ 0,00'
    total_despesas.innerText = 'R$ 0,00'
    saldo_final.innerText = 'R$ 0,00'
    return 
}
    for(let i=0;i<receitas.length;i++){
        totaReceitas+=receitas[i].valor
    }

    for(let i=0;i<despesas.length;i++){
        totaldespesas+=despesas[i].valor
    }
    let saldo = totaReceitas - totaldespesas
     totaReceitas = isNaN(totaReceitas) ? 0 : totaReceitas
    totaldespesas = isNaN(totaldespesas) ? 0 : totaldespesas
    saldo = isNaN(saldo) ? 0 : saldo
   


    const totalGeralFormatado = (totaReceitas + totaldespesas).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
})

    const totalReceitasFormatado = totaReceitas.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
})

    const totalDespesasFormatado = totaldespesas.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
})

    const saldoFormatado = saldo.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
})


total_geral.innerText = totalGeralFormatado
total_receita.innerText = totalReceitasFormatado
total_despesas.innerText = totalDespesasFormatado
saldo_final.innerText = saldoFormatado
    
   
   
   
}

btnBuscar.addEventListener('click', function(){
    const termo = buscar.value.trim().toLowerCase()
    
    if(termo === ''){
        alertas.innerText = 'DIGITE ALGO PARA BUSCAR'
        return
    }
    
    const resultados = listaFinanca.filter(item => 
        item.descricao.toLowerCase().includes(termo)
    )
    
    if(resultados.length === 0){
        alertas.innerText = 'NENHUMA TRANSAÇÃO ENCONTRADA'
        return
    }
    
    renderizarlista(resultados)
    alertas.innerText = `${resultados.length} RESULTADO(S) ENCONTRADO(S)`
})


function atualizar(){
  
    renderizarlista(listaFinanca)
    atualizarestatisticas()
}


mostrar_tudo.addEventListener('click',function(){
    renderizarlista(listaFinanca)
})

receita.addEventListener('click',function(){
    const soreceita=listaFinanca.filter(receita=>receita.tipo==='receita')
    renderizarlista(soreceita)
})
despesa.addEventListener('click',function(){
    const sodespesas=listaFinanca.filter(despesa=>despesa.tipo==='despesa')
    renderizarlista(sodespesas)
})


datafiltro.addEventListener('click',function(){
    const ordenado=[...listaFinanca].sort((a,b)=>new Date(a.data)- new Date(b.data) )
    renderizarlista(ordenado)
})

alfabetica.addEventListener('click',function(){
    const ordenado=[...listaFinanca].sort((a,b)=> a.descricao.localeCompare(b.descricao))
    renderizarlista(ordenado)
})


function renderizarlista(arraypararenderizar){
     listahtml.innerHTML=''
    for(let i=0;i<arraypararenderizar.length;i++){
        const li =document.createElement('li')
        const item =arraypararenderizar[i]
        const valorformatado=item.valor.toLocaleString('pt-BR',{
            style:'currency',
            currency:'BRL'
        })
        const btnexcluir=document.createElement('button')
        btnexcluir.innerText='🗑️'
        btnexcluir.classList.add('btn-excluir')
       btnexcluir.addEventListener('click', function(){
    if(confirm('Tem certeza')){
       
        listaFinanca = listaFinanca.filter(financa => financa.id !== item.id)
        
        salvarnolocalstorage()
        atualizar()
    }
})
        li.classList.add(item.tipo)
        li.innerHTML = `
    <div class="info">
        <div class="descricao">#${item.id}--${item.descricao}</div>
        <div class="meta">${item.data} • ${item.tipo.toUpperCase()}</div>
    </div>
            <div class="valor">${valorformatado}</div>
          
`    
    li.appendChild(btnexcluir)
     listahtml.appendChild(li)
     
    }
}





maiorvalor.addEventListener('click',function(){

    const ordenado=[...listaFinanca].sort((a,b)=>b.valor-a.valor)
    renderizarlista(ordenado)

})

menorvalor.addEventListener('click',function(){
    const ordenado=[...listaFinanca].sort((a,b)=>a.valor - b.valor)
      renderizarlista(ordenado)
})


editar.addEventListener('click', function(){
    if(editarcampor.value === ''){
        alertas.innerText = 'O CAMPO DE EDITAR PRECISA SER PREENCHIDO COM UM ID'
        return
    }
    
    let buscaridconvertido = parseInt(editarcampor.value)
    let idencontrado = listaFinanca.find(financa => financa.id === buscaridconvertido)
    
    if(idencontrado === undefined){
        const idsExistentes = listaFinanca.map(item => item.id).join(', ')
        alertas.innerText = `ID NÃO ENCONTRADO. IDs DISPONÍVEIS: ${idsExistentes}`
        return
    }
    
    const ediaralgo = prompt('O QUE VOCÊ QUER MUDAR:\n1-DESCRIÇÃO\n2-VALOR\n3-TIPO\n4-DATA')
    
    if(ediaralgo === '1'){
        const novadescricao = prompt('DIGITE A NOVA DESCRIÇÃO:', idencontrado.descricao)
        if(novadescricao !== null && novadescricao.trim() !== ''){
            idencontrado.descricao = novadescricao.trim()
            alertas.innerText = 'DESCRIÇÃO ALTERADA COM SUCESSO'
            salvarnolocalstorage()
            atualizar()
            editarcampor.value = ''
        }
    }
    else if(ediaralgo === '2'){
        const novovalor = prompt('DIGITE O NOVO VALOR:', idencontrado.valor)
        const novovalorconvertido = parseFloat(novovalor)
        if(novovalor !== null && !isNaN(novovalorconvertido) && novovalorconvertido > 0){
            idencontrado.valor = novovalorconvertido
            alertas.innerText = 'VALOR ALTERADO COM SUCESSO'
            salvarnolocalstorage()
            atualizar()
            editarcampor.value = ''
        } else {
            alertas.innerText = 'VALOR INVÁLIDO'
        }
    }
    else if(ediaralgo === '3'){
        const novotipo = prompt('DIGITE O NOVO TIPO (receita/despesa):', idencontrado.tipo)
        if(novotipo === 'receita' || novotipo === 'despesa'){
            idencontrado.tipo = novotipo
            alertas.innerText = 'TIPO ALTERADO COM SUCESSO'
            salvarnolocalstorage()
            atualizar()
            editarcampor.value = ''
        } else {
            alertas.innerText = 'TIPO INVÁLIDO. USE: receita OU despesa'
        }
    }
    else if(ediaralgo === '4'){
        const novadata = prompt('DIGITE A NOVA DATA (AAAA-MM-DD):', idencontrado.data)
        if(novadata !== null && novadata.trim() !== ''){
            idencontrado.data = novadata.trim()
            alertas.innerText = 'DATA ALTERADA COM SUCESSO'
            salvarnolocalstorage()
            atualizar()
            editarcampor.value = ''
        } else {
            alertas.innerText = 'DATA INVÁLIDA'
        }
    }
    else {
        alertas.innerText = 'OPÇÃO INVÁLIDA'
    }
})

function validacaodoscampos(){
    const valordigitado=parseFloat(valor.value)
    const descricaodigitada=descricao.value
    const tipodeselecao=tipo.value
    const dataselecionada=data.value
    if(descricaodigitada===''||dataselecionada===''||isNaN(valordigitado)){
        alertas.innerHTML='OS CAMPOS DE TRANSAÇÃO DEVEM SER PREENCHIDOS'
        return false
    }
    if(valordigitado<=0){
        alertas.innerHTML='VALOR DIGITADO TEM QUE SER MAIOR DO QUE 0'
        return false
    }
    return true
}

formulario.addEventListener('submit',function(){
    event.preventDefault()
    const valordigitado=parseFloat(valor.value)
    const descricaodigitada=descricao.value
    const tipodeselecao=tipo.value
    const dataselecionada=data.value
    if(!validacaodoscampos()){
        return
    }

    let objetofinaca={
        id:idFinanca,
        descricao:descricaodigitada,
        valor:valordigitado,
        tipo:tipodeselecao,
        data:dataselecionada
    }
    listaFinanca.push(objetofinaca)
    idFinanca++
    salvarnolocalstorage()
    limparcampos()
    atualizar()


})