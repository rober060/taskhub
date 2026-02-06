import { useState } from 'react';
import TaskItem from '@/Components/TaskItem';
import TaskStats from '@/Components/TaskStats';

/**
 * Welcome.jsx - CRUD de Lista de Tareas
 * Fase 5 del proyecto TaskHub
 */
export default function Welcome() {
    // Estado para la lista de tareas
    const [tasks, setTasks] = useState([]);

    // Estado para el input de nueva tarea
    const [newTaskTitle, setNewTaskTitle] = useState('');

    // Calcular estadísticas
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.completed).length;
    const progressPercentage = totalTasks > 0
        ? Math.round((completedTasks / totalTasks) * 100)
        : 0;

    // CREATE: Añadir nueva tarea
    const handleAddTask = () => {
        if (newTaskTitle.trim().length === 0) return;

        const newTask = {
            id: Date.now(), // ID único basado en timestamp
            title: newTaskTitle.trim(),
            completed: false
        };

        setTasks([...tasks, newTask]);
        setNewTaskTitle(''); // Limpiar input
    };

    // Manejar tecla Enter en el input
    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleAddTask();
        }
    };

    // UPDATE: Marcar/desmarcar tarea como completada
    const handleToggleTask = (taskId) => {
        setTasks(tasks.map(task =>
            task.id === taskId
                ? { ...task, completed: !task.completed }
                : task
        ));
    };

    // UPDATE: Modificar título de una tarea
    const handleUpdateTitle = (taskId, newTitle) => {
        setTasks(tasks.map(task =>
            task.id === taskId
                ? { ...task, title: newTitle }
                : task
        ));
    };

    // DELETE: Limpiar tareas completadas
    const handleClearCompleted = () => {
        setTasks(tasks.filter(task => !task.completed));
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 py-12 px-4">
            <div className="max-w-2xl mx-auto">
                {/* Título principal con icono */}
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center gap-4 mb-4">
                        <div className="p-4 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-lg shadow-indigo-200 transform -rotate-3">
                            <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                            </svg>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                            Lista de Tareas Pendientes
                        </h1>
                    </div>
                    <p className="text-slate-500 font-medium">Organiza tu día de manera eficiente</p>
                </div>

                {/* Estadísticas */}
                <TaskStats
                    total={totalTasks}
                    completed={completedTasks}
                    progress={progressPercentage}
                />

                {/* Formulario para añadir tarea */}
                <div className="flex gap-3 mb-8">
                    <div className="flex-1 relative">
                        <input
                            type="text"
                            value={newTaskTitle}
                            onChange={(e) => setNewTaskTitle(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Añadir nueva tarea"
                            className="w-full px-5 py-4 text-slate-700 bg-white border-2 border-slate-200 rounded-xl shadow-sm placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all duration-300"
                        />
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                            </svg>
                        </div>
                    </div>
                    <button
                        onClick={handleAddTask}
                        disabled={newTaskTitle.trim().length === 0}
                        className={`px-8 py-4 font-bold text-white rounded-xl shadow-lg transition-all duration-300 flex items-center gap-2
                            ${newTaskTitle.trim().length === 0
                                ? 'bg-slate-300 cursor-not-allowed shadow-slate-200'
                                : 'bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 shadow-indigo-200 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0'
                            }`}
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                        </svg>
                        Añadir
                    </button>
                </div>

                {/* Lista de tareas */}
                <div className="mb-6">
                    {tasks.length === 0 ? (
                        <div className="text-center py-16 bg-white rounded-2xl border-2 border-dashed border-slate-200">
                            <div className="inline-flex items-center justify-center w-20 h-20 bg-slate-100 rounded-full mb-4">
                                <svg className="w-10 h-10 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                </svg>
                            </div>
                            <p className="text-slate-500 text-lg font-medium">No hay tareas todavía</p>
                            <p className="text-slate-400 mt-1">¡Añade tu primera tarea para empezar!</p>
                        </div>
                    ) : (
                        <ul className="space-y-3">
                            {tasks.map(task => (
                                <TaskItem
                                    key={task.id}
                                    task={task}
                                    onToggle={handleToggleTask}
                                    onUpdateTitle={handleUpdateTitle}
                                />
                            ))}
                        </ul>
                    )}
                </div>

                {/* Botón limpiar completadas */}
                {tasks.length > 0 && (
                    <div className="flex justify-center">
                        <button
                            onClick={handleClearCompleted}
                            disabled={completedTasks === 0}
                            className={`px-6 py-3 font-semibold rounded-xl transition-all duration-300 flex items-center gap-2
                                ${completedTasks === 0
                                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                    : 'bg-rose-50 text-rose-600 hover:bg-rose-100 hover:text-rose-700 border border-rose-200 hover:border-rose-300 shadow-sm hover:shadow'
                                }`}
                        >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                            Limpiar lista
                            {completedTasks > 0 && (
                                <span className="ml-1 px-2 py-0.5 bg-rose-200 text-rose-700 text-xs font-bold rounded-full">
                                    {completedTasks}
                                </span>
                            )}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}