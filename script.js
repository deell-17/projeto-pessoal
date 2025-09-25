
// PERFUMARIA NATURA ( ILLIA )
let classico = 1234 .toFixed(4)
let secreto = 2345
let plena = 3456
let ser = 4567
let completa = 5678
let flordeLaranjeira = 6789
let laços = 7891
let florescer = 8910
let dual = 9101
let viver = 10112
let precoperfume = 150
let pagamento1 = "Pix"
let pagamento2 = "Cartão"

alert(`Bem vindo a delick perfumes !
         aperte "OK" para fazer seu cadastro`)
let nome = prompt("Digite seu nome:")
let cep = parseInt(prompt("Digite o seu cep:"))

let bairro = prompt(" Digite o nome do seu bairro:")
let rua = parseInt(prompt(`Digite o nome da sua rua:`))
let nDaCasa = parseInt(prompt(`Digite o numero de sua residência:`))

if( cep < 100000000) {

} {

}
  alert(` Ola ${nome}, aperte "OK" e escolha o perfume:`)

let numeroperfume = parseInt(prompt(`------------------------------- OPÇÕES-------------------------------
      1- Ilía Clássico: A fragrância original da linha, com notas florais envolventes e frutas vermelhas, ideal para uso diário.50ML
      2- ilia secreto:  Uma versão mais misteriosa e sensual, com um toque adocicado e notas de cassis, íris e baunilha. 50ML  
      3- ilia plena: Um floral amadeirado com o equilíbrio do musk e a flor de laranjeira. Celebra a busca da mulher por sua melhor versão.50ML
      4- ilia ser: Uma fragrância sofisticada que combina flores brancas com notas ambaradas e um toque de baunilha bahiana.50ML
      5- ilia completa: Uma composição mais intensa e inesquecível, com notas que harmonizam bergamota, jasmim e patchouli.50ML
      6- Ilía Flor de Laranjeira: Elegante e envolvente, combina a luminosidade da flor de laranjeira com notas de madeiras cremosas.50ML
      7- Ilía Laços: Um buquê floral com a força das flores brancas e a delicadeza da flor de laranjeira.50ML
      8- Ilía Florescer: Uma fragrância vibrante e cítrica, com notas de toranja, mandarina e sândalo, que remete à vivacidade.50ML
      9- Ilía Dual: Uma versão que mistura notas florais e frutais, com um toque de pimenta rosa, ideal para o dia a dia.50ML
      10- Ilía Viver: Uma fragrância floral vibrante com frutas cítricas e peônia, perfeita para dias quentes e compromissos descontraídos. 50ML
        coloque apenas o tipo de ilia que voce deseja ()
              TODOS OS PERFUMES CUSTAM 150 R$
     Coloque o numero correspondente ao perfume que vc deseja.`))

switch (numeroperfume) {
  case 1: 
  alert(`1- Ilía Clássico: A fragrância original da linha, com notas florais envolventes e frutas vermelhas, ideal para uso diário.50ML`)
break
  case 2:
  alert("2- ilia Secreto:  Uma versão mais misteriosa e sensual, com um toque adocicado e notas de cassis, íris e baunilha. 50ML  ")
break
   case 3:
  alert("3- ilia Plena: Um floral amadeirado com o equilíbrio do musk e a flor de laranjeira. Celebra a busca da mulher por sua melhor versão.50ML")
break
  case 4 :
  alert(" 4- ilia ser: Uma fragrância sofisticada que combina flores brancas com notas ambaradas e um toque de baunilha bahiana.50ML ")
break
case 5 :
  alert("5- ilia completa: Uma composição mais intensa e inesquecível, com notas que harmonizam bergamota, jasmim e patchouli.50ML")
break
case 6 :
  alert("6- Ilía Flor de Laranjeira: Elegante e envolvente, combina a luminosidade da flor de laranjeira com notas de madeiras cremosas.50ML")
break
case 7 :
  alert("7- Ilía Laços: Um buquê floral com a força das flores brancas e a delicadeza da flor de laranjeira.50ML")
break
case 8 :
  alert(" 8- Ilía Florescer: Uma fragrância vibrante e cítrica, com notas de toranja, mandarina e sândalo, que remete à vivacidade.50ML ")
break
case 9 :
  alert("9- Ilía Dual: Uma versão que mistura notas florais e frutais, com um toque de pimenta rosa, ideal para o dia a dia.50ML")
break
case 10 :
alert("10- Ilía Viver: Uma fragrância floral vibrante com frutas cítricas e peônia, perfeita para dias quentes e compromissos descontraídos. 50ML")
break
default :
alert("Não temos essa opição")
break
}

let formaDePagamento = parseInt(prompt(`${pagamento1}/${pagamento2}
  De qual modo gostaria de executar seu pagamento?  `))

if (formaDePagamento == pagamento1 ) {
  parseInt(prompt(`Cole o codigo do perfume que você deseja
 e efetue o pagamento
 classico = ${classico}`))
}
