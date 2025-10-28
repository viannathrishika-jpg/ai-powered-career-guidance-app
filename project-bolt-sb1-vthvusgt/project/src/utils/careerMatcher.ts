import { Assessment, CareerPath, Recommendation } from '../types';

export function generateRecommendations(
  assessment: Assessment,
  careerPaths: CareerPath[],
  userId: string
): Recommendation[] {
  const scores = assessment.scores;
  const recommendations: Recommendation[] = [];

  careerPaths.forEach((career) => {
    const matchScore = calculateMatchScore(scores, career);
    const { strengths, gaps } = analyzeSkillMatch(scores, career);
    const reasoning = generateReasoning(matchScore, career, strengths, gaps);
    const actionPlan = generateActionPlan(gaps, career);

    recommendations.push({
      id: `rec-${career.id}-${Date.now()}`,
      user_id: userId,
      career_path_id: career.id,
      career_path: career,
      match_score: matchScore,
      reasoning,
      strengths,
      gaps,
      action_plan: actionPlan,
      is_bookmarked: false,
      created_at: new Date().toISOString(),
    });
  });

  return recommendations.sort((a, b) => b.match_score - a.match_score);
}

function calculateMatchScore(scores: Record<string, number>, career: CareerPath): number {
  let totalScore = 0;
  let weightSum = 0;

  const categoryWeights: Record<string, number> = {
    analytical: career.category === 'Technology' ? 1.5 : 1.0,
    numerical: career.category === 'Technology' ? 1.4 : 0.8,
    adaptability: 1.2,
    communication: career.category === 'Marketing' || career.category === 'Management' ? 1.5 : 1.0,
    resilience: 1.1,
    work_style: 1.0,
    interests: 1.3,
    motivation: 1.2,
    values: 1.0,
    problem_preference: 1.3,
  };

  Object.entries(scores).forEach(([category, score]) => {
    const weight = categoryWeights[category] || 1.0;
    totalScore += score * weight;
    weightSum += weight;
  });

  const baseScore = (totalScore / weightSum) * 20;

  const categoryBonus = getCareerCategoryBonus(career.category, scores);

  return Math.min(100, Math.round(baseScore + categoryBonus));
}

function getCareerCategoryBonus(category: string, scores: Record<string, number>): number {
  const analytical = scores.analytical || 3;
  const numerical = scores.numerical || 3;
  const adaptability = scores.adaptability || 3;

  switch (category) {
    case 'Technology':
      return (analytical + numerical + adaptability) * 1.5;
    case 'Design':
      return analytical * 2 + adaptability * 1.5;
    case 'Marketing':
      return (scores.communication || 3) * 2;
    case 'Management':
      return (scores.communication || 3) + (scores.resilience || 3) * 1.5;
    case 'Healthcare':
      return (scores.communication || 3) + (scores.resilience || 3);
    default:
      return 0;
  }
}

function analyzeSkillMatch(
  scores: Record<string, number>,
  career: CareerPath
): { strengths: string[]; gaps: string[] } {
  const strengths: string[] = [];
  const gaps: string[] = [];

  const highScoreCategories = Object.entries(scores)
    .filter(([_, score]) => score >= 4)
    .map(([category]) => category);

  const lowScoreCategories = Object.entries(scores)
    .filter(([_, score]) => score < 3)
    .map(([category]) => category);

  if (career.category === 'Technology') {
    if (highScoreCategories.includes('analytical')) {
      strengths.push('Strong analytical and problem-solving abilities');
    } else if (lowScoreCategories.includes('analytical')) {
      gaps.push('Develop stronger analytical thinking skills');
    }

    if (highScoreCategories.includes('numerical')) {
      strengths.push('Excellent numerical reasoning');
    } else if (lowScoreCategories.includes('numerical')) {
      gaps.push('Improve numerical and mathematical skills');
    }

    if (highScoreCategories.includes('adaptability')) {
      strengths.push('Quick learner with adaptability to new technologies');
    }
  }

  if (career.category === 'Design' || career.category === 'Marketing') {
    if (highScoreCategories.includes('communication')) {
      strengths.push('Excellent communication and presentation skills');
    } else if (lowScoreCategories.includes('communication')) {
      gaps.push('Enhance communication and interpersonal skills');
    }
  }

  if (career.category === 'Management' || career.category === 'Healthcare') {
    if (highScoreCategories.includes('resilience')) {
      strengths.push('Strong resilience and ability to handle pressure');
    }
    if (highScoreCategories.includes('communication')) {
      strengths.push('Natural leadership and people management skills');
    }
  }

  if (strengths.length === 0) {
    strengths.push('Balanced skill set with growth potential');
  }

  if (gaps.length === 0) {
    gaps.push('Continue building expertise in core areas');
  }

  return { strengths, gaps };
}

function generateReasoning(
  matchScore: number,
  career: CareerPath,
  strengths: string[],
  gaps: string[]
): string {
  if (matchScore >= 80) {
    return `You're an excellent match for ${career.title}! Your ${strengths[0].toLowerCase()} align perfectly with this role's requirements. ${career.growth_outlook} in the job market makes this a promising path.`;
  } else if (matchScore >= 60) {
    return `${career.title} is a strong potential fit for you. Your ${strengths[0].toLowerCase()} provide a solid foundation. With some development in key areas, you could excel in this field.`;
  } else if (matchScore >= 40) {
    return `${career.title} could be worth exploring. While there are some skill gaps to address, your core strengths can be leveraged. Consider this path if you're passionate about ${career.category.toLowerCase()}.`;
  } else {
    return `${career.title} may require significant skill development. However, if you're deeply interested in ${career.category.toLowerCase()}, focused learning can bridge the gaps over time.`;
  }
}

function generateActionPlan(gaps: string[], career: CareerPath): string[] {
  const plan: string[] = [];

  plan.push(`Research ${career.title} through informational interviews with professionals`);
  plan.push(`Take online courses in: ${career.required_skills.slice(0, 3).join(', ')}`);

  if (gaps.length > 0) {
    plan.push(`Focus on skill development: ${gaps[0]}`);
  }

  plan.push(`Work on a portfolio project related to ${career.category.toLowerCase()}`);
  plan.push(`Join professional communities and attend industry events`);
  plan.push(`Consider internships or volunteer opportunities in the field`);

  return plan;
}
