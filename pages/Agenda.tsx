
import React from 'react';
import { ChevronLeft, ChevronRight, MapPin, Clock, Calendar as CalendarIcon } from 'lucide-react';

const Agenda: React.FC = () => {
  const days = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const dates = Array.from({ length: 35 }, (_, i) => i - 2); // Simulated calendar dates

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Calendar Main */}
        <div className="xl:col-span-3 bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold text-slate-800">Octubre 2023</h3>
            <div className="flex items-center gap-4">
              <div className="flex border border-slate-200 rounded-lg overflow-hidden">
                <button className="px-4 py-1.5 text-sm font-medium bg-slate-900 text-white">Mes</button>
                <button className="px-4 py-1.5 text-sm font-medium hover:bg-slate-50 text-slate-600">Semana</button>
                <button className="px-4 py-1.5 text-sm font-medium hover:bg-slate-50 text-slate-600">Día</button>
              </div>
              <div className="flex gap-2">
                <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50"><ChevronLeft size={18}/></button>
                <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50"><ChevronRight size={18}/></button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-7 border-b border-slate-100 pb-2 mb-2">
            {days.map(d => (
              <div key={d} className="text-center text-xs font-bold text-slate-400 uppercase tracking-wider">{d}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-px bg-slate-100 border border-slate-100">
            {dates.map((d, i) => {
              const isCurrentMonth = d > 0 && d <= 31;
              const hasEvent = d === 25 || d === 28 || d === 30;
              return (
                <div key={i} className={`min-h-[120px] bg-white p-2 group transition-colors ${!isCurrentMonth ? 'bg-slate-50 text-slate-300' : 'text-slate-800'}`}>
                  <span className={`text-sm font-bold w-7 h-7 flex items-center justify-center rounded-full ${d === 26 ? 'bg-amber-500 text-slate-900' : ''}`}>
                    {d > 0 && d <= 31 ? d : (d <= 0 ? 30 + d : d - 31)}
                  </span>
                  {hasEvent && (
                    <div className="mt-2 space-y-1">
                      <div className="text-[10px] p-1 bg-amber-100 text-amber-800 rounded border-l-2 border-amber-500 truncate font-semibold">
                        Audiencia 09:00
                      </div>
                      {d === 25 && (
                        <div className="text-[10px] p-1 bg-blue-100 text-blue-800 rounded border-l-2 border-blue-500 truncate font-semibold">
                          Reunión Cliente
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Sidebar Schedule */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h4 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
              <CalendarIcon size={16} className="text-amber-500" />
              Hoy - 26 de Octubre
            </h4>
            <div className="space-y-4">
              <div className="p-3 border-l-4 border-amber-500 bg-amber-50/50 rounded-r-lg">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-bold text-amber-600 uppercase">Sin Audiencias</span>
                </div>
                <p className="text-sm font-semibold text-slate-800 mt-1">Día de oficina y plazos</p>
                <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                  <Clock size={12} /> Todo el día
                </p>
              </div>

              <div className="p-3 border-l-4 border-slate-800 bg-slate-50 rounded-r-lg">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-bold text-slate-500 uppercase">Administrativo</span>
                </div>
                <p className="text-sm font-semibold text-slate-800 mt-1">Revisión de Procuración</p>
                <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                  <Clock size={12} /> 14:00 - 16:00
                </p>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 rounded-xl p-6 text-white shadow-lg">
            <h4 className="text-sm font-bold text-amber-400 mb-4">Recordatorio Importante</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Recuerda revisar la caducidad de instancia en el expediente <strong>FLP 8821/21</strong> antes del cierre de mañana.
            </p>
            <button className="mt-4 w-full py-2 bg-amber-500 text-slate-900 text-xs font-bold rounded-lg hover:bg-amber-400 transition-colors">
              Marcar como revisado
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Agenda;
