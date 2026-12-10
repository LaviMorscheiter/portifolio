import {
    areaTrabalho,
    modoCompacto
} from './config.js';

import { ajustarJanelas } from './position.js';

export function iniciarResponsividade() {

    const observadorArea =
        new ResizeObserver(ajustarJanelas);

    observadorArea.observe(areaTrabalho);

    modoCompacto.addEventListener('change', () => {

        const janelas =
            areaTrabalho.querySelectorAll('.window');

        janelas.forEach(janela => {
            janela.style.removeProperty('width');
            janela.style.removeProperty('height');
        });

        requestAnimationFrame(ajustarJanelas);

    });

}
