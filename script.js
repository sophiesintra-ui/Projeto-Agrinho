// Banco de Dados de Idiomas e Perguntas
const translations = {
    pt: {
        title: "Meio Ambiente e Tecnologia: parceria inovadora",
        paragraphs: [
            "Agro Forte é um conceito de agricultura sustentável, que une alta produção, tecnologia e preservação do meio ambiente.",
            "Alguns exemplos de tecnologia são: sistemas de irrigação inteligentes, drones de monitoramento e máquinas autônomas. Essas inovações auxiliam os produtores a crescerem e, ao mesmo tempo, podem ajudar a proteger a natureza ao redor.",
            "A proteção dos recursos hídricos, da fauna e da flora, do solo e da vegetação nativa é essencial para que a produção dos alimentos seja bem sucedida e, o meio ambiente, preservado. O uso de agrotóxicos menos agressivos e utilização de fontes renováveis de energia também são necessários para manter o equilíbrio.",
            "Os alimentos se tornam mais naturais e seguros para o consumo, o solo se mantém fértil, o consumo de energia gera menos danos ambientais e, a água, permanece própria para uso. Todos são beneficiados, desde o produtor até os consumidores."
        ],
        quizTitle: "Questionário",
        submitBtn: "Enviar Respostas",
        retryBtn: "Tentar novamente",
        correctFeedback: "Parabéns, você acertou!",
        incorrectFeedback: "Que pena, não foi dessa vez!",
        resultText: "Você acertou {acertos} e errou {erros}.",
        themeDark: "🌓 Modo Escuro",
        themeLight: "🌓 Modo Claro",
        ttsStart: "🔊 Ouvir Texto",
        ttsStop: "⏹️ Parar Áudio",
        questions: [
            { q: "O que é o conceito de Agro Forte?", options: ["Apenas alta produção de grãos", "Agricultura sustentável que une produção, tecnologia e preservação", "Uso massivo de agrotóxicos", "Produção agrícola sem o uso de tecnologia"], answer: 1 },
            { q: "Quais são exemplos de tecnologias citadas no texto?", options: ["Tratores antigos e enxadas", "Sistemas de irrigação inteligentes, drones e máquinas autônomas", "Apenas ferramentas manuais", "Sistemas de satélite internacionais"], answer: 1 },
            { q: "O que é essencial para preservar o meio ambiente e garantir o sucesso da produção?", options: ["Expandir a área urbana", "Proteger recursos hídricos, fauna, flora, solo e vegetação nativa", "Eliminar toda a vegetação nativa", "Substituir a água por produtos químicos"], answer: 1 },
            { q: "Que tipo de insumos e energia são necessários para manter o equilíbrio?", options: ["Agrotóxicos mais agressivos e combustíveis fósseis", "Insumos caros e energia térmica poluente", "Agrotóxicos menos agressivos e fontes renováveis de energia", "Nenhum tipo de energia ou insumo"], answer: 2 },
            { q: "Quem é beneficiado com o modelo de agricultura sustentável?", options: ["Apenas os grandes produtores", "Apenas os consumidores finais", "Ninguém é beneficiado", "Todos, desde o produtor até os consumidores"], answer: 3 }
        ]
    },
    en: {
        title: "Environment and Technology: Innovative Partnership",
        paragraphs: [
            "Agro Forte is a concept of sustainable agriculture that unites high production, technology, and environmental preservation.",
            "Some examples of technology are: smart irrigation systems, monitoring drones, and autonomous machinery. These innovations help producers grow while helping to protect the surrounding nature.",
            "The protection of water resources, fauna and flora, soil, and native vegetation is essential for successful food production and environmental preservation. The use of less aggressive pesticides and renewable energy sources are also necessary to maintain balance.",
            "Food becomes more natural and safe for consumption, soil remains fertile, energy consumption causes less environmental damage, and water remains clean for use. Everyone benefits, from producers to consumers."
        ],
        quizTitle: "Quiz",
        submitBtn: "Submit Answers",
        retryBtn: "Try Again",
        correctFeedback: "Congratulations, you got it right!",
        incorrectFeedback: "Too bad, not this time!",
        resultText: "You got {acertos} right and {erros} wrong.",
        themeDark: "🌓 Dark Mode",
        themeLight: "🌓 Light Mode",
        ttsStart: "🔊 Read Text",
        ttsStop: "⏹️ Stop Audio",
        questions: [
            { q: "What is the concept of Agro Forte?", options: ["Only high grain production", "Sustainable agriculture uniting production, technology, and preservation", "Massive use of pesticides", "Agricultural production without technology"], answer: 1 },
            { q: "What technological examples are mentioned in the text?", options: ["Old tractors and hoes", "Smart irrigation systems, drones, and autonomous machinery", "Manual tools only", "International satellite systems"], answer: 1 },
            { q: "What is essential to preserve the environment and ensure production success?", options: ["Expanding urban areas", "Protecting water resources, fauna, flora, soil, and native vegetation", "Eliminating all native vegetation", "Replacing water with chemicals"], answer: 1 },
            { q: "What inputs and energy are needed to maintain balance?", options: ["More aggressive pesticides and fossil fuels", "Expensive inputs and polluting thermal energy", "Less aggressive pesticides and renewable energy sources", "No energy or inputs at all"], answer: 2 },
            { q: "Who benefits from the sustainable agriculture model?", options: ["Only large producers", "Only end consumers", "Nobody benefits", "Everyone, from producers to consumers"], answer: 3 }
        ]
    },
    es: {
        title: "Medio Ambiente y Tecnología: Alianza Innovadora",
        paragraphs: [
            "Agro Forte es un concepto de agricultura sostenible que une alta producción, tecnología y preservación del medio ambiente.",
            "Algunos ejemplos de tecnología son: sistemas de riego inteligentes, drones de monitoreo y máquinas autónomas. Estas innovaciones ayudan a los productores a crecer y, al mismo tiempo, a proteger la naturaleza circundante.",
            "La protección de los recursos hídricos, la fauna y la flora, el suelo y la vegetación nativa es esencial para que la producción de alimentos sea exitosa y el medio ambiente se preserve. El uso de pesticidas menos agresivos y fuentes de energía renovables también son necesarios para mantener el equilibrio.",
            "Los alimentos se vuelven más naturales y seguros para el consumo, el suelo se mantiene fértil, el consumo de energía genera menos daños ambientales y el agua sigue siendo apta para el uso. Todos se benefician, desde el productor hasta los consumidores."
        ],
        quizTitle: "Cuestionario",
        submitBtn: "Enviar Respuestas",
        retryBtn: "Intentar nuevamente",
        correctFeedback: "¡Felicitaciones, acertaste!",
        incorrectFeedback: "¡Qué pena, no fue esta vez!",
        resultText: "Acertaste {acertos} y fallaste {erros}.",
        themeDark: "🌓 Modo Oscuro",
        themeLight: "🌓 Modo Claro",
        ttsStart: "🔊 Escuchar Texto",
        ttsStop: "⏹️ Detener Audio",
        questions: [
            { q: "¿Qué es el concepto de Agro Forte?", options: ["Solo alta producción de granos", "Agricultura sostenible que une producción, tecnología y preservación", "Uso masivo de pesticidas", "Producción agrícola sin tecnología"], answer: 1 },
            { q: "¿Qué ejemplos de tecnología se mencionan en el texto?", options: ["Tractores viejos y azadas", "Sistemas de riego inteligentes, drones y máquinas autónomas", "Solo herramientas manuales", "Sistemas de satélites internacionales"], answer: 1 },
            { q: "¿Qué es esencial para preservar el medio ambiente y asegurar el éxito de la producción?", options: ["Expandir las áreas urbanas", "Proteger recursos hídricos, fauna, flora, suelo y vegetación nativa", "Eliminar toda la vegetación nativa", "Reemplazar el agua con productos químicos"], answer: 1 },
            { q: "¿Qué insumos y energía se necesitan para mantener el equilibrio?", options: ["Pesticidas más agresivos y combustibles fósiles", "Insumos caros y energía térmica contaminante", "Pesticidas menos agresivos y fuentes de energía renovable", "Ningún tipo de energía o insumo"], answer: 2 },
            { q: "¿Quién se beneficia con el modelo de agricultura sostenible?", options: ["Solo los grandes productores", "Solo los consumidores finales", "Nadie se beneficia", "Todos, desde el productor hasta los consumidores"], answer: 3 }
        ]
    }
};

