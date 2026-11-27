// 4-letter personality type (Jungian preferences: E/I, S/N, T/F, J/P).
// 32 original either/or items, 8 per preference. Answers 1..5: 1 = strongly the left statement, 5 = strongly the right.
window.TYPE4 = {
  dims: {
    EI: ['E', 'I', 'Extravert', 'Introvert'],
    SN: ['S', 'N', 'Sensing', 'Intuition'],
    TF: ['T', 'F', 'Thinking', 'Feeling'],
    JP: ['J', 'P', 'Judging', 'Perceiving']
  },
  // [dimension, statement for first letter, statement for second letter, show first letter on the right]
  items: [
    ['EI', 'I get energy from being with people', 'I get energy from time alone', 0],
    ['SN', 'I focus on facts and details', 'I focus on ideas and the big picture', 1],
    ['TF', 'I decide with logic', 'I decide with my heart', 0],
    ['JP', 'I like to plan ahead', 'I like to keep my options open', 1],
    ['EI', 'At events, I start talking to new people', 'At events, I wait for others to talk to me', 1],
    ['SN', 'I trust what I can see and check', 'I trust my gut feeling', 0],
    ['TF', 'I value being fair and consistent', 'I value harmony and kindness', 1],
    ['JP', 'I finish tasks early', 'I work best close to the deadline', 0],
    ['EI', 'I think out loud', 'I think first, then speak', 0],
    ['SN', 'I like clear, step-by-step instructions', 'I like to find my own way', 1],
    ['TF', 'I give direct, honest feedback', 'I give feedback gently, to protect feelings', 0],
    ['JP', 'I like a clear schedule', 'I like a flexible day', 1],
    ['EI', 'I enjoy being the center of attention', 'I prefer to stay in the background', 1],
    ['SN', 'I prefer proven ways of working', 'I like trying new ways of working', 0],
    ['TF', 'I focus on the task', 'I focus on the people', 1],
    ['JP', 'I make decisions quickly', 'I take time before deciding', 0],
    ['EI', 'I like working in a busy team', 'I like working quietly on my own', 0],
    ['SN', 'I notice small details others miss', 'I notice patterns and possibilities', 1],
    ['TF', 'In a conflict, I look at the facts', 'In a conflict, I look at how people feel', 0],
    ['JP', 'My workspace is always organized', 'My workspace is a bit messy, but I find things', 1],
    ['EI', 'I know many people a little', 'I know a few people very well', 1],
    ['SN', 'I describe things exactly as they are', 'I describe things with examples and comparisons', 0],
    ['TF', 'Strong arguments convince me', 'Personal stories convince me', 1],
    ['JP', 'I stick to the plan', 'I change the plan when needed', 0],
    ['EI', 'After a long day, I want to go out', 'After a long day, I want quiet time', 0],
    ['SN', 'I like practical, hands-on tasks', 'I like thinking about future plans', 1],
    ['TF', 'I stay calm when others are upset', "I feel others' emotions strongly", 0],
    ['JP', 'I finish one task before starting another', 'I work on several tasks at once', 1],
    ['EI', 'In meetings, I speak up early', 'In meetings, I listen before I speak', 1],
    ['SN', 'I remember facts and numbers', 'I remember impressions and meanings', 0],
    ['TF', 'I prefer to be respected', 'I prefer to be liked', 1],
    ['JP', 'Sudden changes stress me', 'Sudden changes excite me', 0]
  ],
  // Statement shown on the left and right for item i
  sides(i) { const [, a, b, flip] = this.items[i]; return flip ? [b, a] : [a, b]; },
  // answers: 32 values 1..5 -> { raw: {EI: -16..16}, pct: {EI: 50..100}, type: 'ESTJ' }
  score(answers) {
    const raw = { EI: 0, SN: 0, TF: 0, JP: 0 };
    this.items.forEach(([d, , , flip], i) => { const v = answers[i]; raw[d] += flip ? v - 3 : 3 - v; });
    const pct = {}; let type = '';
    Object.keys(raw).forEach(d => {
      pct[d] = Math.round(50 + Math.abs(raw[d]) / 16 * 50);
      type += raw[d] > 0 ? this.dims[d][0] : raw[d] < 0 ? this.dims[d][1] : 'X';
    });
    return { raw, pct, type };
  },
  // e.g. 'E 62%'
  label(d, raw, pct) { return (raw > 0 ? this.dims[d][0] : raw < 0 ? this.dims[d][1] : 'E/I S/N T/F J/P'.split(' ')[Object.keys(this.dims).indexOf(d)]) + ' ' + pct + '%'; },
  about: {
    ISTJ: 'Reliable, organized, follows procedures.', ISFJ: 'Caring, loyal, quietly supports the team.',
    INFJ: 'Insightful, guided by values, plans for people.', INTJ: 'Strategic, independent, likes systems.',
    ISTP: 'Calm problem-solver, practical, hands-on.', ISFP: 'Gentle, flexible, works well in the moment.',
    INFP: 'Kind, idealistic, guided by values.', INTP: 'Analytical, curious, likes ideas.',
    ESTP: 'Energetic, practical, quick to act.', ESFP: 'Friendly, lively, great with people.',
    ENFP: 'Enthusiastic, creative, inspires others.', ENTP: 'Inventive, quick-thinking, likes debate.',
    ESTJ: 'Organized, decisive, takes charge.', ESFJ: 'Warm, helpful, keeps the team together.',
    ENFJ: 'Encouraging, organized, a natural leader.', ENTJ: 'Confident, strategic, drives results.'
  }
};
