import {
    computador,
    btnExpandir
} from './config.js';

import { ajustarJanelas } from './position.js';

export function alternarMonitor() {
    const expandido =
        computador.classList.toggle('expandido');

    const texto = expandido
        ? 'Restaurar monitor'
        : 'Expandir monitor';

    btnExpandir.title = texto;

    btnExpandir.setAttribute('aria-label', texto);
    btnExpandir.setAttribute('aria-pressed', expandido);

    requestAnimationFrame(ajustarJanelas);
}

export function iniciarMonitor() {
    btnExpandir.addEventListener('click', alternarMonitor);

    document.addEventListener('keydown', event => {
        if (
            event.key === 'Escape' &&
            computador.classList.contains('expandido')
        ) {
            alternarMonitor();
        }
    });

}
