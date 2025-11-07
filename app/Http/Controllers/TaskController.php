<?php

namespace App\Http\Controllers;

use App\Models\Task;
use App\Models\Project;
use Illuminate\Http\Request;

class TaskController extends Controller
{
    // GET /api/projects/{project}/tasks
    public function index(Project $project)
    {
        return response()->json($project->tasks);
    }

    // POST /api/projects/{project}/tasks
    public function store(Request $request, Project $project)
    {
        $task = $project->tasks()->create([
            'title' => $request->title,
            'status' => 'pending'
        ]);

        return response()->json($task, 201);
    }

    // PATCH /api/tasks/{task}
    public function update(Request $request, Task $task)
    {
        $task->update([
            'status' => $request->status,
            'title' => $request->title ?? $task->title
        ]);

        return response()->json($task);
    }

    // DELETE /api/tasks/{task}
    public function destroy(Task $task)
    {
        $task->delete();
        return response()->json(['message' => 'Task deleted']);
    }
}
