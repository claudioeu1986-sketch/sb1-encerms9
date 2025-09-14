import React, { useState } from 'react';
import { 
  X, 
  MessageSquare, 
  Phone, 
  Mail, 
  Check, 
  AlertCircle,
  Plus,
  Search
} from 'lucide-react';
import { WhatsAppContact, NotificationPreference } from '../types';

interface ClientLinkModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (clientIds: number[], notifications: { [clientId: number]: NotificationPreference[] }) => void;
  whatsappContacts: WhatsAppContact[];
  currentClientName: string;
  currentClientIds?: number[];
  currentNotifications?: { [clientId: number]: NotificationPreference[] };
}

const ClientLinkModal: React.FC<ClientLinkModalProps> = ({
  isOpen,
  onClose,
  onSave,
  whatsappContacts,
  currentClientName,
  currentClientIds = [],
  currentNotifications = {}
}) => {
  const [selectedContactIds, setSelectedContactIds] = useState<number[]>(currentClientIds);
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateContact, setShowCreateContact] = useState(false);
  const [allNotifications, setAllNotifications] = useState<{ [clientId: number]: NotificationPreference[] }>(currentNotifications);
  const [newContact, setNewContact] = useState({
    name: currentClientName,
    phone: '',
    email: '',
    hasWhatsApp: false
  });

  if (!isOpen) return null;

  const filteredContacts = whatsappContacts.filter(contact =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.phone.includes(searchTerm)
  );

  const toggleContactSelection = (contactId: number) => {
    setSelectedContactIds(prev => 
      prev.includes(contactId) 
        ? prev.filter(id => id !== contactId)
        : [...prev, contactId]
    );
  };

  const selectedContacts = whatsappContacts.filter(c => selectedContactIds.includes(c.id));

  const handleSave = () => {
    console.log('Salvando vinculação:', { selectedContactIds, allNotifications });
    onSave(selectedContactIds.length > 0 ? selectedContactIds : [], allNotifications);
    onClose();
  };

  const addNotification = (contactId: number, type: 'sms' | 'email', value: string) => {
    const newNotification: NotificationPreference = {
      type,
      value,
      verified: false
    };
    
    setAllNotifications(prev => ({
      ...prev,
      [contactId]: [
        ...(prev[contactId] || []).filter(n => n.type !== type),
        newNotification
      ]
    }));
  };

  const removeNotification = (contactId: number, type: string) => {
    setAllNotifications(prev => ({
      ...prev,
      [contactId]: (prev[contactId] || []).filter(n => n.type !== type)
    }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-gray-900">
              Vincular Cliente: {currentClientName}
            </h3>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        <div className="p-6">
          {/* WhatsApp Contacts Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-medium text-gray-900">Contatos WhatsApp</h4>
              <button 
                onClick={() => setShowCreateContact(true)}
                className="text-blue-600 hover:text-blue-700 text-sm flex items-center space-x-1"
              >
                <Plus className="w-4 h-4" />
                <span>Novo Contato</span>
              </button>
            </div>

            {/* Search */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Buscar contatos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Contacts List */}
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {filteredContacts.map((contact) => (
                <div
                  key={contact.id}
                  onClick={() => toggleContactSelection(contact.id)}
                  className={`p-3 rounded-lg border cursor-pointer transition-all ${
                    selectedContactIds.includes(contact.id)
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-gray-700">
                            {contact.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                          </span>
                        </div>
                        {contact.hasWhatsApp && (
                          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                            <MessageSquare className="w-2 h-2 text-white" />
                          </div>
                        )}
                      </div>
                      <div>
                        <h5 className="font-medium text-gray-900">{contact.name}</h5>
                        <p className="text-sm text-gray-600">{contact.phone}</p>
                        {contact.hasWhatsApp && contact.lastSeen && (
                          <p className="text-xs text-green-600">Visto por último: {contact.lastSeen}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {contact.hasWhatsApp ? (
                        <div className="flex items-center space-x-1 text-green-600">
                          <MessageSquare className="w-4 h-4" />
                          <span className="text-xs">WhatsApp</span>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-1 text-gray-400">
                          <AlertCircle className="w-4 h-4" />
                          <span className="text-xs">Sem WhatsApp</span>
                        </div>
                      )}
                      {selectedContactIds.includes(contact.id) && (
                        <Check className="w-5 h-5 text-blue-600" />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Notification Options for non-WhatsApp contacts */}
          {selectedContacts.some(contact => !contact.hasWhatsApp) && (
            <div className="mb-6 p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <div className="flex items-center space-x-2 mb-3">
                <AlertCircle className="w-5 h-5 text-orange-600" />
                <h5 className="font-medium text-orange-900">
                  {selectedContacts.filter(c => !c.hasWhatsApp).length > 1 ? 'Clientes sem WhatsApp' : 'Cliente sem WhatsApp'}
                </h5>
              </div>
              <p className="text-sm text-orange-700 mb-4">
                Configure métodos alternativos de notificação:
              </p>
              
              <div className="space-y-4">
                {selectedContacts.filter(contact => !contact.hasWhatsApp).map(contact => (
                  <div key={contact.id} className="border border-gray-200 rounded-lg p-3 bg-white">
                    <h6 className="font-medium text-gray-900 mb-2">{contact.name}</h6>
                    <div className="space-y-2">
                      {/* SMS Option */}
                      <div className="flex items-center justify-between p-2 bg-gray-50 rounded border">
                        <div className="flex items-center space-x-2">
                          <Phone className="w-4 h-4 text-blue-600" />
                          <div>
                            <p className="text-sm font-medium text-gray-900">SMS</p>
                            <p className="text-xs text-gray-600">{contact.phone}</p>
                          </div>
                        </div>
                        {(allNotifications[contact.id] || []).find(n => n.type === 'sms') ? (
                          <button
                            onClick={() => removeNotification(contact.id, 'sms')}
                            className="text-red-600 hover:text-red-700 text-xs"
                          >
                            Remover
                          </button>
                        ) : (
                          <button
                            onClick={() => addNotification(contact.id, 'sms', contact.phone)}
                            className="text-blue-600 hover:text-blue-700 text-xs"
                          >
                            Ativar SMS
                          </button>
                        )}
                      </div>

                      {/* Email Option */}
                      <div className="flex items-center justify-between p-2 bg-gray-50 rounded border">
                        <div className="flex items-center space-x-2">
                          <Mail className="w-4 h-4 text-green-600" />
                          <div>
                            <p className="text-sm font-medium text-gray-900">Email</p>
                            <p className="text-xs text-gray-600">{contact.email || 'Não informado'}</p>
                          </div>
                        </div>
                        {(allNotifications[contact.id] || []).find(n => n.type === 'email') ? (
                          <button
                            onClick={() => removeNotification(contact.id, 'email')}
                            className="text-red-600 hover:text-red-700 text-xs"
                          >
                            Remover
                          </button>
                        ) : contact.email ? (
                          <button
                            onClick={() => addNotification(contact.id, 'email', contact.email!)}
                            className="text-green-600 hover:text-green-700 text-xs"
                          >
                            Ativar Email
                          </button>
                        ) : (
                          <span className="text-gray-400 text-xs">Email não disponível</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Selected Contact Summary */}
          {selectedContacts.length > 0 && (
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h5 className="font-medium text-blue-900 mb-2">
                {selectedContacts.length === 1 ? 'Cliente Selecionado' : `${selectedContacts.length} Clientes Selecionados`}
              </h5>
              <div className="space-y-2">
                {selectedContacts.map(contact => (
                  <div key={contact.id} className="flex items-center space-x-3 p-2 bg-white rounded border">
                    <div className="w-6 h-6 bg-blue-200 rounded-full flex items-center justify-center">
                      <span className="text-xs font-medium text-blue-700">
                        {contact.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-blue-900">{contact.name}</p>
                      <div className="flex items-center space-x-3 text-xs text-blue-700">
                        <span>{contact.phone}</span>
                        {contact.hasWhatsApp ? (
                          <div className="flex items-center space-x-1">
                            <MessageSquare className="w-3 h-3" />
                            <span>WhatsApp</span>
                          </div>
                        ) : (
                          <div className="flex items-center space-x-1">
                            <AlertCircle className="w-3 h-3" />
                            <span>Sem WhatsApp</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Active Notifications */}
              {Object.keys(allNotifications).length > 0 && (
                <div className="mt-3 pt-3 border-t border-blue-200">
                  <p className="text-sm font-medium text-blue-900 mb-2">Notificações Ativas:</p>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(allNotifications).map(([contactId, notifications]) => 
                      notifications.map((notification, index) => {
                        const contact = whatsappContacts.find(c => c.id === parseInt(contactId));
                        return (
                          <span key={`${contactId}-${index}`} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                            {contact?.name.split(' ')[0]}: {notification.type.toUpperCase()}
                          </span>
                        );
                      })
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* No Contact Selected */}
          {selectedContacts.length === 0 && (
            <div className="mb-6 p-4 bg-gray-50 border border-gray-200 rounded-lg text-center">
              <AlertCircle className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-600">Selecione um ou mais contatos</p>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center justify-end space-x-3">
            <button 
              onClick={onClose}
              className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Cancelar
            </button>
            <button 
              onClick={handleSave}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              Salvar Vinculação
            </button>
          </div>
        </div>

        {/* Create Contact Modal */}
        {showCreateContact && (
          <div className="absolute inset-0 bg-white rounded-xl">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-semibold text-gray-900">Criar Novo Contato</h4>
                <button 
                  onClick={() => setShowCreateContact(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome do Contato
                </label>
                <input
                  type="text"
                  value={newContact.name}
                  onChange={(e) => setNewContact({...newContact, name: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Telefone
                </label>
                <input
                  type="tel"
                  value={newContact.phone}
                  onChange={(e) => setNewContact({...newContact, phone: e.target.value})}
                  placeholder="+55 11 99999-0000"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email (opcional)
                </label>
                <input
                  type="email"
                  value={newContact.email}
                  onChange={(e) => setNewContact({...newContact, email: e.target.value})}
                  placeholder="email@exemplo.com"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="hasWhatsApp"
                  checked={newContact.hasWhatsApp}
                  onChange={(e) => setNewContact({...newContact, hasWhatsApp: e.target.checked})}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="hasWhatsApp" className="text-sm text-gray-700">
                  Este contato possui WhatsApp
                </label>
              </div>
            </div>
            
            <div className="p-6 border-t border-gray-200 bg-gray-50">
              <div className="flex items-center justify-end space-x-3">
                <button 
                  onClick={() => setShowCreateContact(false)}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  onClick={() => {
                    // Aqui você adicionaria a lógica para criar o contato
                    setShowCreateContact(false);
                  }}
                  disabled={!newContact.name.trim() || !newContact.phone.trim()}
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
                >
                  Criar Contato
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientLinkModal;