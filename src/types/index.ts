export interface WhatsAppContact {
  id: number;
  name: string;
  phone: string;
  email?: string;
  hasWhatsApp: boolean;
  lastSeen?: string;
  profilePicture?: string;
}

export interface NotificationPreference {
  type: 'whatsapp' | 'sms' | 'email';
  value: string;
  verified: boolean;
}

export interface Client {
  id: number;
  name: string;
  contact: string;
  email: string;
  phone: string;
  address: string;
  industry: string;
  status: string;
  projectsCount: number;
  totalValue: number;
  joinDate: string;
  lastContact: string;
  whatsappContactId?: number;
  notificationPreferences: NotificationPreference[];
}

export interface Project {
  id: number;
  name: string;
  client: string;
  clientId?: number;
  status: string;
  priority: string;
  progress: number;
  startDate: string;
  endDate: string;
  budget: string;
  team: string[];
  description: string;
  boardId: number;
  tasks: Task[];
  linkedClientIds: number[];
  clientNotifications: { [clientId: number]: NotificationPreference[] };
}

export interface Task {
  id: number;
  title: string;
  description: string;
  projectId: number;
  projectName: string;
  assignee: string;
  status: 'Pendente' | 'Em Progresso' | 'Em Revisão' | 'Concluído';
  priority: 'Alta' | 'Média' | 'Baixa';
  dueDate: string;
  createdDate: string;
  tags: string[];
  checklistId?: number;
  checklistItems?: ChecklistItem[];
}

export interface ChecklistItem {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  order: number;
}

export interface Checklist {
  id: number;
  name: string;
  description: string;
  category: string;
  items: Omit<ChecklistItem, 'completed'>[];
  createdDate: string;
  usageCount: number;
  isActive: boolean;
}