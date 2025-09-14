import { WhatsAppContact } from '../types';

export const whatsappContacts: WhatsAppContact[] = [
  {
    id: 1,
    name: 'João Silva - TechCorp',
    phone: '+55 11 99999-0001',
    email: 'joao@techcorp.com',
    hasWhatsApp: true,
    lastSeen: '2024-02-26 14:27'
  },
  {
    id: 2,
    name: 'Maria Santos - StartupXYZ',
    phone: '+55 11 99999-0002',
    email: 'maria@startupxyz.com',
    hasWhatsApp: true,
    lastSeen: '2024-02-26 13:45'
  },
  {
    id: 3,
    name: 'Carlos Lima - Empresa ABC',
    phone: '+55 11 99999-0003',
    email: 'carlos@empresaabc.com',
    hasWhatsApp: true,
    lastSeen: '2024-02-26 12:30'
  },
  {
    id: 4,
    name: 'Ana claudia - DataCorp',
    phone: '+55 11 99999-0004',
    email: 'ana@datacorp.com',
    hasWhatsApp: false,
    lastSeen: undefined
  },
  {
    id: 5,
    name: 'Pedro Oliveira - InovaTech',
    phone: '+55 11 99999-0005',
    email: 'pedro@inovatech.com',
    hasWhatsApp: false,
    lastSeen: undefined
  }
];