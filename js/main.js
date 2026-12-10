import { abrirJanela } from './windows.js';
import { iniciarMonitor } from './monitor.js';
import { iniciarResponsividade } from './responsive.js';

function iniciarSistema() {
    iniciarMonitor();
    iniciarResponsividade();
    iniciarAplicativos();
}

function iniciarAplicativos() {
    const aplicativos =
        document.querySelectorAll('[data-app]');

    aplicativos.forEach(botao => {
        botao.addEventListener('click', () => {
            const id = botao.dataset.app;
            const titulo = botao.dataset.titulo;

            abrirJanela(id, titulo);
        });
    });
}

iniciarSistema();