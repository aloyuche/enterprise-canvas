import React, { useState } from 'react';
import { 
  Send, 
  Smile, 
  Paperclip, 
  MoreVertical, 
  Search,
  Phone,
  Video,
  Info
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useStore } from '@/store/useStore';
import { motion, AnimatePresence } from 'framer-motion';

const contacts = [
  { id: '2', name: 'Sarah Chen', status: 'Online', lastMsg: 'Hey Alex, do you have...', time: '12:45 PM', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
  { id: '3', name: 'Michael Ross', status: 'Away', lastMsg: 'The PR is ready for review', time: '11:20 AM', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael' },
  { id: '4', name: 'Jessica Miller', status: 'Online', lastMsg: 'Sent the documents', time: 'Yesterday', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica' },
  { id: '5', name: 'Engineering Group', status: '12 members', lastMsg: 'David: Updated the schema', time: '2:15 PM', isGroup: true },
];

export const ChatSystem: React.FC = () => {
  const { user, messages, sendMessage } = useStore();
  const [input, setInput] = useState('');
  const [selectedContact, setSelectedContact] = useState(contacts[0]);

  const handleSend = () => {
    if (!input.trim()) return;
    
    sendMessage({
      id: Date.now().toString(),
      senderId: user?.id || '1',
      senderName: user?.name || 'Me',
      content: input,
      timestamp: new Date().toISOString(),
      isRead: true
    });
    setInput('');
  };

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden">
      {/* Sidebar */}
      <div className="w-80 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800">
          <h2 className="text-xl font-bold mb-4">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <Input placeholder="Search chats..." className="pl-9 h-9" />
          </div>
        </div>
        <ScrollArea className="flex-1">
          {contacts.map(contact => (
            <button
              key={contact.id}
              onClick={() => setSelectedContact(contact)}
              className={`w-full flex items-center gap-3 p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left border-b border-slate-100 dark:border-slate-800/50 ${
                selectedContact.id === contact.id ? 'bg-blue-50 dark:bg-blue-900/20' : ''
              }`}
            >
              <div className="relative">
                <Avatar className="w-11 h-11 border-2 border-white dark:border-slate-900">
                  <AvatarImage src={contact.avatar} />
                  <AvatarFallback>{contact.name.charAt(0)}</AvatarFallback>
                </Avatar>
                {contact.status === 'Online' && (
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-slate-900" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sm truncate">{contact.name}</span>
                  <span className="text-[10px] text-slate-400">{contact.time}</span>
                </div>
                <p className="text-xs text-slate-500 truncate mt-0.5">{contact.lastMsg}</p>
              </div>
            </button>
          ))}
        </ScrollArea>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-slate-50 dark:bg-slate-950">
        <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="w-9 h-9">
              <AvatarImage src={selectedContact.avatar} />
              <AvatarFallback>{selectedContact.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="text-sm font-bold leading-none">{selectedContact.name}</h3>
              <p className="text-xs text-green-500 mt-1">{selectedContact.status}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon"><Phone size={18} /></Button>
            <Button variant="ghost" size="icon"><Video size={18} /></Button>
            <Button variant="ghost" size="icon"><Info size={18} /></Button>
          </div>
        </header>

        <ScrollArea className="flex-1 p-6">
          <div className="space-y-6">
            {messages.map((msg, i) => (
              <motion.div 
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.senderId === user?.id ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[70%] ${msg.senderId === user?.id ? 'order-2' : ''}`}>
                  <div className={`p-3 rounded-2xl text-sm shadow-sm ${
                    msg.senderId === user?.id 
                      ? 'bg-blue-600 text-white rounded-tr-none' 
                      : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-tl-none border border-slate-200 dark:border-slate-700'
                  }`}>
                    {msg.content}
                  </div>
                  <p className={`text-[10px] text-slate-400 mt-1 ${msg.senderId === user?.id ? 'text-right' : 'text-left'}`}>
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </ScrollArea>

        <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
          <div className="max-w-4xl mx-auto flex items-center gap-2">
            <Button variant="ghost" size="icon" className="shrink-0"><Paperclip size={20} /></Button>
            <Input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type your message here..." 
              className="flex-1 border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:ring-blue-500"
            />
            <Button variant="ghost" size="icon" className="shrink-0"><Smile size={20} /></Button>
            <Button onClick={handleSend} className="bg-blue-600 hover:bg-blue-700 shrink-0">
              <Send size={18} className="mr-2" /> Send
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};