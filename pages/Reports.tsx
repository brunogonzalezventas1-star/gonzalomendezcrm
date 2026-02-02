
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { Calendar, Briefcase, UserCheck, TrendingUp } from 'lucide-react';

const data = [
  { month: 'Ene', civil: 4, laboral: 2, penal: 1 },
  { month: 'Feb', civil: 3, laboral: 5, penal: 2 },
  { month: 'Mar', civil: 6, laboral: 3, penal: 1 },
  { month: 'Abr', civil: 4, laboral: 4, penal: 3 },
  { month: 'May', civil: 8, laboral: 2, penal: 2 },
  { month: 'Jun', civil: 5, laboral: 6, penal: 4 },
];

const Reports: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Briefcase size={20} className="text-amber-500" />
            Ingreso de Causas por Materia
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="civil" fill="#0f172a" radius={[4, 4, 0, 0]} />
                <Bar dataKey="laboral" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                <Bar dataKey="penal" fill="#64748b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
            <TrendingUp size={20} className="text-emerald-500" />
            Tasa de Éxito / Resoluciones Favorables
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorExito" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="civil" stroke="#10b981" fillOpacity={1} fill="url(#colorExito)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 rounded-xl p-8 text-white">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <p className="text-amber-500 text-3xl font-black">85%</p>
            <p className="text-sm text-slate-400 mt-1 uppercase tracking-widest font-bold">Fidelización</p>
          </div>
          <div className="text-center border-x border-slate-800">
            <p className="text-amber-500 text-3xl font-black">12.4</p>
            <p className="text-sm text-slate-400 mt-1 uppercase tracking-widest font-bold">Casos por Mes</p>
          </div>
          <div className="text-center">
            <p className="text-amber-500 text-3xl font-black">4.8/5</p>
            <p className="text-sm text-slate-400 mt-1 uppercase tracking-widest font-bold">Rating Clientes</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
