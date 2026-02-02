
import React from 'react';
import { 
  Users, 
  Briefcase, 
  Clock, 
  AlertCircle,
  TrendingUp,
  FileText,
  CalendarDays
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const data = [
  { name: 'Ene', causas: 12, honorarios: 4500 },
  { name: 'Feb', causas: 19, honorarios: 5200 },
  { name: 'Mar', causas: 15, honorarios: 4800 },
  { name: 'Abr', causas: 22, honorarios: 6100 },
  { name: 'May', causas: 30, honorarios: 7500 },
  { name: 'Jun', causas: 25, honorarios: 6800 },
];

const pieData = [
  { name: 'Civil', value: 40, color: '#0f172a' },
  { name: 'Laboral', value: 30, color: '#f59e0b' },
  { name: 'Penal', value: 20, color: '#64748b' },
  { name: 'Familia', value: 10, color: '#94a3b8' },
];

const StatCard = ({ title, value, icon: Icon, trend, color }: any) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-2 rounded-lg ${color} bg-opacity-10 text-${color.split('-')[1]}-600`}>
        <Icon size={24} />
      </div>
      {trend && (
        <span className="flex items-center text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
          <TrendingUp size={12} className="mr-1" />
          {trend}
        </span>
      )}
    </div>
    <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
    <p className="text-2xl font-bold text-slate-800 mt-1">{value}</p>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Clientes Totales" value="158" icon={Users} trend="+12%" color="bg-blue-500" />
        <StatCard title="Causas Activas" value="42" icon={Briefcase} trend="+5%" color="bg-amber-500" />
        <StatCard title="Audiencias esta semana" value="7" icon={Clock} color="bg-slate-800" />
        <StatCard title="Vencimientos Próximos" value="3" icon={AlertCircle} color="bg-red-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
            <TrendingUp size={20} className="text-amber-500" />
            Evolución de Causas y Honorarios
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="causas" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Breakdown */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Distribución por Materia</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3 mt-4">
            {pieData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-slate-600">{item.name}</span>
                </div>
                <span className="font-semibold text-slate-800">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center justify-between">
            Próximas Audiencias
            <span className="text-xs font-normal text-slate-500">Ver Calendario</span>
          </h3>
          <div className="space-y-4">
            {[
              { time: '09:00 AM', title: 'Audiencia Preliminar - García c/ Municipalidad', type: 'Civil' },
              { time: '11:30 AM', title: 'Testimonial - Sucesión Pérez', type: 'Civil' },
              { time: '02:00 PM', title: 'Conciliación - Martínez s/ Despido', type: 'Laboral' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 p-3 hover:bg-slate-50 rounded-lg transition-colors border border-transparent hover:border-slate-100">
                <div className="bg-amber-100 text-amber-700 p-2 rounded text-xs font-bold whitespace-nowrap">
                  {item.time}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-800">{item.title}</h4>
                  <p className="text-xs text-slate-500 mt-1 uppercase tracking-tighter font-medium">{item.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Documents */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Documentos Recientes</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { name: 'Demanda_Garcia.docx', date: 'Hace 2h', size: '1.2 MB' },
              { name: 'Sentencia_Lopez.pdf', date: 'Ayer', size: '450 KB' },
              { name: 'Contrato_Alquiler.pdf', date: 'Ayer', size: '2.1 MB' },
              { name: 'Prueba_Documental_X.zip', date: '3 oct', size: '15 MB' },
            ].map((doc, i) => (
              <div key={i} className="p-3 border border-slate-100 rounded-lg flex items-center gap-3 hover:bg-slate-50 cursor-pointer transition-all">
                <div className="text-slate-400">
                  <FileText size={20} />
                </div>
                <div className="overflow-hidden">
                  <p className="text-xs font-medium text-slate-800 truncate">{doc.name}</p>
                  <p className="text-[10px] text-slate-400">{doc.date} • {doc.size}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors">
            Ir al Repositorio de Archivos
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
