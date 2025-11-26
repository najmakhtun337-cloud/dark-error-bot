const API_KEY = "YOUR_OPENAI_KEY"; // এখানে তোমার key বসাও

async function sendMessage() {
    const input = document.getElementById("userInput");
    const message = input.value.trim();
    if (!message) return;

    addMessage("You", message);
    input.value = "";

    try {
        const res = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                model: "gpt-4o-mini",
                messages: [{ role: "user", content: message }]
            })
        });

        const data = await res.json();
        const reply = data.choices?.[0]?.message?.content || "AI Error 😐";

        addMessage("DARK-ERROR", reply);

    } catch (err) {
        addMessage("System", "Failed to connect API ❌");
    }
}

function addMessage(sender, text) {
    const box = document.getElementById("chatbox");
    box.innerHTML += `<p><strong>${sender}:</strong> ${text}</p>`;
    box.scrollTop = box.scrollHeight;
}
