<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Task extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'title',
        'status',
        'project_id',
    ];

    /**
     * The project that this task belongs to.
     */
    public function project()
    {
        return $this->belongsTo(Project::class);
    }
}
