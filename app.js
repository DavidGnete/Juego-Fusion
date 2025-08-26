document.addEventListener('DOMContentLoaded', () => {
    // --- Elementos del DOM ---
    const stimulus = document.getElementById('stimulus');
    const results = document.getElementById('results');
    const startBtn = document.getElementById('start');
    const stageIntro = document.getElementById('stage-intro');
    const stageTitle = document.getElementById('stage-title');
    const stageInstructions = document.getElementById('stage-instructions');
    const stageProgress = document.getElementById('stage-progress');
    const beginStageBtn = document.getElementById('begin-stage');
    const nextStageBtn = document.getElementById('next-stage');

    let stageStartTime = 0;   // inicio de la etapa actual
    let endedByTimeout = false; // razón de fin de etapa


    // Botones de respuesta
    const siBtn = document.getElementById('si');
    const noBtn = document.getElementById('no');
    const otroBtn = document.getElementById('otro');
    const rojoBtn = document.getElementById('rojo');
    const azulBtn = document.getElementById('azul');
    const otroColorBtn = document.getElementById('otro-color');
    const xlBtn = document.getElementById('xl');
    const lBtn = document.getElementById('l');
    const xxBtn = document.getElementById('xx');
    const otroSignoBtn = document.getElementById('otro-signo');

    // --- Configuración ---
    const STAGE_DURATION_MS = 45000; // 45s por etapa
    const MAX_RESPONSE = 100;

    // --- Estado ---
    let data = [];            // respuestas de la etapa actual
    let running = false;      // si la etapa está activa
    let currentStimulus = ''; // estímulo actual
    let trialStartTime = 0;   // inicio de estímulo
    let responded = false;    // evitar múltiples respuestas por estímulo
    let stageIndex = 0;       // índice de etapa
    let stageTimer = null;    // timeout de etapa

    // --- Definición de Etapas (tu mismo array) ---
    const stages = [
        {
            name: 'Palabras',
            stimuli: ['SI', 'NO', 'SU', 'NU', 'NI', 'SE', 'NA', 'NE', 'SA'],
            getExpectedResponse: (s) => {
                if (s === 'SI') return 'no';
                if (s === 'NO') return 'si';
                return 'otro';
            },
            renderStimulus: (s) => {
                resetStimulusStyle();
                stimulus.textContent = s;
                stimulus.classList.add('stimulus-text');
            },
            instructions:
                'Marca "NO" cuando veas "SI", "SÍ" cuando veas "NO" y "OTRO" con cualquier otra sílaba.'
        },
        {
            name: 'Colores Invertidos',
            stimuli: ['red', 'blue', 'yellow', 'green'],
            getExpectedResponse: (c) => {
                if (c === 'red') return 'azul';
                if (c === 'blue') return 'rojo';
                return 'otro';
            },
            renderStimulus: (c) => {
                resetStimulusStyle();
                stimulus.textContent = '';
                stimulus.classList.add('stimulus-circle', `color-${c}`);
                document.getElementById('section-colores').classList.remove('d-none');
                document.getElementById('section-si-no-otro').classList.add('d-none');
                document.getElementById('section-signals').classList.add('d-none');
            },
            instructions:
                'Presiona "AZUL" si ves ROJO, "ROJO" si ves AZUL, o "OTRO" para cualquier otro color (amarillo o verde).'
        },
        {
            name: 'Signos',
            stimuli: ['>', '/', '()', 'x', '&', '%'],
            getExpectedResponse: (s) => {
                if (s === '/') return '>';
                if (s === '>') return '/';
                if (s === '()') return 'x';
                if (s === 'x') return '()';
                return 'otro';
            },
            renderStimulus: (s) => {
                resetStimulusStyle();
                stimulus.textContent = s;
                stimulus.classList.add('stimulus-sign');
            },
            instructions:
                'Marca ">" cuando aparece "/", "/" cuando aparece ">", "x" cuando aparece "()", y "OTRO" en cualquier otro símbolo (&, %).'
        },
    ];

    // --- UI helpers ---
    function resetStimulusStyle() {
        stimulus.className = '';
        stimulus.textContent = '';
    }

    function showButtonsForStage(stageName) {
        const sectionSiNoOtro = document.getElementById('section-si-no-otro');
        const sectionColores = document.getElementById('section-colores');
        const sectionSignals = document.getElementById('section-signals');

        [sectionSiNoOtro, sectionColores, sectionSignals].forEach(sec => {
            sec.classList.add('d-none');
            sec.classList.remove('d-flex', 'justify-content-center', 'gap-3', 'mt-3');
        });

        const show = (el) => {
            el.classList.remove('d-none');
            el.classList.add('d-flex', 'justify-content-center', 'gap-3', 'mt-3');
        };

        if (stageName === 'Palabras') show(sectionSiNoOtro);
        else if (stageName === 'Colores Invertidos') show(sectionColores);
        else if (stageName === 'Signos') show(sectionSignals);
    }


    // --- Flujo de Etapa ---
    function showStageIntro(stage, index) {
        document.getElementById('encabezado').classList.add('d-none');

        stimulus.style.display = 'none';
        results.innerHTML = '';
        stageTitle.textContent = `Etapa ${index + 1}: ${stage.name}`;
        stageInstructions.textContent = stage.instructions;
        stageProgress.textContent = `Etapa ${index + 1} de ${stages.length}`;

        stageIntro.classList.remove('d-none');

        beginStageBtn.onclick = () => {
            stageIntro.classList.add('d-none');
            runStage(stage);
        };
    }

    function runStage(stage) {
        data = [];
        responded = false;
        results.innerHTML = '';
        startBtn.style.display = 'none';
        nextStageBtn.classList.add('d-none');
        showButtonsForStage(stage.name);

        running = true;
        stimulus.style.display = 'flex';

        stageStartTime = Date.now();
        endedByTimeout = false;

        nextTrial(stage);

        stageTimer = setTimeout(() => {
            running = false;
            endedByTimeout = true;
            showResults(stage.name);
        }, STAGE_DURATION_MS);
    }

    function resetStimulusStyle() {
        stimulus.classList.remove('stimulus-text', 'stimulus-circle', 'stimulus-sign');
        stimulus.textContent = '';
    }
    function nextTrial(stage) {
        if (!running) return;
        resetStimulusStyle();
        responded = false;

        currentStimulus = stage.stimuli[Math.floor(Math.random() * stage.stimuli.length)];
        stage.renderStimulus(currentStimulus);
        trialStartTime = Date.now();
    }

    function recordResponse(response, stage) {
        if (!running || responded) return;
        responded = true;

        const expected = stage.getExpectedResponse(currentStimulus);
        const correct = response === expected;
        const now = Date.now();

        data.push({
            stimulus: currentStimulus,
            response,
            expected,
            correct,
            rt: Date.now() - trialStartTime,
            tStimulus: trialStartTime,
            tResponse: now
        });

        if (data.length >= MAX_RESPONSE) {
            running = false;
            clearTimeout(stageTimer);
            endedByTimeout = false;
            showResults(stage.name);
        } else {
            nextTrial(stage);
        }
    }

    function showResults(stageName) {
        if (stageTimer) clearTimeout(stageTimer);
        stimulus.style.display = 'none';
        showButtonsForStage('');

        let stageDurationMs;
        if (endedByTimeout) {
            stageDurationMs = STAGE_DURATION_MS;
        } else if (data.length > 0) {
            stageDurationMs = data[data.length - 1].tResponse - stageStartTime;
        } else {
            // sin respuestas y terminó por timeout
            stageDurationMs = STAGE_DURATION_MS;
        }

        const correct = data.filter(d => d.correct).length;
        const durationSec = stageDurationMs / 1000;

        // Calcular SCORE
        const score = durationSec > 0 ? (correct / durationSec).toFixed(2) : "0.00";

        results.innerHTML = `
        <b>Etapa: ${stageName}</b><br>
        ✅ Respuestas correctas: ${correct}<br>
        ⏱️ Duración: ${durationSec.toFixed(2)} s<br>
        🏆 SCORE: ${score}
    `;

        nextStageBtn.classList.remove('d-none');

        fetch('http://localhost:5000/save-results', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                stage: stageName,
                results: data,
                meta: {
                    stageStartTime,
                    endedByTimeout,
                    stageDurationMs
                }
            })
        })
            .then(res => res.json())
            .then(responseData => {
                console.log('Resultados guardados', responseData);
            })
            .catch(err => {
                console.error('Error en fetch:', err);
            });
    }

    // --- Listeners de respuesta ---
    const responseMap = [
        [siBtn, 'si'],
        [noBtn, 'no'],
        [otroBtn, 'otro'],
        [rojoBtn, 'rojo'],
        [azulBtn, 'azul'],
        [otroColorBtn, 'otro'],
        [xlBtn, '>'],
        [lBtn, '/'],
        [xxBtn, 'x'],
        [otroSignoBtn, 'otro'],
    ];

    function addBounceEffect(button) {
        button.addEventListener('click', () => {
            button.classList.remove('btn-bounce');
            void button.offsetWidth;
            button.classList.add('btn-bounce');
        });
    }

    responseMap.forEach(([btn, resp]) => {
        if (!btn) return;
        addBounceEffect(btn);
        btn.addEventListener('click', () => recordResponse(resp, stages[stageIndex]));
    });

    // --- Inicio / Navegación ---
    showButtonsForStage('');

    startBtn.addEventListener('click', () => {
        stageIndex = 0;
        showStageIntro(stages[stageIndex], stageIndex);
    });

    nextStageBtn.addEventListener('click', () => {
        nextStageBtn.classList.add('d-none');
        stageIndex++;
        if (stageIndex < stages.length) {
            showStageIntro(stages[stageIndex], stageIndex);
        } else {
            // Fin del Go/No-Go → transición al Stroop
            results.innerHTML = '<b>¡Juego finalizado!</b>';
            document.getElementById('goNoGo-section').classList.add('d-none');
            const stroopSection = document.getElementById('stroop-section');
            stroopSection.classList.remove('d-none');

            // Autoiniciar flujo del Stroop
            if (window.initStroop) window.initStroop(true);
        }
    });
});
