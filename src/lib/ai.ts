// ==========================================
// Mock AI Chat Engine
// ==========================================

import { ChatMessage } from './types';

const studentResponses: Record<string, string[]> = {
  'study plan': [
    "📚 Here's your personalized study plan for this week:\n\n**Monday**: Data Structures — Review AVL tree rotations (2 hours)\n**Tuesday**: Machine Learning — Practice gradient descent problems (1.5 hours)\n**Wednesday**: Database Systems — Study normalization forms (1 hour)\n**Thursday**: Web Development — Build a REST API project (2 hours)\n**Friday**: Operating Systems — Review memory management (1.5 hours)\n**Weekend**: Mixed revision + Practice quizzes\n\n💡 Focus on Machine Learning as your scores show room for improvement there.",
  ],
  'doubt': [
    "I'd be happy to help you understand this concept! Could you tell me:\n\n1. Which subject is this related to?\n2. What specific topic are you struggling with?\n3. Have you reviewed the class notes?\n\nI'll provide a step-by-step explanation with examples to make it clear. 🎯",
  ],
  'quiz': [
    "🧠 Let's test your knowledge! Here's a quick quiz:\n\n**Q1**: What is the time complexity of searching in a balanced BST?\na) O(n) b) O(log n) c) O(n²) d) O(1)\n\n**Q2**: Which normal form eliminates partial dependencies?\na) 1NF b) 2NF c) 3NF d) BCNF\n\n**Q3**: What is the purpose of backpropagation in neural networks?\na) Data preprocessing b) Weight optimization c) Feature extraction d) Data augmentation\n\nType your answers and I'll grade them! ✅",
  ],
  'recommend': [
    "🎓 Based on your performance analysis, here are my recommendations:\n\n**📹 Video Tutorials:**\n• \"Advanced Data Structures\" - MIT OpenCourseWare\n• \"Machine Learning Crash Course\" - Google\n• \"Database Design Tutorial\" - freeCodeCamp\n\n**📖 Reading Materials:**\n• Introduction to Algorithms (CLRS) - Chapter 12-14\n• Hands-On Machine Learning - Chapter 4\n\n**💻 Practice Platforms:**\n• LeetCode (Data Structures)\n• Kaggle (Machine Learning)\n• HackerRank (SQL)\n\nWould you like me to create a detailed study schedule? 📋",
  ],
  'explain': [
    "Great question! Let me explain this concept clearly:\n\n**Binary Search Trees (BST)**\n\nA BST is a tree data structure where:\n• Left subtree contains values less than the root\n• Right subtree contains values greater than the root\n• Both subtrees are also BSTs\n\n**Example:**\n```\n        8\n       / \\\n      3   10\n     / \\    \\\n    1   6    14\n```\n\n**Key Operations:**\n• Search: O(log n) average, O(n) worst\n• Insert: O(log n) average\n• Delete: O(log n) average\n\nWant me to explain any specific operation in detail? 🔍",
  ],
  'default': [
    "I'm your AI Learning Assistant! I can help you with:\n\n🎯 **Study Plans** - Personalized weekly schedules\n❓ **Doubt Clearing** - Explain any concept step-by-step\n🧠 **Quiz Generation** - Test your knowledge\n📚 **Resource Recommendations** - Videos, books, and practice\n📊 **Performance Analysis** - Insights on your progress\n🗺️ **Learning Paths** - Customized skill roadmaps\n\nJust type what you need help with!",
    "I'm here to help you learn better! What would you like to explore today?\n\nTry asking me:\n• \"Create a study plan for this week\"\n• \"Explain binary search trees\"\n• \"Give me a quiz on databases\"\n• \"Recommend resources for ML\"\n• \"Analyze my performance\"",
  ],
};

