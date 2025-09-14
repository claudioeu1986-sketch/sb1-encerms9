import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Paperclip, 
  Phone, 
  Video, 
  MoreVertical, 
  Search,
  Archive,
  Star,
  CheckCheck,
  X,
  Calendar,
  Users,
  Clock,
  DollarSign,
  Flag,
  CheckCircle,
  AlertCircle,
  FileText,
  Plus
} from 'lucide-react';

const WhatsAppChat: React.FC = () => {
  const [selectedChat, setSelectedChat] = useState(1);
  const [newMessage, setNewMessage] = useState('');
  const [showProjectSidebar, setShowProjectSidebar] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, chatId: 1, sender: 'client', content: 'Olá! Gostaria de uma atualização sobre o projeto do e-commerce', time: '14:20', status: 'sent' },
    { id: 2, chatId: 1, sender: 'me', content: 'Olá João! Claro, estamos com 75% do projeto concluído. A integração de pagamentos está funcionando perfeitamente.', time: '14:22', status: 'read' },
    { id: 3, chatId: 1, sender: 'client', content: 'Excelente! Quando podemos fazer um teste?', time: '14:25', status: 'sent' },
    { id: 4, chatId: 1, sender: 'me', content: 'Podemos agendar para amanhã às 15h. Vou enviar o link de acesso ao ambiente de homologação.', time: '14:27', status: 'delivered' },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const chats = [
    {
      id: 1,
      name: 'João Silva - TechCorp',
      lastMessage: 'Podemos agendar para amanhã às 15h...',
      time: '14:27',
      unread: 0,
      online: true,
      project: {
        id: 1,
        name: 'Website E-commerce Completo',
        client: 'TechCorp Ltda',
        status: 'Em Progresso',
        priority: 'Alta',
        progress: 75,
        startDate: '2024-01-15',
        endDate: '2024-03-15',
        budget: 45000,
        team: ['Ana Silva', 'Carlos Santos', 'Maria Lima'],
        description: 'Desenvolvimento de plataforma e-commerce com integração de pagamentos, sistema de carrinho avançado e painel administrativo completo.',
        tasks: [
          { id: 1, title: 'Implementar sistema de pagamentos', status: 'Concluído', assignee: 'Carlos Santos' },
          { id: 2, title: 'Desenvolver carrinho de compras', status: 'Em Progresso', assignee: 'Ana Silva' },
          { id: 3, title: 'Criar painel administrativo', status: 'Pendente', assignee: 'Maria Lima' },
          { id: 4, title: 'Testes de integração', status: 'Pendente', assignee: 'Carlos Santos' }
        ],
        milestones: [
          { id: 1, title: 'Prototipagem', date: '2024-01-30', completed: true },
          { id: 2, title: 'Desenvolvimento Frontend', date: '2024-02-28', completed: true },
          { id: 3, title: 'Integração Backend', date: '2024-03-10', completed: false },
          { id: 4, title: 'Testes e Deploy', date: '2024-03-15', completed: false }
        ]
      }
    },
    {
      id: 2,
      name: 'Maria Santos - StartupXYZ',
      lastMessage: 'Aprovado! Pode prosseguir com a próxima fase',
      time: '13:45',
      unread: 2,
      online: false,
      project: {
        id: 2,
        name: 'Aplicativo Mobile Delivery',
        client: 'StartupXYZ',
        status: 'Revisão',
        priority: 'Média',
        progress: 90,
        startDate: '2024-02-01',
        endDate: '2024-04-01',
        budget: 32000,
        team: ['João Oliveira', 'Laura Costa'],
        description: 'Aplicativo mobile para delivery com geolocalização, pagamentos integrados e sistema de avaliações.',
        tasks: [
          { id: 1, title: 'Design das telas', status: 'Concluído', assignee: 'Laura Costa' },
          { id: 2, title: 'Desenvolvimento iOS', status: 'Concluído', assignee: 'João Oliveira' },
          { id: 3, title: 'Desenvolvimento Android', status: 'Em Revisão', assignee: 'João Oliveira' },
          { id: 4, title: 'Testes de usabilidade', status: 'Em Progresso', assignee: 'Laura Costa' }
        ],
        milestones: [
          { id: 1, title: 'Wireframes', date: '2024-02-10', completed: true },
          { id: 2, title: 'MVP iOS', date: '2024-03-15', completed: true },
          { id: 3, title: 'MVP Android', date: '2024-03-25', completed: true },
          { id: 4, title: 'Lançamento', date: '2024-04-01', completed: false }
        ]
      }
    },
    {
      id: 3,
      name: 'Carlos Lima - Empresa ABC',
      lastMessage: 'Quando ficará pronto o mockup?',
      time: '12:30',
      unread: 1,
      online: true,
      project: {
        id: 3,
        name: 'Sistema CRM Personalizado',
        client: 'Empresa ABC',
        status: 'Iniciado',
        priority: 'Alta',
        progress: 25,
        startDate: '2024-02-15',
        endDate: '2024-05-15',
        budget: 68000,
        team: ['Pedro Santos', 'Sofia Rodrigues', 'Miguel Ferreira', 'Carla Mendes'],
        description: 'Sistema CRM completo com automação de vendas, relatórios avançados e integração com ferramentas existentes.',
        tasks: [
          { id: 1, title: 'Análise de requisitos', status: 'Concluído', assignee: 'Sofia Rodrigues' },
          { id: 2, title: 'Arquitetura do sistema', status: 'Em Progresso', assignee: 'Pedro Santos' },
          { id: 3, title: 'Design da interface', status: 'Em Progresso', assignee: 'Carla Mendes' },
          { id: 4, title: 'Desenvolvimento backend', status: 'Pendente', assignee: 'Miguel Ferreira' }
        ],
        milestones: [
          { id: 1, title: 'Levantamento de requisitos', date: '2024-02-28', completed: true },
          { id: 2, title: 'Prototipagem', date: '2024-03-15', completed: false },
          { id: 3, title: 'Desenvolvimento', date: '2024-04-30', completed: false },
          { id: 4, title: 'Testes e entrega', date: '2024-05-15', completed: false }
        ]
      }
    },
    {
      id: 4,
      name: 'Ana Costa - DataCorp',
      lastMessage: 'Obrigada pelo excelente trabalho!',
      time: 'Ontem',
      unread: 0,
      online: false,
      project: {
        id: 4,
        name: 'Dashboard de Analytics',
        client: 'DataCorp',
        status: 'Concluído',
        priority: 'Baixa',
        progress: 100,
        startDate: '2023-12-01',
        endDate: '2024-01-30',
        budget: 28000,
        team: ['Rita Alves', 'Bruno Carvalho'],
        description: 'Dashboard interativo para visualização de dados com gráficos avançados e relatórios personalizáveis.',
        tasks: [
          { id: 1, title: 'Coleta de requisitos', status: 'Concluído', assignee: 'Rita Alves' },
          { id: 2, title: 'Desenvolvimento frontend', status: 'Concluído', assignee: 'Bruno Carvalho' },
          { id: 3, title: 'Integração com APIs', status: 'Concluído', assignee: 'Rita Alves' },
          { id: 4, title: 'Testes e deploy', status: 'Concluído', assignee: 'Bruno Carvalho' }
        ],
        milestones: [
          { id: 1, title: 'Wireframes', date: '2023-12-10', completed: true },
          { id: 2, title: 'Desenvolvimento', date: '2024-01-15', completed: true },
          { id: 3, title: 'Testes', date: '2024-01-25', completed: true },
          { id: 4, title: 'Entrega final', date: '2024-01-30', completed: true }
        ]
      }
    }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = () => {
    if (!newMessage.trim()) return;

    const message = {
      id: messages.length + 1,
      chatId: selectedChat,
      sender: 'me' as const,
      content: newMessage,
      time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      status: 'sent' as const
    };

    setMessages([...messages, message]);
    setNewMessage('');
    
    // Simulate client response after 2 seconds
    setTimeout(() => {
      const responses = [
        'Perfeito, obrigado pela atualização!',
        'Entendido, aguardo o próximo passo.',
        'Ótimo trabalho, parabéns à equipe!',
        'Vou revisar e te retorno em breve.',
        'Combinado, até amanhã!'
      ];
      
      const clientResponse = {
        id: messages.length + 2,
        chatId: selectedChat,
        sender: 'client' as const,
        content: responses[Math.floor(Math.random() * responses.length)],
        time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        status: 'sent' as const
      };
      
      setMessages(prev => [...prev, clientResponse]);
    }, 2000);
  };

  const handleChatSelect = (chatId: number) => {
    setSelectedChat(chatId);
    setShowProjectSidebar(true);
  };

  const currentChat = chats.find(chat => chat.id === selectedChat);
  const currentMessages = messages.filter(msg => msg.chatId === selectedChat);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Concluído': return 'bg-green-100 text-green-700 border-green-200';
      case 'Em Progresso': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Em Revisão': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Revisão': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Iniciado': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Pendente': return 'bg-gray-100 text-gray-700 border-gray-200';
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

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar - Chat List */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">WhatsApp Business</h2>
            <div className="flex items-center space-x-2">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Archive className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <MoreVertical className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Buscar conversas..."
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto">
          {chats.map((chat) => (
            <div
              key={chat.id}
              onClick={() => handleChatSelect(chat.id)}
              className={`p-4 border-b border-gray-100 cursor-pointer transition-colors hover:bg-gray-50 ${
                selectedChat === chat.id ? 'bg-green-50 border-l-4 border-l-green-500' : ''
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-gray-700">
                      {chat.name.split(' ')[0][0] + chat.name.split(' ')[1][0]}
                    </span>
                  </div>
                  {chat.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-sm font-medium text-gray-900 truncate">{chat.name}</h3>
                    <span className="text-xs text-gray-500">{chat.time}</span>
                  </div>
                  <p className="text-xs text-gray-600 mb-1 truncate">{chat.project.name}</p>
                  <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
                </div>
                {chat.unread > 0 && (
                  <div className="bg-green-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {chat.unread}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className={`flex-1 flex flex-col ${showProjectSidebar ? 'mr-96' : ''} transition-all duration-300`}>
        {currentChat ? (
          <>
            {/* Chat Header */}
            <div className="bg-white border-b border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-gray-700">
                        {currentChat.name.split(' ')[0][0] + currentChat.name.split(' ')[1][0]}
                      </span>
                    </div>
                    {currentChat.online && (
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></div>
                    )}
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{currentChat.name}</h3>
                    <p className="text-sm text-gray-600">{currentChat.project.name}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Phone className="w-5 h-5 text-gray-600" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Video className="w-5 h-5 text-gray-600" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Star className="w-5 h-5 text-gray-600" />
                  </button>
                  <button 
                    onClick={() => setShowProjectSidebar(!showProjectSidebar)}
                    className={`p-2 rounded-lg transition-colors ${
                      showProjectSidebar ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100 text-gray-600'
                    }`}
                  >
                    <FileText className="w-5 h-5" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <MoreVertical className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {currentMessages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      message.sender === 'me'
                        ? 'bg-green-500 text-white'
                        : 'bg-white text-gray-900 shadow-sm'
                    }`}
                  >
                    <p className="text-sm">{message.content}</p>
                    <div className={`flex items-center justify-end space-x-1 mt-1 ${
                      message.sender === 'me' ? 'text-green-100' : 'text-gray-500'
                    }`}>
                      <span className="text-xs">{message.time}</span>
                      {message.sender === 'me' && (
                        <CheckCheck className={`w-3 h-3 ${
                          message.status === 'read' ? 'text-blue-400' : 'text-green-100'
                        }`} />
                      )}
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            <div className="bg-white border-t border-gray-200 p-4">
              <div className="flex items-center space-x-2">
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Paperclip className="w-5 h-5 text-gray-600" />
                </button>
                <div className="flex-1 flex items-center space-x-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="Digite uma mensagem..."
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                  <button
                    onClick={sendMessage}
                    disabled={!newMessage.trim()}
                    className="bg-green-500 hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed text-white p-2 rounded-full transition-colors"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Selecione uma conversa</h3>
              <p className="text-gray-600">Escolha uma conversa para começar a trocar mensagens</p>
            </div>
          </div>
        )}
      </div>

      {/* Project Sidebar */}
      {showProjectSidebar && currentChat && (
        <div className="fixed right-0 top-0 h-full w-96 bg-white border-l border-gray-200 shadow-lg z-10 overflow-y-auto">
          {/* Sidebar Header */}
          <div className="p-4 border-b border-gray-200 bg-gray-50">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-gray-900">Detalhes do Projeto</h3>
              <button 
                onClick={() => setShowProjectSidebar(false)}
                className="p-1 hover:bg-gray-200 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            <div className="flex items-center space-x-2">
              <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(currentChat.project.status)}`}>
                {currentChat.project.status}
              </span>
              <div className="flex items-center space-x-1">
                <Flag className={`w-4 h-4 ${getPriorityColor(currentChat.project.priority)}`} />
                <span className={`text-sm font-medium ${getPriorityColor(currentChat.project.priority)}`}>
                  {currentChat.project.priority}
                </span>
              </div>
            </div>
          </div>

          {/* Project Info */}
          <div className="p-4 space-y-6">
            {/* Basic Info */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">{currentChat.project.name}</h4>
              <p className="text-sm text-gray-600 mb-4">{currentChat.project.description}</p>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-sm">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">
                    {new Date(currentChat.project.startDate).toLocaleDateString('pt-BR')} - {new Date(currentChat.project.endDate).toLocaleDateString('pt-BR')}
                  </span>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <DollarSign className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">R$ {currentChat.project.budget.toLocaleString('pt-BR')}</span>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <Users className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">{currentChat.project.team.length} membros</span>
                </div>
              </div>
            </div>

            {/* Progress */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h5 className="font-medium text-gray-900">Progresso Geral</h5>
                <span className="text-sm font-medium text-gray-900">{currentChat.project.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-blue-500 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${currentChat.project.progress}%` }}
                ></div>
              </div>
            </div>

            {/* Team */}
            <div>
              <h5 className="font-medium text-gray-900 mb-3">Equipe</h5>
              <div className="space-y-2">
                {currentChat.project.team.map((member, index) => (
                  <div key={index} className="flex items-center space-x-3 p-2 bg-gray-50 rounded-lg">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-xs font-medium text-blue-600">{member.split(' ').map(n => n[0]).join('')}</span>
                    </div>
                    <span className="text-sm text-gray-900">{member}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tasks */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h5 className="font-medium text-gray-900">Tarefas</h5>
                <button className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
                  <Plus className="w-4 h-4 text-gray-600" />
                </button>
              </div>
              <div className="space-y-2">
                {currentChat.project.tasks.map((task) => (
                  <div key={task.id} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h6 className="text-sm font-medium text-gray-900">{task.title}</h6>
                      <div className="flex items-center space-x-1">
                        {task.status === 'Concluído' ? (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        ) : task.status === 'Em Progresso' ? (
                          <Clock className="w-4 h-4 text-blue-500" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-gray-400" />
                        )}
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-600">{task.assignee}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        task.status === 'Concluído' ? 'bg-green-100 text-green-700' :
                        task.status === 'Em Progresso' ? 'bg-blue-100 text-blue-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {task.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Milestones */}
            <div>
              <h5 className="font-medium text-gray-900 mb-3">Marcos do Projeto</h5>
              <div className="space-y-3">
                {currentChat.project.milestones.map((milestone) => (
                  <div key={milestone.id} className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${
                      milestone.completed ? 'bg-green-500' : 'bg-gray-300'
                    }`}></div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className={`text-sm ${
                          milestone.completed ? 'text-gray-900 font-medium' : 'text-gray-600'
                        }`}>
                          {milestone.title}
                        </span>
                        <span className="text-xs text-gray-500">
                          {new Date(milestone.date).toLocaleDateString('pt-BR')}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="pt-4 border-t border-gray-200">
              <h5 className="font-medium text-gray-900 mb-3">Ações Rápidas</h5>
              <div className="space-y-2">
                <button className="w-full text-left p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-4 h-4 text-blue-600" />
                    <span className="text-sm text-blue-700">Agendar Reunião</span>
                  </div>
                </button>
                <button className="w-full text-left p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
                  <div className="flex items-center space-x-3">
                    <FileText className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-green-700">Enviar Relatório</span>
                  </div>
                </button>
                <button className="w-full text-left p-3 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors">
                  <div className="flex items-center space-x-3">
                    <AlertCircle className="w-4 h-4 text-orange-600" />
                    <span className="text-sm text-orange-700">Reportar Problema</span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WhatsAppChat;