import { useEffect, useState } from "react";
import axios from "axios";

function Projects({ userId }) {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch projects when component mounts
    useEffect(() => {
        setLoading(true);
        axios.get(`http://localhost:8000/api/users/${userId}/projects`)
            .then(res => {
                setProjects(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setError('Failed to load projects');
                setLoading(false);
            });
    }, [userId]);

    // Function to update task status
    const updateTaskStatus = async (taskId, newStatus) => {
        try {
            const res = await axios.patch(`http://localhost:8000/api/tasks/${taskId}`, { status: newStatus });
            console.log("Updated task:", res.data);

            // Refresh projects/tasks
            const updatedProjects = await axios.get(`http://localhost:8000/api/users/${userId}/projects`);
            setProjects(updatedProjects.data);
        } catch (err) {
            console.error(err);
        }
    };

    // Get status badge styling
    const getStatusBadge = (status) => {
        const baseClasses = "px-3 py-1 rounded-full text-xs font-medium";
        switch (status) {
            case 'done':
                return `${baseClasses} bg-green-100 text-green-800`;
            case 'in_progress':
                return `${baseClasses} bg-blue-100 text-blue-800`;
            default:
                return `${baseClasses} bg-gray-100 text-gray-800`;
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                    <div className="flex">
                        <div className="flex-shrink-0">
                            <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div className="ml-3">
                            <h3 className="text-sm font-medium text-red-800">{error}</h3>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">My Projects</h1>
                    <p className="mt-2 text-gray-600">Manage your projects and track task progress</p>
                </div>

                {projects.length === 0 ? (
                    <div className="text-center py-12">
                        <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                        <h3 className="mt-2 text-sm font-medium text-gray-900">No projects</h3>
                        <p className="mt-1 text-sm text-gray-500">Get started by creating a new project.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {projects.map(project => (
                            <div key={project.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                                {/* Project Header */}
                                <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                                    <h2 className="text-xl font-semibold text-gray-900">{project.title}</h2>
                                    <div className="mt-2 flex items-center justify-between">
                                        <span className="text-sm text-gray-500">
                                            {project.tasks?.length || 0} tasks
                                        </span>
                                        <div className="flex space-x-2">
                                            <span className="text-xs text-gray-500">
                                                {project.tasks?.filter(task => task.status === 'done').length || 0} completed
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Tasks List */}
                                <div className="px-6 py-4">
                                    {project.tasks && project.tasks.length > 0 ? (
                                        <div className="space-y-3">
                                            {project.tasks.map(task => (
                                                <div key={task.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                                    <div className="flex items-center space-x-3">
                                                        <div className="flex-shrink-0">
                                                            {task.status === 'done' ? (
                                                                <svg className="h-5 w-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                                </svg>
                                                            ) : (
                                                                <div className="h-5 w-5 rounded-full border-2 border-gray-300"></div>
                                                            )}
                                                        </div>
                                                        <div>
                                                            <h3 className={`text-sm font-medium ${task.status === 'done' ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                                                                {task.title}
                                                            </h3>
                                                            <span className={getStatusBadge(task.status)}>
                                                                {task.status.replace('_', ' ')}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    <div className="flex space-x-2">
                                                        {task.status !== 'in_progress' && (
                                                            <button
                                                                onClick={() => updateTaskStatus(task.id, "in_progress")}
                                                                className="px-3 py-1 text-xs font-medium text-blue-700 bg-blue-100 rounded-md hover:bg-blue-200 transition-colors"
                                                            >
                                                                Start
                                                            </button>
                                                        )}
                                                        {task.status !== 'done' && (
                                                            <button
                                                                onClick={() => updateTaskStatus(task.id, "done")}
                                                                className="px-3 py-1 text-xs font-medium text-green-700 bg-green-100 rounded-md hover:bg-green-200 transition-colors"
                                                            >
                                                                Complete
                                                            </button>
                                                        )}
                                                        {task.status !== 'pending' && (
                                                            <button
                                                                onClick={() => updateTaskStatus(task.id, "pending")}
                                                                className="px-3 py-1 text-xs font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
                                                            >
                                                                Reset
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-sm text-gray-500 text-center py-4">No tasks in this project</p>
                                    )}
                                </div>

                                {/* Project Progress Bar */}
                                {project.tasks && project.tasks.length > 0 && (
                                    <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
                                        <div className="flex justify-between text-sm text-gray-600 mb-1">
                                            <span>Progress</span>
                                            <span>{Math.round((project.tasks.filter(task => task.status === 'done').length / project.tasks.length) * 100)}%</span>
                                        </div>
                                        <div className="w-full bg-gray-200 rounded-full h-2">
                                            <div
                                                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                                style={{ width: `${(project.tasks.filter(task => task.status === 'done').length / project.tasks.length) * 100}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Projects;
