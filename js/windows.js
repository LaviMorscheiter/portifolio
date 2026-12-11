
import { areaTrabalho } from './config.js';
import { calcularIdade } from './utils.js';
import {
    centralizarJanela,
    limitarJanela
} from './position.js';
import { tornarArrastavel } from './drag.js';

let zAtual = 10;

export function trazerParaFrente(janela) {
    zAtual++;
    janela.style.zIndex = zAtual;
}

export async function abrirJanela(id, titulo) {
    const idCompleto = `janela-${id}`;

    const janelaExistente =
        document.getElementById(idCompleto);

    if (janelaExistente) {
        janelaExistente.style.display = 'flex';

        trazerParaFrente(janelaExistente);
        limitarJanela(janelaExistente);

        return;
    }

    const janela = document.createElement('div');

    janela.className = 'window';
    janela.id = idCompleto;
    janela.style.display = 'flex';

    janela.innerHTML = `
    <div class="window-titlebar">
      <span></span>
      <button aria-label="Fechar janela">[X]</button>
    </div>

    <div class="window-content">
      Carregando...
    </div>
  `;

    janela.querySelector('.window-titlebar span')
        .textContent = titulo;

    areaTrabalho.appendChild(janela);

    trazerParaFrente(janela);
    centralizarJanela(janela);
    tornarArrastavel(janela);

    const observadorJanela = new ResizeObserver(() => {
        if (janela.style.display !== 'none') {
            limitarJanela(janela);
        }
    });

    observadorJanela.observe(janela);

    janela.addEventListener('pointerdown', () => {
        trazerParaFrente(janela);
    });

    janela
        .querySelector('.window-titlebar button')
        .addEventListener('click', () => {
            janela.style.display = 'none';
        });

    const conteudo =
        janela.querySelector('.window-content');

    try {
        const resposta = await fetch(`windows/${id}.html`);

        if (!resposta.ok) {
            throw new Error('Erro ao carregar janela');
        }

        conteudo.innerHTML = await resposta.text();

        if (id === 'sobre') {
            const idade = conteudo.querySelector('#idade');

            if (idade) {
                idade.textContent = calcularIdade(2004, 9, 20);
            }
        }

    } catch (erro) {
        conteudo.textContent =
            'Não foi possível carregar o conteúdo.';

        console.error(erro);
    }

    if (janela.style.display !== 'none') {
        limitarJanela(janela);
    }
}
