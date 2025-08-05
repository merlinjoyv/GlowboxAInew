// script.js
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("chat-form");
    const input = document.getElementById("user-input");
    const messages = document.getElementById("chat-messages");

    form.addEventListener("submit", function (e) {
        e.preventDefault(); // prevent page reload

        const userMessage = input.value.trim();
        if (userMessage === "") return;

        // Show user message
        const userDiv = document.createElement("div");
        userDiv.classList.add("user-message");
        userDiv.textContent = "You: " + userMessage;
        messages.appendChild(userDiv);

        // Send message to backend
        fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ message: userMessage }),
        })
            .then((response) => response.json())
            .then((data) => {
                // Show AI response
                const botDiv = document.createElement("div");
                botDiv.classList.add("bot-message");
                botDiv.textContent = "AI: " + data.reply;
                messages.appendChild(botDiv);
            })
            .catch((error) => {
                console.error("Error:", error);
            });

        input.value = "";
    });
});
