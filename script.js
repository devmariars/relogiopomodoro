// ===== RELÓGIO EM TEMPO REAL =====
const horas = document.getElementById('horas');
const minutos = document.getElementById('minutos');
const segundos = document.getElementById('segundos');
const mensagem = document.getElementById('mensagem');

// ===== CONFIGURAÇÃO DO POMODORO =====
let ciclo = 0;
const ciclosSpan = document.getElementById('ciclos');
ciclosSpan.textContent = ciclo;

let emExecucao = false;
let intervaloPomodoro;
const tempoPomodoro = 25 * 60 * 1000;
const pausaCurta = 5 * 60 * 1000;
const pausaLonga = 20 * 60 * 1000;

const somPomodoro = new Audio("https://actions.google.com/sounds/v1/alarms/digital_watch_alarm_long.ogg");
const somPausa = new Audio("https://actions.google.com/sounds/v1/alarms/beep_short.ogg");

// 🔇 Garantir que o som pare depois de tocar
[somPomodoro, somPausa].forEach(som => {
    som.addEventListener('ended', () => {
        som.pause();
        som.currentTime = 0;
    });
});

// ===== RELÓGIO =====
function atualizarRelogio() {
    const agora = new Date();
    let h = agora.getHours();
    let m = agora.getMinutes();
    let s = agora.getSeconds();

    h = h < 10 ? "0" + h : h;
    m = m < 10 ? "0" + m : m;
    s = s < 10 ? "0" + s : s;

    horas.textContent = h;
    minutos.textContent = m;
    segundos.textContent = s;
}

setInterval(atualizarRelogio, 1000);
atualizarRelogio();

// ===== INICIAR POMODORO =====
document.getElementById('startBtn').addEventListener('click', iniciarPomodoro);

function iniciarPomodoro() {
    if (emExecucao) return;
    emExecucao = true;

    const inicio = new Date();
    const termino = new Date(inicio.getTime() + tempoPomodoro);

    mensagem.textContent = `Pomodoro iniciado! Término às ${termino.getHours().toString().padStart(2, '0')}:${termino.getMinutes().toString().padStart(2, '0')} ⏳`;

    intervaloPomodoro = setTimeout(() => {
        ciclo++;
        ciclosSpan.textContent = ciclo;

        // 🔇 Garante que o som anterior pare antes de tocar outro
        somPomodoro.pause();
        somPomodoro.currentTime = 0;
        somPomodoro.play();

        mensagem.textContent = "Pomodoro concluído! Hora de uma pausa ☕";

        emExecucao = false;
        if (ciclo % 4 === 0) {
            iniciarPausa(pausaLonga, true);
        } else {
            iniciarPausa(pausaCurta, false);
        }
    }, tempoPomodoro);
}

// ===== PAUSAS CURTAS E LONGAS =====
function iniciarPausa(tempo, longa) {
    emExecucao = true;
    const tipo = longa ? "longa" : "curta";

    mensagem.innerHTML = `
        <strong>Pomodoro concluído!</strong> ☕<br>
        Deseja iniciar a pausa ${tipo}?<br>
        <button id="btnIniciarPausa">Iniciar pausa ${tipo}</button>
    `;

    document.getElementById('btnIniciarPausa').addEventListener('click', () => {
        // 🔇 Para qualquer som que ainda esteja tocando
        somPomodoro.pause();
        somPomodoro.currentTime = 0;
        somPausa.pause();
        somPausa.currentTime = 0;

        const agora = new Date();
        const termino = new Date(agora.getTime() + tempo);

        mensagem.textContent = `Pausa ${tipo} iniciada! Retorno às ${termino.getHours().toString().padStart(2, '0')}:${termino.getMinutes().toString().padStart(2, '0')} ☕`;

        setTimeout(() => {
            somPausa.pause();
            somPausa.currentTime = 0;
            somPausa.play();

            emExecucao = false;

            if (longa) {
                mensagem.innerHTML = `<strong>Pausa longa concluída!</strong> 🌟 Clique <button id="btnNovo">aqui</button> para iniciar um novo Pomodoro 🔁`;
            } else {
                mensagem.innerHTML = `<strong>Pausa concluída!</strong> 👏 Clique <button id="btnNovo">aqui</button> para iniciar o próximo Pomodoro 🔁`;
            }

            document.getElementById('btnNovo').addEventListener('click', iniciarPomodoro);
        }, tempo);
    });
}

// ===== MODAL: O QUE É POMODORO =====
const modal = document.getElementById("modal");
const infoBtn = document.getElementById("infoBtn");
const closeModal = document.getElementById("closeModal");

infoBtn.onclick = () => modal.style.display = "block";
closeModal.onclick = () => modal.style.display = "none";
window.onclick = (e) => { if (e.target === modal) modal.style.display = "none"; };
