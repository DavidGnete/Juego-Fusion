(function () {
    window.initStroop = function (autoStart = false) {
        const colors = ["ROJO", "AZUL", "VERDE", "AMARILLO"];
        const colorCodes = { ROJO: "red", AZUL: "blue", VERDE: "green", AMARILLO: "orange" };

        // TODAS LAS RESPUESTAS (100 elementos por tarea)
        const respuestas = {
            tarea1: ["ROJO", "VERDE", "AZUL", "VERDE", "ROJO", "AZUL", "ROJO", "AZUL", "VERDE", "AZUL", "VERDE", "ROJO", "VERDE", "AZUL", "ROJO", "AZUL", "ROJO", "VERDE", "ROJO", "VERDE",
                "AZUL", "VERDE", "ROJO", "AZUL", "ROJO", "VERDE", "AZUL", "VERDE", "ROJO", "AZUL", "ROJO", "AZUL", "VERDE", "AZUL", "VERDE", "ROJO", "AZUL", "ROJO",
                "VERDE", "ROJO", "AZUL", "ROJO", "VERDE", "AZUL", "VERDE", "ROJO", "AZUL", "VERDE", "AZUL", "ROJO", "AZUL", "ROJO", "VERDE", "ROJO", "AZUL", "VERDE", "ROJO", "VERDE",
                "ROJO", "AZUL", "VERDE", "ROJO", "AZUL", "VERDE", "AZUL", "VERDE", "ROJO", "AZUL", "ROJO", "VERDE", "ROJO", "VERDE", "AZUL", "VERDE", "ROJO", "AZUL", "VERDE", "AZUL",
                "AZUL", "VERDE", "ROJO", "AZUL", "VERDE", "ROJO", "VERDE", "ROJO", "AZUL", "VERDE", "ROJO", "AZUL", "VERDE", "ROJO", "AZUL", "ROJO", "VERDE", "AZUL", "ROJO", "VERDE"
            ],
            tarea2: ["AZUL", "ROJO", "VERDE", "AZUL", "VERDE", "ROJO", "VERDE", "ROJO", "AZUL", "ROJO", "AZUL", "VERDE", "ROJO", "VERDE", "AZUL", "VERDE", "AZUL", "ROJO", "VERDE", "AZUL",
                "ROJO", "AZUL", "VERDE", "ROJO", "VERDE", "AZUL", "VERDE", "ROJO", "AZUL", "ROJO", "AZUL", "VERDE", "AZUL", "VERDE", "ROJO", "VERDE", "ROJO", "AZUL", "ROJO", "VERDE",
                "AZUL", "VERDE", "ROJO", "AZUL", "ROJO", "VERDE", "ROJO", "AZUL", "VERDE", "ROJO", "VERDE", "AZUL", "ROJO", "VERDE", "AZUL", "VERDE", "ROJO", "AZUL", "VERDE", "AZUL",
                "VERDE", "ROJO", "AZUL", "VERDE", "ROJO", "AZUL", "VERDE", "ROJO", "AZUL", "VERDE", "AZUL", "ROJO", "AZUL", "ROJO", "VERDE", "AZUL", "VERDE", "ROJO", "AZUL", "ROJO",
                "ROJO", "AZUL", "VERDE", "ROJO", "AZUL", "VERDE", "ROJO", "AZUL", "VERDE", "AZUL", "VERDE", "ROJO", "AZUL", "VERDE", "ROJO", "AZUL", "ROJO", "VERDE", "AZUL", "ROJO"
            ],
            tarea3: ["AZUL", "ROJO", "VERDE", "AZUL", "VERDE", "ROJO", "VERDE", "ROJO", "AZUL", "ROJO", "AZUL", "VERDE", "ROJO", "VERDE", "AZUL", "VERDE", "AZUL", "ROJO", "VERDE", "AZUL",
                "ROJO", "AZUL", "VERDE", "ROJO", "VERDE", "AZUL", "VERDE", "ROJO", "AZUL", "ROJO", "AZUL", "VERDE", "AZUL", "VERDE", "ROJO", "VERDE", "ROJO", "AZUL", "ROJO", "VERDE",
                "AZUL", "VERDE", "ROJO", "AZUL", "ROJO", "VERDE", "ROJO", "AZUL", "VERDE", "ROJO", "VERDE", "AZUL", "ROJO", "VERDE", "AZUL", "VERDE", "ROJO", "AZUL", "VERDE", "AZUL",
                "VERDE", "ROJO", "AZUL", "VERDE", "ROJO", "AZUL", "VERDE", "ROJO", "AZUL", "VERDE", "AZUL", "ROJO", "AZUL", "ROJO", "VERDE", "AZUL", "VERDE", "ROJO", "AZUL", "ROJO",
                "ROJO", "AZUL", "VERDE", "ROJO", "AZUL", "VERDE", "ROJO", "AZUL", "VERDE", "AZUL", "VERDE", "ROJO", "AZUL", "VERDE", "ROJO", "AZUL", "ROJO", "VERDE", "AZUL", "ROJO"
            ]
        };

        const tasks = [
            { name: "Tarea 1", instructions: "Selecciona la palabra correcta (ignora el color).", type: "word" },
            { name: "Tarea 2", instructions: "Selecciona el color de las XXXX.", type: "colorXXXX" },
            { name: "Tarea 3", instructions: "Selecciona el color con que está escrita la palabra (palabra aleatoria distinta del color).", type: "colorWord" }
        ];

        let currentTask = 0;
        let currentTrial = 0;
        let score = 0;
        let timer;
        let timeLeft = 45;
        let scoresPorTarea = [0, 0, 0];

        // Resultados
        let p = 0, c = 0, pc = 0;
        let P_C = 0;
        let interference = 0;
        let time_homework_p = 0, time_homework_c = 0, time_homework_pc = 0;
        let time = 0;
        let total_stroop = 0;

        // DOM (IDs prefijados)
        const startBtn = document.getElementById('stroop-start-btn');
        const startTaskBtn = document.getElementById('stroop-start-task-btn');
        const testDiv = document.getElementById('stroop-test');
        const taskTitle = document.getElementById('stroop-task-title');
        const instructions = document.getElementById('stroop-instructions');
        const stimulusDiv = document.getElementById('stroop-stimulus');
        const optionsDiv = document.getElementById('stroop-options');
        const resultDiv = document.getElementById('stroop-result');
        const timerDiv = document.getElementById('stroop-timer');
        const taskCounter = document.getElementById('stroop-task-counter');

        // Iniciar test
        startBtn.addEventListener('click', () => {
            startBtn.classList.add('hidden');
            testDiv.classList.remove('hidden');
            showInstructions();
        });

        if (autoStart) {
            startBtn.classList.add('hidden');
            testDiv.classList.remove('hidden');
            showInstructions();
        }

        // Mostrar instrucciones
        function showInstructions() {
            if (currentTask >= tasks.length) {
                showResult();
                return;
            }
            const task = tasks[currentTask];
            taskTitle.textContent = task.name;
            taskTitle.classList.remove('hidden');
            instructions.textContent = task.instructions;
            instructions.classList.remove('hidden');
            taskCounter.textContent = `Tarea ${currentTask + 1} de ${tasks.length}`;
            startTaskBtn.classList.remove('hidden');
            timerDiv.classList.add('hidden');
            stimulusDiv.textContent = "";
            stimulusDiv.classList.add('hidden');
            optionsDiv.innerHTML = "";
        }

        // Botón para comenzar tarea
        startTaskBtn.addEventListener('click', () => {
            startTaskBtn.classList.add('hidden');
            instructions.classList.add('hidden');
            taskTitle.classList.add('hidden');
            taskCounter.classList.add('hidden');
            timerDiv.classList.add('hidden');
            loadTask();
        });

        // Cronómetro (interno)
        function startTimer() {
            timeLeft = 45;
            timer = setInterval(() => {
                timeLeft--;
                if (timeLeft <= 0) {
                    if (currentTask === 0) time_homework_p = 45;
                    if (currentTask === 1) time_homework_c = 45;
                    if (currentTask === 2) time_homework_pc = 45;
                    time += 45;
                    clearInterval(timer);
                    nextTask();
                }
            }, 1000);
        }

        // Cargar tarea
        function loadTask() {
            if (currentTask >= tasks.length) {
                showResult();
                return;
            }
            currentTrial = 0;
            startTimer();
            nextTrial();
        }

        // Mostrar estímulos
        function nextTrial() {
            let totalTrials = respuestas.tarea1.length; // 100
            if (currentTrial >= totalTrials) {
                if (currentTask === 0) p = scoresPorTarea[0];
                if (currentTask === 1) c = scoresPorTarea[1];
                if (currentTask === 2) pc = scoresPorTarea[2];
                nextTask();
                return;
            }
            optionsDiv.innerHTML = "";
            let correctAnswer = "";

            stimulusDiv.classList.remove('hidden');

            if (tasks[currentTask].type === "word") {
                correctAnswer = respuestas.tarea1[currentTrial];
                stimulusDiv.textContent = correctAnswer;
                stimulusDiv.style.color = "black";
            } else if (tasks[currentTask].type === "colorXXXX") {
                correctAnswer = respuestas.tarea2[currentTrial];
                stimulusDiv.textContent = "XXXX";
                stimulusDiv.style.color = colorCodes[correctAnswer];
            } else if (tasks[currentTask].type === "colorWord") {
                correctAnswer = respuestas.tarea3[currentTrial];
                let randomWord;
                do {
                    randomWord = colors[Math.floor(Math.random() * colors.length)];
                } while (randomWord === correctAnswer);
                stimulusDiv.textContent = randomWord;
                stimulusDiv.style.color = colorCodes[correctAnswer];
            }

            colors.forEach(color => {
                const btn = document.createElement('button');
                btn.textContent = color;
                btn.onclick = () => {
                    if (btn.textContent === correctAnswer) {
                        score++;
                        scoresPorTarea[currentTask]++;
                    }
                    currentTrial++;
                    nextTrial();
                };
                optionsDiv.appendChild(btn);
            });
        }

        // Siguiente tarea
        function nextTask() {
            clearInterval(timer);
            let usedTime = 45 - timeLeft;
            if (currentTask === 0) time_homework_p = usedTime;
            if (currentTask === 1) time_homework_c = usedTime;
            if (currentTask === 2) time_homework_pc = usedTime;
            time += usedTime;
            currentTask++;
            showInstructions();
        }

        // Clasificación
        function climb(total_stroop) {
            if (total_stroop <= 0.29) return "muy bajo";
            else if (total_stroop <= 0.6) return "bajo";
            else if (total_stroop <= 0.9) return "medio";
            else return "alto";
        }

        function showResult() {
            testDiv.classList.add('hidden');
            resultDiv.classList.remove('hidden');

            p = scoresPorTarea[0];
            c = scoresPorTarea[1];
            pc = scoresPorTarea[2];

            if ((p + c) !== 0) P_C = (p * c) / (p + c);
            else P_C = 0;

            interference = pc - P_C;

            if (time !== 0) total_stroop = (p + c + pc) / time;
            else total_stroop = 0;

            const climbResult = climb(total_stroop);

            let detalle = `
        <h2>test completado</h2>
        <button onclick="location.reload()">Reiniciar Test</button>
      `;
            resultDiv.innerHTML = detalle;
        }
    };
})();
