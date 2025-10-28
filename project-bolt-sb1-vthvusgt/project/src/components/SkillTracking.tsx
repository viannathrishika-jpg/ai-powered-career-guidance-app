import { useState } from 'react';
import { ArrowLeft, Plus, TrendingUp, Target, Book, Calendar } from 'lucide-react';
import { UserSkill, Skill } from '../types';
import { mockSkills } from '../data/mockData';

interface SkillTrackingProps {
  userSkills: UserSkill[];
  onBack: () => void;
  onAddSkill: (skillId: string, targetLevel: number) => void;
  onUpdateProgress: (skillId: string, progress: number) => void;
}

export default function SkillTracking({ userSkills, onBack, onAddSkill, onUpdateProgress }: SkillTrackingProps) {
  const [showAddSkill, setShowAddSkill] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', 'Technical', 'Soft Skills', 'Creative', 'Management', 'Cognitive'];

  const filteredSkills = selectedCategory === 'all'
    ? userSkills
    : userSkills.filter((us) => us.skill?.category === selectedCategory);

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return 'bg-green-500';
    if (progress >= 50) return 'bg-blue-500';
    if (progress >= 30) return 'bg-amber-500';
    return 'bg-red-500';
  };

  const getLevelLabel = (level: number) => {
    const labels = ['Beginner', 'Elementary', 'Intermediate', 'Advanced', 'Expert'];
    return labels[level - 1] || 'Unknown';
  };

  return (
    <div className="max-w-7xl mx-auto">
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Dashboard
      </button>

      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Skill Development Tracking</h1>
          <p className="text-gray-600">Monitor your progress and achieve your learning goals</p>
        </div>
        <button
          onClick={() => setShowAddSkill(true)}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add Skill
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Skills</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">{userSkills.length}</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <Target className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Progress</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">
                {userSkills.length > 0
                  ? Math.round(userSkills.reduce((sum, s) => sum + s.progress, 0) / userSkills.length)
                  : 0}%
              </p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">In Progress</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">
                {userSkills.filter((s) => s.progress < 100 && s.progress > 0).length}
              </p>
            </div>
            <div className="p-3 bg-amber-50 rounded-lg">
              <Book className="w-6 h-6 text-amber-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Completed</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">
                {userSkills.filter((s) => s.progress === 100).length}
              </p>
            </div>
            <div className="p-3 bg-emerald-50 rounded-lg">
              <Target className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
              selectedCategory === category
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredSkills.map((userSkill) => (
          <div key={userSkill.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-bold text-gray-900">{userSkill.skill?.name}</h3>
                  <span className="px-3 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-700">
                    {userSkill.skill?.category}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-3">{userSkill.skill?.description}</p>
                {userSkill.last_practiced && (
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Calendar className="w-4 h-4" />
                    Last practiced: {new Date(userSkill.last_practiced).toLocaleDateString()}
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Current Level</p>
                <p className="text-lg font-semibold text-gray-900">
                  {getLevelLabel(userSkill.proficiency_level)} ({userSkill.proficiency_level}/5)
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Target Level</p>
                <p className="text-lg font-semibold text-gray-900">
                  {getLevelLabel(userSkill.target_level)} ({userSkill.target_level}/5)
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Progress</p>
                <p className="text-lg font-semibold text-gray-900">{userSkill.progress}%</p>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-gray-600">Development Progress</p>
                <span className="text-sm font-semibold text-gray-900">{userSkill.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className={`h-3 rounded-full transition-all duration-500 ${getProgressColor(userSkill.progress)}`}
                  style={{ width: `${userSkill.progress}%` }}
                ></div>
              </div>
            </div>

            {userSkill.progress < 100 && (
              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => onUpdateProgress(userSkill.skill_id, Math.min(100, userSkill.progress + 10))}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  Update Progress +10%
                </button>
                <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
                  View Resources
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {showAddSkill && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Add New Skill</h2>
            <div className="space-y-3">
              {mockSkills.map((skill) => (
                <button
                  key={skill.id}
                  onClick={() => {
                    onAddSkill(skill.id, 5);
                    setShowAddSkill(false);
                  }}
                  className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 text-left transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900">{skill.name}</h3>
                      <p className="text-sm text-gray-600">{skill.category}</p>
                    </div>
                    <Plus className="w-5 h-5 text-gray-400" />
                  </div>
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowAddSkill(false)}
              className="mt-6 w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