const teacherResponses: Record<string, string[]> = {
  'performance': [
    "📊 **Class Performance Summary (Section A, CS Year 3)**\n\n**Top Performers:**\n1. Arjun Mehta — 92% avg (↑ 3%)\n2. Priya Sharma — 88% avg (↑ 2%)\n3. Ananya Reddy — 85% avg (stable)\n\n**Needs Attention:**\n• Vikram Singh — 65% avg (↓ 5%) — Weak in ML & OS\n• Meera Nair — 68% avg (↓ 2%) — Low attendance\n\n**Key Insights:**\n• Machine Learning has the lowest class average (72%)\n• Database Systems shows best improvement (+8%)\n• 3 students have attendance below 75%\n\nWould you like detailed reports for specific students?",
  ],
  'predict': [
    "🔮 **At-Risk Student Predictions**\n\nBased on current trends, these students may struggle in finals:\n\n⚠️ **Vikram Singh** (65% risk)\n• Declining ML scores: 45% → 42%\n• Attendance: 68% (below threshold)\n• Action: Schedule 1-on-1 mentoring sessions\n\n⚠️ **Meera Nair** (55% risk)\n• Assignment completion: 60%\n• Late submissions increasing\n• Action: Check personal issues, offer deadline extensions\n\n✅ **Low Risk Students:**\n• Arjun, Priya, Ananya, Sneha — On track\n\nShall I generate intervention plans?",
  ],
  'report': [
    "📝 **Generated Class Report — Section A, CS Year 3**\n\n**Overall Statistics:**\n• Class Average: 78.5%\n• Median Score: 80%\n• Highest: 92% (Arjun Mehta)\n• Lowest: 65% (Vikram Singh)\n\n**Subject-wise Averages:**\n• Data Structures: 79%\n• Machine Learning: 72%\n• Database Systems: 84%\n• Web Development: 83%\n• Operating Systems: 75%\n\n**Attendance Rate:** 85.2%\n**Assignment Completion:** 78%\n\nI can export this as a detailed PDF report. Would you like that?",
  ],
  'mentor': [
    "🤝 **Mentorship Strategy Recommendations**\n\n**For Struggling Students (< 70%):**\n1. Weekly 30-min 1-on-1 sessions\n2. Provide additional practice materials\n3. Pair with top performers for peer learning\n4. Set incremental goals (5% improvement targets)\n\n**For Average Students (70-85%):**\n1. Bi-weekly check-ins\n2. Challenge with real-world projects\n3. Encourage participation in coding contests\n\n**For Top Performers (> 85%):**\n1. Assign mentoring roles\n2. Recommend research projects\n3. Guide toward certifications\n\n**Class-wide Initiatives:**\n• Weekly problem-solving sessions\n• Monthly mini-hackathons\n• Guest lectures from industry",
  ],
  'default': [
    "I'm your AI Teaching Assistant! I can help you with:\n\n📊 **Performance Insights** - Class and individual analytics\n🔮 **Predictions** - Identify at-risk students early\n📝 **Report Generation** - Automated class reports\n🤝 **Mentorship Strategies** - Personalized intervention plans\n📅 **Scheduling** - Plan review sessions efficiently\n\nWhat would you like to explore?",
  ],
};

function findBestResponse(message: string, role: 'student' | 'teacher'): string {
  const lower = message.toLowerCase();
  const responses = role === 'student' ? studentResponses : teacherResponses;

  for (const [key, values] of Object.entries(responses)) {
    if (key !== 'default' && lower.includes(key)) {
      return values[Math.floor(Math.random() * values.length)];
    }
  }

  // Check additional keywords
  if (role === 'student') {
    if (lower.includes('help') || lower.includes('what can you do')) return studentResponses['default'][0];
    if (lower.includes('learn') || lower.includes('resource') || lower.includes('video')) return studentResponses['recommend'][0];
    if (lower.includes('test') || lower.includes('practice')) return studentResponses['quiz'][0];
    if (lower.includes('plan') || lower.includes('schedule')) return studentResponses['study plan'][0];
    if (lower.includes('how') || lower.includes('what is') || lower.includes('why')) return studentResponses['explain'][0];
  } else {
    if (lower.includes('student') || lower.includes('class') || lower.includes('score')) return teacherResponses['performance'][0];
    if (lower.includes('weak') || lower.includes('risk') || lower.includes('fail')) return teacherResponses['predict'][0];
    if (lower.includes('strategy') || lower.includes('help') || lower.includes('improve')) return teacherResponses['mentor'][0];
    if (lower.includes('summary') || lower.includes('generate')) return teacherResponses['report'][0];
  }

  return responses['default'][Math.floor(Math.random() * responses['default'].length)];
}

export async function getAIResponse(
  message: string,
  role: 'student' | 'teacher'
): Promise<string> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 1200));
  return findBestResponse(message, role);
}

export function generateChatMessage(content: string, role: 'user' | 'assistant'): ChatMessage {
  return {
    id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    role,
    content,
    timestamp: new Date().toISOString(),
  };
}
