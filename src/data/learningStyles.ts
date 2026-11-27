import { LearningStyle } from '../types';

export const LEARNING_STYLES: LearningStyle[] = [
  {
    id: 'real-world',
    title: 'Real-World Learner',
    shortDesc: 'Practical business examples and real financial scenarios.',
    fullDesc: 'I understand concepts better through practical business examples and real financial scenarios.',
    iconName: 'Briefcase',
    sessionBenefit: 'Your specialist will introduce the concept through an actual corporate transaction or 10-K filing, then bridge directly to exam MCQs.'
  },
  {
    id: 'fundamentals',
    title: 'Fundamentals First',
    shortDesc: 'Slow, structured explanations building from core debits & credits.',
    fullDesc: 'I prefer slow, structured explanations that build understanding from the foundational definitions up.',
    iconName: 'Layers',
    sessionBenefit: 'The session starts with atomic principles and balance sheet intuition before progressively moving into complex accounting edge cases.'
  },
  {
    id: 'exam-focused',
    title: 'Exam-Focused Learner',
    shortDesc: 'Time management, tricky examiner traps, and rapid simulations.',
    fullDesc: 'I understand the fundamentals and want to focus on exam simulations, time-saving tricks, and problem solving.',
    iconName: 'Target',
    sessionBenefit: 'Your specialist focuses on high-yield exam traps, calculator/Excel shortcuts, rubric scoring nuances, and timed mock questions.'
  },
  {
    id: 'visual',
    title: 'Visual & Intuitive',
    shortDesc: 'T-accounts, flow diagrams, and graphical mechanics.',
    fullDesc: 'I need visual mental models, flowcharts, and clear visual proofs to remember multi-step adjustments.',
    iconName: 'Eye',
    sessionBenefit: 'Your specialist uses interactive digital whiteboards, color-coded ledger flows, and animated transaction diagrams to make formulas stick.'
  }
];
