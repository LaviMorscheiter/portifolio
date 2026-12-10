import { areaTrabalho } from './config.js';

export function centralizarJanela(janela) {
    const x = Math.max(
        0,
        (areaTrabalho.clientWidth - janela.offsetWidth) / 2
    );

    const y = Math.max(
        0,
        (areaTrabalho.clientHeight - janela.offsetHeight) / 2
    );

    janela.style.left = `${x}px`;
    janela.style.top = `${y}px`;
}

export function limitarJanela(
    janela,
    x = janela.offsetLeft,
    y = janela.offsetTop
) {
    const limiteX = Math.max(
        0,
        areaTrabalho.clientWidth - janela.offsetWidth
    );

    const limiteY = Math.max(
        0,
        areaTrabalho.clientHeight - janela.offsetHeight
    );

    const novoX = Math.max(0, Math.min(x, limiteX));
    const novoY = Math.max(0, Math.min(y, limiteY));

    janela.style.left = `${novoX}px`;
    janela.style.top = `${novoY}px`;
}

export function ajustarJanelas() {
    const janelas = areaTrabalho.querySelectorAll('.window');

    janelas.forEach(janela => {
        if (janela.style.display !== 'none') {
            limitarJanela(janela);
        }
    });
}
