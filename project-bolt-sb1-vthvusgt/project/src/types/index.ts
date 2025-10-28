export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  role: 'student' | 'professional';
  current_position: string;
  experience_years: number;
  education_level: string;
  interests: string[];
  created_at: string;
  updated_at: string;
}

export interface Assessment {
  id: string;
  user_id: string;
  assessment_type: 'aptitude' | 'personality' | 'skills' | 'interests';
  status: 'in_progress' | 'completed';
  responses: Record<string, any>;
  scores: Record<string, number>;
  completed_at?: string;
  created_at: string;
}

export interface CareerPath {
  id: string;
  title: string;
  category: string;
  description: string;
  required_skills: string[];
  education_requirements: string;
  salary_range: { min: number; max: number };
  growth_outlook: string;
  related_roles: string[];
  created_at: string;
}

export interface Recommendation {
  id: string;
  user_id: string;
  career_path_id: string;
  career_path?: CareerPath;
  match_score: number;
  reasoning: string;
  strengths: string[];
  gaps: string[];
  action_plan: string[];
  is_bookmarked: boolean;
  created_at: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  description: string;
  created_at: string;
}

export interface UserSkill {
  id: string;
  user_id: string;
  skill_id: string;
  skill?: Skill;
  proficiency_level: number;
  target_level: number;
  progress: number;
  last_practiced?: string;
  created_at: string;
  updated_at: string;
}

export interface LearningResource {
  id: string;
  skill_id: string;
  title: string;
  type: 'course' | 'article' | 'video' | 'book';
  provider: string;
  url: string;
  duration: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  rating: number;
  created_at: string;
}

export interface CounselingSession {
  id: string;
  user_id: string;
  topic: string;
  messages: Message[];
  ai_insights: string[];
  action_items: string[];
  status: 'active' | 'completed';
  created_at: string;
  updated_at: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface AssessmentQuestion {
  id: string;
  question: string;
  type: 'multiple_choice' | 'rating' | 'ranking';
  options?: string[];
  category: string;
}