let currentLang = 'pt';
let currentFontSize = 16;
let synth = window.speechSynthesis;
let utterance = null;

// Inicialização
document.addEventListener("DOMContentLoaded", () => {
    renderContent();
});

// Renderizar Textos e Quiz dinamicamente
function renderContent() {
    const data = translations[currentLang];
    
    // Textos Principais
    document.getElementById("main-title").innerText = data.title;
    const textContainer = document.getElementById("content-text");
    textContainer.innerHTML = data.paragraphs.map(p => `<p>${p}</p>`).join('');
    
    // Interface do Quiz
    document.getElementById("quiz-title").innerText = data.quizTitle;
    document.getElementById("btn-submit").innerText = data.submitBtn;
    document.getElementById("btn-retry").innerText = data.retryBtn;
    
    // Renderizar Perguntas
    const questionsContainer = document.getElementById("questions-container");
    questionsContainer.innerHTML = data.questions.map((item, qIndex) => `
        <div class="question-block" id="q-block-${qIndex}">
            <p><strong>${qIndex + 1}. ${item.q}</strong></p>
            ${item.options.map((opt, oIndex) => `
                <label class="options-label">
                    <input type="radio" name="question-${qIndex}" value="${oIndex}"> ${opt}
                </label>
            `).join('')}
            <div class="feedback" id="feedback-${qIndex}"></div>
        </div>
    `).join('');
}

