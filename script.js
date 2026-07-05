const defaultState = {
  name: 'Rafi Zubayer',
  title: 'Full-Stack Developer & UI Designer',
  heroText: 'I build modern digital experiences that turn ideas into polished products.',
  messageText: 'Whether you need a custom website, product design, or a development partner, I’m ready to help.',
  project1Title: 'AI Study Planner',
  project1Desc: 'Built a smart planning app that helps students organize daily tasks and study routines.',
  project1Link: 'https://github.com/',
  project1Action: 'Live Preview →',
  project2Title: 'Modern Portfolio',
  project2Desc: 'Crafted a polished portfolio experience with storytelling, visuals, and seamless interactions.',
  project2Link: 'https://github.com/',
  project2Action: 'See Code →',
  project3Title: 'E-Commerce UI',
  project3Desc: 'Designed a premium storefront interface focused on conversion, clarity, and speed.',
  project3Link: 'https://github.com/',
  project3Action: 'Open Project →',
  profileImage: 'assets/profile.svg'
};

const storageKey = 'portfolio-admin-state';
const messagesKey = 'portfolio-message-storage';
const authKey = 'portfolio-admin-auth';
const validCredentials = {
  email: 'admin@portfolio.com',
  password: 'admin123'
};

function getState() {
  try {
    return { ...defaultState, ...JSON.parse(localStorage.getItem(storageKey) || '{}') };
  } catch {
    return { ...defaultState };
  }
}

function getMessages() {
  try {
    return JSON.parse(localStorage.getItem(messagesKey) || '[]');
  } catch {
    return [];
  }
}

function saveMessages(messages) {
  localStorage.setItem(messagesKey, JSON.stringify(messages));
}

