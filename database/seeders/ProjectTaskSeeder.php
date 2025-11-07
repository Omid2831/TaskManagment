<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Project;
use App\Models\Task;

class ProjectTaskSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create or get user with ID 1
        $user = User::firstOrCreate(
            ['id' => 1],
            [
                'name' => 'Test User',
                'email' => 'test@example.com',
                'password' => bcrypt('password'),
            ]
        );

        // Create projects
        $project1 = $user->projects()->create(['title' => 'Website Redesign']);
        $project2 = $user->projects()->create(['title' => 'Mobile App Development']);

        // Create tasks for project 1
        $project1->tasks()->create(['title' => 'Design mockups', 'status' => 'done']);
        $project1->tasks()->create(['title' => 'Frontend development', 'status' => 'in_progress']);
        $project1->tasks()->create(['title' => 'Backend API', 'status' => 'pending']);

        // Create tasks for project 2
        $project2->tasks()->create(['title' => 'Setup React Native', 'status' => 'done']);
        $project2->tasks()->create(['title' => 'Login screen', 'status' => 'in_progress']);
        $project2->tasks()->create(['title' => 'API integration', 'status' => 'pending']);

      

    }
} 
