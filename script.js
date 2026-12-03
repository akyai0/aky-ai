const form = document.querySelector('#chat-form');
const input = document.querySelector('#message-input');
const sendButton = document.querySelector('#send-button');
const welcome = document.querySelector('#welcome');
const messages = document.querySelector('#messages');
const newChatButton = document.querySelector('#new-chat');
const mobileMenuButton = document.querySelector('#mobile-menu');
const sidebar = document.querySelector('.sidebar');

const replies = [
  'Merhaba! Ben AKY AI projesinin ilk arayüzüyüm. Şimdilik demo modunda çalışıyorum; bu yüzden yanıtlarım önceden hazırlanmış örneklerden oluşuyor. Bir sonraki adımda bana gerçek bir model servisi bağlayabiliriz.',
  'Güzel bir başlangıç yaptık. Bu sayfa GitHub Pages üzerinde yayınlanabilir. Gerçek yanıtlar için daha sonra bir yapay zekâ API’sine veya ayrı bir sunucuya bağlanmamız gerekecek.',
  'Bunu birlikte geliştirebiliriz. Ne istediğini söyle; arayüzü ve kodu adım adım güncellerim.'
];

function addMessage(text, role) {
  const item = document.createElement('div');
  item.className = `message ${role}`;
  if (role === 'assistant') {
    const mark = document.createElement('span');
    mark.className = 'mini-mark';
    mark.textContent = 'a';
    const content = document.createElement('span');
    content.className = 'message-content';
    content.textContent = text;
    item.append(mark, content);
  } else {
    item.textContent = text;
  }
  messages.append(item);
  item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function sendMessage(text) {
  const message = text.trim();
  if (!message) return;
  welcome.hidden = true;
  addMessage(message, 'user');
  input.value = '';
  input.style.height = 'auto';
  sendButton.disabled = true;
  const reply = /merhaba|selam|tanıt/i.test(message)
    ? replies[0]
    : /adım|başla|sıradaki/i.test(message)
      ? replies[1]
      : replies[2];
  window.setTimeout(() => addMessage(reply, 'assistant'), 450);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  sendMessage(input.value);
});

input.addEventListener('input', () => {
  sendButton.disabled = !input.value.trim();
  input.style.height = 'auto';
  input.style.height = `${Math.min(input.scrollHeight, 130)}px`;
});

input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    if (input.value.trim()) sendMessage(input.value);
  }
});

document.querySelectorAll('.suggestion').forEach((button) => {
  button.addEventListener('click', () => sendMessage(button.dataset.prompt));
});

newChatButton.addEventListener('click', () => {
  messages.replaceChildren();
  welcome.hidden = false;
  input.value = '';
  sendButton.disabled = true;
});

mobileMenuButton.addEventListener('click', () => sidebar.classList.toggle('open'));
document.querySelector('.main-panel').addEventListener('click', (event) => {
  if (event.target.closest('#mobile-menu')) return;
  sidebar.classList.remove('open');
});
