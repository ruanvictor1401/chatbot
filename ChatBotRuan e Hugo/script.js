const movieSuggestions = {
    "terror": "Hereditário (2018) - Disponível na Max.",
    "comédia": "Superbad: É Hoje (2007) - Um clássico moderno do humor.",
    "ação": "Mad Max: Estrada da Fúria (2015) - Muita adrenalina.",
    "drama": "Oppenheimer (2023) - Um épico histórico.",
    "ficção científica": "Interestelar (2014) - Viagem no tempo e espaço.",
    "romance": "Questão de Tempo (2013) - Emoção e escolhas.",
    "animação": "Spider-Man: Através do Aranhaverso (2023) - Obra de arte."
};

document.getElementById('send-button').addEventListener('click', sendMessage);

document.getElementById('user-input').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') sendMessage();
});

function sendMessage() {
    const input = document.getElementById('user-input');
    const text = input.value.trim();

    if (text !== "") {
        displayMessage(text, 'user-msg');
        input.value = '';

        // Simula o bot respondendo
        setTimeout(() => {
            const response = getMovieSuggestion(text.toLowerCase());
            displayMessage(response, 'bot-msg');
        }, 600);
    }
}

function getMovieSuggestion(message) {
    for (let genre in movieSuggestions) {
        if (message.includes(genre)) {
            return movieSuggestions[genre];
        }
    }
    return "Não conheço esse género. Tente: Terror, Comédia, Ação, Drama ou Romance!";
}

function displayMessage(msg, type) {
    const chatBox = document.getElementById('chat-box');
    const messageDiv = document.createElement('div');
    messageDiv.className = `msg ${type}`;
    messageDiv.textContent = msg;
    chatBox.appendChild(messageDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}