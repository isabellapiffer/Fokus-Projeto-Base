const html = document.querySelector('html');
const tempo = document.querySelector('.app__card-timer');
const focoBt = document.querySelector('.app__card-button--foco');
const curtoBt = document.querySelector('.app__card-button--curto');
const longoBt = document.querySelector('.app__card-button--longo');
const imagens = document.querySelector('.app__image');
const frases = document.querySelector('.app__title');
const iniciarBt = document.querySelector('.app__card-primary-button');
const botoes = document.querySelectorAll('.app__card-button')
const startPauseBt = document.getElementById('start-pause')
const iniciarOuPausarbt = document.querySelector('#start-pause span')
const musicaFocoInput = document.getElementById('alternar-musica')
const musica = new Audio ('/sons/luna-rise-part-one.mp3')
const tempoNaTela = document.querySelector('#timer')
musica.loop = true

const icon = document.querySelector('.app__card-primary-butto-icon')



const somPlay = new Audio('/sons/play.wav')
const somPause = new Audio('/sons/pause.mp3')
const somFinal = new Audio('/sons/beep.mp3')



let tempoDecorridoEmSegundos = 1500;
let intervaloId = null;


musicaFocoInput.addEventListener('change', () => {
    if (musica.paused) {
        musica.play()
    } else {
        musica.pause()
    }
})


focoBt.addEventListener('click', () => {
    tempoDecorridoEmSegundos = 1500;
    alterarContexto('foco');
    focoBt.classList.add('active')
    tempoDecorridoEmSegundos = 1500;

}) 

curtoBt.addEventListener('click', () => {
     tempoDecorridoEmSegundos = 300;
    alterarContexto('descanso-curto')
    curtoBt.classList.add('active')

}) 


longoBt.addEventListener('click', () => {
    tempoDecorridoEmSegundos = 900;
    alterarContexto('descanso-longo');
    longoBt.classList.add('active')

}) 
   


function alterarContexto(contexto) {
    mostrarTempo()
    botoes.forEach(function (contexto){
        contexto.classList.remove('active')
    })
    html.setAttribute('data-contexto', contexto);
    imagens.setAttribute('src', `/imagens/${contexto}.png`)
    switch(contexto) {
        case "foco":
            frases.innerHTML = `Otimize sua produtividade,<br>
                <strong class="app__title-strong">mergulhe no que importa.</strong>
            </h1>`
            
            break;
        case "descanso-curto":
            frases.innerHTML = `Que tal dar uma respirada?,<br>
                <strong class="app__title-strong">Faça uma pausa curta!</strong>
            </h1>`
            break;
        case "descanso-longo":
            frases.innerHTML = `Hora de voltar à superfície.,<br>
                <strong class="app__title-strong">Faça uma pausa longa.</strong>
            </h1>`        
            break;
            default:
                break;
    }


}




const contagemRegressiva = () => {
    if(tempoDecorridoEmSegundos <= 0) {
        somFinal.play()
        zerar()
        return}
    tempoDecorridoEmSegundos -= 1;
    mostrarTempo()
}

startPauseBt.addEventListener('click', iniciarEPausar)

function iniciarEPausar() {
    if (intervaloId) {
        somPause.play()
        zerar()
        return;
    } else {
        somPlay.play()
    intervaloId = setInterval(contagemRegressiva, 1000);
    }
    iniciarOuPausarbt.textContent = "Pausar"
    icon.setAttribute('src', 'imagens/pause.png')

}

function zerar(){
    clearInterval (intervaloId)
    intervaloId = null
    iniciarOuPausarbt.textContent = "Começar"
    icon.setAttribute('src', 'imagens/play_arrow.png')

    
}


function mostrarTempo() {
    const tempo = new Date(tempoDecorridoEmSegundos * 1000)
    const tempoFormatado = tempo.toLocaleString('pt-br', {minute:'2-digit', second: '2-digit'}) 
    tempoNaTela.innerHTML = `${tempoFormatado}`

}

mostrarTempo()