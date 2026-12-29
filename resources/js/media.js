import api from './api';

// Mengambil semua media
export async function getMedia() {
    const response = await api.get('/media');
    return response.data;
}

// Menambahkan media baru beserta gambar
export async function createMedia(data) {
    const formData = new FormData();

    formData.append('title', data.title);
    formData.append('type', data.type);
    formData.append('genre', data.genre);
    formData.append('release_year', data.release_year);

    if (data.description) {
        formData.append('description', data.description);
    }

    if (data.file_path) {
        formData.append('file_path', data.file_path);
    }

    const response = await api.post('/media', formData);

    return response.data;
}

// Memperbarui media beserta gambar jika dipilih
export async function updateMedia(id, data) {
    const formData = new FormData();

    formData.append('_method', 'PUT');
    formData.append('title', data.title);
    formData.append('type', data.type);
    formData.append('genre', data.genre);
    formData.append('release_year', data.release_year);
    formData.append('description', data.description || '');

    if (data.file_path) {
        formData.append('file_path', data.file_path);
    }

    const response = await api.post(`/media/${id}`, formData);

    return response.data;
}

// Menghapus media berdasarkan ID
export async function deleteMedia(id) {
    const response = await api.delete(`/media/${id}`);
    return response.data;
}
