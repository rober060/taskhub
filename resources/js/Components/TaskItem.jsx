import { useState } from 'react';

/**
 * Componente TaskItem - Representa una tarea individual en la lista
 * 
 * @param {Object} props
 * @param {Object} props.task - Objeto tarea con id, title y completed
 * @param {Function} props.onToggle - Callback para marcar/desmarcar tarea
 * @param {Function} props.onUpdateTitle - Callback para actualizar el título
 */
export default function TaskItem({ task, onToggle, onUpdateTitle }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editedTitle, setEditedTitle] = useState(task.title);

    // Manejar inicio de edición
    const handleStartEdit = () => {
        setIsEditing(true);
        setEditedTitle(task.title);
    };

    // Manejar fin de edición (guardar o cancelar)
    const handleEndEdit = () => {
        setIsEditing(false);
        // Si el título editado está vacío, restaurar el original
        if (editedTitle.trim() === '') {
            setEditedTitle(task.title);
        } else if (editedTitle.trim() !== task.title) {
            onUpdateTitle(task.id, editedTitle.trim());
        }
    };

    // Manejar tecla Enter para guardar
    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleEndEdit();
        }
    };

    return (
        <li className="group flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all duration-300">
            {/* Checkbox personalizado */}
            <label className="relative flex items-center justify-center cursor-pointer">
                <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggle(task.id)}
                    className="peer sr-only"
                />
                <div className={`w-6 h-6 rounded-full border-2 transition-all duration-300 flex items-center justify-center
                    ${task.completed 
                        ? 'bg-gradient-to-r from-emerald-400 to-emerald-500 border-emerald-500' 
                        : 'border-slate-300 hover:border-indigo-400 bg-white'
                    }`}
                >
                    {task.completed && (
                        <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                    )}
                </div>
            </label>

            {/* Título de la tarea (editable) */}
            {isEditing ? (
                <input
                    type="text"
                    value={editedTitle}
                    onChange={(e) => setEditedTitle(e.target.value)}
                    onBlur={handleEndEdit}
                    onKeyDown={handleKeyDown}
                    autoFocus
                    className="flex-1 px-3 py-2 text-slate-700 bg-indigo-50 border border-indigo-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
            ) : (
                <span
                    onClick={handleStartEdit}
                    className={`flex-1 cursor-pointer px-3 py-2 rounded-lg transition-all duration-300 hover:bg-slate-50
                        ${task.completed 
                            ? 'line-through text-slate-400 italic' 
                            : 'text-slate-700 font-medium'
                        }`}
                >
                    {task.title}
                </span>
            )}

            {/* Indicador de estado */}
            <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full transition-all duration-300
                ${task.completed 
                    ? 'bg-emerald-100 text-emerald-600' 
                    : 'bg-amber-100 text-amber-600'
                }`}
            >
                {task.completed ? 'Completada' : 'Pendiente'}
            </span>
        </li>
    );
}
