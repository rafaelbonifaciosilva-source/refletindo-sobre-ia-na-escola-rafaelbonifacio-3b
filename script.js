import { aleatorio, nome } from './aleatorio.js';
import { perguntas } from './perguntas.js';

const caixaPrincipal = document.querySelector('.caixa-principal');
const telaInicial = document.querySelector('.tela-inicial');
const botaoIniciar = document.querySelector('.iniciar-btn');
const caixaPerguntas = document.querySelector('.caixa-perguntas');
const caixaAlternativas = document.querySelector('.caixa-alternativas');
const caixaResultado = document.querySelector('.caixa-resultado');
const textoResultado = document.querySelector('.texto-resultado');
const botaoJogarNovamente = document.querySelector('.novamente-btn');
const areaJogo = document.querySelector('.area-jogo');

let atual = 0;
let perguntaAtual;
let historiaFinal = '';

function substituiNome() {
    for (const pergunta of perguntas) {
        pergunta.enunciado = pergunta.enunciado.replace(/\{nome\}/g, nome);
    }
}

function iniciaJogo() {
    atual = 0;
    historiaFinal = '';
    telaInicial.style.display = 'none';
    caixaResultado.classList.remove('mostrar');
    areaJogo.classList.add('mostrar');
    mostraPergunta();
}

function mostraPergunta() {
    perguntaAtual = perguntas[atual];
    if (!perguntaAtual) {
        mostraResultado();
        return;
    }
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    mostraAlternativas();
}

function mostraAlternativas() {
    caixaAlternativas.innerHTML = '';
    for (const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement('button');
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener('click', () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = aleatorio(opcaoSelecionada.afirmacao);
    historiaFinal += afirmacoes + ' ';

    if (opcaoSelecionada.proxima !== undefined) {
        atual = opcaoSelecionada.proxima;
    } else {
        mostraResultado();
        return;
    }
    mostraPergunta();
}

function mostraResultado() {
    areaJogo.classList.remove('mostrar');
    caixaPerguntas.textContent = `Em 2049, ${nome}...`;
    textoResultado.textContent = historiaFinal.trim();
    caixaAlternativas.innerHTML = '';
    caixaResultado.classList.add('mostrar');
}

function jogaNovamente() {
    atual = 0;
    historiaFinal = '';
    caixaResultado.classList.remove('mostrar');
    areaJogo.classList.remove('mostrar');
    telaInicial.style.display = 'block';
}

substituiNome();
botaoIniciar.addEventListener('click', iniciaJogo);
botaoJogarNovamente.addEventListener('click', jogaNovamente);
