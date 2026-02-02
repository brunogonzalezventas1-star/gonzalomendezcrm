
import React from 'react';
import { Search, UserPlus, MoreHorizontal, Mail, Phone, ExternalLink } from 'lucide-react';
import { Client } from '../types';

const mockClients: Client[] = [
  { id: '1', name: 'Carlos Javier Esposito', email: 'carlos.e@gmail.com', phone: '+54 11 4455-6677', status: 'Activo', lastContact: '2023-10-25' },
  { id: '2', name: 'María Elena Walsh S.A.', email: 'legal@mewalsh.com.ar', phone: '+54 11 2233-4455', status: 'Prospecto', lastContact: '2023-10-24' },
  { id: '3', name: 'Ricardo Alberto Darín', email: 'ricardo@darin.me', phone: '+54 11 9988-7766', status: 'Activo', lastContact: '2023-10-20' },
  { id: '4', name: 'Logística Sur S.R.L.', email: 'contable@logsur.com', phone: '+54 11 3322-1100', status: 'Inactivo', lastContact: '2023-09-15' },
  { id: '5', name: 'Susana Giménez', email: 'su@telefe.com', phone: '+54 11 1234-5678', status: 'Activo', lastContact: '2023-10-26' },
];

const Clients: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="relative w-72">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Buscar por nombre o DNI..." 
            className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg w-full text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
          />
        </div>
        <button className="bg-slate-900 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-semibold hover:bg-slate-800 transition-colors">
          <UserPlus size={18} />
          Nuevo Cliente
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Cliente</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Contacto</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Estado</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Último Contacto</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {mockClients.map((client) => (
              <tr key={client.id} className="hover:bg-slate-50 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-xs font-bold">
                      {client.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{client.name}</p>
                      <p className="text-[10px] text-slate-400 uppercase">DNI: 22.XXX.XXX</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-slate-600">
                      <Mail size={12} className="text-slate-400" />
                      {client.email}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-600">
                      <Phone size={12} className="text-slate-400" />
                      {client.phone}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                    client.status === 'Activo' ? 'bg-emerald-100 text-emerald-700' :
                    client.status === 'Prospecto' ? 'bg-amber-100 text-amber-700' :
                    'bg-slate-100 text-slate-600'
                  }`}>
                    {client.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  {client.lastContact}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded">
                      <ExternalLink size={16} />
                    </button>
                    <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded">
                      <MoreHorizontal size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="flex items-center justify-between text-sm text-slate-500 px-2">
        <p>Mostrando 5 de 158 clientes</p>
        <div className="flex gap-2">
          <button className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-50">Anterior</button>
          <button className="px-3 py-1 bg-amber-500 text-slate-900 border border-amber-500 rounded font-medium">1</button>
          <button className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50">2</button>
          <button className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50">Siguiente</button>
        </div>
      </div>
    </div>
  );
};

export default Clients;
