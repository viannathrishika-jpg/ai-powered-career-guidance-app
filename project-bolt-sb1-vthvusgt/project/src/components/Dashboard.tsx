import { Target, TrendingUp, BookOpen, MessageSquare, BarChart3 } from 'lucide-react';

interface DashboardProps {
  onNavigate: (view: string) => void;
  userName: string;
  completedAssessments: number;
  trackedSkills: number;
}

export default function Dashboard({ onNavigate, userName, completedAssessments, trackedSkills }: DashboardProps) {
  const stats = [
    { label: 'Assessments Completed', value: completedAssessments, icon: BarChart3 },
    { label: 'Skills Tracked', value: trackedSkills, icon: Target },
    { label: 'Career Matches', value: completedAssessments > 0 ? 6 : 0, icon: TrendingUp },
  ];

  const quickActions = [
    {
      title: 'Take Assessment',
      description: 'Complete your career aptitude assessment',
      icon: BarChart3,
      action: 'assessment',
      color: 'bg-blue-500',
    },
    {
      title: 'Career Recommendations',
      description: 'View personalized career paths',
      icon: TrendingUp,
      action: 'recommendations',
      color: 'bg-emerald-500',
    },
    {
      title: 'Skill Development',
      description: 'Track and improve your skills',
      icon: Target,
      action: 'skills',
      color: 'bg-amber-500',
    },
    {
      title: 'AI Counseling',
      description: 'Get personalized career guidance',
      icon: MessageSquare,
      action: 'counseling',
      color: 'bg-violet-500',
    },
    {
      title: 'Learning Resources',
      description: 'Access curated learning materials',
      icon: BookOpen,
      action: 'resources',
      color: 'bg-rose-500',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Welcome back, {userName}!</h1>
        <p className="mt-2 text-gray-600">Your personalized career guidance dashboard</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className="mt-2 text-3xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className="p-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
                <stat.icon className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quickActions.map((action, index) => (
            <button
              key={index}
              onClick={() => onNavigate(action.action)}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-left hover:shadow-md transition-all duration-200 hover:-translate-y-1 group"
            >
              <div className={`${action.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <action.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{action.title}</h3>
              <p className="text-sm text-gray-600">{action.description}</p>
            </button>
          ))}
        </div>
      </div>

      {completedAssessments === 0 && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200 p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <BarChart3 className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Get Started with Your Career Assessment</h3>
              <p className="text-gray-700 mb-4">
                Take our comprehensive aptitude assessment to discover career paths that match your strengths, interests, and goals. It only takes 10 minutes!
              </p>
              <button
                onClick={() => onNavigate('assessment')}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Start Assessment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
