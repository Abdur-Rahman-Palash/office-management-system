'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { Input } from '@/components/ui/Input';
import { mockEmployees, mockMessages } from '@/lib/mock-data';
import { ANIMATION_DURATION } from '@/constants';
import { formatTime, getRelativeTime } from '@/utils';

interface Conversation {
  id: string;
  participant: typeof mockEmployees[0];
  messages: typeof mockMessages;
  unread: number;
}

const mockConversations: Conversation[] = [
  {
    id: '1',
    participant: mockEmployees[0],
    messages: mockMessages,
    unread: 2,
  },
  {
    id: '2',
    participant: mockEmployees[1],
    messages: [],
    unread: 0,
  },
  {
    id: '3',
    participant: mockEmployees[2],
    messages: [],
    unread: 1,
  },
];

export default function MessagesPage() {
  const [selectedConversationId, setSelectedConversationId] = useState<
    string | null
  >('1');
  const [messageInput, setMessageInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const selectedConversation = mockConversations.find(
    (c) => c.id === selectedConversationId
  );

  const handleSendMessage = () => {
    if (!messageInput.trim()) return;
    setMessageInput('');
    // Simulate other person typing
    setIsTyping(true);
    setTimeout(() => setIsTyping(false), 2000);
  };

  return (
    <MainLayout title="Messages" showSearch={false}>
      <div className="flex gap-6 h-[calc(100vh-140px)]">
        {/* Conversations List */}
        <motion.div
          className="w-80 flex flex-col border border-gray-200 rounded-xl bg-white overflow-hidden"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: ANIMATION_DURATION.NORMAL }}
        >
          {/* List Header */}
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Messages</h2>
            <Input
              placeholder="Search conversations..."
              icon={<Icons.Search className="w-4 h-4" />}
              className="mt-3"
            />
          </div>

          {/* Conversations */}
          <div className="flex-1 overflow-y-auto">
            {mockConversations.map((conversation, index) => (
              <motion.button
                key={conversation.id}
                onClick={() => setSelectedConversationId(conversation.id)}
                className={`w-full px-4 py-3 border-b border-gray-100 text-left transition-colors ${
                  selectedConversationId === conversation.id
                    ? 'bg-blue-50 border-b border-blue-200'
                    : 'hover:bg-gray-50'
                }`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="flex items-start gap-3">
                  <div className="relative flex-shrink-0">
                    <Avatar
                      src={conversation.participant.avatar}
                      alt={conversation.participant.name}
                      size="sm"
                      status={
                        conversation.participant.status === 'active'
                          ? 'online'
                          : 'offline'
                      }
                    />
                    {conversation.unread > 0 && (
                      <motion.span
                        className="absolute -top-1 -right-1 w-5 h-5 bg-red-600 text-white text-xs font-bold rounded-full flex items-center justify-center"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                      >
                        {conversation.unread}
                      </motion.span>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900">
                      {conversation.participant.name}
                    </p>
                    <p className="text-sm text-gray-600 truncate">
                      {conversation.messages[0]?.content || 'No messages yet'}
                    </p>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Chat Area */}
        {selectedConversation && (
          <motion.div
            className="flex-1 flex flex-col border border-gray-200 rounded-xl bg-white overflow-hidden"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: ANIMATION_DURATION.NORMAL }}
            key={selectedConversationId}
          >
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar
                  src={selectedConversation.participant.avatar}
                  alt={selectedConversation.participant.name}
                  size="md"
                  status="online"
                />
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {selectedConversation.participant.name}
                  </h3>
                  <p className="text-xs text-gray-600">Active now</p>
                </div>
              </div>
              <motion.button
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                whileHover={{ scale: 1.05 }}
              >
                <Icons.MoreVertical className="w-5 h-5 text-gray-600" />
              </motion.button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <AnimatePresence mode="popLayout">
                {selectedConversation.messages.map((message, index) => (
                  <motion.div
                    key={message.id}
                    className={`flex gap-3 ${
                      message.sender.id === '1' ? 'justify-end' : 'justify-start'
                    }`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    {message.sender.id !== '1' && (
                      <Avatar
                        src={message.sender.avatar}
                        alt={message.sender.name}
                        size="sm"
                      />
                    )}

                    <motion.div
                      className={`max-w-xs px-4 py-2 rounded-lg ${
                        message.sender.id === '1'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', damping: 15 }}
                    >
                      <p className="text-sm">{message.content}</p>
                      <p
                        className={`text-xs mt-1 ${
                          message.sender.id === '1'
                            ? 'text-blue-100'
                            : 'text-gray-600'
                        }`}
                      >
                        {formatTime(message.timestamp)}
                      </p>
                    </motion.div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Typing Indicator */}
              {isTyping && (
                <motion.div
                  className="flex gap-3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <Avatar
                    src={selectedConversation.participant.avatar}
                    alt={selectedConversation.participant.name}
                    size="sm"
                  />
                  <motion.div
                    className="flex gap-1 px-4 py-2 rounded-lg bg-gray-100"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ repeat: Infinity, duration: 0.6 }}
                  >
                    {[0, 0.2, 0.4].map((delay) => (
                      <motion.div
                        key={delay}
                        className="w-2 h-2 bg-gray-600 rounded-full"
                        animate={{ translateY: [0, -6, 0] }}
                        transition={{
                          repeat: Infinity,
                          duration: 0.6,
                          delay,
                        }}
                      />
                    ))}
                  </motion.div>
                </motion.div>
              )}
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-gray-200">
              <div className="flex gap-3">
                <motion.button
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icons.Plus className="w-5 h-5 text-gray-600" />
                </motion.button>

                <input
                  type="text"
                  placeholder="Write a message..."
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyPress={(e) =>
                    e.key === 'Enter' && handleSendMessage()
                  }
                  className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <motion.button
                  onClick={handleSendMessage}
                  className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  disabled={!messageInput.trim()}
                >
                  <Icons.Send className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </MainLayout>
  );
}
