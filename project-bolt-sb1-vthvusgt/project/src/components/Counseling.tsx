import { useState } from 'react';
import { ArrowLeft, Send, Sparkles, Lightbulb, CheckSquare } from 'lucide-react';
import { Message } from '../types';

interface CounselingProps {
  onBack: () => void;
}

export default function Counseling({ onBack }: CounselingProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hello! I'm your AI career counselor. I'm here to help you with career guidance, decision-making, and professional development. What would you like to discuss today?",
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState('');
  const [aiInsights, setAiInsights] = useState<string[]>([
    'Consider your long-term career goals',
    'Align opportunities with your values',
    'Invest in continuous learning',
  ]);
  const [actionItems, setActionItems] = useState<string[]>([
    'Update your professional profile',
    'Network with industry professionals',
    'Identify skill gaps and create a learning plan',
  ]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      role: 'user',
      content: input,
      timestamp: new Date().toISOString(),
    };

    setMessages([...messages, userMessage]);
    setInput('');

    setTimeout(() => {
      const aiResponse = generateAIResponse(input);
      const assistantMessage: Message = {
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
    }, 1000);
  };

  const generateAIResponse = (userInput: string): string => {
    const lowerInput = userInput.toLowerCase();

    if (lowerInput.includes('career change') || lowerInput.includes('switch')) {
      return "Making a career change is a significant decision. Let's break it down:\n\n1. First, identify what's driving this desire - is it lack of growth, misalignment with values, or new interests?\n2. Assess your transferable skills that apply to your target field\n3. Research the new industry thoroughly - talk to people working in it\n4. Consider if you need additional education or certifications\n5. Plan financially for any transition period\n\nWhat specifically is motivating you to consider a career change?";
    }

    if (lowerInput.includes('skill') || lowerInput.includes('learn')) {
      return "Skill development is crucial for career advancement. Here's my recommendation:\n\n1. Identify the most in-demand skills in your target field\n2. Prioritize skills that complement your existing strengths\n3. Choose a mix of technical and soft skills\n4. Use a variety of learning methods - courses, projects, mentorship\n5. Apply new skills immediately through projects or volunteer work\n\nI can help you create a personalized learning roadmap. Which skills are you most interested in developing?";
    }

    if (lowerInput.includes('interview') || lowerInput.includes('job search')) {
      return "Job search and interview preparation are key to landing your ideal role:\n\n1. Tailor your resume for each application - highlight relevant achievements\n2. Prepare compelling stories using the STAR method\n3. Research the company thoroughly - culture, recent news, challenges\n4. Practice common interview questions and prepare thoughtful questions\n5. Follow up professionally after each interview\n\nWould you like specific guidance on any of these areas?";
    }

    if (lowerInput.includes('salary') || lowerInput.includes('negotiate')) {
      return "Salary negotiation is an important skill. Here's how to approach it:\n\n1. Research market rates for your role and experience level\n2. Know your minimum acceptable offer before discussions\n3. Consider the total compensation package, not just base salary\n4. Demonstrate your value with specific achievements and metrics\n5. Practice your negotiation conversation beforehand\n6. Be professional and collaborative in your approach\n\nRemember, most employers expect negotiation. What's your current situation?";
    }

    if (lowerInput.includes('work life') || lowerInput.includes('balance') || lowerInput.includes('burnout')) {
      return "Work-life balance is essential for long-term career success:\n\n1. Set clear boundaries between work and personal time\n2. Prioritize tasks and learn to say no when necessary\n3. Schedule time for self-care and activities you enjoy\n4. Communicate your needs with your manager\n5. Consider if your current role aligns with your values\n\nBurnout is serious - if you're experiencing it, addressing it should be a priority. How are you currently managing your work-life balance?";
    }

    return "That's an interesting question. To provide you with the most helpful guidance, I'd like to understand your situation better. Could you share more details about:\n\n1. Your current career stage and role\n2. Your specific challenges or goals\n3. What success looks like to you\n\nThis will help me give you personalized, actionable advice for your unique situation.";
  };

  const suggestedTopics = [
    'How do I choose the right career path?',
    'What skills should I focus on developing?',
    'How can I transition to a new industry?',
    'Tips for effective networking',
  ];

  return (
    <div className="max-w-7xl mx-auto h-[calc(100vh-8rem)]">
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Dashboard
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
        <div className="lg:col-span-2 flex flex-col bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="bg-gradient-to-r from-violet-600 to-purple-600 p-6 rounded-t-xl">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white bg-opacity-20 rounded-lg">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">AI Career Counseling</h1>
                <p className="text-violet-100 text-sm">Personalized guidance powered by AI</p>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    message.role === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}
                >
                  <p className="text-sm whitespace-pre-line">{message.content}</p>
                  <p className={`text-xs mt-1 ${message.role === 'user' ? 'text-blue-100' : 'text-gray-500'}`}>
                    {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {messages.length === 1 && (
            <div className="px-6 pb-4">
              <p className="text-sm font-medium text-gray-700 mb-3">Suggested topics:</p>
              <div className="grid grid-cols-2 gap-2">
                {suggestedTopics.map((topic, index) => (
                  <button
                    key={index}
                    onClick={() => setInput(topic)}
                    className="p-3 text-left text-sm bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors"
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="p-4 border-t border-gray-200">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask me anything about your career..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="w-5 h-5 text-amber-500" />
              <h3 className="text-lg font-semibold text-gray-900">AI Insights</h3>
            </div>
            <ul className="space-y-3">
              {aiInsights.map((insight, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="text-amber-500 mt-0.5">●</span>
                  {insight}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <CheckSquare className="w-5 h-5 text-blue-500" />
              <h3 className="text-lg font-semibold text-gray-900">Action Items</h3>
            </div>
            <ul className="space-y-3">
              {actionItems.map((item, index) => (
                <li key={index} className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    className="mt-0.5 w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
            <button className="mt-4 w-full px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors">
              Add Action Item
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
