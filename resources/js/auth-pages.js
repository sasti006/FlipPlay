export function renderLogin() {
    return `
        <section class="auth-wrapper">
            <div class="auth-card">
                <h2>Selamat Datang</h2>
                <p style="color:#aaa">Login ke akun FlipPlay kamu.</p>
                <div id="auth-message"></div>

                <form id="login-form">
                    <div class="form-group">
                        <label>Email</label>
                        <input class="form-control" type="email" name="email" required>
                        <small class="form-error" data-error="email"></small>
                    </div>

                    <div class="form-group">
                        <label>Password</label>
                        <input class="form-control" type="password" name="password" required>
                        <small class="form-error" data-error="password"></small>
                    </div>

                    <button class="btn" type="submit" id="login-submit">Login</button>
                </form>

                <p>Belum punya akun? <a href="#" data-page="register">Daftar sekarang</a></p>
            </div>
        </section>
    `;
}

export function renderRegister() {
    return `
        <section class="auth-wrapper">
            <div class="auth-card">
                <h2>Buat Akun</h2>
                <p style="color:#aaa">Daftar dan mulai jelajahi FlipPlay.</p>
                <div id="auth-message"></div>

                <form id="register-form">
                    <div class="form-group">
                        <label>Nama</label>
                        <input class="form-control" type="text" name="name" required>
                        <small class="form-error" data-error="name"></small>
                    </div>

                    <div class="form-group">
                        <label>Email</label>
                        <input class="form-control" type="email" name="email" required>
                        <small class="form-error" data-error="email"></small>
                    </div>

                    <div class="form-group">
                        <label>Password (minimal 8 karakter)</label>
                        <input class="form-control" type="password" name="password" minlength="8" required>
                        <small class="form-error" data-error="password"></small>
                    </div>

                    <div class="form-group">
                        <label>Konfirmasi Password</label>
                        <input class="form-control" type="password" name="password_confirmation" required>
                    </div>

                    <button class="btn" type="submit" id="register-submit">Daftar</button>
                </form>

                <p>Sudah punya akun? <a href="#" data-page="login">Login</a></p>
            </div>
        </section>
    `;
}
