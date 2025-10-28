import { useState, useEffect } from 'react';
import { LayoutDashboard, TrendingUp, Target, MessageSquare, BookOpen, Menu, X, Compass } from 'lucide-react';
import Dashboard from './components/Dashboard';
import Assessment from './components/Assessment';
import Recommendations from './components/Recommendations';
import SkillTracking from './components/SkillTracking';
import Counseling from './components/Counseling';
import Resources from './components/Resources';
import { Assessment as AssessmentType, Recommendation, UserSkill, Skill } from './types';
import { mockCareerPaths, mockSkills } from './data/mockData';
import { generateRecommendations } from './utils/careerMatcher';

type View = 'dashboard' | 'assessment' | 'recommendations' | 'skills' | 'counseling' | 'resources';

function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [completedAssessments, setCompletedAssessments] = useState<AssessmentType[]>([]);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [userSkills, setUserSkills] = useState<UserSkill[]>([]);

  const userName = 'Alex';

  useEffect(() => {
    const savedAssessments = localStorage.getItem('assessments');
    const savedRecommendations = localStorage.getItem('recommendations');
    const savedSkills = localStorage.getItem('userSkills');

    if (savedAssessments) {
      setCompletedAssessments(JSON.parse(savedAssessments));
    }
    if (savedRecommendations) {
      setRecommendations(JSON.parse(savedRecommendations));
    }
    if (savedSkills) {
      setUserSkills(JSON.parse(savedSkills));
    }
  }, []);

  const handleAssessmentComplete = (assessment: AssessmentType) => {
    const newAssessments = [...completedAssessments, assessment];
    setCompletedAssessments(newAssessments);
    localStorage.setItem('assessments', JSON.stringify(newAssessments));

    const newRecommendations = generateRecommendations(assessment, mockCareerPaths, 'current-user');
    setRecommendations(newRecommendations);
    localStorage.setItem('recommendations', JSON.stringify(newRecommendations));

    setCurrentView('recommendations');
  };

  const handleBookmark = (recommendationId: string) => {
    const updatedRecommendations = recommendations.map((rec) =>
      rec.id === recommendationId ? { ...rec, is_bookmarked: !rec.is_bookmarked } : rec
    );
    setRecommendations(updatedRecommendations);
    localStorage.setItem('recommendations', JSON.stringify(updatedRecommendations));
  };

  const handleAddSkill = (skillId: string, targetLevel: number) => {
    const skill = mockSkills.find((s) => s.id === skillId);
    if (!skill) return;

    const newUserSkill: UserSkill = {
      id: `us-${Date.now()}`,
      user_id: 'current-user',
      skill_id: skillId,
      skill: skill,
      proficiency_level: 1,
      target_level: targetLevel,
      progress: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const updatedSkills = [...userSkills, newUserSkill];
    setUserSkills(updatedSkills);
    localStorage.setItem('userSkills', JSON.stringify(updatedSkills));
  };

  const handleUpdateProgress = (skillId: string, progress: number) => {
    const updatedSkills = userSkills.map((us) =>
      us.skill_id === skillId
        ? { ...us, progress, last_practiced: new Date().toISOString(), updated_at: new Date().toISOString() }
        : us
    );
    setUserSkills(updatedSkills);
    localStorage.setItem('userSkills', JSON.stringify(updatedSkills));
  };

  const navigation = [
    { name: 'Dashboard', icon: LayoutDashboard, view: 'dashboard' as View },
    { name: 'Assessment', icon: Compass, view: 'assessment' as View },
    { name: 'Career Paths', icon: TrendingUp, view: 'recommendations' as View },
    { name: 'Skills', icon: Target, view: 'skills' as View },
    { name: 'Counseling', icon: MessageSquare, view: 'counseling' as View },
    { name: 'Resources', icon: BookOpen, view: 'resources' as View },
  ];

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <Dashboard
            onNavigate={setCurrentView}
            userName={userName}
            completedAssessments={completedAssessments.length}
            trackedSkills={userSkills.length}
          />
        );
      case 'assessment':
        return <Assessment onComplete={handleAssessmentComplete} onBack={() => setCurrentView('dashboard')} />;
      case 'recommendations':
        if (recommendations.length === 0) {
          return (
            <div className="max-w-2xl mx-auto text-center py-12">
              <Compass className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">No Career Recommendations Yet</h2>
              <p className="text-gray-600 mb-6">
                Complete your career assessment first to receive personalized career path recommendations.
              </p>
              <button
                onClick={() => setCurrentView('assessment')}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Take Assessment
              </button>
            </div>
          );
        }
        return (
          <Recommendations
            recommendations={recommendations}
            onBack={() => setCurrentView('dashboard')}
            onBookmark={handleBookmark}
          />
        );
      case 'skills':
        return (
          <SkillTracking
            userSkills={userSkills}
            onBack={() => setCurrentView('dashboard')}
            onAddSkill={handleAddSkill}
            onUpdateProgress={handleUpdateProgress}
          />
        );
      case 'counseling':
        return <Counseling onBack={() => setCurrentView('dashboard')} />;
      case 'resources':
        return <Resources onBack={() => setCurrentView('dashboard')} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg">
                <Compass className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">CareerCompass</h1>
                <p className="text-xs text-gray-500">AI-Powered Career Guidance</p>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-2">
              {navigation.map((item) => (
                <button
                  key={item.name}
                  onClick={() => {
                    setCurrentView(item.view);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                    currentView === item.view
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </button>
              ))}
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-4 py-3 space-y-1">
              {navigation.map((item) => (
                <button
                  key={item.name}
                  onClick={() => {
                    setCurrentView(item.view);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all ${
                    currentView === item.view
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderView()}
      </main>
    </div>
  );
}

export default App;
