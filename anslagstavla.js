const STORAGE_KEY = 'hieno-anslagstavla';
const form = document.querySelector('#anslagsform');
const postList = document.querySelector('#anslag');
const statusMessage = document.querySelector('#status');
const submitButton = document.querySelector('#skicka');

let posts = [];

function isPost(value) {
    return value !== null
        && typeof value === 'object'
        && typeof value.name === 'string'
        && typeof value.title === 'string'
        && typeof value.message === 'string'
        && typeof value.createdAt === 'string'
        && !Number.isNaN(Date.parse(value.createdAt));
}

function setStorageError(message) {
    statusMessage.textContent = message;
    submitButton.disabled = true;
}

function renderPosts() {
    postList.replaceChildren();

    if (posts.length === 0) {
        const emptyMessage = document.createElement('p');
        emptyMessage.className = 'tomt';
        emptyMessage.textContent = 'Det finns inga anslag ännu. Bli först med att skriva ett!';
        postList.append(emptyMessage);
        return;
    }

    [...posts].reverse().forEach((post) => {
        const card = document.createElement('article');
        card.className = 'anslag-kort';

        const title = document.createElement('h3');
        title.textContent = post.title;

        const message = document.createElement('p');
        message.textContent = post.message;

        const meta = document.createElement('small');
        meta.className = 'anslag-meta';
        const date = new Intl.DateTimeFormat('sv-SE', {
            dateStyle: 'medium',
            timeStyle: 'short',
        }).format(new Date(post.createdAt));
        meta.textContent = `${post.name} · ${date}`;

        card.append(title, message, meta);
        postList.append(card);
    });
}

try {
    const savedPosts = localStorage.getItem(STORAGE_KEY);
    if (savedPosts !== null) {
        const parsedPosts = JSON.parse(savedPosts);
        if (!Array.isArray(parsedPosts) || !parsedPosts.every(isPost)) {
            throw new Error('Sparade anslag har ett ogiltigt format.');
        }
        posts = parsedPosts;
    }
    renderPosts();
} catch (error) {
    renderPosts();
    setStorageError(`Kunde inte läsa sparade anslag. Inga ändringar har gjorts. ${error.message}`);
}

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const post = {
        name: formData.get('namn').trim() || 'Anonym',
        title: formData.get('rubrik').trim(),
        message: formData.get('meddelande').trim(),
        createdAt: new Date().toISOString(),
    };

    if (!post.title || !post.message) {
        statusMessage.textContent = 'Fyll i både rubrik och meddelande.';
        return;
    }

    const updatedPosts = [...posts, post];
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPosts));
    } catch (error) {
        statusMessage.textContent = `Anslaget kunde inte sparas. Försök igen. ${error.message}`;
        return;
    }

    posts = updatedPosts;
    renderPosts();
    form.reset();
    statusMessage.textContent = 'Anslaget är sparat.';
});
