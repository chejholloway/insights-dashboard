import fs from 'fs';
import path from 'path';

const categories = [
  'Mental Health',
  'Physical Wellness',
  'Productivity',
  'Relationships',
  'Nutrition',
];

const sources = [
  'Cleveland Clinic',
  'Mayo Clinic',
  'Harvard Health',
  'Psychology Today',
  'WebMD',
  'National Institutes of Health',
  'Stanford Medicine',
  'Johns Hopkins Medicine',
];

const adjectives = [
  'Understanding',
  'Improving',
  'Mastering',
  'The Science of',
  'A Guide to',
  'Daily',
  'Essential',
  'Advanced',
];
const nouns = [
  'Sleep',
  'Stress',
  'Focus',
  'Hydration',
  'Longevity',
  'Empathy',
  'Vulnerability',
  'Resilience',
  'Morning Routine',
  'Mindfulness',
];

function generateInsights(count) {
  const insights = [];
  const now = new Date();

  for (let i = 1; i <= count; i++) {
    const category = categories[Math.floor(Math.random() * categories.length)];
    const source = sources[Math.floor(Math.random() * sources.length)];
    const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
    const noun = nouns[Math.floor(Math.random() * nouns.length)];
    const title = `${adj} ${noun} for ${category}`;

    // Random date within the last year
    const createdAt = new Date(
      now.getTime() - Math.random() * 365 * 24 * 60 * 60 * 1000,
    ).toISOString();

    insights.push({
      id: `insight-${i}`,
      title,
      tagline: `Learn how ${noun.toLowerCase()} impacts your ${category.toLowerCase()} and what you can do today.`,
      body: `This is a detailed insight about ${title}. In this module, we explore the connection between ${noun.toLowerCase()} and ${category.toLowerCase()}. Research from ${source} suggests that small changes in daily habits can lead to significant improvements in long-term health. We've compiled the latest studies to provide you with actionable steps to enhance your well-being.`,
      imageUrl: `https://picsum.photos/seed/${i}/800/600`,
      category,
      score: Math.floor(Math.random() * 41) + 60, // 60-100 score
      source,
      createdAt,
    });
  }

  return insights;
}

const data = generateInsights(100);
fs.writeFileSync(
  path.join(process.cwd(), 'src', 'sample_insights.json'),
  JSON.stringify(data, null, 2),
);
console.log('Generated 100 insights in src/sample_insights.json');
