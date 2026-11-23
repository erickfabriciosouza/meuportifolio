/* ==========================================================
   Portfólio Erick Fabrício: interações da página
   Tudo em JavaScript puro, sem bibliotecas.
   ========================================================== */

const raiz = document.documentElement;

/* ---------- 1. Tema claro/escuro ----------
   O tema inicial já foi aplicado por um script curto no <head>.
   Aqui só tratamos o clique e salvamos a escolha no localStorage. */
const botaoTema = document.getElementById('alternar-tema');

function atualizarRotuloTema() {
    const escuro = raiz.getAttribute('data-theme') === 'dark';
    botaoTema.setAttribute('aria-label', escuro ? 'Ativar tema claro' : 'Ativar tema escuro');
}

botaoTema.addEventListener('click', () => {
    const novoTema = raiz.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    raiz.setAttribute('data-theme', novoTema);
    try {
        localStorage.setItem('tema', novoTema);
    } catch (erro) {
        // Navegação privada pode bloquear o localStorage; o tema só não fica salvo
    }
    atualizarRotuloTema();
});

atualizarRotuloTema();

/* ---------- 2. Menu mobile ---------- */
const menu = document.getElementById('menu');
const botaoMenu = document.getElementById('menu-toggle');

function abrirMenu(abrir) {
    menu.classList.toggle('aberto', abrir);
    botaoMenu.setAttribute('aria-expanded', String(abrir));
    botaoMenu.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
}

botaoMenu.addEventListener('click', () => {
    abrirMenu(!menu.classList.contains('aberto'));
});

// Fecha ao escolher um link, ao apertar Esc ou ao clicar fora do menu
menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => abrirMenu(false));
});

document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && menu.classList.contains('aberto')) {
        abrirMenu(false);
        botaoMenu.focus();
    }
});

document.addEventListener('click', (evento) => {
    if (menu.classList.contains('aberto') && !menu.contains(evento.target) && !botaoMenu.contains(evento.target)) {
        abrirMenu(false);
    }
});

/* ---------- 3. Borda no cabeçalho ao rolar ---------- */
const topo = document.getElementById('topo');

function marcarRolagem() {
    topo.classList.toggle('rolou', window.scrollY > 8);
}

window.addEventListener('scroll', marcarRolagem, { passive: true });
marcarRolagem();

/* ---------- 4. Link ativo no menu ----------
   O IntersectionObserver avisa quando uma seção entra na faixa central da tela,
   sem precisar calcular posições a cada evento de rolagem. */
const linksMenu = [...menu.querySelectorAll('a[href^="#"]')];
const secoes = linksMenu
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

if ('IntersectionObserver' in window) {
    const observadorSecoes = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (!entrada.isIntersecting) return;
            const id = '#' + entrada.target.id;
            linksMenu.forEach((link) => {
                const ativo = link.getAttribute('href') === id;
                link.classList.toggle('ativo', ativo);
                if (ativo) link.setAttribute('aria-current', 'true');
                else link.removeAttribute('aria-current');
            });
        });
    }, { rootMargin: '-45% 0px -50% 0px' });

    secoes.forEach((secao) => observadorSecoes.observe(secao));
}

/* ---------- 5. Animação de entrada dos blocos ---------- */
const elementosRevelar = document.querySelectorAll('.revelar');

if ('IntersectionObserver' in window) {
    const observadorRevelar = new IntersectionObserver((entradas, observador) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visivel');
                observador.unobserve(entrada.target); // anima só uma vez
            }
        });
    }, { threshold: 0.12 });

    elementosRevelar.forEach((elemento) => observadorRevelar.observe(elemento));
} else {
    elementosRevelar.forEach((elemento) => elemento.classList.add('visivel'));
}

/* ---------- 6. Formulário de contato (Formspree) ----------
   Mantém o mesmo endpoint do site anterior. A validação mostra o erro
   ao lado de cada campo, em vez de usar alert(). */
const formulario = document.getElementById('contact-form');
const status = document.getElementById('form-status');
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const regras = {
    nome: (valor) => (valor ? '' : 'Informe seu nome.'),
    email: (valor) => {
        if (!valor) return 'Informe seu e-mail.';
        return emailRegex.test(valor) ? '' : 'Digite um e-mail válido, como voce@empresa.com.';
    },
    mensagem: (valor) => (valor.length >= 10 ? '' : 'Escreva uma mensagem com pelo menos 10 caracteres.')
};

function validarCampo(nomeCampo) {
    const campo = formulario.elements[nomeCampo];
    const mensagemErro = regras[nomeCampo](campo.value.trim());
    const spanErro = document.getElementById('erro-' + nomeCampo);

    spanErro.textContent = mensagemErro;
    if (mensagemErro) {
        campo.setAttribute('aria-invalid', 'true');
        campo.setAttribute('aria-describedby', spanErro.id);
    } else {
        campo.removeAttribute('aria-invalid');
        campo.removeAttribute('aria-describedby');
    }
    return !mensagemErro;
}

// Revalida enquanto a pessoa corrige um campo que já estava com erro
Object.keys(regras).forEach((nomeCampo) => {
    formulario.elements[nomeCampo].addEventListener('input', () => {
        if (formulario.elements[nomeCampo].getAttribute('aria-invalid') === 'true') {
            validarCampo(nomeCampo);
        }
    });
});

function mostrarStatus(texto, tipo) {
    status.textContent = texto;
    status.className = 'formulario__status ' + tipo;
}

formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    mostrarStatus('', '');

    const camposValidos = Object.keys(regras).map(validarCampo);
    if (camposValidos.includes(false)) {
        const primeiroInvalido = formulario.querySelector('[aria-invalid="true"]');
        if (primeiroInvalido) primeiroInvalido.focus();
        return;
    }

    const botao = formulario.querySelector('button[type="submit"]');
    const textoOriginal = botao.textContent;
    botao.disabled = true;
    botao.textContent = 'Enviando...';

    try {
        const resposta = await fetch(formulario.action, {
            method: 'POST',
            body: new FormData(formulario),
            headers: { Accept: 'application/json' }
        });

        if (!resposta.ok) throw new Error('Resposta ' + resposta.status);

        const nome = formulario.elements.nome.value.trim().split(' ')[0];
        mostrarStatus(`Mensagem enviada! Obrigado, ${nome}. Respondo em breve.`, 'sucesso');
        formulario.reset();
    } catch (erro) {
        mostrarStatus('Não foi possível enviar agora. Tente de novo ou escreva para erickfabriciosouza@gmail.com.', 'erro');
    } finally {
        botao.disabled = false;
        botao.textContent = textoOriginal;
    }
});

/* ---------- 7. Ano atual no rodapé ---------- */
document.getElementById('ano').textContent = new Date().getFullYear();
