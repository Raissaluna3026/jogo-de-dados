const elem0 = document.querySelector('#score--0');
const elem1 = document.getElementById('score--1');
const diceEl = document.querySelector('.dice');
const btnNovo = document.querySelector('.btn--new');
const btnRolar = document.querySelector('.btn--roll');
const btnSegurar = document.querySelector('.btn--hold');
const atualEl0 = document.getElementById('current--0');
const atualEl1 = document.getElementById('current--1');
const player0 = document.querySelector('.player--0');
const player1 = document.querySelector('.player--1');

let pontuacoes,pontoAtual,jogadorAtivo,jogando;

const trocarJogador = function(){
    document.getElementById(`current--${jogadorAtivo}`).textContent = 0;
        pontoAtual = 0;
        if(jogadorAtivo === 0){
            jogadorAtivo = 1;
        }else{
            jogadorAtivo = 0;
        }
       player0.classList.toggle('player--active');
       player1.classList.toggle('player--active');
}
const inicio = function(){
    pontuacoes = [0,0];
    pontoAtual = 0;
    jogadorAtivo = 0;
    jogando = true;
    elem0.textContent = 0;
    elem1.textContent = 0;
    atualEl0.textContent = 0;
    atualEl1.textContent = 0;
    diceEl.classList.add('hidden');
    player0.classList.remove('player--winner');
    player1.classList.remove('player--winner');
    player0.classList.add('player--active');
    player1.classList.remove('player--active');
}



//novo jogo
btnNovo.addEventListener('click', inicio);

btnRolar.addEventListener('click', function() {
    if(jogando){
        //gere o numero aleatorio 
   const dice = Math.floor(Math.random() * 6) + 1;

   //mostre no display
   diceEl.classList.remove('hidden');
   diceEl.src = `imagens/dice-${dice}.png`;

   //verifique se for 1 passa pro prox jogador
   if(dice !== 1){
    //adicionar no valor atual
    pontoAtual = pontoAtual + dice;
    document.getElementById(`current--${jogadorAtivo}`).textContent = pontoAtual;
   // atualEl0.textContent = pontoAtual;

   }else{
        trocarJogador();
   }
    }
    
});


btnSegurar.addEventListener('click', function(){
    if(jogando){
        //adicione o valor atual para o ponto do jogador ativo
    pontuacoes[jogadorAtivo] += pontoAtual; 
    console.log( pontuacoes[jogadorAtivo]);
    //pontuacoes[1] = pontuacoes[1] + pontoAtual;
    document.getElementById(`score--${jogadorAtivo}`).textContent = pontuacoes[jogadorAtivo];

    if(pontuacoes[jogadorAtivo] >= 20){
        jogando = false;
        document.querySelector(`.player--${jogadorAtivo}`).classList.add('player--winner');
        document.querySelector(`.player--${jogadorAtivo}`).classList.remove('player--active');
    }else{
        trocarJogador();
    }
    }



})