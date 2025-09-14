import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Projects from './components/Projects';
import WhatsAppChat from './components/WhatsAppChat';
import Tasks from './components/Tasks';
import Checklists from './components/Checklists';
import Clients from './components/Clients';
import Reports from './components/Reports';

interface Board {
  id: number;
  name: string;
  department: string;
  color: string;
  icon: string;
  description: string;
}

interface Project {
  id: number;
  name: string;
  client: string;
  status: string;
  priority: string;
  progress: number;
  startDate: string;
  endDate: string;
  budget: string;
  team: string[];
  description: string;
  boardId: number;
}

function App() {
  const [activeView, setActiveView] = useState('dashboard');
  
  // Função para carregar dados do localStorage
  const loadFromStorage = <T,>(key: string, defaultValue: T): T => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error(`Erro ao carregar ${key} do localStorage:`, error);
      return defaultValue;
    }
  };

  // Dados iniciais dos quadros
  const initialBoards: Board[] = [
    {
      id: 1,
      name: 'Desenvolvimento Web',
      department: 'TI',
      color: 'bg-blue-500',
      icon: '💻',
      description: 'Projetos de desenvolvimento de websites e aplicações web'
    },
    {
      id: 2,
      name: 'Design Digital',
      department: 'Design',
      color: 'bg-purple-500',
      icon: '🎨',
      description: 'Projetos de design gráfico, UI/UX e identidade visual'
    },
    {
      id: 3,
      name: 'Marketing Digital',
      department: 'Marketing',
      color: 'bg-green-500',
      icon: '📈',
      description: 'Campanhas digitais, conteúdo e estratégias de marketing online'
    },
    {
      id: 4,
      name: 'Consultoria Empresarial',
      department: 'Negócios',
      color: 'bg-orange-500',
      icon: '🤝',
      description: 'Projetos de consultoria, assessoria e otimização de processos'
    }
  ];

  // Dados iniciais dos projetos
  const initialProjects: Project[] = [

    {
      id: 1,
      name: 'Website E-commerce Completo',
      client: 'TechCorp Ltda',
      status: 'Em Progresso',
      priority: 'Alta',
      progress: 0, // Será calculado automaticamente
      startDate: '2024-01-15',
      endDate: '2024-03-15',
      budget: 'R$ 45.000',
      team: ['Ana', 'Carlos', 'Maria'],
      description: 'Desenvolvimento de plataforma e-commerce com integração de pagamentos',
      boardId: 1,
      linkedClientIds: [],
      clientNotifications: {},
      tasks: [
        {
          id: 1,
          title: 'Implementar sistema de pagamentos',
          description: 'Integrar gateway de pagamento Stripe no e-commerce',
          projectId: 1,
          projectName: 'Website E-commerce Completo',
          assignee: 'Carlos Silva',
          status: 'Concluído',
          priority: 'Alta',
          dueDate: '2024-02-28',
          createdDate: '2024-01-20',
          tags: ['Frontend', 'Pagamentos']
        },
        {
          id: 2,
          title: 'Desenvolver carrinho de compras',
          description: 'Criar funcionalidade completa do carrinho com cálculos',
          projectId: 1,
          projectName: 'Website E-commerce Completo',
          assignee: 'Ana Silva',
          status: 'Em Progresso',
          priority: 'Alta',
          dueDate: '2024-03-05',
          createdDate: '2024-01-25',
          tags: ['Frontend', 'UX']
        },
        {
          id: 8,
          title: 'Criar painel administrativo',
          description: 'Desenvolver interface de administração do e-commerce',
          projectId: 1,
          projectName: 'Website E-commerce Completo',
          assignee: 'Maria Lima',
          status: 'Pendente',
          priority: 'Média',
          dueDate: '2024-03-10',
          createdDate: '2024-02-01',
          tags: ['Backend', 'Admin']
        },
        {
          id: 9,
          title: 'Testes de integração',
          description: 'Executar testes completos do sistema',
          projectId: 1,
          projectName: 'Website E-commerce Completo',
          assignee: 'Carlos Silva',
          status: 'Pendente',
          priority: 'Alta',
          dueDate: '2024-03-12',
          createdDate: '2024-02-05',
          tags: ['Testes', 'QA']
        }
      ]
    },
    {
      id: 2,
      name: 'Aplicativo Mobile Delivery',
      client: 'FoodExpress',
      status: 'Revisão',
      priority: 'Média',
      progress: 0, // Será calculado automaticamente
      startDate: '2024-02-01',
      endDate: '2024-04-01',
      budget: 'R$ 32.000',
      team: ['João', 'Laura'],
      description: 'App para delivery com geolocalização e pagamentos',
      boardId: 1,
      linkedClientIds: [],
      clientNotifications: {},
      tasks: [
        {
          id: 3,
          title: 'Design das telas',
          description: 'Criar mockups das telas principais no Figma',
          projectId: 2,
          projectName: 'Aplicativo Mobile Delivery',
          assignee: 'Laura Costa',
          status: 'Concluído',
          priority: 'Média',
          dueDate: '2024-03-05',
          createdDate: '2024-02-05',
          tags: ['Design', 'UI/UX']
        },
        {
          id: 10,
          title: 'Desenvolvimento iOS',
          description: 'Implementar aplicativo para iOS',
          projectId: 2,
          projectName: 'Aplicativo Mobile Delivery',
          assignee: 'João Oliveira',
          status: 'Concluído',
          priority: 'Alta',
          dueDate: '2024-03-15',
          createdDate: '2024-02-10',
          tags: ['iOS', 'Mobile']
        },
        {
          id: 11,
          title: 'Desenvolvimento Android',
          description: 'Implementar aplicativo para Android',
          projectId: 2,
          projectName: 'Aplicativo Mobile Delivery',
          assignee: 'João Oliveira',
          status: 'Em Revisão',
          priority: 'Alta',
          dueDate: '2024-03-25',
          createdDate: '2024-02-15',
          tags: ['Android', 'Mobile']
        },
        {
          id: 12,
          title: 'Testes de usabilidade',
          description: 'Executar testes com usuários finais',
          projectId: 2,
          projectName: 'Aplicativo Mobile Delivery',
          assignee: 'Laura Costa',
          status: 'Em Progresso',
          priority: 'Baixa',
          dueDate: '2024-03-30',
          createdDate: '2024-02-20',
          tags: ['Testes', 'UX']
        }
      ]
    },
    {
      id: 3,
      name: 'Sistema CRM Personalizado',
      client: 'Empresa ABC',
      status: 'Iniciado',
      priority: 'Alta',
      progress: 0, // Será calculado automaticamente
      startDate: '2024-02-15',
      endDate: '2024-05-15',
      budget: 'R$ 68.000',
      team: ['Pedro', 'Sofia', 'Miguel', 'Carla'],
      description: 'CRM completo com automação e relatórios avançados',
      boardId: 1,
      linkedClientIds: [],
      clientNotifications: {},
      tasks: [
        {
          id: 4,
          title: 'Análise de requisitos',
          description: 'Levantamento completo dos requisitos do sistema',
          projectId: 3,
          projectName: 'Sistema CRM Personalizado',
          assignee: 'Sofia Rodrigues',
          status: 'Concluído',
          priority: 'Alta',
          dueDate: '2024-02-20',
          createdDate: '2024-02-15',
          tags: ['Análise', 'Requisitos']
        },
        {
          id: 13,
          title: 'Arquitetura do sistema',
          description: 'Definir arquitetura e tecnologias do CRM',
          projectId: 3,
          projectName: 'Sistema CRM Personalizado',
          assignee: 'Pedro Santos',
          status: 'Em Progresso',
          priority: 'Alta',
          dueDate: '2024-03-01',
          createdDate: '2024-02-18',
          tags: ['Arquitetura', 'Backend']
        },
        {
          id: 14,
          title: 'Design da interface',
          description: 'Criar wireframes e protótipos das telas',
          projectId: 3,
          projectName: 'Sistema CRM Personalizado',
          assignee: 'Carla Mendes',
          status: 'Em Progresso',
          priority: 'Média',
          dueDate: '2024-03-05',
          createdDate: '2024-02-20',
          tags: ['Design', 'UI/UX']
        },
        {
          id: 15,
          title: 'Desenvolvimento backend',
          description: 'Implementar APIs e lógica de negócio',
          projectId: 3,
          projectName: 'Sistema CRM Personalizado',
          assignee: 'Miguel Ferreira',
          status: 'Pendente',
          priority: 'Alta',
          dueDate: '2024-04-15',
          createdDate: '2024-02-22',
          tags: ['Backend', 'API']
        },
        {
          id: 16,
          title: 'Integração com sistemas existentes',
          description: 'Conectar CRM com ferramentas atuais da empresa',
          projectId: 3,
          projectName: 'Sistema CRM Personalizado',
          assignee: 'Pedro Santos',
          status: 'Pendente',
          priority: 'Média',
          dueDate: '2024-04-30',
          createdDate: '2024-02-25',
          tags: ['Integração', 'API']
        }
      ]
    },
    {
      id: 4,
      name: 'Redesign Identidade Visual',
      client: 'InovaTech',
      status: 'Em Progresso',
      priority: 'Média',
      progress: 0, // Será calculado automaticamente
      startDate: '2024-01-10',
      endDate: '2024-03-20',
      budget: 'R$ 22.000',
      team: ['Carla', 'Miguel'],
      description: 'Modernização completa da identidade visual e branding',
      boardId: 2,
      linkedClientIds: [],
      clientNotifications: {},
      tasks: [
        {
          id: 5,
          title: 'Pesquisa de mercado',
          description: 'Análise da concorrência e tendências visuais',
          projectId: 4,
          projectName: 'Redesign Identidade Visual',
          assignee: 'Carla Mendes',
          status: 'Concluído',
          priority: 'Média',
          dueDate: '2024-01-25',
          createdDate: '2024-02-10',
          tags: ['Pesquisa', 'Branding']
        },
        {
          id: 17,
          title: 'Criação do logotipo',
          description: 'Desenvolver novo logotipo da empresa',
          projectId: 4,
          projectName: 'Redesign Identidade Visual',
          assignee: 'Miguel Santos',
          status: 'Concluído',
          priority: 'Alta',
          dueDate: '2024-02-15',
          createdDate: '2024-01-15',
          tags: ['Logo', 'Design']
        },
        {
          id: 18,
          title: 'Manual de identidade',
          description: 'Criar guia de uso da nova identidade visual',
          projectId: 4,
          projectName: 'Redesign Identidade Visual',
          assignee: 'Carla Mendes',
          status: 'Em Progresso',
          priority: 'Média',
          dueDate: '2024-03-10',
          createdDate: '2024-02-01',
          tags: ['Manual', 'Branding']
        }
      ]
    },
    {
      id: 5,
      name: 'UI/UX App Mobile',
      client: 'StartupXYZ',
      status: 'Revisão',
      priority: 'Alta',
      progress: 0, // Será calculado automaticamente
      startDate: '2024-02-05',
      endDate: '2024-03-05',
      budget: 'R$ 18.000',
      team: ['Laura', 'Ana'],
      description: 'Design completo da interface do aplicativo mobile',
      boardId: 2,
      linkedClientIds: [],
      clientNotifications: {},
      tasks: [
        {
          id: 6,
          title: 'Wireframes das telas',
          description: 'Criar estrutura básica das telas do app',
          projectId: 5,
          projectName: 'UI/UX App Mobile',
          assignee: 'Laura Costa',
          status: 'Concluído',
          priority: 'Média',
          dueDate: '2024-02-15',
          createdDate: '2024-02-08',
          tags: ['Wireframes', 'UX']
        },
        {
          id: 19,
          title: 'Protótipos interativos',
          description: 'Desenvolver protótipos clicáveis no Figma',
          projectId: 5,
          projectName: 'UI/UX App Mobile',
          assignee: 'Ana Silva',
          status: 'Concluído',
          priority: 'Alta',
          dueDate: '2024-02-25',
          createdDate: '2024-02-10',
          tags: ['Protótipo', 'Figma']
        },
        {
          id: 20,
          title: 'Testes de usabilidade',
          description: 'Executar testes com usuários finais',
          projectId: 5,
          projectName: 'UI/UX App Mobile',
          assignee: 'Laura Costa',
          status: 'Em Progresso',
          priority: 'Baixa',
          dueDate: '2024-03-05',
          createdDate: '2024-02-20',
          tags: ['Testes', 'UX']
        }
      ]
    },
    {
      id: 6,
      name: 'Campanha Digital Q1',
      client: 'TechCorp',
      status: 'Planejamento',
      priority: 'Média',
      progress: 0, // Será calculado automaticamente
      startDate: '2024-03-01',
      endDate: '2024-05-31',
      budget: 'R$ 35.000',
      team: ['Roberto', 'Fernanda'],
      description: 'Estratégia de marketing digital para primeiro trimestre',
      boardId: 3,
      linkedClientIds: [],
      clientNotifications: {},
      tasks: [
        {
          id: 7,
          title: 'Estratégia de conteúdo',
          description: 'Definir linha editorial e calendário de posts',
          projectId: 6,
          projectName: 'Campanha Digital Q1',
          assignee: 'Fernanda Lima',
          status: 'Pendente',
          priority: 'Alta',
          dueDate: '2024-03-15',
          createdDate: '2024-02-25',
          tags: ['Estratégia', 'Conteúdo']
        },
        {
          id: 21,
          title: 'Criação de assets visuais',
          description: 'Desenvolver peças gráficas para campanha',
          projectId: 6,
          projectName: 'Campanha Digital Q1',
          assignee: 'Roberto Silva',
          status: 'Pendente',
          priority: 'Média',
          dueDate: '2024-03-20',
          createdDate: '2024-02-28',
          tags: ['Design', 'Marketing']
        },
        {
          id: 22,
          title: 'Configuração de anúncios',
          description: 'Setup das campanhas no Google Ads e Facebook',
          projectId: 6,
          projectName: 'Campanha Digital Q1',
          assignee: 'Fernanda Lima',
          status: 'Pendente',
          priority: 'Alta',
          dueDate: '2024-04-01',
          createdDate: '2024-03-01',
          tags: ['Ads', 'Configuração']
        }
      ]
    },
    {
      id: 7,
      name: 'Conteúdo Blog Corporativo',
      client: 'Empresa ABC',
      status: 'Em Progresso',
      priority: 'Baixa',
      progress: 0, // Será calculado automaticamente
      startDate: '2024-02-20',
      endDate: '2024-04-20',
      budget: 'R$ 12.000',
      team: ['Fernanda'],
      description: 'Criação de conteúdo mensal para blog corporativo',
      boardId: 3,
      linkedClientIds: [],
      clientNotifications: {},
      tasks: [
        {
          id: 23,
          title: 'Planejamento editorial',
          description: 'Definir temas e cronograma de publicações',
          projectId: 7,
          projectName: 'Conteúdo Blog Corporativo',
          assignee: 'Fernanda Lima',
          status: 'Concluído',
          priority: 'Alta',
          dueDate: '2024-02-28',
          createdDate: '2024-02-20',
          tags: ['Planejamento', 'Editorial']
        },
        {
          id: 24,
          title: 'Artigos técnicos (5 posts)',
          description: 'Escrever 5 artigos sobre tecnologia',
          projectId: 7,
          projectName: 'Conteúdo Blog Corporativo',
          assignee: 'Fernanda Lima',
          status: 'Em Progresso',
          priority: 'Média',
          dueDate: '2024-03-30',
          createdDate: '2024-03-01',
          tags: ['Conteúdo', 'Tecnologia']
        },
        {
          id: 25,
          title: 'SEO e otimização',
          description: 'Otimizar posts para mecanismos de busca',
          projectId: 7,
          projectName: 'Conteúdo Blog Corporativo',
          assignee: 'Fernanda Lima',
          status: 'Pendente',
          priority: 'Baixa',
          dueDate: '2024-04-15',
          createdDate: '2024-03-05',
          tags: ['SEO', 'Otimização']
        }
      ]
    },
    {
      id: 8,
      name: 'Consultoria Processos',
      client: 'DataCorp',
      status: 'Concluído',
      priority: 'Alta',
      progress: 0, // Será calculado automaticamente
      startDate: '2023-12-01',
      endDate: '2024-02-15',
      budget: 'R$ 55.000',
      team: ['Ricardo', 'Patricia'],
      description: 'Otimização de processos internos e automação',
      boardId: 4,
      linkedClientIds: [],
      clientNotifications: {},
      tasks: [
        {
          id: 26,
          title: 'Mapeamento de processos',
          description: 'Documentar todos os processos atuais',
          projectId: 8,
          projectName: 'Consultoria Processos',
          assignee: 'Ricardo Alves',
          status: 'Concluído',
          priority: 'Alta',
          dueDate: '2023-12-20',
          createdDate: '2023-12-01',
          tags: ['Mapeamento', 'Processos']
        },
        {
          id: 27,
          title: 'Análise de gargalos',
          description: 'Identificar pontos de melhoria nos processos',
          projectId: 8,
          projectName: 'Consultoria Processos',
          assignee: 'Patricia Costa',
          status: 'Concluído',
          priority: 'Alta',
          dueDate: '2024-01-10',
          createdDate: '2023-12-15',
          tags: ['Análise', 'Otimização']
        },
        {
          id: 28,
          title: 'Implementação de melhorias',
          description: 'Aplicar otimizações identificadas',
          projectId: 8,
          projectName: 'Consultoria Processos',
          assignee: 'Ricardo Alves',
          status: 'Concluído',
          priority: 'Média',
          dueDate: '2024-02-01',
          createdDate: '2024-01-05',
          tags: ['Implementação', 'Melhoria']
        },
        {
          id: 29,
          title: 'Treinamento da equipe',
          description: 'Capacitar equipe nos novos processos',
          projectId: 8,
          projectName: 'Consultoria Processos',
          assignee: 'Patricia Costa',
          status: 'Concluído',
          priority: 'Média',
          dueDate: '2024-02-15',
          createdDate: '2024-01-20',
          tags: ['Treinamento', 'Capacitação']
        }
      ]
    }
  ];

  // Função para calcular progresso baseado nas tarefas
  const calculateProjectProgress = (project: Project): number => {
    const tasks = project.tasks || [];
    if (tasks.length === 0) return 0;
    
    const completedTasks = tasks.filter(task => task.status === 'Concluído').length;
    return Math.round((completedTasks / tasks.length) * 100);
  };

  // Estados com dados carregados do localStorage
  const [boards, setBoards] = useState<Board[]>(() => 
    loadFromStorage('tabeleon_boards', initialBoards)
  );
  
  const [projects, setProjects] = useState<Project[]>(() => {
    const loadedProjects = loadFromStorage('tabeleon_projects', initialProjects);
    // Calcular progresso para cada projeto baseado nas tarefas
    return loadedProjects.map(project => ({
      ...project,
      progress: calculateProjectProgress(project)
    }));
  });

  // Recalcular progresso sempre que as tarefas mudarem
  useEffect(() => {
    setProjects(prevProjects => 
      prevProjects.map(project => ({
        ...project,
        progress: calculateProjectProgress(project)
      }))
    );
  }, [projects.map(p => p.tasks).flat()]);

  // Função para atualizar projeto (incluindo recálculo de progresso)
  const updateProject = (updatedProject: Project) => {
    const projectWithProgress = {
      ...updatedProject,
      progress: calculateProjectProgress(updatedProject)
    };
    
    setProjects(prevProjects => 
      prevProjects.map(project => 
        project.id === updatedProject.id ? projectWithProgress : project
      )
    );
  };

  // Função para adicionar tarefa a um projeto
  const addTaskToProject = (projectId: number, newTask: Omit<Task, 'id'>) => {
    const taskWithId: Task = {
      ...newTask,
      id: Date.now()
    };

    setProjects(prevProjects => 
      prevProjects.map(project => 
        project.id === projectId 
          ? { 
              ...project, 
              tasks: [...(project.tasks || []), taskWithId],
              progress: calculateProjectProgress({
                ...project,
                tasks: [...(project.tasks || []), taskWithId]
              })
            }
          : project
      )
    );
  };

  // Função para atualizar tarefa
  const updateTask = (taskId: number, updatedTask: Partial<Task>) => {
    setProjects(prevProjects => 
      prevProjects.map(project => ({
        ...project,
        tasks: (project.tasks || []).map(task => 
          task.id === taskId ? { ...task, ...updatedTask } : task
        ),
        progress: calculateProjectProgress({
          ...project,
          tasks: (project.tasks || []).map(task => 
            task.id === taskId ? { ...task, ...updatedTask } : task
          )
        })
      }))
    );
  };

  // Função para remover tarefa
  const removeTask = (taskId: number) => {
    setProjects(prevProjects => 
      prevProjects.map(project => ({
        ...project,
        tasks: (project.tasks || []).filter(task => task.id !== taskId),
        progress: calculateProjectProgress({
          ...project,
          tasks: (project.tasks || []).filter(task => task.id !== taskId)
        })
      }))
    );
  };

  // Salvar boards no localStorage sempre que mudarem
  useEffect(() => {
    try {
      localStorage.setItem('tabeleon_boards', JSON.stringify(boards));
    } catch (error) {
      console.error('Erro ao salvar boards no localStorage:', error);
    }
  }, [boards]);

  // Salvar projects no localStorage sempre que mudarem
  useEffect(() => {
    try {
      localStorage.setItem('tabeleon_projects', JSON.stringify(projects));
    } catch (error) {
      console.error('Erro ao salvar projects no localStorage:', error);
    }
  }, [projects]);

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'projects':
        return (
          <Projects 
            boards={boards} 
            setBoards={setBoards} 
            projects={projects} 
            setProjects={setProjects}
            onUpdateProject={updateProject}
            onAddTask={addTaskToProject}
            onUpdateTask={updateTask}
            onRemoveTask={removeTask}
          />
        );
      case 'whatsapp':
        return <WhatsAppChat />;
      case 'tasks':
        return (
          <Tasks 
            projects={projects} 
            onAddTask={addTaskToProject}
            onUpdateTask={updateTask}
            onRemoveTask={removeTask}
          />
        );
      case 'checklists':
        return <Checklists />;
      case 'clients':
        return <Clients />;
      case 'reports':
        return <Reports />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <main className="flex-1 ml-64">
        {renderActiveView()}
      </main>
    </div>
  );
}

export default App;