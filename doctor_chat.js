document.querySelectorAll('.staff-member, .group').forEach(item => {
    item.addEventListener('click', function() {
        document.querySelectorAll('.staff-member, .group').forEach(i => i.classList.remove('active'));
        this.classList.add('active');
        const chattingWith = this.textContent.trim();
        document.querySelector('.chatting-with').textContent = chattingWith;
        // Logic to load messages for selected staff or group
    });
});

document.querySelector('.send-btn').addEventListener('click', function() {
    const chatInput = document.getElementById('chatInput');
    if (chatInput.value.trim() !== "") {
        const newMessage = document.createElement('div');
        newMessage.classList.add('message', 'sent');
        newMessage.innerHTML = `<img src="user.jpg" alt="Profile Picture" class="message-pic">
                                <div class="message-content">
                                    <p>${chatInput.value}</p>
                                    <span class="timestamp">${new Date().toLocaleTimeString()}</span>
                                </div>`;
        document.querySelector('.chat-messages').appendChild(newMessage);
        chatInput.value = "";
        document.querySelector('.chat-messages').scrollTop = document.querySelector('.chat-messages').scrollHeight;
    }
});

document.querySelector('.attach-btn').addEventListener('click', function() {
    alert('Attachment functionality coming soon!');
});

document.querySelector('.voice-btn').addEventListener('click', function() {
    alert('Voice recording functionality coming soon!');
});
