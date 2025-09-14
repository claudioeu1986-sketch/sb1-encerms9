import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Calendar, 
  Users, 
  Clock,
  CheckSquare,
  AlertTriangle,
  Flag,
  MoreVertical,
  X,
  Save,
  Edit,
  Trash2,
  MessageSquare,
  User,
  DollarSign,
  Target,
  Palette,
  Smile,
  Eye,
  Edit2,
  Check,
  GripVertical
} from 'lucide-react';
import { Project, Task } from '../types';
import ClientLinkModal from './ClientLinkModal';
import { whatsappContacts } from '../data/whatsappContacts';

interface Board {
  id: number;
  name: string;
  department: string;
  color: string;
  icon: string;
  description: string;
}

interface ProjectsProps {
  boards: Board[];
  setBoards: React.Dispatch<React.SetStateAction<Board[]>>;
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  onUpdateProject: (project: Project) => void;
  onAddTask: (projectId: number, task: Omit<Task, 'id'>) => void;
  onUpdateTask: (taskId: number, updates: Partial<Task>) => void;
  onRemoveTask: (taskId: number) => void;
}

const Projects: React.FC<ProjectsProps> = ({ 
  boards, 
  setBoards, 
  projects, 
  setProjects, 
  onUpdateProject,
  onAddTask,
  onUpdateTask,
  onRemoveTask
}) => {
  const [selectedBoard, setSelectedBoard] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [showBoardModal, setShowBoardModal] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [editingBoard, setEditingBoard] = useState<Board | null>(null);
  const [showClientLinkModal, setShowClientLinkModal] = useState(false);
  const [linkingProject, setLinkingProject] = useState<Project | null>(null);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [taskProject, setTaskProject] = useState<Project | null>(null);
  const [draggedProject, setDraggedProject] = useState<Project | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null);
  const [editingColumn, setEditingColumn] = useState<string | null>(null);
  const [editingColumnName, setEditingColumnName] = useState('');
  const [showAddColumn, setShowAddColumn] = useState(false);
  const [newColumnName, setNewColumnName] = useState('');
  const [customColumns, setCustomColumns] = useState<string[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const [newProject, setNewProject] = useState({
    name: '',
    client: '',
    status: 'Planejamento',
    priority: 'Média',
    startDate: '',
    endDate: '',
    budget: '',
    description: '',
    boardId: 1,
    team: [] as string[]
  });

  const [newBoard, setNewBoard] = useState({
    name: '',
    department: '',
    color: 'bg-blue-500',
    icon: '💻',
  });

  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    assignee: '',
    status: 'Pendente' as Task['status'],
    priority: 'Média' as Task['priority'],
    dueDate: '',
    tags: [] as string[]
  });

  const availableColors = [
    'bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-red-500',
    'bg-orange-500', 'bg-pink-500', 'bg-indigo-500', 'bg-teal-500'
  ];

  const availableIcons = ['💻', '🎨', '📈', '🤝', '🚀', '⚡', '🎯', '🔧'];

  const kanbanColumns = [
    { id: 'Planejamento', title: 'Planejamento', color: 'bg-gray-100', name: 'Planejamento' },
    { id: 'Em Progresso', title: 'Em Progresso', color: 'bg-blue-100', name: 'Em Progresso' },
    { id: 'Revisão', title: 'Revisão', color: 'bg-orange-100', name: 'Revisão' },
    { id: 'Concluído', title: 'Concluído', color: 'bg-green-100', name: 'Concluído' }
  ];

  // Filtrar projetos baseado no quadro selecionado
  const filteredProjects = selectedBoard 
    ? projects.filter(project => project.boardId === selectedBoard)
    : projects;

  // Filtrar por termo de busca
  const searchFilteredProjects = filteredProjects.filter(project =>
    project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.client.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Obter cor do quadro para um projeto
  const getBoardColor = (boardId: number) => {
    const board = boards.find(b => b.id === boardId);
    if (!board) return 'border-l-gray-500';
    
    // Mapear cores de background para border-left
    const colorMap: { [key: string]: string } = {
      'bg-blue-500': 'border-l-blue-500',
      'bg-green-500': 'border-l-green-500', 
      'bg-purple-500': 'border-l-purple-500',
      'bg-red-500': 'border-l-red-500',
      'bg-orange-500': 'border-l-orange-500',
      'bg-pink-500': 'border-l-pink-500',
      'bg-indigo-500': 'border-l-indigo-500',
      'bg-teal-500': 'border-l-teal-500'
    };
    
    return colorMap[board.color] || 'border-l-gray-500';
  };

  // Obter nome do quadro para um projeto
  const getBoardName = (boardId: number) => {
    const board = boards.find(b => b.id === boardId);
    return board?.name || 'Sem Quadro';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Concluído': return 'bg-green-100 text-green-700 border-green-200';
      case 'Em Progresso': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Revisão': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Planejamento': return 'bg-gray-100 text-gray-700 border-gray-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Alta': return 'text-red-600';
      case 'Média': return 'text-orange-600';
      case 'Baixa': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  const getDaysUntilDue = (endDate: string) => {
    const today = new Date();
    const due = new Date(endDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const handleCreateProject = () => {
    setEditingProject(null);
    setNewProject({
      name: '',
      client: '',
      status: 'Planejamento',
      priority: 'Média',
      startDate: '',
      endDate: '',
      budget: '',
      description: '',
      boardId: selectedBoard || 1,
      team: []
    });
    setShowProjectModal(true);
  };

  const handleEditProject = (project: Project) => {
    setEditingProject(project);
    setNewProject({
      name: project.name,
      client: project.client,
      status: project.status,
      priority: project.priority,
      startDate: project.startDate,
      endDate: project.endDate,
      budget: project.budget,
      description: project.description,
      boardId: project.boardId,
      team: [...project.team]
    });
    setShowProjectModal(true);
  };

  const handleSaveProject = () => {
    if (!newProject.name.trim() || !newProject.client.trim()) return;

    const projectData: Project = {
      id: editingProject?.id || Date.now(),
      name: newProject.name,
      client: newProject.client,
      status: newProject.status,
      priority: newProject.priority,
      progress: editingProject?.progress || 0,
      startDate: newProject.startDate,
      endDate: newProject.endDate,
      budget: newProject.budget,
      team: newProject.team,
      description: newProject.description,
      boardId: newProject.boardId,
      tasks: editingProject?.tasks || [],
      linkedClientIds: editingProject?.linkedClientIds || [],
      clientNotifications: editingProject?.clientNotifications || {}
    };

    if (editingProject) {
      onUpdateProject(projectData);
    } else {
      setProjects(prev => [...prev, projectData]);
    }

    setShowProjectModal(false);
  };

  const handleDeleteProject = (projectId: number) => {
    if (confirm('Tem certeza que deseja excluir este projeto?')) {
      setProjects(prev => prev.filter(p => p.id !== projectId));
    }
  };

  const handleCreateBoard = () => {
    setEditingBoard(null);
    setNewBoard({
      name: '',
      department: '',
      color: 'bg-blue-500',
      icon: '💻',
      description: ''
    });
    setShowBoardModal(true);
  };

  const handleEditBoard = (board: Board) => {
    setEditingBoard(board);
    setNewBoard({
      name: board.name,
      department: board.department,
      color: board.color,
      icon: board.icon,
      description: board.description
    });
    setShowBoardModal(true);
  };

  const handleSaveBoard = () => {
    if (!newBoard.name.trim()) return;

    const boardData: Board = {
      id: editingBoard?.id || Date.now(),
      name: newBoard.name,
      department: newBoard.department,
      color: newBoard.color,
      icon: newBoard.icon,
      description: newBoard.description
    };

    if (editingBoard) {
      setBoards(prev => prev.map(board => 
        board.id === editingBoard.id ? boardData : board
      ));
    } else {
      setBoards(prev => [...prev, boardData]);
    }

    setShowBoardModal(false);
  };

  const handleDeleteBoard = (boardId: number) => {
    const projectsInBoard = projects.filter(p => p.boardId === boardId);
    if (projectsInBoard.length > 0) {
      alert('Não é possível excluir um quadro que possui projetos. Mova ou exclua os projetos primeiro.');
      return;
    }

    if (confirm('Tem certeza que deseja excluir este quadro?')) {
      setBoards(prev => prev.filter(b => b.id !== boardId));
      if (selectedBoard === boardId) {
        setSelectedBoard(null);
      }
    }
  };

  const handleLinkClient = (project: Project) => {
    setLinkingProject(project);
    setShowClientLinkModal(true);
  };

  const handleSaveClientLink = (clientIds: number[], notifications: any) => {
    if (linkingProject) {
      const updatedProject = {
        ...linkingProject,
        linkedClientIds: clientIds,
        clientNotifications: notifications
      };
      onUpdateProject(updatedProject);
    }
    setShowClientLinkModal(false);
    setLinkingProject(null);
  };

  const handleAddTask = (project: Project) => {
    setTaskProject(project);
    setNewTask({
      title: '',
      description: '',
      assignee: '',
      status: 'Pendente',
      priority: 'Média',
      dueDate: '',
      tags: []
    });
    setShowTaskModal(true);
  };

  const handleSaveTask = () => {
    if (!newTask.title.trim() || !taskProject) return;

    const taskData: Omit<Task, 'id'> = {
      title: newTask.title,
      description: newTask.description,
      projectId: taskProject.id,
      projectName: taskProject.name,
      assignee: newTask.assignee,
      status: newTask.status,
      priority: newTask.priority,
      dueDate: newTask.dueDate,
      createdDate: new Date().toISOString().split('T')[0],
      tags: newTask.tags
    };

    onAddTask(taskProject.id, taskData);
    setShowTaskModal(false);
    setTaskProject(null);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setNewTask({
      title: task.title,
      description: task.description,
      assignee: task.assignee,
      status: task.status,
      priority: task.priority,
      dueDate: task.dueDate,
      tags: [...task.tags]
    });
    setShowTaskModal(true);
  };

  const handleDeleteTask = (taskId: number) => {
    if (confirm('Tem certeza que deseja excluir esta tarefa?')) {
      onRemoveTask(taskId);
    }
  };

  const toggleTaskStatus = (taskId: number) => {
    const task = selectedProject?.tasks?.find(t => t.id === taskId);
    if (task) {
      const newStatus = task.status === 'Concluído' ? 'Pendente' : 'Concluído';
      onUpdateTask(taskId, { status: newStatus });
    }
  };

  const handleDragStart = (e: React.DragEvent, project: Project) => {
    setDraggedProject(project);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragEnd = () => {
    setDraggedProject(null);
    setDragOverColumn(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDragEnter = (columnId: string) => {
    setDragOverColumn(columnId);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    // Só remove o highlight se realmente saiu da coluna
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = e.clientX;
    const y = e.clientY;
    
    if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) {
      setDragOverColumn(null);
    }
  };

  const handleDrop = (e: React.DragEvent, newStatus: string) => {
    e.preventDefault();
    
    if (draggedProject && draggedProject.status !== newStatus) {
      const updatedProject = {
        ...draggedProject,
        status: newStatus
      };
      onUpdateProject(updatedProject);
    }
    
    setDraggedProject(null);
    setDragOverColumn(null);
  };

  const handleEditColumn = (columnId: string, currentName: string) => {
    setEditingColumn(columnId);
    setEditingColumnName(currentName);
  };

  const handleSaveColumnName = (columnId: string) => {
    // Logic to save column name
    setEditingColumn(null);
    setEditingColumnName('');
  };

  const handleCancelEdit = () => {
    setEditingColumn(null);
    setEditingColumnName('');
  };

  const handleDeleteColumn = (columnId: string) => {
    if (confirm('Tem certeza que deseja excluir esta coluna?')) {
      setCustomColumns(prev => prev.filter(id => id !== columnId));
    }
  };

  const renderKanbanView = () => {
    const currentBoardName = selectedBoard 
      ? boards.find(b => b.id === selectedBoard)?.name || 'Quadro'
      : 'Todos os Projetos';

    return (
      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{currentBoardName}</h1>
            <p className="text-gray-600">
              {selectedBoard 
                ? boards.find(b => b.id === selectedBoard)?.description || ''
                : 'Visualização Kanban de todos os projetos organizados por status'
              }
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Buscar projetos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button 
              onClick={handleCreateProject}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors"
            >
              <Plus className="w-5 h-5" />
              <span>Novo Projeto</span>
            </button>
          </div>
        </div>

        {/* Kanban Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 min-h-[600px]">
          {kanbanColumns.map((column) => {
            const columnProjects = searchFilteredProjects.filter(project => project.status === column.id);
            
            // Ordenar projetos por prioridade (Alta > Média > Baixa)
            const sortedColumnProjects = columnProjects.sort((a, b) => {
              const priorityOrder = { 'Alta': 3, 'Média': 2, 'Baixa': 1 };
              return priorityOrder[b.priority as keyof typeof priorityOrder] - priorityOrder[a.priority as keyof typeof priorityOrder];
            });
            
            return (
              <div 
                key={column.id} 
                className={`bg-white rounded-xl shadow-sm border-2 transition-all ${
                  dragOverColumn === column.id 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-200'
                }`}
                onDragOver={handleDragOver}
                onDragEnter={() => handleDragEnter(column.id)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, column.id)}
              >
                <div className={`p-4 ${column.color} rounded-t-xl`}>
                  <div className="flex items-center justify-between">
                    {editingColumn === column.id ? (
                      <div className="flex items-center space-x-2 flex-1">
                        <input
                          type="text"
                          value={editingColumnName}
                          onChange={(e) => setEditingColumnName(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && handleSaveColumnName(column.id)}
                          className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          autoFocus
                        />
                        <button
                          onClick={() => handleSaveColumnName(column.id)}
                          className="p-1 text-green-600 hover:bg-green-100 rounded transition-colors"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          onClick={handleCancelEdit}
                          className="p-1 text-red-600 hover:bg-red-100 rounded transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-center space-x-2">
                          <h3 className="font-semibold text-gray-800">{column.name}</h3>
                          {customColumns.includes(column.id) && (
                            <div className="flex items-center space-x-1">
                              <button
                                onClick={() => handleEditColumn(column.id, column.name)}
                                className="p-1 text-gray-600 hover:bg-white hover:bg-opacity-50 rounded transition-colors"
                              >
                                <Edit2 className="w-3 h-3" />
                              </button>
                              <button
                                onClick={() => handleDeleteColumn(column.id)}
                                className="p-1 text-red-600 hover:bg-red-100 hover:bg-opacity-50 rounded transition-colors"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          )}
                        </div>
                        <span className="bg-white bg-opacity-70 text-gray-700 px-2 py-1 rounded-full text-sm font-medium">
                          {sortedColumnProjects.length}
                        </span>
                      </>
                    )}
                  </div>
                </div>
                
                <div className="p-4 space-y-4 min-h-[500px]">
                  {sortedColumnProjects.map((project) => {
                    const daysUntilDue = getDaysUntilDue(project.endDate);
                    const isOverdue = daysUntilDue < 0 && project.status !== 'Concluído';
                    const boardColor = getBoardColor(project.boardId);
                    const boardName = getBoardName(project.boardId);
                    
                    return (
                      <div 
                        key={project.id} 
                        draggable
                        onDragStart={(e) => handleDragStart(e, project)}
                        onDragEnd={handleDragEnd}
                        onClick={() => setSelectedProject(project)}
                        className={`bg-white rounded-lg border-l-4 ${boardColor} shadow-sm hover:shadow-md transition-all group cursor-move ${
                          draggedProject?.id === project.id ? 'opacity-50 scale-95' : ''
                        }`}
                      >
                        {/* Drag Handle */}
                        <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <GripVertical className="w-4 h-4 text-gray-400" />
                        </div>
                        
                        <div className="p-4">
                          {/* Header */}
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <h4 className="font-semibold text-gray-900 mb-1">{project.name}</h4>
                              <p className="text-sm text-gray-600">{project.client}</p>
                              <p className="text-xs text-gray-500 mt-1">{boardName}</p>
                            </div>
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                              <div className="relative">
                                <button className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
                                  <MoreVertical className="w-4 h-4 text-gray-400" />
                                </button>
                                <div className="absolute right-0 top-8 bg-white border border-gray-200 rounded-lg shadow-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10 w-48">
                                  <button 
                                    onClick={() => handleEditProject(project)}
                                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
                                  >
                                    <Edit className="w-4 h-4" />
                                    <span>Editar Projeto</span>
                                  </button>
                                  <button 
                                    onClick={() => handleLinkClient(project)}
                                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
                                  >
                                    <MessageSquare className="w-4 h-4" />
                                    <span>Vincular Cliente</span>
                                  </button>
                                  <button 
                                    onClick={() => handleAddTask(project)}
                                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
                                  >
                                    <Plus className="w-4 h-4" />
                                    <span>Nova Tarefa</span>
                                  </button>
                                  <button 
                                    onClick={() => handleDeleteProject(project.id)}
                                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center space-x-2"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                    <span>Excluir</span>
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Priority and Status */}
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center space-x-2">
                              <Flag className={`w-4 h-4 ${getPriorityColor(project.priority)}`} />
                              <span className={`text-xs font-medium ${getPriorityColor(project.priority)}`}>
                                {project.priority}
                              </span>
                            </div>
                            {isOverdue && (
                              <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full">
                                {Math.abs(daysUntilDue)} dias atrasado
                              </span>
                            )}
                          </div>

                          {/* Progress */}
                          <div className="mb-3">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xs text-gray-600">Progresso</span>
                              <span className="text-xs font-medium text-gray-900">{project.progress}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${project.progress}%` }}
                              ></div>
                            </div>
                          </div>

                          {/* Tasks Summary */}
                          {project.tasks && project.tasks.length > 0 && (
                            <div className="mb-3">
                              <div className="flex items-center justify-between text-xs text-gray-600 mb-2">
                                <span>Tarefas</span>
                                <span>{project.tasks.filter(t => t.status === 'Concluído').length}/{project.tasks.length}</span>
                              </div>
                              <div className="space-y-1">
                                {project.tasks.slice(0, 3).map((task) => (
                                  <div key={task.id} className="flex items-center space-x-2">
                                    <div className={`w-2 h-2 rounded-full ${
                                      task.status === 'Concluído' ? 'bg-green-500' :
                                      task.status === 'Em Progresso' ? 'bg-blue-500' :
                                      task.status === 'Em Revisão' ? 'bg-orange-500' :
                                      'bg-gray-300'
                                    }`}></div>
                                    <span className="text-xs text-gray-700 truncate">{task.title}</span>
                                  </div>
                                ))}
                                {project.tasks.length > 3 && (
                                  <p className="text-xs text-gray-500">+{project.tasks.length - 3} mais...</p>
                                )}
                              </div>
                            </div>
                          )}

                          {/* Team and Date */}
                          <div className="flex items-center justify-between text-xs text-gray-500">
                            <div className="flex items-center space-x-1">
                              <Users className="w-3 h-3" />
                              <span>{project.team.length}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Calendar className="w-3 h-3" />
                              <span>{new Date(project.endDate).toLocaleDateString('pt-BR')}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* Empty State */}
                  {sortedColumnProjects.length === 0 && (
                    <div className="text-center py-12">
                      <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Target className="w-6 h-6 text-gray-400" />
                      </div>
                      <p className="text-sm text-gray-500">
                        {dragOverColumn === column.id ? 'Solte aqui para mover' : 'Nenhum projeto'}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="p-8">
      {/* Board Selection */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Projetos</h1>
          <button 
            onClick={handleCreateBoard}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Novo Quadro</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-4">
          {/* Todos os Projetos - Formato Kanban */}
          <button
            onClick={() => setSelectedBoard(null)}
            className={`p-4 rounded-xl border-2 transition-all hover:shadow-md ${
              selectedBoard === null
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                <span className="text-xl">📊</span>
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-gray-900">Todos os Projetos</h3>
                <p className="text-sm text-gray-600">Visualização geral</p>
                <p className="text-xs text-gray-500">{projects.length} projetos</p>
              </div>
            </div>
          </button>

          {/* Quadros Individuais */}
          {boards.map((board) => {
            const boardProjects = projects.filter(p => p.boardId === board.id);
            
            return (
              <div key={board.id} className="relative group">
                <button
                  onClick={() => setSelectedBoard(board.id)}
                  className={`p-4 rounded-xl border-2 transition-all hover:shadow-md ${
                    selectedBoard === board.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 ${board.color} rounded-lg flex items-center justify-center`}>
                      <span className="text-xl">{board.icon}</span>
                    </div>
                    <div className="text-left">
                      <h3 className="font-semibold text-gray-900">{board.name}</h3>
                      <p className="text-sm text-gray-600">{board.department}</p>
                      <p className="text-xs text-gray-500">{boardProjects.length} projetos</p>
                    </div>
                  </div>
                </button>

                {/* Board Actions */}
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="flex items-center space-x-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEditBoard(board);
                      }}
                      className="p-1 bg-white hover:bg-gray-100 rounded-lg shadow-sm transition-colors"
                    >
                      <Edit className="w-3 h-3 text-gray-600" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteBoard(board.id);
                      }}
                      className="p-1 bg-white hover:bg-red-50 rounded-lg shadow-sm transition-colors"
                    >
                      <Trash2 className="w-3 h-3 text-red-600" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Kanban View */}
      {renderKanbanView()}

      {/* Project Modal */}
      {showProjectModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-900">
                  {editingProject ? 'Editar Projeto' : 'Novo Projeto'}
                </h3>
                <button 
                  onClick={() => setShowProjectModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nome do Projeto *
                  </label>
                  <input
                    type="text"
                    value={newProject.name}
                    onChange={(e) => setNewProject({...newProject, name: e.target.value})}
                    placeholder="Digite o nome do projeto..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cliente *
                  </label>
                  <input
                    type="text"
                    value={newProject.client}
                    onChange={(e) => setNewProject({...newProject, client: e.target.value})}
                    placeholder="Nome do cliente..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Quadro
                  </label>
                  <select
                    value={newProject.boardId}
                    onChange={(e) => setNewProject({...newProject, boardId: parseInt(e.target.value)})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {boards.map(board => (
                      <option key={board.id} value={board.id}>
                        {board.icon} {board.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status
                  </label>
                  <select
                    value={newProject.status}
                    onChange={(e) => setNewProject({...newProject, status: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="Planejamento">Planejamento</option>
                    <option value="Em Progresso">Em Progresso</option>
                    <option value="Revisão">Revisão</option>
                    <option value="Concluído">Concluído</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Prioridade
                  </label>
                  <select
                    value={newProject.priority}
                    onChange={(e) => setNewProject({...newProject, priority: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="Baixa">Baixa</option>
                    <option value="Média">Média</option>
                    <option value="Alta">Alta</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Orçamento
                  </label>
                  <input
                    type="text"
                    value={newProject.budget}
                    onChange={(e) => setNewProject({...newProject, budget: e.target.value})}
                    placeholder="R$ 0,00"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Data de Início
                  </label>
                  <input
                    type="date"
                    value={newProject.startDate}
                    onChange={(e) => setNewProject({...newProject, startDate: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Data de Entrega
                  </label>
                  <input
                    type="date"
                    value={newProject.endDate}
                    onChange={(e) => setNewProject({...newProject, endDate: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Descrição
                </label>
                <textarea
                  value={newProject.description}
                  onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                  placeholder="Descreva o projeto..."
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Equipe (separada por vírgula)
                </label>
                <input
                  type="text"
                  value={newProject.team.join(', ')}
                  onChange={(e) => setNewProject({
                    ...newProject, 
                    team: e.target.value.split(',').map(member => member.trim()).filter(member => member)
                  })}
                  placeholder="Ana Silva, Carlos Santos, Maria Lima..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 bg-gray-50">
              <div className="flex items-center justify-between">
                {editingProject && (
                  <button 
                    onClick={() => handleDeleteProject(editingProject.id)}
                    className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    Excluir Projeto
                  </button>
                )}
                <div className="flex items-center space-x-3 ml-auto">
                  <button 
                    onClick={() => setShowProjectModal(false)}
                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    Cancelar
                  </button>
                  <button 
                    onClick={handleSaveProject}
                    disabled={!newProject.name.trim() || !newProject.client.trim()}
                    className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg flex items-center space-x-2 transition-colors"
                  >
                    <Save className="w-4 h-4" />
                    <span>{editingProject ? 'Salvar Alterações' : 'Criar Projeto'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Board Modal */}
      {showBoardModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg mx-4">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-900">
                  {editingBoard ? 'Editar Quadro' : 'Novo Quadro'}
                </h3>
                <button 
                  onClick={() => setShowBoardModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome do Quadro *
                </label>
                <input
                  type="text"
                  value={newBoard.name}
                  onChange={(e) => setNewBoard({...newBoard, name: e.target.value})}
                  placeholder="Digite o nome do quadro..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Departamento
                </label>
                <input
                  type="text"
                  value={newBoard.department}
                  onChange={(e) => setNewBoard({...newBoard, department: e.target.value})}
                  placeholder="Ex: TI, Design, Marketing..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cor do Quadro
                </label>
                <div className="grid grid-cols-4 gap-3">
                  {availableColors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setNewBoard({...newBoard, color})}
                      className={`w-12 h-12 ${color} rounded-lg border-2 transition-all ${
                        newBoard.color === color ? 'border-gray-800 scale-110' : 'border-gray-300 hover:scale-105'
                      }`}
                    >
                      {newBoard.color === color && (
                        <CheckSquare className="w-6 h-6 text-white mx-auto" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ícone
                </label>
                <div className="grid grid-cols-4 gap-3">
                  {availableIcons.map((icon) => (
                    <button
                      key={icon}
                      onClick={() => setNewBoard({...newBoard, icon})}
                      className={`w-12 h-12 bg-gray-100 rounded-lg border-2 transition-all flex items-center justify-center text-xl ${
                        newBoard.icon === icon ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      {icon}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Descrição
                </label>
                <textarea
                  value={newBoard.description}
                  onChange={(e) => setNewBoard({...newBoard, description: e.target.value})}
                  placeholder="Descreva o propósito deste quadro..."
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 bg-gray-50">
              <div className="flex items-center justify-between">
                {editingBoard && (
                  <button 
                    onClick={() => handleDeleteBoard(editingBoard.id)}
                    className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    Excluir Quadro
                  </button>
                )}
                <div className="flex items-center space-x-3 ml-auto">
                  <button 
                    onClick={() => setShowBoardModal(false)}
                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    Cancelar
                  </button>
                  <button 
                    onClick={handleSaveBoard}
                    disabled={!newBoard.name.trim()}
                    className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg flex items-center space-x-2 transition-colors"
                  >
                    <Save className="w-4 h-4" />
                    <span>{editingBoard ? 'Salvar Alterações' : 'Criar Quadro'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-6xl max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 ${boards.find(b => b.id === selectedProject.boardId)?.color || 'bg-gray-500'} rounded-lg flex items-center justify-center text-white text-xl`}>
                    {boards.find(b => b.id === selectedProject.boardId)?.icon || '📁'}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{selectedProject.name}</h2>
                    <p className="text-gray-600">{selectedProject.client}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-gray-600" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Project Description */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Descrição do Projeto</h3>
                    <textarea
                      value={selectedProject.description}
                      onChange={(e) => {
                        const updatedProject = { ...selectedProject, description: e.target.value };
                        setSelectedProject(updatedProject);
                        onUpdateProject(updatedProject);
                      }}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                      rows={3}
                    />
                  </div>

                  {/* Tasks Section */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">
                        Tarefas ({(selectedProject.tasks || []).length})
                      </h3>
                      <button 
                        onClick={() => {
                          setEditingTask(null);
                          setNewTask({
                            title: '',
                            description: '',
                            projectId: selectedProject.id,
                            assignee: '',
                            status: 'Pendente',
                            priority: 'Média',
                            dueDate: '',
                            tags: []
                          });
                          setShowTaskModal(true);
                        }}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Nova Tarefa</span>
                      </button>
                    </div>

                    {/* Tasks List */}
                    <div className="space-y-3">
                      {(selectedProject.tasks || []).map((task) => {
                        const daysUntilDue = getDaysUntilDue(task.dueDate);
                        const isOverdue = daysUntilDue < 0 && task.status !== 'Concluído';
                        
                        return (
                          <div key={task.id} className={`p-4 border rounded-lg hover:shadow-sm transition-all ${
                            isOverdue ? 'border-red-200 bg-red-50' : 'border-gray-200 bg-gray-50'
                          }`}>
                            <div className="flex items-start justify-between">
                              <div className="flex items-start space-x-3 flex-1">
                                <button 
                                  onClick={() => toggleTaskStatus(task.id)}
                                  className={`mt-1 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                                    task.status === 'Concluído'
                                      ? 'bg-green-500 border-green-500 text-white' 
                                      : 'border-gray-300 hover:border-blue-500'
                                  }`}
                                >
                                  {task.status === 'Concluído' && <CheckSquare className="w-3 h-3" />}
                                </button>
                                <div className="flex-1">
                                  <h4 className={`font-medium mb-1 ${
                                    task.status === 'Concluído' ? 'text-gray-500 line-through' : 'text-gray-900'
                                  }`}>
                                    {task.title}
                                  </h4>
                                  <p className="text-sm text-gray-600 mb-2">{task.description}</p>
                                  
                                  <div className="flex flex-wrap items-center gap-3 text-xs">
                                    <div className="flex items-center space-x-1">
                                      <User className="w-3 h-3 text-gray-400" />
                                      <span className="text-gray-600">{task.assignee}</span>
                                    </div>
                                    <div className="flex items-center space-x-1">
                                      <Calendar className="w-3 h-3 text-gray-400" />
                                      <span className={`${isOverdue ? 'text-red-600 font-medium' : 'text-gray-600'}`}>
                                        {new Date(task.dueDate).toLocaleDateString('pt-BR')}
                                      </span>
                                    </div>
                                    <div className="flex items-center space-x-1">
                                      <Flag className={`w-3 h-3 ${getPriorityColor(task.priority)}`} />
                                      <span className={`${getPriorityColor(task.priority)}`}>
                                        {task.priority}
                                      </span>
                                    </div>
                                    <span className={`px-2 py-1 rounded-full font-medium ${getStatusColor(task.status)}`}>
                                      {task.status}
                                    </span>
                                  </div>

                                  {/* Tags */}
                                  {task.tags.length > 0 && (
                                    <div className="flex flex-wrap gap-1 mt-2">
                                      {task.tags.map((tag, index) => (
                                        <span key={index} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-lg">
                                          {tag}
                                        </span>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </div>
                              
                              <div className="flex items-center space-x-2 ml-4">
                                <button 
                                  onClick={() => handleEditTask(task)}
                                  className="p-1 hover:bg-gray-200 rounded-lg transition-colors"
                                >
                                  <Edit className="w-4 h-4 text-gray-600" />
                                </button>
                                <button 
                                  onClick={() => handleDeleteTask(task.id)}
                                  className="p-1 hover:bg-red-100 rounded-lg transition-colors"
                                >
                                  <Trash2 className="w-4 h-4 text-red-600" />
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                      
                      {(!selectedProject.tasks || selectedProject.tasks.length === 0) && (
                        <div className="text-center py-8 text-gray-500">
                          <CheckSquare className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                          <p>Nenhuma tarefa criada ainda</p>
                          <p className="text-sm">Clique em "Nova Tarefa" para começar</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                  {/* Project Status */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-3">Status do Projeto</h4>
                    <select
                      value={selectedProject.status}
                      onChange={(e) => {
                        const updatedProject = { ...selectedProject, status: e.target.value };
                        setSelectedProject(updatedProject);
                        onUpdateProject(updatedProject);
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="Planejamento">Planejamento</option>
                      <option value="Iniciado">Iniciado</option>
                      <option value="Em Progresso">Em Progresso</option>
                      <option value="Em Revisão">Em Revisão</option>
                      <option value="Concluído">Concluído</option>
                      <option value="Pausado">Pausado</option>
                    </select>
                  </div>

                  {/* Priority */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-3">Prioridade</h4>
                    <select
                      value={selectedProject.priority}
                      onChange={(e) => {
                        const updatedProject = { ...selectedProject, priority: e.target.value };
                        setSelectedProject(updatedProject);
                        onUpdateProject(updatedProject);
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="Baixa">Baixa</option>
                      <option value="Média">Média</option>
                      <option value="Alta">Alta</option>
                    </select>
                  </div>

                  {/* Progress */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-3">Progresso</h4>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Conclusão</span>
                      <span className="text-sm font-medium text-gray-900">{selectedProject.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className="bg-blue-500 h-3 rounded-full transition-all duration-300"
                        style={{ width: `${selectedProject.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Dates */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-3">Cronograma</h4>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm text-gray-600 mb-1">Data de Início</label>
                        <input
                          type="date"
                          value={selectedProject.startDate}
                          onChange={(e) => {
                            const updatedProject = { ...selectedProject, startDate: e.target.value };
                            setSelectedProject(updatedProject);
                            onUpdateProject(updatedProject);
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-gray-600 mb-1">Data de Término</label>
                        <input
                          type="date"
                          value={selectedProject.endDate}
                          onChange={(e) => {
                            const updatedProject = { ...selectedProject, endDate: e.target.value };
                            setSelectedProject(updatedProject);
                            onUpdateProject(updatedProject);
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Budget */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-3">Orçamento</h4>
                    <input
                      type="text"
                      value={selectedProject.budget}
                      onChange={(e) => {
                        const updatedProject = { ...selectedProject, budget: e.target.value };
                        setSelectedProject(updatedProject);
                        onUpdateProject(updatedProject);
                      }}
                      placeholder="R$ 0,00"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  {/* Team */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-3">Equipe</h4>
                    <div className="space-y-2">
                      {selectedProject.team.map((member, index) => (
                        <div key={index} className="flex items-center space-x-3 p-2 bg-white rounded-lg">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                            <span className="text-xs font-medium text-blue-600">
                              {member.split(' ').map(n => n[0]).join('').slice(0, 2)}
                            </span>
                          </div>
                          <span className="text-sm text-gray-900 flex-1">{member}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="space-y-3">
                    <button 
                      onClick={() => handleLinkClient(selectedProject)}
                      className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center justify-center space-x-2 transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Vincular Cliente</span>
                    </button>
                    <button 
                      onClick={() => handleEditProject(selectedProject)}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center justify-center space-x-2 transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                      <span>Editar Projeto</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Task Modal */}
      {showTaskModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-900">
                  {editingTask ? 'Editar Tarefa' : 'Nova Tarefa'} {taskProject && `- ${taskProject.name}`}
                </h3>
                <button 
                  onClick={() => setShowTaskModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Título da Tarefa *
                </label>
                <input
                  type="text"
                  value={newTask.title}
                  onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                  placeholder="Digite o título da tarefa..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Descrição
                </label>
                <textarea
                  value={newTask.description}
                  onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                  placeholder="Descreva a tarefa..."
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Responsável
                  </label>
                  <input
                    type="text"
                    value={newTask.assignee}
                    onChange={(e) => setNewTask({...newTask, assignee: e.target.value})}
                    placeholder="Nome do responsável"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Data de Vencimento
                  </label>
                  <input
                    type="date"
                    value={newTask.dueDate}
                    onChange={(e) => setNewTask({...newTask, dueDate: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status
                  </label>
                  <select
                    value={newTask.status}
                    onChange={(e) => setNewTask({...newTask, status: e.target.value as Task['status']})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="Pendente">Pendente</option>
                    <option value="Em Progresso">Em Progresso</option>
                    <option value="Em Revisão">Em Revisão</option>
                    <option value="Concluído">Concluído</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Prioridade
                  </label>
                  <select
                    value={newTask.priority}
                    onChange={(e) => setNewTask({...newTask, priority: e.target.value as Task['priority']})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="Baixa">Baixa</option>
                    <option value="Média">Média</option>
                    <option value="Alta">Alta</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tags (separadas por vírgula)
                </label>
                <input
                  type="text"
                  value={newTask.tags.join(', ')}
                  onChange={(e) => setNewTask({
                    ...newTask, 
                    tags: e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag)
                  })}
                  placeholder="Frontend, API, Design..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 bg-gray-50">
              <div className="flex items-center justify-end space-x-3">
                <button 
                  onClick={() => setShowTaskModal(false)}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleSaveTask}
                  disabled={!newTask.title.trim()}
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg flex items-center space-x-2 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingTask ? 'Salvar Alterações' : 'Criar Tarefa'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Client Link Modal */}
      {showClientLinkModal && linkingProject && (
        <ClientLinkModal
          isOpen={showClientLinkModal}
          onClose={() => {
            setShowClientLinkModal(false);
            setLinkingProject(null);
          }}
          onSave={handleSaveClientLink}
          whatsappContacts={whatsappContacts}
          currentClientName={linkingProject.client}
          currentClientIds={linkingProject.linkedClientIds}
          currentNotifications={linkingProject.clientNotifications}
        />
      )}
    </div>
  );
};

export default Projects;