import './bootstrap';

import { login, register, logout, getToken } from './auth';
import { getMe } from './session';
import {
    getMedia,
    createMedia,
    updateMedia,
    deleteMedia
} from './media';
import { getErrorMessage, getFieldErrors } from './errors';

import { renderNavbar } from './navbar';
import { renderHome, renderEditMedia } from './home';
import { renderLogin, renderRegister } from './auth-pages';
import { renderCreator } from './creator';

const app = document.getElementById('app');

let currentUser = null;
let currentPage = 'home';
let mediaList = [];
let mediaLoading = false;

let pageNotice = '';
let pageNoticeType = 'success';

function renderPage(page) {
    if (
        (page === 'creator' || page === 'edit') &&
        currentUser?.role !== 'creator'
    ) {
        page = 'home';
        pageNotice = 'Akses ditolak. Halaman ini khusus untuk creator.';
        pageNoticeType = 'error';
    }

    currentPage = page;

    let content = '';

    if (page === 'home') {
        content = renderHome(mediaList);
    } else if (page === 'login') {
        content = renderLogin();
    } else if (page === 'register') {
        content = renderRegister();
    } else if (page === 'creator') {
        content = renderCreator();
    }

    renderLayout(content);

    if (pageNotice) {
        const notice = document.createElement('div');
        notice.className = `alert alert-${pageNoticeType}`;
        notice.textContent = pageNotice;

        app.querySelector('main')?.prepend(notice);
        pageNotice = '';
    }

    if (page === 'home') {
        loadMedia();
    }
}

function renderLayout(content) {
    app.innerHTML = `
        ${renderNavbar(currentUser)}
        <main>${content}</main>
        <footer class="footer">
            © ${new Date().getFullYear()} FlipPlay. All rights reserved.
        </footer>
    `;
}

function clearFieldErrors(form) {
    form.querySelectorAll('.form-error').forEach((element) => {
        element.textContent = '';
    });
}

function showFieldErrors(form, errors) {
    clearFieldErrors(form);

    Object.entries(errors || {}).forEach(([field, messages]) => {
        const errorElement = form.querySelector(
            `[data-error="${field}"]`
        );

        if (errorElement) {
            errorElement.textContent = messages.join(' ');
        }
    });
}

function showFormMessage(elementId, message, type = 'error') {
    const element = document.getElementById(elementId);

    if (!element) return;

    element.textContent = message;
    element.className = `alert alert-${type}`;
}

function setButtonLoading(
    button,
    loading,
    loadingText = 'Memproses...'
) {
    if (!button) return;

    if (loading) {
        button.dataset.originalText = button.textContent;
        button.textContent = loadingText;
        button.disabled = true;
    } else {
        button.textContent = button.dataset.originalText || 'Kirim';
        button.disabled = false;
    }
}

// LOGIN
async function handleLogin(form) {
    const button = form.querySelector('#login-submit');

    clearFieldErrors(form);
    setButtonLoading(button, true, 'Sedang login...');

    try {
        const formData = new FormData(form);

        await login({
            email: formData.get('email'),
            password: formData.get('password'),
        });

        currentUser = await getMe();

        pageNotice = `Selamat datang, ${currentUser.name}!`;
        pageNoticeType = 'success';

        renderPage('home');
    } catch (error) {
        showFormMessage('auth-message', getErrorMessage(error));
        showFieldErrors(form, getFieldErrors(error));
    } finally {
        setButtonLoading(button, false);
    }
}

// REGISTER
async function handleRegister(form) {
    const button = form.querySelector('#register-submit');

    clearFieldErrors(form);
    setButtonLoading(button, true, 'Mendaftarkan...');

    try {
        const formData = new FormData(form);

        await register({
            name: formData.get('name'),
            email: formData.get('email'),
            password: formData.get('password'),
            password_confirmation: formData.get(
                'password_confirmation'
            ),
        });

        pageNotice = 'Registrasi berhasil! Silakan login menggunakan akun baru.';
        pageNoticeType = 'success';

        renderPage('login');
    } catch (error) {
        showFormMessage('auth-message', getErrorMessage(error));
        showFieldErrors(form, getFieldErrors(error));
    } finally {
        setButtonLoading(button, false);
    }
}

