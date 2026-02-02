
export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: 'Activo' | 'Prospecto' | 'Inactivo';
  lastContact: string;
}

export interface Case {
  id: string;
  expediente: string;
  title: string;
  client: string;
  type: string;
  status: 'En Curso' | 'Sentencia' | 'Cerrado' | 'Mediación';
  tribunal: string;
  nextDeadline: string;
}

export interface Task {
  id: string;
  title: string;
  deadline: string;
  priority: 'Alta' | 'Media' | 'Baja';
  completed: boolean;
}

export type View = 'dashboard' | 'clients' | 'cases' | 'agenda' | 'tasks' | 'billing' | 'reports';