function saveState(state) {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function applyState(state) {
  const nameNode = document.querySelector('[data-bind="name"]');
  const titleNode = document.querySelector('[data-bind="title"]');
  const heroNode = document.querySelector('[data-bind="heroText"]');
  const messageNode = document.querySelector('[data-bind="messageText"]');
  const project1TitleNode = document.querySelector('[data-bind="project1Title"]');
  const project1DescNode = document.querySelector('[data-bind="project1Desc"]');
  const project1LinkNode = document.querySelector('[data-bind="project1Link"]');
  const project1ActionNode = document.querySelector('[data-bind="project1Action"]');
  const project2TitleNode = document.querySelector('[data-bind="project2Title"]');
  const project2DescNode = document.querySelector('[data-bind="project2Desc"]');
  const project2LinkNode = document.querySelector('[data-bind="project2Link"]');
  const project2ActionNode = document.querySelector('[data-bind="project2Action"]');
  const project3TitleNode = document.querySelector('[data-bind="project3Title"]');
  const project3DescNode = document.querySelector('[data-bind="project3Desc"]');
  const project3LinkNode = document.querySelector('[data-bind="project3Link"]');
  const project3ActionNode = document.querySelector('[data-bind="project3Action"]');
  const image = document.getElementById('profileImage');
  const previewImage = document.getElementById('previewImage');
  const previewName = document.getElementById('previewName');
  const previewTitle = document.getElementById('previewTitle');
  const previewHero = document.getElementById('previewHero');

  if (nameNode) nameNode.textContent = state.name;
  if (titleNode) titleNode.textContent = state.title;
  if (heroNode) heroNode.textContent = state.heroText;
  if (messageNode) messageNode.textContent = state.messageText;
  if (project1TitleNode) project1TitleNode.textContent = state.project1Title;
  if (project1DescNode) project1DescNode.textContent = state.project1Desc;
  if (project1LinkNode) project1LinkNode.href = state.project1Link;
  if (project1ActionNode) project1ActionNode.textContent = state.project1Action;
  if (project2TitleNode) project2TitleNode.textContent = state.project2Title;
  if (project2DescNode) project2DescNode.textContent = state.project2Desc;
  if (project2LinkNode) project2LinkNode.href = state.project2Link;
  if (project2ActionNode) project2ActionNode.textContent = state.project2Action;
  if (project3TitleNode) project3TitleNode.textContent = state.project3Title;
  if (project3DescNode) project3DescNode.textContent = state.project3Desc;
  if (project3LinkNode) project3LinkNode.href = state.project3Link;
  if (project3ActionNode) project3ActionNode.textContent = state.project3Action;

  if (image) {
    image.src = state.profileImage || defaultState.profileImage;
    image.alt = `${state.name} portrait`;
  }

  if (previewImage) {
    previewImage.src = state.profileImage || defaultState.profileImage;
  }
  if (previewName) {
    previewName.textContent = state.name;
  }
  if (previewTitle) {
    previewTitle.textContent = state.title;
  }
  if (previewHero) {
    previewHero.textContent = state.heroText;
  }
}

function populateForm(state) {
  const form = document.getElementById('adminForm');
  if (!form) return;

  Object.entries(state).forEach(([name, value]) => {
    const field = form.elements[name];
    if (!field) return;

    if (name === 'profileImage') {
      field.value = value && !String(value).startsWith('data:image') ? value : '';
    } else {
      field.value = value;
    }
  });
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function renderMessages() {
  const messageList = document.getElementById('messageList');
  if (!messageList) return;

  const messages = getMessages();
  if (messages.length === 0) {
    messageList.innerHTML = '<p class="status-text">No messages yet.</p>';
    return;
  }

  messageList.innerHTML = messages
    .map((message, index) => `
      <div class="message-item">
        <div class="message-item-top">
          <h4>${message.senderName || 'Anonymous'}</h4>
          <button type="button" class="message-delete-btn" data-index="${index}">Delete</button>
        </div>
        <p><strong>Email:</strong> ${message.senderEmail}</p>
        <p>${message.senderMessage}</p>
        <time>${message.sentAt}</time>
      </div>
    `)
    .join('');
}

function deleteMessageAt(index) {
  const messages = getMessages();
  if (index < 0 || index >= messages.length) return;
  messages.splice(index, 1);
  saveMessages(messages);
  renderMessages();
}

function showStatus(message, isError = false) {
  const status = document.getElementById('statusText');
  if (status) {
    status.textContent = message;
    status.style.color = isError ? '#ff8f8f' : '#4cc9f0';
  }
}

function updatePreview(state) {
  const previewImage = document.getElementById('previewImage');
  const previewName = document.getElementById('previewName');
  const previewTitle = document.getElementById('previewTitle');
  const previewHero = document.getElementById('previewHero');

  if (previewImage) {
    previewImage.src = state.profileImage || defaultState.profileImage;
  }
  if (previewName) {
    previewName.textContent = state.name;
  }
  if (previewTitle) {
    previewTitle.textContent = state.title;
  }
  if (previewHero) {
    previewHero.textContent = state.heroText;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const state = getState();
  applyState(state);

  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    if (localStorage.getItem(authKey) === 'true') {
      window.location.href = 'admin.html';
      return;
    }

    loginForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const email = loginForm.elements.email.value.trim();
      const password = loginForm.elements.password.value;

      if (email === validCredentials.email && password === validCredentials.password) {
        localStorage.setItem(authKey, 'true');
        window.location.href = 'admin.html';
      } else {
        showStatus('Invalid credentials. Try admin@portfolio.com / admin123.', true);
      }
    });
    return;
  }

  const messageForm = document.getElementById('messageForm');
  if (messageForm) {
    messageForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const senderName = messageForm.elements.senderName.value.trim();
      const senderEmail = messageForm.elements.senderEmail.value.trim();
      const senderMessage = messageForm.elements.senderMessage.value.trim();
      const messageStatus = document.getElementById('messageStatus');

      if (!senderName || !senderEmail || !senderMessage) {
        if (messageStatus) {
          messageStatus.textContent = 'Please fill in all fields.';
          messageStatus.style.color = '#ff8f8f';
        }
        return;
      }

      const messages = getMessages();
      messages.unshift({
        senderName,
        senderEmail,
        senderMessage,
        sentAt: new Date().toLocaleString()
      });
      saveMessages(messages);

      if (messageStatus) {
        messageStatus.textContent = 'Message sent successfully.';
        messageStatus.style.color = '#4cc9f0';
      }
      messageForm.reset();
      renderMessages();
    });
  }

  if (!document.getElementById('adminForm')) return;

  if (localStorage.getItem(authKey) !== 'true') {
    window.location.href = 'admin-login.html';
    return;
  }

  populateForm(state);
  updatePreview(state);
  renderMessages();

  const messageList = document.getElementById('messageList');
  if (messageList) {
    messageList.addEventListener('click', (event) => {
      const button = event.target.closest('.message-delete-btn');
      if (!button) return;
      const index = Number(button.dataset.index);
      if (!Number.isNaN(index)) {
        deleteMessageAt(index);
      }
    });
  }

  const form = document.getElementById('adminForm');
  form.addEventListener('input', async () => {
    const liveState = {
      ...state,
      name: form.elements.name.value,
      title: form.elements.title.value,
      heroText: form.elements.heroText.value,
      messageText: form.elements.messageText.value,
      project1Title: form.elements.project1Title.value,
      project1Desc: form.elements.project1Desc.value,
      project1Link: form.elements.project1Link.value,
      project1Action: form.elements.project1Action.value,
      project2Title: form.elements.project2Title.value,
      project2Desc: form.elements.project2Desc.value,
      project2Link: form.elements.project2Link.value,
      project2Action: form.elements.project2Action.value,
      project3Title: form.elements.project3Title.value,
      project3Desc: form.elements.project3Desc.value,
      project3Link: form.elements.project3Link.value,
      project3Action: form.elements.project3Action.value,
      profileImage: state.profileImage
    };
    updatePreview(liveState);
  });

  form.elements.profileImageFile.addEventListener('change', async () => {
    const selectedFile = form.elements.profileImageFile.files[0];
    if (!selectedFile) return;

    try {
      const imageData = await readFileAsDataUrl(selectedFile);
      const liveState = {
        ...state,
        profileImage: imageData
      };
      updatePreview(liveState);
    } catch (error) {
      showStatus('The selected image could not be loaded.', true);
    }
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    let profileImageValue = state.profileImage;
    const selectedFile = form.elements.profileImageFile?.files?.[0];

    if (selectedFile) {
      try {
        profileImageValue = await readFileAsDataUrl(selectedFile);
      } catch (error) {
        showStatus('The selected image could not be loaded.', true);
        return;
      }
    }

    const nextState = {
      ...state,
      name: form.elements.name.value,
      title: form.elements.title.value,
      heroText: form.elements.heroText.value,
      messageText: form.elements.messageText.value,
      project1Title: form.elements.project1Title.value,
      project1Desc: form.elements.project1Desc.value,
      project1Link: form.elements.project1Link.value,
      project1Action: form.elements.project1Action.value,
      project2Title: form.elements.project2Title.value,
      project2Desc: form.elements.project2Desc.value,
      project2Link: form.elements.project2Link.value,
      project2Action: form.elements.project2Action.value,
      project3Title: form.elements.project3Title.value,
      project3Desc: form.elements.project3Desc.value,
      project3Link: form.elements.project3Link.value,
      project3Action: form.elements.project3Action.value,
      profileImage: profileImageValue || state.profileImage || defaultState.profileImage
    };

    saveState(nextState);
    applyState(nextState);
    showStatus('Saved successfully.');
  });

  document.getElementById('resetBtn').addEventListener('click', () => {
    saveState(defaultState);
    applyState(defaultState);
    populateForm(defaultState);
    showStatus('Reset to the default content.');
  });

  document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem(authKey);
    window.location.href = 'admin-login.html';
  });
});
