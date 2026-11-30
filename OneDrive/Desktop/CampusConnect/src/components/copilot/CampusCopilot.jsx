import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, Send, Sparkles, User, HelpCircle, ArrowRight, 
  RotateCcw, FileText, Cpu, Database 
} from 'lucide-react';
import { useCampus } from '../../context/CampusContext';
import { COPILOT_KNOWLEDGE_BASE, COPILOT_SUGGESTED_QUESTIONS } from '../../data/initialData';
import { Copilot3DAiOrb } from '../common/CampusIllustrations';

export const CampusCopilot = () => {
  const { 
    issues, 
    todayClasses, 
    studentProfile, 
    setSelectedIssue, 
    setIsReportModalOpen,
    setActiveTab 
  } = useCampus();

  const [inputMessage, setInputMessage] = useState('');
  const [copilotMode, setCopilotMode] = useState('demo'); // 'live_ai' | 'demo'
  const [messages, setMessages] = useState(() => [
    {
      id: 'welcome',
      sender: 'copilot',
      text: `Hello ${studentProfile.name.split(' ')[0]}! I'm **Campus Copilot**, your intelligent assistant for campus information, academic schedules, and maintenance issues.\n\nAsk me anything about library timings, your next class, department responsibilities, or complaint statuses.`,
      timestamp: 'Online Now',
      isAi: false,
      suggestedActions: [
        { label: 'Report Wi-Fi Issue', action: 'report' },
        { label: 'Check Complaint Status', action: 'status' }
      ]
    }
  ]);

  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Fallback grounded answer matching engine
  const generateGroundedResponse = (query) => {
    const qLower = query.toLowerCase().trim();

    // 1. Direct Ticket ID check (e.g. CIQ-2026-101)
    const ticketMatch = query.match(/CIQ-2026-\d+/i);
    if (ticketMatch) {
      const targetId = ticketMatch[0].toUpperCase();
      const foundIssue = issues.find((i) => i.id.toUpperCase() === targetId);
      if (foundIssue) {
        return {
          text: `Found ticket **${foundIssue.id}**:\n\n- **Title:** ${foundIssue.title}\n- **Location:** ${foundIssue.building} (${foundIssue.room || 'General'})\n- **Status:** **${foundIssue.status}**\n- **Department:** ${foundIssue.assignedDepartment || 'Pending Assignment'}\n- **Priority:** ${foundIssue.priority}\n- **Last Updated:** ${new Date(foundIssue.updatedAt).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}\n\n${foundIssue.adminNotes ? `*Admin Note: ${foundIssue.adminNotes}*` : ''}`,
          issueToOpen: foundIssue
        };
      } else {
        return {
          text: `I searched the database but could not find any ticket with ID **${targetId}**. Please verify the number or check the 'My Issues' list.`
        };
      }
    }

    // 2. Complaint status query check
    if (qLower.includes('complaint') || qLower.includes('my issue') || qLower.includes('status of my') || qLower.includes('track issue')) {
      const activeIssues = issues.filter((i) => i.status !== 'Resolved');
      const resolvedIssues = issues.filter((i) => i.status === 'Resolved');

      let reply = `Here is your live campus ticket summary:\n\n`;
      reply += `You have **${activeIssues.length} active issues** and **${resolvedIssues.length} resolved issues** in the system.\n\n`;

      if (activeIssues.length > 0) {
        reply += `**Active Tickets:**\n`;
        activeIssues.slice(0, 3).forEach((item) => {
          reply += `• **${item.id}** — *${item.title}*: Status is **${item.status}** (${item.assignedDepartment || 'Awaiting assignment'})\n`;
        });
      } else {
        reply += `All your reported campus issues are currently marked as **Resolved**! 🎉\n`;
      }

      return {
        text: reply,
        suggestedActions: [
          { label: 'View All in My Issues', action: 'view_issues' },
          { label: 'Report New Issue', action: 'report' }
        ]
      };
    }

    // 3. Next class / Schedule check
    if (qLower.includes('next class') || qLower.includes('schedule') || qLower.includes('timetable') || qLower.includes('class today')) {
      const upcoming = todayClasses.find((c) => c.status === 'Upcoming' || c.status === 'In Session');
      if (upcoming) {
        return {
          text: `Your upcoming class is **${upcoming.code}: ${upcoming.title}**\n\n- **Time:** ${upcoming.time}\n- **Location:** ${upcoming.room}\n- **Instructor:** ${upcoming.instructor}\n- **Status:** ${upcoming.status}\n\nYou have ${todayClasses.length} total scheduled periods today.`
        };
      } else {
        return {
          text: `You have completed all scheduled classes for today! Good job.`
        };
      }
    }

    // 4. Match against Grounded Knowledge Base
    const qClean = qLower.replace(/-/g, ' ');
    const qCondensed = qLower.replace(/[-\s]/g, '');

    for (const item of COPILOT_KNOWLEDGE_BASE) {
      const matched = item.intents.some((keyword) => {
        const kLower = keyword.toLowerCase();
        const kClean = kLower.replace(/-/g, ' ');
        const kCondensed = kLower.replace(/[-\s]/g, '');
        return qLower.includes(kLower) || qClean.includes(kClean) || qCondensed.includes(kCondensed);
      });

      if (matched) {
        let suggestedActions = [];
        if (item.title.includes('Wi-Fi')) {
          suggestedActions = [{ label: 'Open Report Form', action: 'report' }];
        }
        return {
          text: item.answer,
          suggestedActions
        };
      }
    }

    // 5. Fallback Response (grounded, does NOT fabricate facts)
    return {
      text: `I don't have verified records for that question in my current campus demo database.\n\nFor official assistance with this inquiry, please contact:\n- **Student Affairs Helpdesk:** helpdesk@campus.edu (Ext. 104)\n- **Central Admin Office:** Main Admin Block 1st Floor\n\nYou can also ask me about **library timings**, **today's classes**, **Wi-Fi reporting**, or **complaint status lookups**!`
    };
  };

  const handleSendMessage = async (textToSend) => {
    const query = (textToSend || inputMessage).trim();
    if (!query) return;

    const userMsg = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsTyping(true);

    try {
      // Step A: Attempt server-side Gemini API Proxy
      const contextSummary = `Student: ${studentProfile.name}, Issues Count: ${issues.length}, Active Classes Today: ${todayClasses.length}`;
      const res = await fetch('/api/copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: query, context: contextSummary })
      });

      const data = await res.json();

      if (data.mode === 'live_ai' && data.answer) {
        setCopilotMode('live_ai');
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            sender: 'copilot',
            text: data.answer,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isAi: true
          }
        ]);
        setIsTyping(false);
        return;
      }
    } catch {
      // Server proxy not reachable or returned error -> smooth fallback
    }

    // Step B: Use Grounded Predefined Campus Engine
    setCopilotMode('demo');
    setTimeout(() => {
      const responseData = generateGroundedResponse(query);
      const botMsg = {
        id: (Date.now() + 1).toString(),
        sender: 'copilot',
        text: responseData.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isAi: false,
        suggestedActions: responseData.suggestedActions,
        issueToOpen: responseData.issueToOpen
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 450);
  };

  const handleActionClick = (action) => {
    if (action.action === 'report') {
      setIsReportModalOpen(true);
    } else if (action.action === 'status' || action.action === 'view_issues') {
      setActiveTab('issues');
    }
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: 'welcome-reset',
        sender: 'copilot',
        text: `Chat history cleared. How can I help you with your campus queries today?`,
        timestamp: 'Just now',
        isAi: false
      }
    ]);
  };

  return (
    <div className="bg-slate-900 border border-indigo-900/50 rounded-2xl shadow-xl flex flex-col h-[750px] max-h-[85vh] overflow-hidden">
      
      {/* Chat Header in Navy / Electric Purple / Cyan */}
      <div className="p-4 sm:p-5 bg-slate-950/80 border-b border-indigo-900/40 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Copilot3DAiOrb className="w-11 h-11" />
            <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-cyan-400 ring-2 ring-slate-900 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-extrabold text-white text-base tracking-tight">Campus Copilot</h2>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border flex items-center gap-1 ${
                copilotMode === 'live_ai'
                  ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30'
                  : 'bg-purple-500/10 text-purple-300 border-purple-500/30'
              }`}>
                {copilotMode === 'live_ai' ? (
                  <>
                    <Cpu className="w-3 h-3 text-cyan-400" />
                    <span>Gemini AI Connected (Server)</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3 h-3 text-purple-400" />
                    <span>Demo Knowledge Mode</span>
                  </>
                )}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {copilotMode === 'live_ai' 
                ? 'Server-side Gemini AI generation enabled with campus grounding.' 
                : 'Interactive demo assistant grounded in verified campus data & live complaint records.'}
            </p>
          </div>
        </div>

        <button
          onClick={handleResetChat}
          title="Clear chat history"
          className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-slate-950/40">
        {messages.map((msg) => {
          const isCopilot = msg.sender === 'copilot';

          return (
            <div
              key={msg.id}
              className={`flex gap-3 max-w-2xl ${isCopilot ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}
            >
              {/* Avatar */}
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold ${
                  isCopilot
                    ? 'bg-gradient-to-tr from-purple-600 to-cyan-500 text-white shadow-md shadow-purple-900/30'
                    : 'bg-slate-800 text-white border border-slate-700'
                }`}
              >
                {isCopilot ? <Bot className="w-4 h-4 text-cyan-200" /> : <User className="w-4 h-4" />}
              </div>

              {/* Message Bubble */}
              <div className="space-y-2">
                <div
                  className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-sm ${
                    isCopilot
                      ? 'bg-slate-800/90 text-slate-100 border border-indigo-900/40 rounded-tl-sm'
                      : 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-tr-sm'
                  }`}
                >
                  <div className="whitespace-pre-line">
                    {(() => {
                      const parts = msg.text.split(/(\*\*.*?\*\*|\*.*?\*)/g);
                      return parts.map((part, idx) => {
                        if (part.startsWith('**') && part.endsWith('**')) {
                          return <strong key={idx} className={`font-bold ${isCopilot ? 'text-cyan-300' : 'text-white'}`}>{part.slice(2, -2)}</strong>;
                        }
                        if (part.startsWith('*') && part.endsWith('*')) {
                          return <em key={idx} className={`italic ${isCopilot ? 'text-purple-300' : 'text-purple-100'}`}>{part.slice(1, -1)}</em>;
                        }
                        return part;
                      });
                    })()}
                  </div>

                  {/* Mode badge if live AI */}
                  {msg.isAi && (
                    <div className="mt-2 pt-2 border-t border-slate-700/60 flex items-center gap-1 text-[10px] text-cyan-400 font-mono">
                      <Cpu className="w-3 h-3" /> Gemini AI Response
                    </div>
                  )}

                  {/* If response links to a specific issue */}
                  {msg.issueToOpen && (
                    <div className="mt-3 pt-3 border-t border-slate-700/60">
                      <button
                        onClick={() => setSelectedIssue(msg.issueToOpen)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-950/60 hover:bg-cyan-900/60 text-cyan-300 font-semibold text-xs border border-cyan-800/60 transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Inspect {msg.issueToOpen.id} Details</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  )}

                  {/* Direct Action Chips */}
                  {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-slate-700/60">
                      {msg.suggestedActions.map((act, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleActionClick(act)}
                          className="px-3 py-1 rounded-lg bg-slate-900/80 hover:bg-purple-950/60 hover:text-purple-300 hover:border-purple-600/60 border border-slate-700/60 text-xs font-semibold text-slate-300 transition-all flex items-center gap-1.5"
                        >
                          <span>{act.label}</span>
                          <ArrowRight className="w-3 h-3 text-slate-400" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <span className={`text-[10px] text-slate-500 block ${isCopilot ? 'text-left pl-1' : 'text-right pr-1'}`}>
                  {msg.timestamp}
                </span>
              </div>
            </div>
          );
        })}

        {isTyping && (
          <div className="flex gap-3 mr-auto max-w-xl">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-purple-600 to-cyan-500 text-white flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4 text-cyan-200" />
            </div>
            <div className="p-3.5 bg-slate-800 border border-indigo-900/40 rounded-2xl rounded-tl-sm flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" />
              <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce [animation-delay:0.2s]" />
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Questions Quick Chips */}
      <div className="px-4 py-2.5 bg-slate-950/80 border-t border-indigo-900/40 overflow-x-auto flex items-center gap-2 scrollbar-none">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider shrink-0 flex items-center gap-1">
          <HelpCircle className="w-3 h-3 text-cyan-400" /> Quick Prompts:
        </span>
        {COPILOT_SUGGESTED_QUESTIONS.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(q)}
            className="px-3 py-1 rounded-full text-xs font-medium bg-slate-900 hover:bg-purple-900/40 hover:text-cyan-300 hover:border-cyan-500/40 border border-slate-800 text-slate-300 whitespace-nowrap transition-all shrink-0"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input Bar */}
      <div className="p-4 bg-slate-950 border-t border-indigo-900/40">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            placeholder="Ask Campus Copilot (e.g. 'How to report wifi issue' or 'When is my next class?')..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            className="flex-1 px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-all"
          />
          <button
            type="submit"
            disabled={!inputMessage.trim()}
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 disabled:opacity-40 text-white font-semibold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 shrink-0"
          >
            <span>Send</span>
            <Send className="w-4 h-4" />
          </button>
        </form>
        <div className="flex items-center justify-between text-[11px] text-slate-500 mt-2 px-1">
          <span>Campus Copilot AI Assistant • Secure Server-Side Routing</span>
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            {copilotMode === 'live_ai' ? 'Gemini 1.5 Active' : 'Predefined Demo Mode'}
          </span>
        </div>
      </div>

    </div>
  );
};
