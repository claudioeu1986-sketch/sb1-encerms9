import React from 'react';
import { 
  TrendingUp, 
  Clock, 
  Users, 
  MessageCircle, 
  CheckCircle, 
  AlertTriangle,
  ArrowUp,
  ArrowDown
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const stats = [
    {
      title: 'Projetos Ativos',
      value: '24',
      change: '+12%',
      trend: 'up',
      icon: TrendingUp,
      color: 'blue'
    },
    {
      title: 'Mensagens Hoje',
      value: '1,248',
      change: '+8%',
      trend: 'up',
      icon: MessageCircle,
      color: 'green'
    },
    {
      title: 'Tarefas Pendentes',
      value: '47',
      change: '-15%',
      trend: 'down',
      icon: Clock,
      color: 'orange'
    },
    {
      title: 'Clientes Ativos',
      value: '89',
      change: '+3%',
      trend: 'up',
      icon: Users,
      color: 'purple'
    }
  ];

  const recentProjects = [
    { id: 1, name: 'Website E-commerce', client: 'TechCorp', status: 'Em Progresso', progress: 75 },
    { id: 2, name: 'App Mobile', client: 'StartupXYZ', status: 'Revisão', progress: 90 },
    { id: 3, name: 'Sistema CRM', client: 'Empresa ABC', status: 'Iniciado', progress: 25 },
    { id: 4, name: 'Dashboard Analytics', client: 'DataCo', status: 'Concluído', progress: 100 }
  ];

  const recentMessages = [
    { id: 1, client: 'João Silva', message: 'Preciso de uma atualização do projeto...', time: '2min', unread: true },
    { id: 2, client: 'Maria Santos', message: 'Aprovado! Pode prosseguir com a próxima fase', time: '15min', unread: false },
    { id: 3, client: 'Carlos Lima', message: 'Quando ficará pronto o mockup?', time: '1h', unread: true },
    { id: 4, client: 'Ana Costa', message: 'Obrigada pelo excelente trabalho!', time: '2h', unread: false }
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Visão geral dos seus projetos e comunicações</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const colorClasses = {
            blue: 'bg-blue-500',
            green: 'bg-green-500',
            orange: 'bg-orange-500',
            purple: 'bg-purple-500'
          };

          return (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${colorClasses[stat.color as keyof typeof colorClasses]} rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className={`flex items-center space-x-1 text-sm ${
                  stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.trend === 'up' ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
                  <span>{stat.change}</span>
                </div>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
                <p className="text-sm text-gray-600">{stat.title}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Projects */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-semibold text-gray-900">Projetos Recentes</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentProjects.map((project) => (
                <div key={project.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 mb-1">{project.name}</h3>
                    <p className="text-sm text-gray-600 mb-2">{project.client}</p>
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${project.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-600">{project.progress}%</span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      project.status === 'Concluído' ? 'bg-green-100 text-green-700' :
                      project.status === 'Em Progresso' ? 'bg-blue-100 text-blue-700' :
                      project.status === 'Revisão' ? 'bg-orange-100 text-orange-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent WhatsApp Messages */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">Mensagens Recentes</h2>
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentMessages.map((message) => (
                <div key={message.id} className={`flex items-start space-x-3 p-3 rounded-lg transition-colors ${
                  message.unread ? 'bg-green-50 border border-green-100' : 'bg-gray-50'
                }`}>
                  <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-gray-700">
                      {message.client.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm font-medium text-gray-900 truncate">{message.client}</h4>
                      <span className="text-xs text-gray-500">{message.time}</span>
                    </div>
                    <p className="text-sm text-gray-600 truncate">{message.message}</p>
                  </div>
                  {message.unread && (
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;