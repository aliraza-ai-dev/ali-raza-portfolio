export const CV_DATA = {
  pdfUrl: '/ali_raza_europass_cv.pdf',
  header: {
    name: 'Ali Raza',
    role: 'AI/ML Engineer & Data Analyst',
    location: 'Bhera, Pakistan',
    summary:
      'Results-driven AI/ML Engineer and Data Analyst with 4+ years of software, data engineering, and machine learning delivery across international and local teams.'
  },
  experience: [
    {
      id: 'digital-bhera',
      type: 'Experience',
      role: 'AI/ML Engineer',
      organization: 'Digital Bhera',
      location: 'Bhera, Pakistan',
      period: 'Jan 2025 – Present',
      current: true,
      highlights: [
        'Architected end-to-end ML forecasting and classification pipelines in Python and Scikit-learn, improving operational decision accuracy by 22%.',
        'Designed automated SQL and Power BI executive reporting workflows that eliminated 10+ hours of weekly manual spreadsheet consolidation.',
        'Deployed containerized FastAPI inference microservices with structured telemetry and automated data-drift validation.'
      ]
    },
    {
      id: 'allana-web',
      type: 'Experience',
      role: 'AI/ML Engineer',
      organization: 'Allana Web',
      location: 'Dubai, UAE (Remote from Jan 2025)',
      period: 'Jan 2024 – Jun 2025',
      current: false,
      highlights: [
        'Built customer churn propensity and lead-scoring models using Pandas and TensorFlow, lifting campaign conversion efficiency by 18%.',
        'Integrated LLM-assisted document extraction and semantic search endpoints into client web platforms via FastAPI and Next.js.',
        'Partnered with product stakeholders in Dubai to translate raw user-behavior telemetry into actionable KPI dashboards.'
      ]
    },
    {
      id: 'grow-more',
      type: 'Experience',
      role: 'Software Developer',
      organization: 'Grow More Technologies',
      location: 'Islamabad, Pakistan (Later Remote Commission Consultant)',
      period: 'Jan 2022 – Sep 2023',
      current: false,
      highlights: [
        'Engineered full-stack web and mobile applications using Python, SQL, Flutter, and Firebase for commercial clients.',
        'Optimized relational database schemas and analytical reporting queries, cutting dashboard load times by 40%.',
        'Continued post-2023 as a remote commission consultant delivering custom automation scripts and analytics modules.'
      ]
    }
  ],
  education: [
    {
      id: 'numl-bsse',
      type: 'Education',
      role: 'BS Software Engineering',
      organization: 'NUML Islamabad (Grafton College)',
      location: 'Islamabad, Pakistan',
      period: '2016 – 2020',
      current: false,
      badge: 'CGPA 3.90 / 4.00 (86.4%) · Ranked #1 in Cohort',
      highlights: [
        'Graduated 1st in cohort with a 3.90/4.00 CGPA (86.4%), specializing in algorithms, database systems, and applied machine learning.',
        'Completed final-year capstone focused on predictive data modeling and automated analytical reporting.'
      ]
    }
  ]
};
