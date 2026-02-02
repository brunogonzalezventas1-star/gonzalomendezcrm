
import React from 'react';
import { DollarSign, Download, ArrowUpRight, ArrowDownRight, CreditCard } from 'lucide-react';

const Billing: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-xl">
          <div className="flex justify-between items-start">
            <div className="p-2 bg-emerald-100 text-emerald-700 rounded-lg"><ArrowUpRight size={20} /></div>
          </div>
          <h3 className="text-emerald-900/60 text-xs font-bold uppercase mt-4 tracking-wider">Recaudado (Mes)</h3>
          <p className="text-2xl font-black text-emerald-900">$1.250.000</p>
        </div>

        <div className="bg-amber-50 border border-amber-100 p-6 rounded-xl">
          <div className="flex justify-between items-start">
            <div className="p-2 bg-amber-100 text-amber-700 rounded-lg"><DollarSign size={20} /></div>
          </div>
          <h3 className="text-amber-900/60 text-xs font-bold uppercase mt-4 tracking-wider">Pendiente de Cobro</h3>
          <p className="text-2xl font-black text-amber-900">$480.000</p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl text-white">
          <div className="flex justify-between items-start">
            <div className="p-2 bg-slate-800 text-amber-500 rounded-lg"><CreditCard size={20} /></div>
          </div>
          <h3 className="text-slate-400 text-xs font-bold uppercase mt-4 tracking-wider">Honorarios Pactados</h3>
          <p className="text-2xl font-black text-white">$2.800.000</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h3 className="font-bold text-slate-800">Últimas Facturas / Recibos</h3>
          <button className="text-xs font-semibold text-amber-600 hover:text-amber-700">Ver historial completo</button>
        </div>
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-xs font-bold text-slate-400 uppercase tracking-widest">
            <tr>
              <th className="px-6 py-4">Concepto / Cliente</th>
              <th className="px-6 py-4">Fecha</th>
              <th className="px-6 py-4">Monto</th>
              <th className="px-6 py-4">Estado</th>
              <th className="px-6 py-4 text-right"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {[
              { id: '1', concept: 'Honorarios Etapa 1 - Sucesión Darín', client: 'Ricardo Darín', date: '25/10/2023', amount: '$150.000', status: 'Pagado' },
              { id: '2', concept: 'Gasto de Inicio - Demanda Techint', client: 'Martín López', date: '22/10/2023', amount: '$35.000', status: 'Pendiente' },
              { id: '3', concept: 'Consulta Legal Presencial', client: 'Susana Giménez', date: '20/10/2023', amount: '$25.000', status: 'Pagado' },
              { id: '4', concept: 'Cuota Litis 3/10 - García c/ Mun.', client: 'Carlos García', date: '18/10/2023', amount: '$80.000', status: 'Atrasado' },
            ].map((item) => (
              <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <p className="font-semibold text-slate-800">{item.concept}</p>
                  <p className="text-xs text-slate-400">{item.client}</p>
                </td>
                <td className="px-6 py-4 text-slate-500">{item.date}</td>
                <td className="px-6 py-4 font-bold text-slate-800">{item.amount}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                    item.status === 'Pagado' ? 'bg-emerald-100 text-emerald-700' :
                    item.status === 'Pendiente' ? 'bg-amber-100 text-amber-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {item.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-slate-400 hover:text-slate-600">
                    <Download size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Billing;
