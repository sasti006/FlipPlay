<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class MediaResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'type' => $this->type,
            'genre' => $this->genre,
            'release_year' => $this->release_year,
            'description' => $this->description,

            'file_url' => $this->file_path
                 ? url(Storage::url($this->file_path))
                 : null,

            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,

            'users' => UserResource::collection(
                $this->whenLoaded('users')
            ),
        ];
    }
}