// CREATE MEDIA
async function handleCreateMedia(form) {
    const button = form.querySelector('#creator-submit');

    clearFieldErrors(form);
    setButtonLoading(button, true, 'Mengunggah...');

    try {
        const formData = new FormData(form);
        const file = formData.get('file_path');

        await createMedia({
            title: formData.get('title'),
            type: formData.get('type'),
            genre: formData.get('genre'),
            release_year: formData.get('release_year'),
            description: formData.get('description'),
            file_path: file?.size > 0 ? file : null,
        });

        pageNotice = 'Media berhasil dipublikasikan!';
        pageNoticeType = 'success';

        renderPage('home');
    } catch (error) {
        showFormMessage('creator-message', getErrorMessage(error));
        showFieldErrors(form, getFieldErrors(error));
    } finally {
        setButtonLoading(button, false);
    }
}

// MEMBUKA FORM EDIT MEDIA
function openEditMedia(id) {
    if (currentUser?.role !== 'creator') {
        pageNotice = 'Akses ditolak. Hanya creator yang dapat mengedit media.';
        pageNoticeType = 'error';
        renderPage('home');
        return;
    }

    const media = mediaList.find(
        (item) => String(item.id) === String(id)
    );

    if (!media) {
        pageNotice = 'Data media tidak ditemukan.';
        pageNoticeType = 'error';
        renderPage('home');
        return;
    }

    currentPage = 'edit';

    renderLayout(renderEditMedia(media));
}

// UPDATE MEDIA
async function handleEditMedia(form) {
    if (currentUser?.role !== 'creator') {
        pageNotice = 'Akses ditolak. Hanya creator yang dapat mengedit media.';
        pageNoticeType = 'error';
        renderPage('home');
        return;
    }

    const button = form.querySelector('#edit-media-submit');

    clearFieldErrors(form);
    setButtonLoading(button, true, 'Menyimpan...');

    try {
        const formData = new FormData(form);
        const file = formData.get('file_path');

        const id = form.dataset.mediaId;

        await updateMedia(id, {
            title: formData.get('title'),
            type: formData.get('type'),
            genre: formData.get('genre'),
            release_year: formData.get('release_year'),
            description: formData.get('description'),
            file_path: file?.size > 0 ? file : null,
        });

        pageNotice = 'Media berhasil diperbarui!';
        pageNoticeType = 'success';

        renderPage('home');
    } catch (error) {
        showFormMessage(
            'edit-media-message',
            getErrorMessage(error)
        );

        showFieldErrors(form, getFieldErrors(error));
    } finally {
        setButtonLoading(button, false);
    }
}

// DELETE MEDIA
async function handleDeleteMedia(id, title) {
    if (currentUser?.role !== 'creator') {
        pageNotice = 'Akses ditolak. Hanya creator yang dapat menghapus media.';
        pageNoticeType = 'error';
        renderPage('home');
        return;
    }

    const confirmed = window.confirm(
        `Apakah kamu yakin ingin menghapus media "${title}"?`
    );

    if (!confirmed) return;

    try {
        await deleteMedia(id);

        pageNotice = `Media "${title}" berhasil dihapus.`;
        pageNoticeType = 'success';

        await loadMedia();
    } catch (error) {
        pageNotice = getErrorMessage(error);
        pageNoticeType = 'error';

        renderPage('home');
    }
}

