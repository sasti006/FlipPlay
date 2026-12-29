
export function renderNavbar(user) {
    const authLinks = user
        ? `
            ${user.role === 'creator' ? '<a href="#" data-page="creator">Creator Studio</a>' : ''}
            <span class="nav-user">${escapeHtml(user.name)}</span>
            <button class="btn btn-secondary" id="logout-btn">Logout</button>
        `
        : `
            <a href="#" data-page="login">Login</a>
            <a href="#" data-page="register" class="btn">Daftar</a>
        `;

    return `
        <nav class="navbar">
            <a href="#" class="logo" data-page="home">
                <svg class="bts-logo" viewBox="0 0 100 100"
                     xmlns="http://www.w3.org/2000/svg"
                     aria-label="Logo BTS">
                    <path d="M12 12 L43 32 L43 88 L12 98 Z"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="5"
                          stroke-linejoin="round"/>
                    <path d="M88 12 L57 32 L57 88 L88 98 Z"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="5"
                          stroke-linejoin="round"/>
                </svg>
                <span>FLIPPLAY</span>
            </a>

            <div class="nav-links">
                <a href="#" data-page="home">Home</a>
                ${authLinks}
            </div>
        </nav>
    `;
}

function escapeHtml(value = '') {
    return String(value).replace(/[&<>"']/g, (char) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;',
    })[char]);
}
