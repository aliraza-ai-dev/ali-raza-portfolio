export const SKILL_CATEGORIES = [
  {
    id: 'data-ml',
    title: 'Data & Machine Learning',
    eyebrow: 'CORE INTELLIGENCE',
    skills: [
      {
        name: 'Python',
        level: 95,
        tier: 'primary',
        related: ['Scikit-learn', 'TensorFlow', 'Pandas', 'NumPy', 'Matplotlib', 'FastAPI']
      },
      {
        name: 'Scikit-learn',
        level: 92,
        tier: 'primary',
        related: ['Python', 'Pandas', 'NumPy', 'Matplotlib']
      },
      {
        name: 'TensorFlow',
        level: 86,
        tier: 'primary',
        related: ['Python', 'NumPy', 'FastAPI']
      },
      {
        name: 'Pandas',
        level: 96,
        tier: 'primary',
        related: ['Python', 'NumPy', 'SQL', 'Matplotlib', 'Excel']
      },
      {
        name: 'SQL',
        level: 93,
        tier: 'primary',
        related: ['Pandas', 'Power BI', 'FastAPI', 'Excel']
      },
      {
        name: 'Power BI',
        level: 91,
        tier: 'primary',
        related: ['SQL', 'Excel', 'Pandas']
      },
      {
        name: 'NumPy',
        level: 92,
        tier: 'secondary',
        related: ['Python', 'Pandas', 'Scikit-learn', 'TensorFlow']
      },
      {
        name: 'Matplotlib',
        level: 88,
        tier: 'secondary',
        related: ['Python', 'Pandas', 'Scikit-learn']
      }
    ]
  },
  {
    id: 'backend-db',
    title: 'Backend & Databases',
    eyebrow: 'INFERENCE & STORAGE',
    skills: [
      {
        name: 'FastAPI',
        level: 90,
        tier: 'primary',
        related: ['Python', 'SQL', 'TensorFlow', 'Next.js', 'Flutter']
      },
      {
        name: 'Firebase',
        level: 85,
        tier: 'primary',
        related: ['Flutter', 'Next.js']
      }
    ]
  },
  {
    id: 'web-mobile',
    title: 'Web & Mobile',
    eyebrow: 'PRODUCT INTERFACES',
    skills: [
      {
        name: 'Next.js',
        level: 84,
        tier: 'primary',
        related: ['FastAPI', 'Firebase', 'Git']
      },
      {
        name: 'Flutter',
        level: 82,
        tier: 'primary',
        related: ['Firebase', 'FastAPI', 'Git']
      }
    ]
  },
  {
    id: 'tools',
    title: 'Analytics & Workflow Tools',
    eyebrow: 'OPERATIONS',
    skills: [
      {
        name: 'Excel',
        level: 92,
        tier: 'secondary',
        related: ['SQL', 'Power BI', 'Pandas']
      },
      {
        name: 'Git',
        level: 89,
        tier: 'secondary',
        related: ['Python', 'FastAPI', 'Next.js', 'Flutter']
      }
    ]
  }
];

export const NEURAL_NODES = [
  { id: 'Python', layer: 0, y: 18 },
  { id: 'SQL', layer: 0, y: 42 },
  { id: 'Pandas', layer: 0, y: 66 },
  { id: 'Excel', layer: 0, y: 88 },
  { id: 'Scikit-learn', layer: 1, y: 22 },
  { id: 'TensorFlow', layer: 1, y: 52 },
  { id: 'Power BI', layer: 1, y: 82 },
  { id: 'FastAPI', layer: 2, y: 26 },
  { id: 'Next.js', layer: 2, y: 54 },
  { id: 'Flutter', layer: 2, y: 82 }
];
