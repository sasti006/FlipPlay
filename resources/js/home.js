function escapeHtml(value = '') {
    return String(value).replace(/[&<>"']/g, (char) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;',
    })[char]);
}

export function renderMediaCard(media, isCreator = false) {
    const image = media.file_url
        ? `<img class="media-poster" src="${escapeHtml(media.file_url)}" alt="${escapeHtml(media.title)}" loading="lazy">`
        : `<div class="poster-placeholder">?</div>`;

    const actions = isCreator
        ? `
            <div class="media-actions">
                <button
                    type="button"
                    class="btn"
                    data-edit-media="${escapeHtml(media.id)}"
                >
                    Edit
                </button>
                <button
                    type="button"
                    class="btn btn-danger"
                    data-delete-media="${escapeHtml(media.id)}"
                    data-media-title="${escapeHtml(media.title || 'Media ini')}"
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
                <p>${escapeHtml(media.type || 'Media')} · ${escapeHtml(media.genre || 'Umum')}</p>
                <p>${escapeHtml(media.release_year || '-')}</p>
                ${actions}
            </div>
        </article>
    `;
}

export function renderEditMedia(media) {
    return `
        <section class="section">
            <div class="creator-panel">
                <h2>Edit Media</h2>
                <p style="color:#aaa">Perbarui informasi atau ganti gambar cover media.</p>

                <div id="edit-media-message"></div>

                <form id="edit-media-form" data-media-id="${escapeHtml(media.id)}">
                    <div class="form-group">
                        <label>Judul Media</label>
                        <input class="form-control" name="title" type="text"
                            maxlength="255" required value="${escapeHtml(media.title || '')}">
                        <small class="form-error" data-error="title"></small>
                    </div>

                    <div class="form-group">
                        <label>Jenis Media</label>
                        <select class="form-control" name="type" required>
                            ${['Film', 'Series', 'Dokumenter', 'Anime'].map(type =>
                                `<option value="${type}" ${media.type === type ? 'selected' : ''}>${type}</option>`
                            ).join('')}
                        </select>
                        <small class="form-error" data-error="type"></small>
                    </div>

                    <div class="form-group">
                        <label>Genre</label>
                        <input class="form-control" name="genre" type="text"
                            maxlength="100" required value="${escapeHtml(media.genre || '')}">
                        <small class="form-error" data-error="genre"></small>
                    </div>

                    <div class="form-group">
                        <label>Tahun Rilis</label>
                        <input class="form-control" name="release_year" type="number"
                            min="1900" max="2031" required value="${escapeHtml(media.release_year || '')}">
                        <small class="form-error" data-error="release_year"></small>
                    </div>

                    <div class="form-group">
                        <label>Deskripsi</label>
                        <textarea class="form-control" name="description">${escapeHtml(media.description || '')}</textarea>
                        <small class="form-error" data-error="description"></small>
                    </div>

                    <div class="form-group">
                        <label>Gambar Cover Saat Ini</label>
                        ${media.file_url
                            ? `<img src="${escapeHtml(media.file_url)}" alt="Cover saat ini" style="width:130px;border-radius:10px;display:block;margin:10px 0;">`
                            : '<p>Belum ada gambar.</p>'}
                        <label>Ganti Gambar (Opsional)</label>
                        <input class="form-control" name="file_path" type="file"
                            accept="image/jpeg,image/png,image/webp">
                        <p class="file-note">Kosongkan jika tidak ingin mengganti gambar. Maksimal 10 MB.</p>
                        <small class="form-error" data-error="file_path"></small>
                    </div>

                    <button class="btn" type="submit" id="edit-media-submit">Simpan Perubahan</button>
                    <button class="btn btn-danger" type="button" data-page="home">Batal</button>
                </form>
            </div>
        </section>
    `;
}

export function renderHome(media = []) {
    return `
        <section class="hero">
            <div class="hero-content">
                <p>SELAMAT DATANG DI FLIPPLAY</p>
                <h1>Temukan Cerita Favoritmu.</h1>
                <p>Nikmati koleksi film dan serial pilihan dalam satu tempat.</p>
            </div>
        </section>

        <section class="section">
            <h2 class="section-title">Jelajahi Koleksi</h2>
            <div id="media-container">
                ${media.length
                    ? `<div class="media-grid">${media.map(media => renderMediaCard(media)).join('')}</div>`
                    : '<div class="empty-state">Belum ada media tersedia.</div>'
                }
            </div>
        </section>
    `;
}
