import { useState } from 'react';

/**
 * Componente TaskItem - Representa una tarea individual en la lista
 * 
 * @param {Object} props
 * @param {Object} props.task - Objeto tarea con id, title y is_completed
 * @param {Function} props.onToggle - Callback para marcar/desmarcar tarea
 * @param {Function} props.onUpdateTitle - Callback para actualizar el título
 * @param {Function} props.onDelete - Callback para eliminar la tarea
 */
export default function TaskItem({ task, onToggle, onUpdateTitle, onDelete }) {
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
                    checked={!!task.is_completed}
                    onChange={() => onToggle(task.id, !task.is_completed)}
                    className="peer sr-only"
                />
                <div className={`w-6 h-6 rounded-full border-2 transition-all duration-300 flex items-center justify-center
                    ${task.is_completed
                        ? 'bg-gradient-to-r from-emerald-400 to-emerald-500 border-emerald-500'
                        : 'border-slate-300 hover:border-indigo-400 bg-white'
                    }`}
                >
                    {task.is_completed && (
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
                        ${task.is_completed
                            ? 'line-through text-slate-400 italic'
                            : 'text-slate-700 font-medium'
                        }`}
                >
                    {task.title}
                </span>
            )}

            {/* Botones de acción (aparecen al hacer hover) */}
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button
                    onClick={() => onDelete(task.id)}
                    className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all duration-200"
                    title="Eliminar tarea"
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                </button>
            </div>

            {/* Indicador de estado (solo si no se está editando) */}
            {!isEditing && (
                <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full transition-all duration-300
                    ${task.is_completed
                        ? 'bg-emerald-100 text-emerald-600'
                        : 'bg-amber-100 text-amber-600'
                    }`}
                >
                    {task.is_completed ? 'Completada' : 'Pendiente'}
                </span>
            )}
        </li>
    );
}
