import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Copy,
  CheckSquare,
  Square,
  MoreVertical,
  X,
  Save,
  List,
  Tag,
  Calendar,
  TrendingUp,
  Eye,
  EyeOff
} from 'lucide-react';
import { Checklist, ChecklistItem } from '../types';

const Checklists: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [showChecklistModal, setShowChecklistModal] = useState(false);
  const [editingChecklist, setEditingChecklist] = useState<Checklist | null>(null);
  const [checklists, setChecklists] = useState<Checklist[]>([]);

  const [newChecklist, setNewChecklist] = useState({
    name: '',
    description: '',
    category: 'Desenvolvimento',
    items: [] as Omit<ChecklistItem, 'completed'>[]
  });

  const [newItem, setNewItem] = useState({
    title: '',
    description: ''
  });

  // Carregar checklists do localStorage
  useEffect(() => {
    const savedChecklists = localStorage.getItem('tabeleon_checklists');
    if (savedChecklists) {
      try {
        const parsedChecklists = JSON.parse(savedChecklists);
        setChecklists(parsedChecklists);
      } catch (error) {
        console.error('Erro ao carregar checklists:', error);
        setChecklists(defaultChecklists);
        localStorage.setItem('tabeleon_checklists', JSON.stringify(defaultChecklists));
      }
    } else {
      // Checklists pré-configurados
      const defaultChecklists: Checklist[] = [
        {
          id: 1,
          name: 'Desenvolvimento Web Frontend',
          description: 'Checklist completo para projetos de desenvolvimento frontend',
          category: 'TI',
          createdDate: '2024-01-15',
          usageCount: 12,
          isActive: true,
          items: [
            { id: 1, title: 'Configurar ambiente de desenvolvimento', description: 'Setup do projeto, dependências e ferramentas', order: 1 },
            { id: 2, title: 'Criar estrutura de pastas', description: 'Organizar arquivos e componentes', order: 2 },
            { id: 3, title: 'Implementar design system', description: 'Cores, tipografia e componentes base', order: 3 },
            { id: 4, title: 'Desenvolver componentes principais', description: 'Header, footer, navegação', order: 4 },
            { id: 5, title: 'Implementar responsividade', description: 'Adaptar para mobile e tablet', order: 5 },
            { id: 6, title: 'Testes de compatibilidade', description: 'Testar em diferentes navegadores', order: 6 },
            { id: 7, title: 'Otimização de performance', description: 'Minificação, lazy loading, etc', order: 7 },
            { id: 8, title: 'Deploy e configuração', description: 'Publicar e configurar domínio', order: 8 }
          ]
        },
        {
          id: 2,
          name: 'Aplicativo Mobile',
          description: 'Checklist para desenvolvimento de aplicativos móveis',
          category: 'TI',
          createdDate: '2024-01-20',
          usageCount: 8,
          isActive: true,
          items: [
            { id: 1, title: 'Definir arquitetura do app', description: 'Escolher tecnologia e estrutura', order: 1 },
            { id: 2, title: 'Criar wireframes', description: 'Esboços das telas principais', order: 2 },
            { id: 3, title: 'Design das interfaces', description: 'UI/UX das telas', order: 3 },
            { id: 4, title: 'Desenvolvimento iOS', description: 'Implementar para iOS', order: 4 },
            { id: 5, title: 'Desenvolvimento Android', description: 'Implementar para Android', order: 5 },
            { id: 6, title: 'Integração com APIs', description: 'Conectar com backend', order: 6 },
            { id: 7, title: 'Testes em dispositivos', description: 'Testar em diferentes aparelhos', order: 7 },
            { id: 8, title: 'Publicação nas lojas', description: 'App Store e Google Play', order: 8 }
          ]
        },
        {
          id: 3,
          name: 'Identidade Visual',
          description: 'Processo completo de criação de identidade visual',
          category: 'Design',
          createdDate: '2024-02-01',
          usageCount: 15,
          isActive: true,
          items: [
            { id: 1, title: 'Briefing com cliente', description: 'Entender necessidades e objetivos', order: 1 },
            { id: 2, title: 'Pesquisa de mercado', description: 'Análise da concorrência', order: 2 },
            { id: 3, title: 'Conceituação', description: 'Definir conceito e direção criativa', order: 3 },
            { id: 4, title: 'Criação do logotipo', description: 'Desenvolver marca principal', order: 4 },
            { id: 5, title: 'Paleta de cores', description: 'Definir cores primárias e secundárias', order: 5 },
            { id: 6, title: 'Tipografia', description: 'Escolher fontes institucionais', order: 6 },
            { id: 7, title: 'Manual de identidade', description: 'Guia de aplicação da marca', order: 7 },
            { id: 8, title: 'Aplicações práticas', description: 'Cartão, papel timbrado, etc', order: 8 }
          ]
        },
        {
          id: 4,
          name: 'Campanha de Marketing Digital',
          description: 'Checklist para campanhas de marketing online',
          category: 'Marketing',
          createdDate: '2024-02-10',
          usageCount: 6,
          isActive: true,
          items: [
            { id: 1, title: 'Definir objetivos', description: 'Metas e KPIs da campanha', order: 1 },
            { id: 2, title: 'Pesquisa de público-alvo', description: 'Personas e segmentação', order: 2 },
            { id: 3, title: 'Estratégia de conteúdo', description: 'Planejamento editorial', order: 3 },
            { id: 4, title: 'Criação de assets', description: 'Imagens, vídeos e textos', order: 4 },
            { id: 5, title: 'Configuração de anúncios', description: 'Google Ads, Facebook Ads', order: 5 },
            { id: 6, title: 'Landing pages', description: 'Páginas de conversão', order: 6 },
            { id: 7, title: 'Monitoramento', description: 'Acompanhar métricas', order: 7 },
            { id: 8, title: 'Otimização', description: 'Ajustar com base nos resultados', order: 8 }
          ]
        },
        {
          id: 5,
          name: 'Consultoria Empresarial',
          description: 'Processo de consultoria e otimização de processos',
          category: 'Negócios',
          createdDate: '2024-02-15',
          usageCount: 4,
          isActive: true,
          items: [
            { id: 1, title: 'Diagnóstico inicial', description: 'Análise da situação atual', order: 1 },
            { id: 2, title: 'Mapeamento de processos', description: 'Documentar fluxos existentes', order: 2 },
            { id: 3, title: 'Identificação de gargalos', description: 'Pontos de melhoria', order: 3 },
            { id: 4, title: 'Proposta de soluções', description: 'Plano de otimização', order: 4 },
            { id: 5, title: 'Implementação', description: 'Aplicar melhorias', order: 5 },
            { id: 6, title: 'Treinamento da equipe', description: 'Capacitar colaboradores', order: 6 },
            { id: 7, title: 'Monitoramento', description: 'Acompanhar resultados', order: 7 },
            { id: 8, title: 'Relatório final', description: 'Documentar melhorias alcançadas', order: 8 }
          ]
        }
      ];
      setChecklists(defaultChecklists);
      localStorage.setItem('tabeleon_checklists', JSON.stringify(defaultChecklists));
    }
  }, []);

  // Salvar checklists no localStorage
  useEffect(() => {
    if (checklists.length > 0) {
      try {
        localStorage.setItem('tabeleon_checklists', JSON.stringify(checklists));
      } catch (error) {
        console.error('Erro ao salvar checklists:', error);
      }
    }
  }, [checklists]);

  const categories = ['TI', 'Design', 'Marketing', 'Negócios'];

  const filteredChecklists = checklists.filter(checklist => {
    const matchesSearch = checklist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         checklist.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || checklist.category === filterCategory;
    return matchesSearch && matchesCategory && checklist.isActive;
  });

  const checklistStats = {
    total: checklists.filter(c => c.isActive).length,
    mostUsed: checklists.reduce((prev, current) => (prev.usageCount > current.usageCount) ? prev : current, checklists[0])?.name || 'N/A',
    totalUsage: checklists.reduce((sum, checklist) => sum + checklist.usageCount, 0),
    categories: [...new Set(checklists.map(c => c.category))].length
  };

  const handleCreateChecklist = () => {
    setEditingChecklist(null);
    setNewChecklist({
      name: '',
      description: '',
      category: 'TI',
      items: []
    });
    setShowChecklistModal(true);
  };

  const handleEditChecklist = (checklist: Checklist) => {
    setEditingChecklist(checklist);
    setNewChecklist({
      name: checklist.name,
      description: checklist.description,
      category: checklist.category,
      items: [...checklist.items]
    });
    setShowChecklistModal(true);
  };

  const handleSaveChecklist = () => {
    if (!newChecklist.name.trim()) return;

    if (editingChecklist) {
      // Editar checklist existente
      setChecklists(prev => prev.map(checklist => 
        checklist.id === editingChecklist.id 
          ? {
              ...checklist,
              name: newChecklist.name,
              description: newChecklist.description,
              category: newChecklist.category,
              items: newChecklist.items
            }
          : checklist
      ));
    } else {
      // Criar novo checklist
      const newChecklistObj: Checklist = {
        id: Date.now(),
        name: newChecklist.name,
        description: newChecklist.description,
        category: newChecklist.category,
        items: newChecklist.items,
        createdDate: new Date().toISOString().split('T')[0],
        usageCount: 0,
        isActive: true
      };

      setChecklists(prev => {
        const updatedChecklists = [...prev, newChecklistObj];
        // Salvar imediatamente após criar
        localStorage.setItem('tabeleon_checklists', JSON.stringify(updatedChecklists));
        return updatedChecklists;
      });
    }

    setShowChecklistModal(false);
  };

  const handleDeleteChecklist = (checklistId: number) => {
    setChecklists(prev => {
      const updatedChecklists = prev.map(checklist => 
        checklist.id === checklistId 
          ? { ...checklist, isActive: false }
          : checklist
      );
      // Salvar imediatamente após deletar
      localStorage.setItem('tabeleon_checklists', JSON.stringify(updatedChecklists));
      return updatedChecklists;
    });
  };

  const handleDuplicateChecklist = (checklist: Checklist) => {
    const duplicatedChecklist: Checklist = {
      ...checklist,
      id: Date.now(),
      name: `${checklist.name} (Cópia)`,
      usageCount: 0,
      createdDate: new Date().toISOString().split('T')[0]
    };

    setChecklists(prev => {
      const updatedChecklists = [...prev, duplicatedChecklist];
      // Salvar imediatamente após duplicar
      localStorage.setItem('tabeleon_checklists', JSON.stringify(updatedChecklists));
      return updatedChecklists;
    });
  };

  const addItemToChecklist = () => {
    if (!newItem.title.trim()) return;

    const item: Omit<ChecklistItem, 'completed'> = {
      id: Date.now(),
      title: newItem.title,
      description: newItem.description,
      order: newChecklist.items.length + 1
    };

    setNewChecklist(prev => ({
      ...prev,
      items: [...prev.items, item]
    }));

    setNewItem({ title: '', description: '' });
  };

  const removeItemFromChecklist = (itemId: number) => {
    setNewChecklist(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== itemId)
    }));
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'TI': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Design': return 'bg-pink-100 text-pink-700 border-pink-200';
      case 'Marketing': return 'bg-green-100 text-green-700 border-green-200';
      case 'Negócios': return 'bg-orange-100 text-orange-700 border-orange-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Checklists</h1>
          <p className="text-gray-600">Gerencie checklists pré-configurados para seus projetos</p>
        </div>
        <button 
          onClick={handleCreateChecklist}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>Novo Checklist</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total de Checklists</p>
              <p className="text-2xl font-bold text-gray-900">{checklistStats.total}</p>
            </div>
            <List className="w-8 h-8 text-blue-500" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Mais Utilizado</p>
              <p className="text-lg font-bold text-green-600 truncate">{checklistStats.mostUsed}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-500" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Usos Totais</p>
              <p className="text-2xl font-bold text-purple-600">{checklistStats.totalUsage}</p>
            </div>
            <CheckSquare className="w-8 h-8 text-purple-500" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Categorias</p>
              <p className="text-2xl font-bold text-orange-600">{checklistStats.categories}</p>
            </div>
            <Tag className="w-8 h-8 text-orange-500" />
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
                placeholder="Buscar checklists..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Todas as Categorias</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
            <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Filter className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Checklists Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredChecklists.map((checklist) => (
          <div key={checklist.id} className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <CheckSquare className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{checklist.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getCategoryColor(checklist.category)}`}>
                      {checklist.category}
                    </span>
                  </div>
                </div>
                <div className="relative group">
                  <button className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
                    <MoreVertical className="w-5 h-5 text-gray-400" />
                  </button>
                  <div className="absolute right-0 top-8 bg-white border border-gray-200 rounded-lg shadow-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                    <button 
                      onClick={() => handleEditChecklist(checklist)}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
                    >
                      <Edit className="w-4 h-4" />
                      <span>Editar</span>
                    </button>
                    <button 
                      onClick={() => handleDuplicateChecklist(checklist)}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
                    >
                      <Copy className="w-4 h-4" />
                      <span>Duplicar</span>
                    </button>
                    <button 
                      onClick={() => handleDeleteChecklist(checklist.id)}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center space-x-2"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Excluir</span>
                    </button>
                  </div>
                </div>
              </div>

              <p className="text-gray-600 mb-4 text-sm">{checklist.description}</p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Itens do checklist:</span>
                  <span className="font-medium text-gray-900">{checklist.items.length}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Vezes utilizado:</span>
                  <span className="font-medium text-gray-900">{checklist.usageCount}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Criado em:</span>
                  <span className="font-medium text-gray-900">
                    {new Date(checklist.createdDate).toLocaleDateString('pt-BR')}
                  </span>
                </div>
              </div>

              {/* Preview dos primeiros itens */}
              <div className="border-t border-gray-200 pt-4">
                <h5 className="text-sm font-medium text-gray-900 mb-2">Preview dos itens:</h5>
                <div className="space-y-1">
                  {checklist.items.slice(0, 3).map((item, index) => (
                    <div key={item.id} className="flex items-center space-x-2 text-sm">
                      <Square className="w-3 h-3 text-gray-400" />
                      <span className="text-gray-600 truncate">{item.title}</span>
                    </div>
                  ))}
                  {checklist.items.length > 3 && (
                    <div className="text-xs text-gray-500 pl-5">
                      +{checklist.items.length - 3} itens adicionais
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredChecklists.length === 0 && (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckSquare className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhum checklist encontrado</h3>
          <p className="text-gray-600">Tente ajustar os filtros ou criar um novo checklist</p>
        </div>
      )}

      {/* Checklist Modal */}
      {showChecklistModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-900">
                  {editingChecklist ? 'Editar Checklist' : 'Novo Checklist'}
                </h3>
                <button 
                  onClick={() => setShowChecklistModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Informações básicas */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nome do Checklist *
                  </label>
                  <input
                    type="text"
                    value={newChecklist.name}
                    onChange={(e) => setNewChecklist({...newChecklist, name: e.target.value})}
                    placeholder="Digite o nome do checklist..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Categoria
                  </label>
                  <select
                    value={newChecklist.category}
                    onChange={(e) => setNewChecklist({...newChecklist, category: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Descrição
                </label>
                <textarea
                  value={newChecklist.description}
                  onChange={(e) => setNewChecklist({...newChecklist, description: e.target.value})}
                  placeholder="Descreva o propósito deste checklist..."
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Itens do checklist */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-medium text-gray-900">Itens do Checklist</h4>
                  <span className="text-sm text-gray-600">{newChecklist.items.length} itens</span>
                </div>

                {/* Adicionar novo item */}
                <div className="bg-gray-50 p-4 rounded-lg mb-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                    <input
                      type="text"
                      value={newItem.title}
                      onChange={(e) => setNewItem({...newItem, title: e.target.value})}
                      placeholder="Título do item..."
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <input
                      type="text"
                      value={newItem.description}
                      onChange={(e) => setNewItem({...newItem, description: e.target.value})}
                      placeholder="Descrição (opcional)..."
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <button
                    onClick={addItemToChecklist}
                    disabled={!newItem.title.trim()}
                    className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Adicionar Item</span>
                  </button>
                </div>

                {/* Lista de itens */}
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {newChecklist.items.map((item, index) => (
                    <div key={item.id} className="flex items-center space-x-3 p-3 bg-white border border-gray-200 rounded-lg">
                      <span className="text-sm text-gray-500 w-6">{index + 1}.</span>
                      <Square className="w-4 h-4 text-gray-400 flex-shrink-0" />
                      <div className="flex-1">
                        <h6 className="text-sm font-medium text-gray-900">{item.title}</h6>
                        {item.description && (
                          <p className="text-xs text-gray-600">{item.description}</p>
                        )}
                      </div>
                      <button
                        onClick={() => removeItemFromChecklist(item.id)}
                        className="p-1 hover:bg-red-100 rounded-lg transition-colors"
                      >
                        <X className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  ))}
                </div>

                {newChecklist.items.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <CheckSquare className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                    <p>Nenhum item adicionado ainda</p>
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="p-6 border-t border-gray-200 bg-gray-50">
              <div className="flex items-center justify-end space-x-3">
                <button 
                  onClick={() => setShowChecklistModal(false)}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleSaveChecklist}
                  disabled={!newChecklist.name.trim() || newChecklist.items.length === 0}
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg flex items-center space-x-2 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingChecklist ? 'Salvar Alterações' : 'Criar Checklist'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Checklists;