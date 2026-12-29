export function getErrorMessage(error) {
    const data = error.response?.data;

    if (data?.errors) {
        return Object.values(data.errors).flat().join(' ');
    }

    return data?.message || error.message || 'Terjadi kesalahan. Silakan coba lagi.';
}

export function getFieldErrors(error) {
    return error.response?.data?.errors || {};
}
