import { useState } from 'react';

export default function Welcome() {
    const nombreUsuario = "Roberto Muñoz Jiménez";
    
    // 1. Estados: Tareas y Contador
    const [tareas, setTareas] = useState([
        "Instalar Laravel", 
        "Configurar React", 
        "Aprender Tailwind"
    ]);

    // Tarea: Añadir variable de estado 'contador' iniciando en 0
    const [contador, setContador] = useState(0);

    // 2. Función para añadir tarea e incrementar contador
    const añadirTarea = () => {
        // Opcional: Impedir que se añadan más de 10
        if (contador >= 10) return;

        const nueva = `Nueva tarea de prueba ${tareas.length + 1}`;
        
        // Actualizamos las tareas (Spread operator para no mutar el original)
        setTareas([...tareas, nueva]);

        // Tarea: Incrementar el contador (+1)
        setContador(contador + 1);
    };

    return (
        <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-6">
            <h1 className="text-4xl font-black text-indigo-600 uppercase">
                TaskHub de {nombreUsuario}
            </h1>

            <div className="mt-8 w-full max-w-md bg-white p-6 rounded-2xl shadow-lg">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-slate-800">Tareas ({tareas.length})</h2>
                    {/* Badge para el contador de clicks */}
                    <span className="bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-sm font-bold">
                        Añadidas hoy: {contador}
                    </span>
                </div>
                
                <ul className="space-y-3">
                    {tareas.map((tarea, index) => (
                        <li key={index} className="p-2 bg-slate-50 rounded-lg border border-slate-200 text-slate-700">
                            {tarea}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="mt-10">
                {/* 3. Tarea: Botón condicional (Color y Texto) */}
                <button 
                    onClick={añadirTarea}
                    disabled={contador >= 10}
                    className={`px-6 py-2 rounded-lg shadow-md transition active:scale-95 font-bold text-white
                        ${contador >= 10 
                            ? "bg-red-500 cursor-not-allowed" 
                            : "bg-indigo-500 hover:bg-indigo-600"
                        }`}
                >
                    {contador >= 10 ? "¡Lista Llena!" : "Añadir Tarea Aleatoria"}
                </button>
            </div>
        </div>
    );
}