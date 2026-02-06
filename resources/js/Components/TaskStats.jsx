/**
 * Componente TaskStats - Muestra estadísticas de las tareas
 * 
 * @param {Object} props
 * @param {number} props.total - Total de tareas
 * @param {number} props.completed - Número de tareas completadas
 * @param {number} props.progress - Porcentaje de progreso (0-100)
 */
export default function TaskStats({ total, completed, progress }) {
    return (
        <div className="grid grid-cols-3 gap-4 mb-8">
            {/* Total de tareas */}
            <div className="relative overflow-hidden bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl p-5 shadow-lg shadow-indigo-200">
                <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
                <div className="relative">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-white/20 rounded-lg">
                            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                            </svg>
                        </div>
                        <span className="text-white/80 text-sm font-medium uppercase tracking-wider">Total</span>
                    </div>
                    <p className="text-4xl font-black text-white">{total}</p>
                </div>
            </div>

            {/* Tareas completadas */}
            <div className="relative overflow-hidden bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl p-5 shadow-lg shadow-emerald-200">
                <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
                <div className="relative">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-white/20 rounded-lg">
                            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <span className="text-white/80 text-sm font-medium uppercase tracking-wider">Completadas</span>
                    </div>
                    <p className="text-4xl font-black text-white">{completed}</p>
                </div>
            </div>

            {/* Porcentaje de progreso */}
            <div className="relative overflow-hidden bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl p-5 shadow-lg shadow-violet-200">
                <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
                <div className="relative">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-white/20 rounded-lg">
                            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                            </svg>
                        </div>
                        <span className="text-white/80 text-sm font-medium uppercase tracking-wider">Progreso</span>
                    </div>
                    <div className="flex items-baseline gap-1">
                        <p className="text-4xl font-black text-white">{progress}</p>
                        <span className="text-xl font-bold text-white/70">%</span>
                    </div>
                </div>
                {/* Barra de progreso */}
                <div className="mt-3 h-2 bg-white/20 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-white rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>
            </div>
        </div>
    );
}