// Mudar Idioma
function changeLanguage(lang) {
    currentLang = lang;
    if (synth.speaking) synth.cancel();
    renderContent();
    resetQuiz();
}

// Alternar Modo Claro/Escuro
function toggleTheme() {
    const body = document.body;
    const btn = document.getElementById("btn-theme");
    if (body.getAttribute("data-theme") === "dark") {
        body.removeAttribute("data-theme");
        btn.innerText = translations[currentLang].themeDark;
    } else {
        body.setAttribute("data-theme", "dark");
        btn.innerText = translations[currentLang].themeLight;
    }
}

// Controle de Tamanho da Fonte
function changeFontSize(action) {
    currentFontSize += action * 2;
    if(currentFontSize < 12) currentFontSize = 12;
    if(currentFontSize > 24) currentFontSize = 24;
    document.body.style.fontSize = currentFontSize + "px";
}

// Recurso de Áudio (Text-to-Speech)
function toggleTTS() {
    const btn = document.getElementById("btn-tts");
    
    if (synth.speaking) {
        synth.cancel();
        btn.innerText = translations[currentLang].ttsStart;
        return;
    }

    const data = translations[currentLang];
    let fullText = data.title + ". " + data.paragraphs.join(" ");
    
    // Adiciona as perguntas ao texto falado
    data.questions.forEach((item, index) => {
        fullText += `. Pergunta ${index + 1}: ${item.q}`;
    });

    utterance = new SpeechSynthesisUtterance(fullText);
    
    // Mapeamento básico de vozes pelo idioma escolhido
    const langMap = { pt: 'pt-BR', en: 'en-US', es: 'es-ES' };
    utterance.lang = langMap[currentLang];

    utterance.onend = () => {
        btn.innerText = translations[currentLang].ttsStart;
    };

    btn.innerText = translations[currentLang].ttsStop;
    synth.speak(utterance);
}

// Avaliar Respostas do Quiz
function evaluateQuiz() {
    const data = translations[currentLang];
    let acertos = 0;
    let erros = 0;

    data.questions.forEach((item, index) => {
        const selected = document.querySelector(`input[name="question-${index}"]:checked`);
        const feedbackDiv = document.getElementById(`feedback-${index}`);
        
        if (selected && parseInt(selected.value) === item.answer) {
            acertos++;
            feedbackDiv.innerText = data.correctFeedback;
            feedbackDiv.className = "feedback correct";
        } else {
            erros++;
            feedbackDiv.innerText = data.incorrectFeedback;
            feedbackDiv.className = "feedback incorrect";
        }
    });

    // Apresentar Resultados
    const resultSummary = document.getElementById("result-summary");
    resultSummary.innerText = data.resultText.replace("{acertos}", acertos).replace("{erros}", erros);
    document.getElementById("result-container").classList.remove("hidden");
    document.getElementById("btn-submit").classList.add("hidden");
}

// Reiniciar Quiz
function resetQuiz() {
    document.getElementById("quiz-form").reset();
    document.getElementById("result-container").classList.add("hidden");
    document.getElementById("btn-submit").classList.remove("hidden");
    
    // Limpar mensagens de feedback
    const feedbacks = document.querySelectorAll(".feedback");
    feedbacks.forEach(f => f.innerText = "");
}
