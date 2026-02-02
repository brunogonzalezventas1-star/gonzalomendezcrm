
import React from 'react';
import { Filter, Plus, FileSearch, Gavel, ArrowUpRight } from 'lucide-react';
import { Case } from '../types';

const mockCases: Case[] = [
  { id: '1', expediente: 'FLP 1234/2023', title: 'García c/ Municipalidad s/ Daños', client: 'Carlos García', type: 'Civil y Comercial', status: 'En Curso', tribunal: 'Juzgado Civil 4 - La Plata', nextDeadline: '2023-11-05' },
  { id: '2', expediente: 'LAB 456/2022', title: 'López c/ Techint s/ Despido', client: 'Martín López', type: 'Laboral', status: 'Sentencia', tribunal: 'Tribunal Trabajo 2', nextDeadline: '2023-10-30' },
  { id: '3', expediente: 'FAM 789/2023', title: 'Pérez c/ Gómez s/ Alimentos', client: 'Ana María Pérez', type: 'Familia', status: 'Mediación', tribunal: 'Juzgado Familia 1', nextDeadline: '2023-11-02' },
  { id: '4', expediente: 'CIV 101/2021', title: 'Sucesión de González Alberto', client: 'Herederos González', type: 'Civil', status: 'Cerrado', tribunal: 'Juzgado Civil 10', nextDeadline: '-' },
  { id: '5', expediente: 'PEN 202/2023', title: 'Incidente de excarcelación Martínez', client: 'Juan Martínez', type: 'Penal', status: 'En Curso', tribunal: 'UFI 5 - Quilmes', nextDeadline: '2023-10-28' },
];

const Cases: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex gap-3">
          <div className="relative w-64">
            <FileSearch size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Nro Expediente..." 
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg w-full text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20"
            />
          </div>
          <button className="px-4 py-2 border border-slate-200 bg-white rounded-lg flex items-center gap-2 text-sm text-slate-600 hover:bg-slate-50">
            <Filter size={18} />
            Filtros
          </button>
        </div>
        <button className="bg-amber-500 text-slate-900 px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-bold hover:bg-amber-600 transition-all">
          <Plus size={18} />
          Nueva Causa
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Expediente / Carátula</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Cliente / Materia</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Estado</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Tribunal</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Próximo Vencimiento</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {mockCases.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50 group cursor-pointer">
                  <td className="px-6 py-4">
                    <p className="text-xs font-mono font-bold text-amber-600">{c.expediente}</p>
                    <p className="text-sm font-semibold text-slate-800 mt-0.5">{c.title}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-slate-700">{c.client}</p>
                    <p className="text-xs text-slate-400">{c.type}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${
                      c.status === 'En Curso' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                      c.status === 'Sentencia' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                      c.status === 'Mediación' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                      'bg-slate-50 text-slate-500 border-slate-200'
                    }`}>
                      {c.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-xs text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <Gavel size={14} className="text-slate-400" />
                      {c.tribunal}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {c.nextDeadline !== '-' ? (
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-red-500"></div>
                        <span className="text-sm font-medium text-slate-800">{c.nextDeadline}</span>
                      </div>
                    ) : (
                      <span className="text-slate-400 text-sm">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-slate-400 hover:text-amber-600 transition-colors">
                      <ArrowUpRight size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Cases;
