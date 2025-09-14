import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Phone, 
  Mail, 
  MapPin, 
  Building,
  Calendar,
  DollarSign,
  User,
  MoreVertical,
  Edit,
  Trash2,
  MessageSquare
} from 'lucide-react';

const Clients: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const clients = [
    {
      id: 1,
      name: 'TechCorp Ltda',
      contact: 'João Silva',
      email: 'joao@techcorp.com',
      phone: '+55 11 99999-0001',
      address: 'São Paulo, SP',
      industry: 'Tecnologia',
      status: 'Ativo',
      projectsCount: 2,
      totalValue: 77000,
      joinDate: '2023-10-15',
      lastContact: '2024-02-25'
    },
    {
      id: 2,
      name: 'StartupXYZ',
      contact: 'Maria Santos',
      email: 'maria@startupxyz.com',
      phone: '+55 11 99999-0002',
      address: 'Rio de Janeiro, RJ',
      industry: 'Food Tech',
      status: 'Ativo',
      projectsCount: 1,
      totalValue: 32000,
      joinDate: '2024-01-20',
      lastContact: '2024-02-24'
    },
    {
      id: 3,
      name: 'Empresa ABC',
      contact: 'Carlos Lima',
      email: 'carlos@empresaabc.com',
      phone: '+55 11 99999-0003',
      address: 'Belo Horizonte, MG',
      industry: 'Consultoria',
      status: 'Ativo',
      projectsCount: 1,
      totalValue: 68000,
      joinDate: '2023-12-01',
      lastContact: '2024-02-20'
    },
    {
      id: 4,
      name: 'DataCorp',
      contact: 'Ana Costa',
      email: 'ana@datacorp.com',
      phone: '+55 11 99999-0004',
      address: 'Porto Alegre, RS',
      industry: 'Analytics',
      status: 'Inativo',
      projectsCount: 1,
      totalValue: 28000,
      joinDate: '2023-08-15',
      lastContact: '2024-01-30'
    },
    {
      id: 5,
      name: 'InovaTech',
      contact: 'Pedro Oliveira',
      email: 'pedro@inovatech.com',
      phone: '+55 11 99999-0005',
      address: 'Curitiba, PR',
      industry: 'Software',
      status: 'Prospecto',
      projectsCount: 0,
      totalValue: 0,
      joinDate: '2024-02-15',
      lastContact: '2024-02-26'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Ativo': return 'bg-green-100 text-green-700 border-green-200';
      case 'Inativo': return 'bg-red-100 text-red-700 border-red-200';
      case 'Prospecto': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const filteredClients = clients.filter(client => {
    const matchesSearch = client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         client.contact.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         client.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || client.status.toLowerCase() === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const clientStats = {
    total: clients.length,
    active: clients.filter(c => c.status === 'Ativo').length,
    prospects: clients.filter(c => c.status === 'Prospecto').length,
    totalValue: clients.reduce((sum, client) => sum + client.totalValue, 0)
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Clientes</h1>
          <p className="text-gray-600">Gerencie seus clientes e prospects</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors">
          <Plus className="w-5 h-5" />
          <span>Novo Cliente</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total de Clientes</p>
              <p className="text-2xl font-bold text-gray-900">{clientStats.total}</p>
            </div>
            <User className="w-8 h-8 text-blue-500" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Clientes Ativos</p>
              <p className="text-2xl font-bold text-green-600">{clientStats.active}</p>
            </div>
            <Building className="w-8 h-8 text-green-500" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Prospects</p>
              <p className="text-2xl font-bold text-blue-600">{clientStats.prospects}</p>
            </div>
            <Search className="w-8 h-8 text-blue-500" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Receita Total</p>
              <p className="text-2xl font-bold text-green-600">
                R$ {clientStats.totalValue.toLocaleString('pt-BR')}
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-green-500" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="relative flex-1 md:w-80">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Buscar clientes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Todos os Status</option>
              <option value="ativo">Ativo</option>
              <option value="inativo">Inativo</option>
              <option value="prospecto">Prospecto</option>
            </select>
            <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Filter className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Clients Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredClients.map((client) => (
          <div key={client.id} className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Building className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{client.name}</h3>
                    <p className="text-sm text-gray-600">{client.industry}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(client.status)}`}>
                    {client.status}
                  </span>
                  <button className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
                    <MoreVertical className="w-5 h-5 text-gray-400" />
                  </button>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center space-x-3 text-sm">
                  <User className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  <span className="text-gray-900 font-medium">{client.contact}</span>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <Mail className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  <span className="text-gray-600">{client.email}</span>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <Phone className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  <span className="text-gray-600">{client.phone}</span>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  <span className="text-gray-600">{client.address}</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                <div className="text-center">
                  <p className="text-lg font-semibold text-gray-900">{client.projectsCount}</p>
                  <p className="text-xs text-gray-600">Projetos</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-semibold text-green-600">
                    R$ {client.totalValue.toLocaleString('pt-BR')}
                  </p>
                  <p className="text-xs text-gray-600">Receita</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-semibold text-gray-900">
                    {Math.floor((Date.now() - new Date(client.joinDate).getTime()) / (1000 * 60 * 60 * 24))}d
                  </p>
                  <p className="text-xs text-gray-600">Cliente há</p>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>Cliente desde {new Date(client.joinDate).toLocaleDateString('pt-BR')}</span>
                </div>
                <span>Último contato: {new Date(client.lastContact).toLocaleDateString('pt-BR')}</span>
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-2">
                <button className="flex items-center space-x-2 px-3 py-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                  <MessageSquare className="w-4 h-4" />
                  <span className="text-sm">WhatsApp</span>
                </button>
                <button className="flex items-center space-x-2 px-3 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                  <Edit className="w-4 h-4" />
                  <span className="text-sm">Editar</span>
                </button>
                <button className="flex items-center space-x-2 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors ml-auto">
                  <Trash2 className="w-4 h-4" />
                  <span className="text-sm">Excluir</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredClients.length === 0 && (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhum cliente encontrado</h3>
          <p className="text-gray-600">Tente ajustar os filtros ou adicionar um novo cliente</p>
        </div>
      )}
    </div>
  );
};

export default Clients;