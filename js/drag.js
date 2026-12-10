import { areaTrabalho } from './config.js';
import { limitarJanela } from './position.js';

export function tornarArrastavel(janelaElement) {
    let arrastando = false;
    let offsetX = 0;
    let offsetY = 0;
    let ponteiroAtivo = null;

    const titlebar =
        janelaElement.querySelector('.window-titlebar');

    titlebar.addEventListener('pointerdown', e => {
        if (e.target.closest('button')) return;

        if (e.button !== 0 || arrastando) return;

        arrastando = true;
        ponteiroAtivo = e.pointerId;

        const janela = janelaElement.getBoundingClientRect();

        offsetX = e.clientX - janela.left;
        offsetY = e.clientY - janela.top;

        titlebar.setPointerCapture(e.pointerId);
    });

    titlebar.addEventListener('pointermove', e => {
        if (!arrastando || e.pointerId !== ponteiroAtivo) {
            return;
        }

        const area = areaTrabalho.getBoundingClientRect();

        const novoX = e.clientX - area.left - offsetX;
        const novoY = e.clientY - area.top - offsetY;

        limitarJanela(janelaElement, novoX, novoY);
    });

    function pararArraste(e) {
        if (e.pointerId !== ponteiroAtivo) return;

        arrastando = false;
        ponteiroAtivo = null;
    }

    titlebar.addEventListener('pointerup', pararArraste);
    titlebar.addEventListener('pointercancel', pararArraste);
    titlebar.addEventListener('lostpointercapture', pararArraste);
}
