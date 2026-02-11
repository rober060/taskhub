import { useState, useEffect } from 'react';
import { router } from '@inertiajs/react';
import TaskItem from '@/Components/TaskItem';
import TaskStats from '@/Components/TaskStats';
import { Head } from '@inertiajs/react';

/**
 * Welcome.jsx - Gestión de Tareas (CRUD con Persistencia)
 * Fase 6 del proyecto TaskHub
 */
export default function Welcome({ tasks = [] }) {
    // Estado para el input de nueva tarea
    const [newTaskTitle, setNewTaskTitle] = useState('');

    // Calcular estadísticas
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.is_completed).length;
    const progressPercentage = totalTasks > 0
        ? Math.round((completedTasks / totalTasks) * 100)
        : 0;

    // CREATE: Añadir nueva tarea
    const handleAddTask = () => {
        if (newTaskTitle.trim().length === 0) return;

        router.post('/tasks', { title: newTaskTitle.trim() }, {
            onSuccess: () => {
                setNewTaskTitle('');
            },
            preserveScroll: true
        });
    };

    // Manejar tecla Enter en el input
    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleAddTask();
        }
    };

    // UPDATE: Marcar/desmarcar tarea como completada
    const handleToggleTask = (taskId, isCompleted) => {
        router.patch(`/tasks/${taskId}`, { is_completed: isCompleted }, {
            preserveScroll: true
        });
    };

    // UPDATE: Modificar título de una tarea
    const handleUpdateTitle = (taskId, newTitle) => {
        router.patch(`/tasks/${taskId}`, { title: newTitle }, {
            preserveScroll: true
        });
    };

    // DELETE: Eliminar una tarea individual
    const handleDeleteTask = (taskId) => {
        if (confirm('¿Estás seguro de que quieres eliminar esta tarea?')) {
            router.delete(`/tasks/${taskId}`, {
                preserveScroll: true
            });
        }
    };

    // DELETE: Limpiar tareas completadas
    const handleClearCompleted = () => {
        if (confirm('¿Quieres eliminar todas las tareas completadas?')) {
            router.delete('/tasks-clear', {
                preserveScroll: true
            });
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 selection:bg-indigo-100 selection:text-indigo-700">
            <Head title="Mis Tareas" />

            <div className="max-w-2xl mx-auto">
                {/* Cabecera Premium */}
                <header className="text-center mb-12">
                    <div className="inline-block p-4 mb-6 bg-white rounded-3xl shadow-xl shadow-indigo-100 transform -rotate-2 border border-slate-100">
                        <div className="w-16 h-16 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center text-white shadow-inner">
                            <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                            </svg>
                        </div>
                    </div>
                    <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 mb-3">
                        Task<span className="text-indigo-600">Hub</span>
                    </h1>
                    <p className="text-slate-500 font-medium text-lg">Tu centro de productividad personal</p>
                </header>

                {/* Estadísticas */}
                <TaskStats
                    total={totalTasks}
                    completed={completedTasks}
                    progress={progressPercentage}
                />

                {/* Formulario de entrada con diseño moderno */}
                <div className="group relative flex gap-3 mb-10 p-2 bg-white rounded-2xl shadow-sm border border-slate-200 transition-all duration-300 focus-within:shadow-xl focus-within:border-indigo-300">
                    <div className="flex-1 flex items-center">
                        <div className="pl-4 text-slate-400">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                            </svg>
                        </div>
                        <input
                            type="text"
                            value={newTaskTitle}
                            onChange={(e) => setNewTaskTitle(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="¿Qué tienes que hacer hoy?"
                            className="w-full px-4 py-4 text-slate-700 bg-transparent border-none focus:ring-0 placeholder:text-slate-400 text-lg font-medium"
                        />
                    </div>
                    <button
                        onClick={handleAddTask}
                        disabled={newTaskTitle.trim().length === 0}
                        className={`px-8 py-4 font-bold rounded-xl transition-all duration-300 flex items-center gap-2
                            ${newTaskTitle.trim().length === 0
                                ? 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none'
                                : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-100 hover:shadow-indigo-200 hover:-translate-y-0.5 active:translate-y-0'
                            }`}
                    >
                        <span>Añadir</span>
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                    </button>
                </div>

                {/* Lista de tareas */}
                <div className="space-y-4 mb-10">
                    {tasks.length === 0 ? (
                        <div className="text-center py-20 bg-white/50 backdrop-blur-sm rounded-3xl border-2 border-dashed border-slate-200 overflow-hidden relative">
                            <div className="absolute inset-0 opacity-5 pointer-events-none">
                                <svg className="w-full h-full" fill="currentColor" viewBox="0 0 100 100">
                                    <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                                        <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
                                    </pattern>
                                    <rect width="100%" height="100%" fill="url(#grid)" />
                                </svg>
                            </div>
                            <div className="relative z-10">
                                <div className="inline-flex items-center justify-center w-24 h-24 bg-slate-100 rounded-full mb-6">
                                    <svg className="w-12 h-12 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2" />
                                    </svg>
                                </div>
                                <p className="text-slate-900 text-xl font-bold mb-2">Lista vacía</p>
                                <p className="text-slate-500 font-medium">Libera espacio en tu mente, añade una tarea.</p>
                            </div>
                        </div>
                    ) : (
                        <ul className="grid gap-3 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            {tasks.map(task => (
                                <TaskItem
                                    key={task.id}
                                    task={task}
                                    onToggle={handleToggleTask}
                                    onUpdateTitle={handleUpdateTitle}
                                    onDelete={handleDeleteTask}
                                />
                            ))}
                        </ul>
                    )}
                </div>

                {/* Pie de página con acciones globales */}
                {tasks.length > 0 && (
                    <footer className="flex items-center justify-between p-6 bg-white rounded-2xl border border-slate-200 shadow-sm animate-in fade-in slide-in-from-bottom-2 duration-700">
                        <div className="flex items-center gap-2 text-slate-500">
                            <span className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse"></span>
                            <p className="text-sm font-semibold tracking-wide uppercase">
                                {totalTasks - completedTasks} tareas pendientes
                            </p>
                        </div>

                        <button
                            onClick={handleClearCompleted}
                            disabled={completedTasks === 0}
                            className={`group px-5 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 flex items-center gap-2
                                ${completedTasks === 0
                                    ? 'text-slate-300 cursor-not-allowed'
                                    : 'bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white border border-rose-100 hover:border-rose-600 hover:shadow-lg hover:shadow-rose-100 active:scale-95'
                                }`}
                        >
                            <svg className="w-4 h-4 group-hover:rotate-12 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                            <span>Limpiar completadas</span>
                        </button>
                    </footer>
                )}
            </div>
        </div>
    );
}