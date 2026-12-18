const chats = document.querySelectorAll(".chat");
const chatTitle = document.getElementById("chatTitle");
const headerAvatar = document.getElementById("headerAvatar");
const messages = document.getElementById("messages");
const messageForm = document.getElementById("messageForm");
const messageInput = document.getElementById("messageInput");
const search = document.getElementById("search");
const app = document.querySelector(".app");

// CHAT TANLASH

chats.forEach(chat => {
    chat.addEventListener("click", () => {

        chats.forEach(item => item.classList.remove("active"));

        chat.classList.add("active");

        const name = chat.dataset.name;

        chatTitle.textContent = name;

        headerAvatar.textContent = name[0];

        headerAvatar.className = "avatar " +
            chat.querySelector(".avatar").classList[1];

        app.classList.add("chat-open");

        messages.innerHTML = `
            <div class="date">Today</div>
            <div class="message received">
                Salom! ${name}
                <small>12:20</small>
            </div>
            <div class="message sent">
                Salom! Qalaysan?
                <small>12:22 ✓✓</small>
            </div>
        `;
    });
});

// SEARCH

search.addEventListener("input", () => {
    const value = search.value.toLowerCase();

    chats.forEach(chat => {
        const name = chat.dataset.name.toLowerCase();

        chat.style.display = name.includes(value)
            ? "flex"
            : "none";
    });
});

// MESSAGE SEND

messageForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const text = messageInput.value.trim();

    if (!text) return;

    const message = document.createElement("div");

    message.className = "message sent";

    const content = document.createTextNode(text + " ");

    const time = document.createElement("small");

    time.textContent = new Date().toLocaleTimeString(
        "uz-UZ",
        {
            hour: "2-digit",
            minute: "2-digit"
        }
    ) + " ✓✓";

    message.appendChild(content);
    message.appendChild(time);

    messages.appendChild(message);

    messageInput.value = "";

    messages.scrollTop = messages.scrollHeight;
});