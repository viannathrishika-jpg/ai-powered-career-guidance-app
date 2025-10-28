import { useState } from 'react';
import { TrendingUp, BookmarkPlus, Bookmark, ArrowLeft, ExternalLink, DollarSign, GraduationCap } from 'lucide-react';
import { Recommendation } from '../types';

interface RecommendationsProps {
  recommendations: Recommendation[];
  onBack: () => void;
  onBookmark: (id: string) => void;
}

export default function Recommendations({ recommendations, onBack, onBookmark }: RecommendationsProps) {
  const [selectedRecommendation, setSelectedRecommendation] = useState<Recommendation | null>(null);
  const [filter, setFilter] = useState<'all' | 'bookmarked'>('all');

  const filteredRecommendations = filter === 'bookmarked'
    ? recommendations.filter((r) => r.is_bookmarked)
    : recommendations;

  const getMatchColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-50 border-green-200';
    if (score >= 60) return 'text-blue-600 bg-blue-50 border-blue-200';
    if (score >= 40) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-gray-600 bg-gray-50 border-gray-200';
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

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Career Recommendations</h1>
        <p className="text-gray-600">Personalized career paths based on your assessment results</p>
      </div>

      <div className="flex gap-3 mb-6">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            filter === 'all' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
          }`}
        >
          All Recommendations
        </button>
        <button
          onClick={() => setFilter('bookmarked')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            filter === 'bookmarked' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
          }`}
        >
          Bookmarked
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {filteredRecommendations.map((rec) => (
            <div
              key={rec.id}
              className={`bg-white rounded-xl border-2 transition-all cursor-pointer hover:shadow-lg ${
                selectedRecommendation?.id === rec.id ? 'border-blue-500 shadow-md' : 'border-gray-200'
              }`}
              onClick={() => setSelectedRecommendation(rec)}
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-gray-900">{rec.career_path?.title}</h3>
                      <span className="px-3 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-700">
                        {rec.career_path?.category}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm">{rec.career_path?.description}</p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onBookmark(rec.id);
                    }}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    {rec.is_bookmarked ? (
                      <Bookmark className="w-5 h-5 text-blue-600 fill-current" />
                    ) : (
                      <BookmarkPlus className="w-5 h-5 text-gray-400" />
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-4 mb-4">
                  <div className={`px-4 py-2 rounded-lg border font-semibold ${getMatchColor(rec.match_score)}`}>
                    {rec.match_score}% Match
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <DollarSign className="w-4 h-4" />
                    ${(rec.career_path?.salary_range.min || 0) / 1000}k - ${(rec.career_path?.salary_range.max || 0) / 1000}k
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <TrendingUp className="w-4 h-4" />
                    {rec.career_path?.growth_outlook}
                  </div>
                </div>

                <p className="text-gray-700 text-sm">{rec.reasoning}</p>
              </div>
            </div>
          ))}
        </div>

        {selectedRecommendation && (
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Career Details</h3>

              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <GraduationCap className="w-4 h-4" />
                    Education Requirements
                  </h4>
                  <p className="text-sm text-gray-600">{selectedRecommendation.career_path?.education_requirements}</p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Your Strengths</h4>
                  <ul className="space-y-2">
                    {selectedRecommendation.strengths.map((strength, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                        <span className="text-green-500 mt-0.5">✓</span>
                        {strength}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Skills to Develop</h4>
                  <ul className="space-y-2">
                    {selectedRecommendation.gaps.map((gap, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                        <span className="text-amber-500 mt-0.5">→</span>
                        {gap}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Required Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedRecommendation.career_path?.required_skills.map((skill, index) => (
                      <span key={index} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Action Plan</h4>
                  <ol className="space-y-2">
                    {selectedRecommendation.action_plan.map((step, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                        <span className="font-semibold text-blue-600">{index + 1}.</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Related Roles</h4>
                  <div className="space-y-2">
                    {selectedRecommendation.career_path?.related_roles.map((role, index) => (
                      <div key={index} className="text-sm text-gray-600 flex items-center gap-2">
                        <ExternalLink className="w-3 h-3" />
                        {role}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
