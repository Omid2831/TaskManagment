<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Project;
use Illuminate\Http\Request;

class ProjectController extends Controller
{
    // GET /api/users/{user}/projects
    public function index(User $user)
    {
        return response()->json($user->projects()->with('tasks')->get());
    }

    // POST /api/users/{user}/projects
    public function store(Request $request, User $user)
    {
        $project = $user->projects()->create([
            'title' => $request->title
        ]);

        return response()->json($project, 201);
    }

    // Optional: Show a single project
    public function show(Project $project)
    {
        return response()->json($project->load('tasks'));
    }

    // PATCH /api/projects/{project}
    public function update(Request $request, Project $project)
    {
        $project->update($request->only('title'));
        return response()->json($project);
    }

    // DELETE /api/projects/{project}
    public function destroy(Project $project)
    {
        $project->delete();
        return response()->json(['message' => 'Project deleted']);
    }
}
