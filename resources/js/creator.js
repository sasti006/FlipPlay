export function renderCreator() {
    return `
        <section class="section">
            <div class="creator-panel">
                <h2>Creator Studio</h2>
                <p style="color:#aaa">Tambahkan film atau serial baru ke koleksi FlipPlay.</p>

                <div id="creator-message"></div>

                <form id="creator-form">
                    <div class="form-group">
                        <label>Judul Media</label>
                        <input class="form-control" name="title" type="text" maxlength="255" required>
                        <small class="form-error" data-error="title"></small>
                    </div>

                    <div class="form-group">
                        <label>Jenis Media</label>
                        <select class="form-control" name="type" required>
                            <option value="">Pilih jenis media</option>
                            <option value="Film">Film</option>
                            <option value="Series">Series</option>
                            <option value="Dokumenter">Dokumenter</option>
                            <option value="Anime">Anime</option>
                        </select>
                        <small class="form-error" data-error="type"></small>
                    </div>

                    <div class="form-group">
                        <label>Genre</label>
                        <input class="form-control" name="genre" type="text" maxlength="100" required>
                        <small class="form-error" data-error="genre"></small>
                    </div>

                    <div class="form-group">
                        <label>Tahun Rilis</label>
                        <input class="form-control" name="release_year" type="number" min="1900" max="2031" required>
                        <small class="form-error" data-error="release_year"></small>
                    </div>

                    <div class="form-group">
                        <label>Deskripsi</label>
                        <textarea class="form-control" name="description"></textarea>
                        <small class="form-error" data-error="description"></small>
                    </div>

                    <div class="form-group">
                        <label>Upload Cover / Gambar</label>
                        <input class="form-control" name="file_path" type="file" accept="image/jpeg,image/png,image/webp">
                        <p class="file-note">Format JPG, PNG, atau WEBP. Maksimal 10 MB.</p>
                        <small class="form-error" data-error="file_path"></small>
                    </div>

                    <button class="btn" type="submit" id="creator-submit">Publikasikan Media</button>
                </form>
            </div>
        </section>
    `;
}
