
'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { MessageCircle, X, Send, Bot, User, Calendar, Phone, Clock, Mail, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

interface ConsultationData {
  name: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  investment: string;
  message: string;
}

type ChatbotView = 'chat' | 'schedule' | 'success';

// Generate consistent IDs client-side only
const generateId = () => `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [currentView, setCurrentView] = useState<ChatbotView>('chat');
  const [consultationData, setConsultationData] = useState<ConsultationData>({
    name: '',
    email: '',
    phone: '',
    preferredDate: '',
    preferredTime: '',
    investment: '',
    message: ''
  });
  const [isSubmittingConsultation, setIsSubmittingConsultation] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatbotRef = useRef<HTMLDivElement>(null);

  // Ensure client-side only rendering
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Initialize messages on client side only
  useEffect(() => {
    if (isMounted && !isInitialized) {
      setMessages([
        {
          id: generateId(),
          role: 'assistant',
          content: "Hello! I'm your Property Kuya real estate investment advisor. I can help you with Philippine condo investments, market insights, legal requirements, and more. How can I assist you today?"
        }
      ]);
      setIsInitialized(true);
    }
  }, [isMounted, isInitialized]);

  // Handle escape key to close chatbot
  useEffect(() => {
    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        handleClose();
      }
    };

    document.addEventListener('keydown', handleEscapeKey);
    return () => document.removeEventListener('keydown', handleEscapeKey);
  }, [isOpen]);

  // Handle click outside to close chatbot
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (chatbotRef.current && !chatbotRef.current.contains(event.target as Node) && isOpen) {
        // Don't close if clicking the chat button
        const chatButton = document.querySelector('[data-chat-button]');
        if (chatButton && chatButton.contains(event.target as Node)) {
          return;
        }
        handleClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  // Close chatbot and reset state
  const handleClose = () => {
    setIsOpen(false);
    setCurrentView('chat');
    setConsultationData({
      name: '',
      email: '',
      phone: '',
      preferredDate: '',
      preferredTime: '',
      investment: '',
      message: ''
    });
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Handle consultation form submission
  const handleConsultationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingConsultation(true);

    try {
      const response = await fetch('/api/consultations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...consultationData,
          timeZone: 'PST', // Default timezone
          location: 'Philippines', // Default location based on Property Kuya focus
          experience: 'Interested investor' // Default experience level
        }),
      });

      if (response.ok) {
        setCurrentView('success');
        // Add success message to chat
        setMessages(prev => [...prev, {
          id: generateId(),
          role: 'assistant',
          content: "Great! I've scheduled your consultation. You'll receive a confirmation email shortly, and our team will contact you within 24 hours to confirm your appointment. Is there anything else I can help you with regarding Philippine real estate investments?"
        }]);
      } else {
        throw new Error('Failed to schedule consultation');
      }
    } catch (error) {
      console.error('Error scheduling consultation:', error);
      // Add error message to chat
      setMessages(prev => [...prev, {
        id: generateId(),
        role: 'assistant',
        content: "I apologize, but there was an error scheduling your consultation. Please try again or contact us directly at propertykuya@gmail.com"
      }]);
    } finally {
      setIsSubmittingConsultation(false);
    }
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content: input.trim()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chatbot', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [...messages, userMessage].map(msg => ({
            role: msg.role,
            content: msg.content
          }))
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      const assistantMessage: Message = {
        id: generateId(),
        role: 'assistant',
        content: ''
      };

      setMessages(prev => [...prev, assistantMessage]);

      // Handle streaming response
      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() || '';

          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const data = line.slice(6);
              if (data === '[DONE]') {
                setIsLoading(false);
                return;
              }

              try {
                const parsed = JSON.parse(data);
                const content = parsed.content || '';
                if (content) {
                  setMessages(prev => {
                    const newMessages = [...prev];
                    const lastMessage = newMessages[newMessages.length - 1];
                    if (lastMessage && lastMessage.role === 'assistant') {
                      lastMessage.content += content;
                    }
                    return newMessages;
                  });
                }
              } catch (e) {
                // Skip invalid JSON
              }
            }
          }
        }
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setMessages(prev => [...prev, {
        id: generateId(),
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.'
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  // Don't render until mounted on client
  if (!isMounted) {
    return null;
  }

  return (
    <>
      {/* Chat Button */}
      <motion.div
        className="fixed bottom-6 right-6 z-50"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      >
        <Button
          data-chat-button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 rounded-full bg-[#0C1A2A] hover:bg-[#0C1A2A]/90 text-white shadow-lg hover:shadow-xl transition-all duration-200"
          size="icon"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      </motion.div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={chatbotRef}
            className="fixed bottom-24 right-6 w-96 h-[600px] z-50 max-w-[calc(100vw-2rem)] max-h-[calc(100vh-8rem)]"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <Card className="w-full h-full border border-[#0C1A2A]/20 shadow-2xl bg-white">
              <CardHeader className="pb-3 bg-gradient-to-r from-[#0C1A2A] to-[#0C1A2A]/90 text-white rounded-t-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Avatar className="w-8 h-8 bg-[#FFC94D]">
                      <AvatarFallback className="text-[#0C1A2A] text-sm font-bold">
                        <Bot className="w-4 h-4" />
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg">Property Kuya AI</CardTitle>
                      {currentView === 'schedule' && (
                        <p className="text-xs text-white/70">Schedule Consultation</p>
                      )}
                      {currentView === 'success' && (
                        <p className="text-xs text-white/70">Consultation Scheduled!</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {currentView !== 'chat' && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setCurrentView('chat')}
                        className="text-white hover:bg-white/20 w-8 h-8"
                        title="Back to chat"
                      >
                        <MessageCircle className="h-4 w-4" />
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={handleClose}
                      className="text-white hover:bg-white/20 w-8 h-8"
                      title="Close (Esc)"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <p className="text-sm text-white/80">
                  {currentView === 'chat' && "Your Philippine Real Estate Investment Advisor"}
                  {currentView === 'schedule' && "Book your free 30-minute consultation"}
                  {currentView === 'success' && "We'll be in touch within 24 hours"}
                </p>
              </CardHeader>

              <CardContent className="p-0 flex flex-col h-[calc(100%-140px)]">
                {/* Chat View */}
                {currentView === 'chat' && (
                  <>
                    <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
                      <div className="space-y-4">
                        {messages.map((message, index) => (
                          <div key={message.id}>
                            <div
                              className={`flex gap-3 ${
                                message.role === 'user' ? 'justify-end' : 'justify-start'
                              }`}
                            >
                              {message.role === 'assistant' && (
                                <Avatar className="w-8 h-8 bg-[#FFC94D] flex-shrink-0">
                                  <AvatarFallback className="text-[#0C1A2A]">
                                    <Bot className="w-4 h-4" />
                                  </AvatarFallback>
                                </Avatar>
                              )}
                              
                              <div
                                className={`max-w-[280px] rounded-lg px-3 py-2 text-sm ${
                                  message.role === 'user'
                                    ? 'bg-[#0C1A2A] text-white'
                                    : 'bg-gray-100 text-gray-900 border border-gray-200'
                                }`}
                              >
                                <p className="whitespace-pre-wrap">{message.content}</p>
                              </div>

                              {message.role === 'user' && (
                                <Avatar className="w-8 h-8 bg-[#FF6859] flex-shrink-0">
                                  <AvatarFallback className="text-white">
                                    <User className="w-4 h-4" />
                                  </AvatarFallback>
                                </Avatar>
                              )}
                            </div>
                            
                            {/* Quick Actions after first assistant message */}
                            {index === 0 && message.role === 'assistant' && (
                              <div className="flex gap-2 mt-3 pl-11">
                                <Button
                                  onClick={() => setCurrentView('schedule')}
                                  size="sm"
                                  className="bg-[#FFC94D] hover:bg-[#FFC94D]/90 text-[#0C1A2A] text-xs h-8"
                                >
                                  <Calendar className="w-3 h-3 mr-1" />
                                  Schedule Call
                                </Button>
                                <Button
                                  onClick={() => {
                                    setInput("Tell me about Philippine property investment opportunities");
                                  }}
                                  variant="outline"
                                  size="sm"
                                  className="text-xs h-8 border-[#0C1A2A]/20 text-[#0C1A2A] hover:bg-[#0C1A2A]/5"
                                >
                                  <Phone className="w-3 h-3 mr-1" />
                                  Investment Info
                                </Button>
                              </div>
                            )}
                          </div>
                        ))}
                        
                        {isLoading && (
                          <div className="flex gap-3 justify-start">
                            <Avatar className="w-8 h-8 bg-[#FFC94D] flex-shrink-0">
                              <AvatarFallback className="text-[#0C1A2A]">
                                <Bot className="w-4 h-4" />
                              </AvatarFallback>
                            </Avatar>
                            <div className="bg-gray-100 rounded-lg px-3 py-2 border border-gray-200">
                              <div className="flex space-x-1">
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                      <div ref={messagesEndRef} />
                    </ScrollArea>

                    <div className="p-4 border-t border-gray-200">
                      <form onSubmit={sendMessage} className="flex gap-2">
                        <Input
                          value={input}
                          onChange={(e) => setInput(e.target.value)}
                          placeholder="Ask about Philippine real estate investments..."
                          disabled={isLoading}
                          className="flex-1 border-gray-300 focus:border-[#0C1A2A] focus:ring-[#0C1A2A]"
                        />
                        <Button
                          type="submit"
                          disabled={isLoading || !input.trim()}
                          className="bg-[#0C1A2A] hover:bg-[#0C1A2A]/90 text-white px-3"
                        >
                          <Send className="h-4 w-4" />
                        </Button>
                      </form>
                    </div>
                  </>
                )}

                {/* Schedule View */}
                {currentView === 'schedule' && (
                  <div className="flex-1 p-4 overflow-y-auto">
                    <form onSubmit={handleConsultationSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            <User className="inline w-4 h-4 mr-1" />
                            Full Name *
                          </label>
                          <Input
                            type="text"
                            required
                            value={consultationData.name}
                            onChange={(e) => setConsultationData({ ...consultationData, name: e.target.value })}
                            placeholder="Enter your full name"
                            className="w-full"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            <Mail className="inline w-4 h-4 mr-1" />
                            Email Address *
                          </label>
                          <Input
                            type="email"
                            required
                            value={consultationData.email}
                            onChange={(e) => setConsultationData({ ...consultationData, email: e.target.value })}
                            placeholder="Enter your email"
                            className="w-full"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            <Phone className="inline w-4 h-4 mr-1" />
                            Phone Number
                          </label>
                          <Input
                            type="tel"
                            value={consultationData.phone}
                            onChange={(e) => setConsultationData({ ...consultationData, phone: e.target.value })}
                            placeholder="Enter your phone number"
                            className="w-full"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              <Calendar className="inline w-4 h-4 mr-1" />
                              Preferred Date
                            </label>
                            <Input
                              type="date"
                              value={consultationData.preferredDate}
                              onChange={(e) => setConsultationData({ ...consultationData, preferredDate: e.target.value })}
                              min={(() => {
                                // Client-side only date calculation to prevent hydration issues
                                if (typeof window !== 'undefined') {
                                  return new Date().toISOString().split('T')[0];
                                }
                                return '';
                              })()}
                              className="w-full"
                            />
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              <Clock className="inline w-4 h-4 mr-1" />
                              Time
                            </label>
                            <select
                              value={consultationData.preferredTime}
                              onChange={(e) => setConsultationData({ ...consultationData, preferredTime: e.target.value })}
                              className="w-full h-10 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#0C1A2A] focus:border-[#0C1A2A]"
                            >
                              <option value="">Select time</option>
                              <option value="9:00 AM">9:00 AM</option>
                              <option value="10:00 AM">10:00 AM</option>
                              <option value="11:00 AM">11:00 AM</option>
                              <option value="12:00 PM">12:00 PM</option>
                              <option value="1:00 PM">1:00 PM</option>
                              <option value="2:00 PM">2:00 PM</option>
                              <option value="3:00 PM">3:00 PM</option>
                              <option value="4:00 PM">4:00 PM</option>
                              <option value="5:00 PM">5:00 PM</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Investment Budget
                          </label>
                          <select
                            value={consultationData.investment}
                            onChange={(e) => setConsultationData({ ...consultationData, investment: e.target.value })}
                            className="w-full h-10 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#0C1A2A] focus:border-[#0C1A2A]"
                          >
                            <option value="">Select budget range</option>
                            <option value="$50,000 - $100,000">$50,000 - $100,000</option>
                            <option value="$100,000 - $200,000">$100,000 - $200,000</option>
                            <option value="$200,000 - $300,000">$200,000 - $300,000</option>
                            <option value="$300,000 - $500,000">$300,000 - $500,000</option>
                            <option value="$500,000+">$500,000+</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Additional Information
                          </label>
                          <textarea
                            rows={3}
                            value={consultationData.message}
                            onChange={(e) => setConsultationData({ ...consultationData, message: e.target.value })}
                            placeholder="Tell us about your investment goals..."
                            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#0C1A2A] focus:border-[#0C1A2A] resize-none"
                          />
                        </div>
                      </div>

                      <Button
                        type="submit"
                        disabled={isSubmittingConsultation || !consultationData.name || !consultationData.email}
                        className="w-full bg-[#0C1A2A] hover:bg-[#0C1A2A]/90 text-white flex items-center justify-center gap-2"
                      >
                        {isSubmittingConsultation ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            <span>Scheduling...</span>
                          </>
                        ) : (
                          <>
                            <Calendar className="w-4 h-4" />
                            <span>Schedule Consultation</span>
                          </>
                        )}
                      </Button>
                    </form>
                  </div>
                )}

                {/* Success View */}
                {currentView === 'success' && (
                  <div className="flex-1 p-4 flex items-center justify-center">
                    <div className="text-center max-w-sm">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-8 h-8 text-green-600" />
                      </div>
                      <h3 className="text-xl font-semibold text-[#0C1A2A] mb-2">Consultation Scheduled!</h3>
                      <p className="text-gray-600 mb-6 text-sm">
                        Thank you for scheduling your consultation. We'll contact you within 24 hours to confirm your appointment.
                      </p>
                      <div className="bg-[#F8F9FA] rounded-lg p-4 text-left mb-4">
                        <h4 className="font-semibold text-[#0C1A2A] mb-2 text-sm">What's Next?</h4>
                        <ul className="text-gray-600 text-xs space-y-1">
                          <li>• Confirmation email sent</li>
                          <li>• Calendar invite to follow</li>
                          <li>• Investment guide included</li>
                          <li>• Personalized recommendations ready</li>
                        </ul>
                      </div>
                      <Button
                        onClick={() => setCurrentView('chat')}
                        variant="outline"
                        className="w-full border-[#0C1A2A] text-[#0C1A2A] hover:bg-[#0C1A2A]/5"
                      >
                        Continue Chatting
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
