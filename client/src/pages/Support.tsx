/**
 * Support Page - Sistema de Suporte com Chat e Email
 * Clientes podem reportar problemas e receber ajuda
 */

import { useState } from 'react';
import { Send, MessageSquare, Mail, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { toast } from 'sonner';

interface SupportMessage {
  id: string;
  type: 'user' | 'support';
  message: string;
  timestamp: string;
  status?: 'pending' | 'resolved';
}

interface SupportTicket {
  id: string;
  subject: string;
  description: string;
  status: 'open' | 'in_progress' | 'resolved';
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  updatedAt: string;
  messages: SupportMessage[];
}

export default function Support() {
  const [activeTab, setActiveTab] = useState<'chat' | 'tickets'>('chat');
  const [chatMessages, setChatMessages] = useState<SupportMessage[]>([
    {
      id: '1',
      type: 'support',
      message: 'Olá! Como posso ajudá-lo? 👋',
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [tickets, setTickets] = useState<SupportTicket[]>([
    {
      id: '1',
      subject: 'Chat não está funcionando',
      description: 'O chat com Oliver não está respondendo',
      status: 'in_progress',
      priority: 'high',
      createdAt: '2025-01-28',
      updatedAt: '2025-01-30',
      messages: [],
    },
    {
      id: '2',
      subject: 'Como integrar com Slack?',
      description: 'Gostaria de receber notificações no Slack',
      status: 'resolved',
      priority: 'medium',
      createdAt: '2025-01-25',
      updatedAt: '2025-01-29',
      messages: [],
    },
  ]);
  const [showNewTicketForm, setShowNewTicketForm] = useState(false);
  const [newTicketData, setNewTicketData] = useState({
    subject: '',
    description: '',
    priority: 'medium' as const,
  });

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const userMessage: SupportMessage = {
      id: Date.now().toString(),
      type: 'user',
      message: newMessage,
      timestamp: new Date().toLocaleTimeString(),
    };

    setChatMessages([...chatMessages, userMessage]);
    setNewMessage('');

    // Simular resposta do suporte
    setTimeout(() => {
      const supportMessage: SupportMessage = {
        id: (Date.now() + 1).toString(),
        type: 'support',
        message: 'Obrigado pela sua mensagem! Estamos analisando seu problema. Você receberá uma resposta em breve.',
        timestamp: new Date().toLocaleTimeString(),
      };
      setChatMessages(prev => [...prev, supportMessage]);
    }, 1000);
  };

  const handleCreateTicket = () => {
    if (!newTicketData.subject || !newTicketData.description) {
      toast.error('Preencha todos os campos');
      return;
    }

    const ticket: SupportTicket = {
      id: Date.now().toString(),
      subject: newTicketData.subject,
      description: newTicketData.description,
      status: 'open',
      priority: newTicketData.priority,
      createdAt: new Date().toLocaleDateString(),
      updatedAt: new Date().toLocaleDateString(),
      messages: [],
    };

    setTickets([ticket, ...tickets]);
    setNewTicketData({ subject: '', description: '', priority: 'medium' });
    setShowNewTicketForm(false);
    toast.success('Ticket criado com sucesso!');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/50';
      case 'in_progress':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50';
      case 'resolved':
        return 'bg-green-500/20 text-green-300 border-green-500/50';
      default:
        return 'bg-gray-500/20 text-gray-300 border-gray-500/50';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'low':
        return 'bg-blue-500/20 text-blue-300';
      case 'medium':
        return 'bg-yellow-500/20 text-yellow-300';
      case 'high':
        return 'bg-red-500/20 text-red-300';
      default:
        return 'bg-gray-500/20 text-gray-300';
    }
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-background pt-20 pb-20">
        <div className="container max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-2">Suporte</h1>
            <p className="text-muted-foreground">Estamos aqui para ajudar! Tempo médio de resposta: 2 horas</p>
          </div>

          {/* Tabs */}
          <div className="flex gap-4 mb-8 border-b border-muted-foreground/10">
            <button
              onClick={() => setActiveTab('chat')}
              className={`px-6 py-3 font-medium transition-colors border-b-2 ${
                activeTab === 'chat'
                  ? 'text-cyan-300 border-cyan-500'
                  : 'text-muted-foreground border-transparent hover:text-foreground'
              }`}
            >
              <MessageSquare className="w-5 h-5 inline mr-2" />
              Chat de Suporte
            </button>
            <button
              onClick={() => setActiveTab('tickets')}
              className={`px-6 py-3 font-medium transition-colors border-b-2 ${
                activeTab === 'tickets'
                  ? 'text-cyan-300 border-cyan-500'
                  : 'text-muted-foreground border-transparent hover:text-foreground'
              }`}
            >
              <Mail className="w-5 h-5 inline mr-2" />
              Meus Tickets ({tickets.length})
            </button>
          </div>

          {/* Chat Tab */}
          {activeTab === 'chat' && (
            <div className="space-y-6">
              {/* Chat Messages */}
              <div className="p-6 rounded-lg border border-muted-foreground/10 bg-muted/30 h-96 overflow-y-auto space-y-4">
                {chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs px-4 py-2 rounded-lg ${
                        msg.type === 'user'
                          ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50'
                          : 'bg-muted/50 text-foreground border border-muted-foreground/20'
                      }`}
                    >
                      <p className="text-sm">{msg.message}</p>
                      <p className="text-xs text-muted-foreground mt-1">{msg.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Input */}
              <div className="flex gap-4">
                <input
                  type="text"
                  placeholder="Digite sua mensagem..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-1 px-4 py-3 bg-muted border border-muted-foreground/20 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-cyan-500"
                />
                <button
                  onClick={handleSendMessage}
                  className="px-6 py-3 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/50 rounded-lg font-medium transition-colors flex items-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Enviar
                </button>
              </div>

              {/* Info */}
              <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg flex items-start gap-3">
                <Clock className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-blue-300 mb-1">Horário de Suporte</p>
                  <p className="text-sm text-blue-300/80">Respondemos 24/7. Tempo médio de resposta: 2 horas</p>
                </div>
              </div>
            </div>
          )}

          {/* Tickets Tab */}
          {activeTab === 'tickets' && (
            <div className="space-y-6">
              {/* New Ticket Button */}
              <button
                onClick={() => setShowNewTicketForm(!showNewTicketForm)}
                className="px-6 py-3 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/50 rounded-lg font-medium transition-colors"
              >
                + Novo Ticket
              </button>

              {/* New Ticket Form */}
              {showNewTicketForm && (
                <div className="p-6 rounded-lg border border-muted-foreground/10 bg-muted/30 space-y-4">
                  <h3 className="text-lg font-semibold text-foreground">Criar Novo Ticket</h3>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Assunto *
                    </label>
                    <input
                      type="text"
                      placeholder="Descreva brevemente o problema"
                      value={newTicketData.subject}
                      onChange={(e) =>
                        setNewTicketData({ ...newTicketData, subject: e.target.value })
                      }
                      className="w-full px-4 py-2 bg-muted border border-muted-foreground/20 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Descrição *
                    </label>
                    <textarea
                      placeholder="Descreva o problema em detalhes"
                      value={newTicketData.description}
                      onChange={(e) =>
                        setNewTicketData({ ...newTicketData, description: e.target.value })
                      }
                      rows={4}
                      className="w-full px-4 py-2 bg-muted border border-muted-foreground/20 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Prioridade
                    </label>
                    <select
                      value={newTicketData.priority}
                      onChange={(e) =>
                        setNewTicketData({
                          ...newTicketData,
                          priority: e.target.value as any,
                        })
                      }
                      className="w-full px-4 py-2 bg-muted border border-muted-foreground/20 rounded-lg text-foreground focus:outline-none focus:border-cyan-500"
                    >
                      <option value="low">Baixa</option>
                      <option value="medium">Média</option>
                      <option value="high">Alta</option>
                    </select>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={handleCreateTicket}
                      className="flex-1 px-6 py-2 bg-green-500/20 hover:bg-green-500/30 text-green-300 border border-green-500/50 rounded-lg font-medium transition-colors"
                    >
                      Criar Ticket
                    </button>
                    <button
                      onClick={() => setShowNewTicketForm(false)}
                      className="flex-1 px-6 py-2 bg-muted hover:bg-muted/80 text-foreground border border-muted-foreground/20 rounded-lg font-medium transition-colors"
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              )}

              {/* Tickets List */}
              <div className="space-y-4">
                {tickets.map((ticket) => (
                  <div
                    key={ticket.id}
                    className="p-6 rounded-lg border border-muted-foreground/10 bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-foreground mb-1">
                          {ticket.subject}
                        </h3>
                        <p className="text-sm text-muted-foreground">{ticket.description}</p>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                            ticket.status
                          )}`}
                        >
                          {ticket.status === 'open'
                            ? 'Aberto'
                            : ticket.status === 'in_progress'
                              ? 'Em Progresso'
                              : 'Resolvido'}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(ticket.priority)}`}>
                          {ticket.priority === 'low'
                            ? 'Baixa'
                            : ticket.priority === 'medium'
                              ? 'Média'
                              : 'Alta'}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Criado em: {ticket.createdAt}</span>
                      <span>Atualizado em: {ticket.updatedAt}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
