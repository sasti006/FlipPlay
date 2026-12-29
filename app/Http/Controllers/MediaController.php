<?php

namespace App\Http\Controllers;

use App\Models\Media;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use App\Http\Requests\StoreMediaRequest;
use App\Http\Requests\UpdateMediaRequest;
use App\Http\Resources\MediaResource;

class MediaController extends Controller
{
    /**
     * Menampilkan semua media.
     */
    public function index(Request $request)
    {
        $query = Media::with('users');

        if ($request->has('search')) {
            $query->where(
                'title',
                'like',
                '%' . $request->search . '%'
            );
        }

        $media = $query->latest()->get();

        return MediaResource::collection($media);
    }

    /**
     * Menampilkan detail media.
     */
    public function show(Media $medium)
    {
        $medium->load('users');

        return new MediaResource($medium);
    }

    /**
     * Menambahkan media baru.
     */
    public function store(StoreMediaRequest $request)
    {
        $validated = $request->validated();

        // Upload gambar ke storage/app/public/media
        if ($request->hasFile('file_path')) {
            $validated['file_path'] = $request->file('file_path')
                ->store('media', 'public');
        }

        $media = Media::create($validated);

        return (new MediaResource($media))
            ->response()
            ->setStatusCode(201);
    }

    /**
     * Memperbarui media.
     */
    public function update(
        UpdateMediaRequest $request,
        Media $medium
    ) {
        $validated = $request->validated();

        // Jika ada gambar baru, simpan dan ganti gambar lama
        if ($request->hasFile('file_path')) {
            $newPath = $request->file('file_path')
                ->store('media', 'public');

            // Hapus gambar lama jika tersedia
            if ($medium->file_path) {
                Storage::disk('public')->delete(
                    $medium->file_path
                );
            }

            $validated['file_path'] = $newPath;
        }

        $medium->update($validated);

        return new MediaResource($medium);
    }

    /**
     * Menghapus media beserta gambarnya.
     */
    public function destroy(Media $medium)
    {
        // Hapus gambar dari storage jika tersedia
        if ($medium->file_path) {
            Storage::disk('public')->delete(
                $medium->file_path
            );
        }

        // Hapus data media dari database
        $medium->delete();

        return response()->json([
            'success' => true,
            'message' => 'Media berhasil dihapus.'
        ]);
    }
}