// EVENT CLICK
app.addEventListener('click', async (event) => {
    const logoutButton = event.target.closest('#logout-btn');

    if (logoutButton) {
        logoutButton.disabled = true;
        logoutButton.textContent = 'Keluar...';

        try {
            await logout();
            currentUser = null;

            pageNotice = 'Kamu berhasil logout.';
            pageNoticeType = 'success';

            renderPage('home');
        } catch (error) {
            currentUser = null;
            pageNotice = 'Sesi lokal telah dihapus. Silakan login kembali.';
            pageNoticeType = 'success';

            renderPage('home');
        }

        return;
    }

    // Tombol EDIT
    const editButton = event.target.closest('[data-edit-media]');

    if (editButton) {
        openEditMedia(editButton.dataset.editMedia);
        return;
    }

    // Tombol DELETE
    const deleteButton = event.target.closest('[data-delete-media]');

    if (deleteButton) {
        const id = deleteButton.dataset.deleteMedia;
        const title = deleteButton.dataset.mediaTitle || 'Media ini';

        deleteButton.disabled = true;
        deleteButton.textContent = 'Menghapus...';

        await handleDeleteMedia(id, title);
        return;
    }

    // Navigasi halaman
    const navigation = event.target.closest('[data-page]');

    if (navigation) {
        event.preventDefault();
        renderPage(navigation.dataset.page);
    }
});

// EVENT SUBMIT
app.addEventListener('submit', async (event) => {
    const form = event.target;

    if (form.id === 'login-form') {
        event.preventDefault();
        await handleLogin(form);
    }

    if (form.id === 'register-form') {
        event.preventDefault();
        await handleRegister(form);
    }

    if (form.id === 'creator-form') {
        event.preventDefault();

        if (currentUser?.role !== 'creator') {
            pageNotice = 'Akses ditolak. Hanya creator yang dapat menambahkan media.';
            pageNoticeType = 'error';
            renderPage('home');
            return;
        }

        await handleCreateMedia(form);
    }

    // FORM EDIT MEDIA
    if (form.id === 'edit-media-form') {
        event.preventDefault();
        await handleEditMedia(form);
    }
});

// INISIALISASI
async function init() {
    if (getToken()) {
        try {
            currentUser = await getMe();
        } catch (error) {
            await logout();
            currentUser = null;
        }
    }

    renderPage('home');
}

// LOAD MEDIA
async function loadMedia() {
    mediaLoading = true;

    const container = document.getElementById('media-container');

    if (!container) {
        mediaLoading = false;
        return;
    }

    container.innerHTML = '<div class="spinner">Memuat koleksi media...</div>';

    try {
        const response = await getMedia();

        if (Array.isArray(response)) {
            mediaList = response;
        } else if (Array.isArray(response.data)) {
            mediaList = response.data;
        } else {
            mediaList = [];
        }

        container.innerHTML = mediaList.length
            ? `<div class="media-grid">${mediaList.map((media) => {
                const image = media.file_url
                    ? `<img class="media-poster" src="${escapeAttribute(media.file_url)}" alt="${escapeAttribute(media.title || 'Media')}" loading="lazy">`
                    : '<div class="poster-placeholder">?</div>';

                const actionButtons = currentUser?.role === 'creator'
                    ? `
                        <div class="media-actions">
                            <button
                                type="button"
                                class="btn"
                                data-edit-media="${escapeAttribute(media.id)}"
                            >
                                Edit
                            </button>

                            <button
                                type="button"
                                class="btn btn-danger"
                                data-delete-media="${escapeAttribute(media.id)}"
                                data-media-title="${escapeAttribute(media.title || 'Media ini')}"
                            >
                                Hapus
                            </button>
                        </div>
                    `
                    : '';

                return `
                    <article class="media-card">
                        ${image}

                        <div class="media-info">
                            <h3>${escapeHtml(media.title || 'Tanpa Judul')}</h3>

                            <p>
                                ${escapeHtml(media.type || 'Media')}
                                ·
                                ${escapeHtml(media.genre || 'Umum')}
                            </p>

                            <p>${escapeHtml(media.release_year || '-')}</p>

                            ${actionButtons}
                        </div>
                    </article>
                `;
            }).join('')}</div>`
            : '<div class="empty-state">Belum ada media tersedia.</div>';

    } catch (error) {
        const message = document.createElement('div');
        message.className = 'alert alert-error';
        message.textContent = getErrorMessage(error);

        container.replaceChildren(message);
    } finally {
        mediaLoading = false;
    }
}

// ESCAPE HTML
function escapeHtml(value = '') {
    return String(value).replace(/[&<>"']/g, (char) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;',
    })[char]);
}

function escapeAttribute(value = '') {
    return escapeHtml(value);
}

init();
