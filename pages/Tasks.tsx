
import React from 'react';
import { CheckCircle2, Circle, AlertTriangle, Plus } from 'lucide-react';

const Tasks: React.FC = () => {
  const tasks = [
    { id: 1, title: 'Presentar memorial de agravios - Causa López', date: 'Vence en 2 horas', priority: 'Alta', completed: false },
    { id: 2, title: 'Llamar a Perito Calígrafo por informe', date: 'Mañana', priority: 'Media', completed: false },
    { id: 3, title: 'Preparar pliego de posiciones Sucesión García', date: '30 Oct', priority: 'Baja', completed: true },
    { id: 4, title: 'Solicitar turnos en Mesa de Entradas', date: '31 Oct', priority: 'Baja', completed: false },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h3 className="text-xl font-bold text-slate-800">Tareas Pendientes</h3>
          <p className="text-slate-500 text-sm">Gestiona tus plazos procesales y tareas diarias.</p>
        </div>
        <button className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-semibold">
          <Plus size={18} /> Nueva Tarea
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="divide-y divide-slate-100">
          {tasks.map((task) => (
            <div key={task.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer group">
              <div className="flex items-center gap-4">
                <button className="text-slate-300 group-hover:text-amber-500 transition-colors">
                  {task.completed ? <CheckCircle2 className="text-emerald-500" /> : <Circle />}
                </button>
                <div>
                  <h4 className={`text-sm font-semibold ${task.completed ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                    {task.title}
                  </h4>
                  <div className="flex items-center gap-3 mt-1">
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase ${
                      task.priority === 'Alta' ? 'bg-red-50 text-red-600' :
                      task.priority === 'Media' ? 'bg-amber-50 text-amber-600' :
                      'bg-slate-50 text-slate-500'
                    }`}>
                      Prioridad {task.priority}
                    </span>
                    <span className="text-[10px] text-slate-400 flex items-center gap-1">
                      <AlertTriangle size={10} />
                      {task.date}
                    </span>
                  </div>
                </div>
              </div>
              <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="text-xs text-slate-400 font-medium hover:text-red-500">Eliminar</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-100 rounded-xl p-6 flex items-start gap-4">
        <div className="bg-amber-100 p-2 rounded-lg text-amber-600">
          <AlertTriangle size={20} />
        </div>
        <div>
          <h4 className="text-sm font-bold text-amber-900">Alerta de Plazos</h4>
          <p className="text-xs text-amber-800 mt-1 leading-relaxed">
            Tienes 3 plazos procesales que vencen en las próximas 48 horas. Asegúrate de presentar los escritos correspondientes para evitar sanciones.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Tasks;
