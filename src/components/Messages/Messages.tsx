import React, { useState, useEffect } from 'react';
import { format, parseISO } from 'date-fns';
import { MessageSquare, Send, Phone } from 'lucide-react';
import { messagesAPI } from '../../services/api';

const Messages = () => {
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const data = await messagesAPI.getMessages();
        setMessages(data.sort((a: { timestamp: string | number | Date; }, b: { timestamp: string | number | Date; }) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()));
      } catch (error) {
        console.error('Error fetching messages:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, []);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    setSending(true);
    try {
      const sentMessage = await messagesAPI.sendMessage(newMessage);
      setMessages([sentMessage, ...messages]);
      setNewMessage('');
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Messages</h1>
        <div className="flex space-x-3">
          <button className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200">
            <Phone className="h-4 w-4 mr-2" />
            Call Clinic
          </button>
        </div>
      </div>

      <div className="bg-white shadow-sm rounded-lg border border-gray-200">
        {/* Message Composition */}
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
            Send a Message
          </h3>
          <form onSubmit={handleSendMessage} className="space-y-4">
            <div>
              <textarea
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                rows={4}
                className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm resize-none"
                placeholder="Type your message to the clinic team..."
                disabled={sending}
              />
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={!newMessage.trim() || sending}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
              >
                {sending ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                ) : (
                  <Send className="h-4 w-4 mr-2" />
                )}
                Send Message
              </button>
            </div>
          </form>
        </div>

        {/* Messages List */}
        <div className="px-6 py-4">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
            Conversation History
          </h3>
          {messages.length === 0 ? (
            <div className="text-center py-8">
              <MessageSquare className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No messages yet</h3>
              <p className="mt-1 text-sm text-gray-500">Start a conversation with your healthcare team.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'patient' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-2xl px-4 py-3 rounded-lg ${
                      message.sender === 'patient'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-sm font-medium ${
                        message.sender === 'patient' ? 'text-blue-100' : 'text-gray-600'
                      }`}>
                        {message.senderName || (message.sender === 'patient' ? 'You' : 'Clinic Team')}
                      </span>
                      <span className={`text-xs ${
                        message.sender === 'patient' ? 'text-blue-200' : 'text-gray-500'
                      }`}>
                        {format(parseISO(message.timestamp), 'MMM d, h:mm a')}
                      </span>
                    </div>
                    <p className="text-sm">{message.message}</p>
                    <div className={`flex items-center justify-end mt-2 ${
                      message.sender === 'patient' ? 'text-blue-200' : 'text-gray-500'
                    }`}>
                      <span className="text-xs">
                        {message.status === 'delivered' ? '✓✓' : '✓'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Messages;