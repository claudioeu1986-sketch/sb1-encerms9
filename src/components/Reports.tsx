import React, { useState } from 'react';
import { 
  Calendar, 
  Download, 
  TrendingUp, 
  DollarSign, 
  Clock, 
  Users,
  BarChart3,
  PieChart,
  Filter
} from 'lucide-react';

const Reports: React.FC = () => {
  const [dateRange, setDateRange] = useState('30days');
  const [selectedReport, setSelectedReport] = useState('overview');

  const overviewData = {
    totalRevenue: 205000,
    totalProjects: 24,
    completedProjects: 8,
    activeClients: 15,
    avgProjectDuration: 45,
    monthlyGrowth: 12.5
  };

  const monthlyData = [
    { month: 'Jan', revenue: 25000, projects: 3 },
    { month: 'Fev', revenue: 32000, projects: 4 },
    { month: 'Mar', revenue: 28000, projects: 2 },
    { month: 'Abr', revenue: 45000, projects: 6 },
    { month: 'Mai', revenue: 38000, projects: 4 },
    { month: 'Jun', revenue: 37000, projects: 5 }
  ];

  const projectsByStatus = [
    { status: 'Concluídos', count: 8, percentage: 33, color: 'bg-green-500' },
    { status: 'Em Progresso', count: 12, percentage: 50, color: 'bg-blue-500' },
    { status: 'Em Revisão', count: 3, percentage: 13, color: 'bg-orange-500' },
    { status: 'Pausados', count: 1, percentage: 4, color: 'bg-red-500' }
  ];

  const topClients = [
    { name: 'TechCorp', revenue: 77000, projects: 2 },
    { name: 'Empresa ABC', revenue: 68000, projects: 1 },
    { name: 'StartupXYZ', revenue: 32000, projects: 1 },
    { name: 'DataCorp', revenue: 28000, projects: 1 }
  ];

  const performanceMetrics = [
    { title: 'Receita Total', value: `R$ ${overviewData.totalRevenue.toLocaleString('pt-BR')}`, change: '+12.5%', trend: 'up', icon: DollarSign },
    { title: 'Projetos Ativos', value: overviewData.totalProjects.toString(), change: '+8.2%', trend: 'up', icon: BarChart3 },
    { title: 'Taxa de Conclusão', value: `${Math.round((overviewData.completedProjects / overviewData.totalProjects) * 100)}%`, change: '+5.1%', trend: 'up', icon: TrendingUp },
    { title: 'Duração Média', value: `${overviewData.avgProjectDuration} dias`, change: '-3.2%', trend: 'down', icon: Clock }
  ];

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Relatórios</h1>
          <p className="text-gray-600">Análises e insights dos seus projetos</p>
        </div>
        <div className="flex items-center space-x-4">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="7days">Últimos 7 dias</option>
            <option value="30days">Últimos 30 dias</option>
            <option value="3months">Últimos 3 meses</option>
            <option value="6months">Últimos 6 meses</option>
            <option value="1year">Último ano</option>
          </select>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg flex items-center space-x-2 transition-colors">
            <Download className="w-5 h-5" />
            <span>Exportar</span>
          </button>
        </div>
      </div>

      {/* Report Tabs */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-8">
        <div className="flex border-b border-gray-200">
          {[
            { id: 'overview', label: 'Visão Geral' },
            { id: 'financial', label: 'Financeiro' },
            { id: 'projects', label: 'Projetos' },
            { id: 'clients', label: 'Clientes' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedReport(tab.id)}
              className={`px-6 py-4 text-sm font-medium transition-colors ${
                selectedReport === tab.id
                  ? 'border-b-2 border-blue-500 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {selectedReport === 'overview' && (
        <div className="space-y-8">
          {/* Performance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {performanceMetrics.map((metric, index) => {
              const Icon = metric.icon;
              return (
                <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className={`flex items-center space-x-1 text-sm ${
                      metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      <TrendingUp className={`w-4 h-4 ${metric.trend === 'down' ? 'rotate-180' : ''}`} />
                      <span>{metric.change}</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900 mb-1">{metric.value}</p>
                    <p className="text-sm text-gray-600">{metric.title}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Monthly Revenue Chart */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Receita Mensal</h3>
                <BarChart3 className="w-5 h-5 text-gray-400" />
              </div>
              <div className="space-y-4">
                {monthlyData.map((data, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="text-sm font-medium text-gray-900 w-8">{data.month}</span>
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full"
                          style={{ width: `${(data.revenue / 45000) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        R$ {data.revenue.toLocaleString('pt-BR')}
                      </p>
                      <p className="text-xs text-gray-500">{data.projects} projetos</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Project Status Distribution */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Distribuição dos Projetos</h3>
                <PieChart className="w-5 h-5 text-gray-400" />
              </div>
              <div className="space-y-4">
                {projectsByStatus.map((status, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${status.color}`}></div>
                      <span className="text-sm text-gray-700">{status.status}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${status.color}`}
                          style={{ width: `${status.percentage}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-gray-900 w-8 text-right">
                        {status.count}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Top Clients */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Principais Clientes</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {topClients.map((client, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-blue-600">{index + 1}</span>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">{client.name}</h4>
                        <p className="text-sm text-gray-600">{client.projects} projetos</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">
                        R$ {client.revenue.toLocaleString('pt-BR')}
                      </p>
                      <p className="text-sm text-gray-500">receita total</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedReport !== 'overview' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12">
          <div className="text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <BarChart3 className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Relatório em Desenvolvimento</h3>
            <p className="text-gray-600">Este relatório estará disponível em breve.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reports;