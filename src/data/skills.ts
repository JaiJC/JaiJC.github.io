export interface Skill {
  id: string;
  name: string;
  category: 'programming' | 'ai-ml' | 'data-science' | 'tools' | 'research' | 'biomedical' | 'languages';
  projectLink?: string;
  metrics?: {
    label: string;
    value: string;
  }[];
}

export const skills: Skill[] = [
  // Programming Languages
  {
    id: '1',
    name: 'Python',
    category: 'programming',
    projectLink: '/projects/1',
    metrics: [
      { label: 'Medical AI Projects', value: '4+' },
      { label: 'Data Processing', value: '275% throughput' }
    ]
  },
  {
    id: '2',
    name: 'MATLAB',
    category: 'programming',
    projectLink: '/projects/4',
    metrics: [
      { label: 'Signal Processing', value: 'IMU + PPG + ECG' },
      { label: 'F1 Score', value: '87%' }
    ]
  },
  {
    id: '3',
    name: 'JavaScript',
    category: 'programming',
    projectLink: '/projects/9',
    metrics: [
      { label: 'Frontend Components', value: '8+' },
      { label: 'User Interface', value: 'Improved' }
    ]
  },
  {
    id: '4',
    name: 'Java',
    category: 'programming',
    projectLink: '/projects/9',
    metrics: [
      { label: 'API Development', value: 'Backend systems' },
      { label: 'Issue Resolution', value: '25+' }
    ]
  },
  {
    id: '5',
    name: 'C/C++',
    category: 'programming',
    projectLink: '/projects/8',
    metrics: [
      { label: 'Embedded Systems', value: 'Arduino' },
      { label: 'Robotics', value: 'ROS integration' }
    ]
  },
  {
    id: '6',
    name: 'SQL',
    category: 'programming',
    projectLink: '/projects/9',
    metrics: [
      { label: 'Database Optimization', value: 'PostgreSQL' },
      { label: 'Query Performance', value: 'Enhanced' }
    ]
  },
  {
    id: '7',
    name: 'R',
    category: 'programming',
    projectLink: '/projects/7',
    metrics: [
      { label: 'Genomic Analysis', value: '32 genes' },
      { label: 'Statistical Modeling', value: 'Survival analysis' }
    ]
  },
  {
    id: '8',
    name: 'Bash/Shell',
    category: 'programming',
    projectLink: '/projects/3',
    metrics: [
      { label: 'Pipeline Automation', value: 'Snakemake' },
      { label: 'Workflow Efficiency', value: '275% increase' }
    ]
  },

  // AI/ML & Data Science
  {
    id: '9',
    name: 'PyTorch',
    category: 'ai-ml',
    projectLink: '/projects/1',
    metrics: [
      { label: 'Medical Segmentation', value: '91.3% Dice' },
      { label: 'Deep Learning', value: 'CNN architectures' }
    ]
  },
  {
    id: '10',
    name: 'TensorFlow/Keras',
    category: 'ai-ml',
    projectLink: '/projects/4',
    metrics: [
      { label: 'Neural Networks', value: 'Multi-sensor fusion' },
      { label: 'Model Performance', value: '87% F1' }
    ]
  },
  {
    id: '11',
    name: 'Scikit-learn',
    category: 'ai-ml',
    projectLink: '/projects/6',
    metrics: [
      { label: 'Classification', value: '82% accuracy' },
      { label: 'Risk Prediction', value: '0.85 AUC-ROC' }
    ]
  },
  {
    id: '12',
    name: 'Computer Vision',
    category: 'ai-ml',
    projectLink: '/projects/1',
    metrics: [
      { label: 'Image Segmentation', value: 'Medical CT/MRI' },
      { label: 'Object Detection', value: 'L3 vertebrae' }
    ]
  },
  {
    id: '13',
    name: 'Medical Imaging AI',
    category: 'ai-ml',
    projectLink: '/projects/2',
    metrics: [
      { label: 'Ultrasound Analysis', value: 'SonoSAM' },
      { label: 'Detection Time', value: '40% reduction' }
    ]
  },
  {
    id: '14',
    name: 'Deep Learning',
    category: 'ai-ml',
    projectLink: '/projects/1',
    metrics: [
      { label: 'Model Architectures', value: 'CNN, U-Net' },
      { label: 'Training Data', value: 'Clinical datasets' }
    ]
  },
  {
    id: '15',
    name: 'Signal Processing',
    category: 'ai-ml',
    projectLink: '/projects/4',
    metrics: [
      { label: 'FFT Analysis', value: 'IMU sensors' },
      { label: 'Multi-modal', value: 'PPG + ECG' }
    ]
  },

  // Data Science & Analytics
  {
    id: '16',
    name: 'Data Analysis',
    category: 'data-science',
    projectLink: '/projects/7',
    metrics: [
      { label: 'Genomic Data', value: 'Expression profiling' },
      { label: 'Statistical Tests', value: 'Hierarchical clustering' }
    ]
  },
  {
    id: '17',
    name: 'Machine Learning',
    category: 'data-science',
    projectLink: '/projects/6',
    metrics: [
      { label: 'LightGBM', value: 'Gradient boosting' },
      { label: 'Feature Engineering', value: 'Risk indicators' }
    ]
  },
  {
    id: '18',
    name: 'Bioinformatics',
    category: 'data-science',
    projectLink: '/projects/3',
    metrics: [
      { label: 'RNA-seq', value: 'DESeq2 analysis' },
      { label: 'Alignment Rates', value: '>98%' }
    ]
  },

  // Tools & Technologies
  {
    id: '19',
    name: 'SolidWorks',
    category: 'tools',
    projectLink: '/projects/8',
    metrics: [
      { label: 'CAD Design', value: 'Mechanical prototypes' },
      { label: '3D Modeling', value: 'Part optimization' }
    ]
  },
  {
    id: '20',
    name: 'ROS',
    category: 'tools',
    projectLink: '/projects/8',
    metrics: [
      { label: 'Robotic Systems', value: 'Kaka arm' },
      { label: 'Automation', value: '12% efficiency' }
    ]
  },
  {
    id: '21',
    name: 'Arduino',
    category: 'tools',
    projectLink: '/projects/8',
    metrics: [
      { label: 'Embedded Prototyping', value: 'Sensor integration' },
      { label: 'Hardware Control', value: 'Real-time systems' }
    ]
  },
  {
    id: '22',
    name: 'PostgreSQL',
    category: 'tools',
    projectLink: '/projects/9',
    metrics: [
      { label: 'Database Management', value: 'Query optimization' },
      { label: 'Backend Systems', value: 'API integration' }
    ]
  },
  {
    id: '23',
    name: 'Snakemake',
    category: 'tools',
    projectLink: '/projects/3',
    metrics: [
      { label: 'Workflow Automation', value: 'Bioinformatics' },
      { label: 'Pipeline Efficiency', value: '275% increase' }
    ]
  },
  {
    id: '24',
    name: 'Git',
    category: 'tools',
    projectLink: '/projects/3',
    metrics: [
      { label: 'Version Control', value: 'Collaborative development' },
      { label: 'Code Management', value: 'Workflow tracking' }
    ]
  },
  {
    id: '25',
    name: 'Docker',
    category: 'tools',
    projectLink: '/projects/3',
    metrics: [
      { label: 'Containerization', value: 'Environment consistency' },
      { label: 'Deployment', value: 'Reproducible research' }
    ]
  },
  {
    id: '26',
    name: 'Unity',
    category: 'tools',
    projectLink: '/projects/5',
    metrics: [
      { label: '3D Visualization', value: 'Scientific prototypes' },
      { label: 'Simulation', value: 'Nanopattern designs' }
    ]
  },

  // Research & Biomedical
  {
    id: '27',
    name: 'Immunotherapy Research',
    category: 'research',
    projectLink: '/projects/5',
    metrics: [
      { label: 'CAR Constructs', value: 'Anti-CD47/HER2' },
      { label: 'Therapeutic Design', value: 'MURC 2025' }
    ]
  },
  {
    id: '28',
    name: 'RNA-LNP Formulation',
    category: 'research',
    projectLink: '/projects/5',
    metrics: [
      { label: 'Drug Delivery', value: 'Targeted nanoparticles' },
      { label: 'Gene Therapy', value: 'In vivo modification' }
    ]
  },
  {
    id: '29',
    name: 'Cancer Research',
    category: 'research',
    projectLink: '/projects/7',
    metrics: [
      { label: 'Oncology', value: 'HCC analysis' },
      { label: 'Biomarker Discovery', value: 'TP53 mutations' }
    ]
  },
  {
    id: '30',
    name: 'Biomedical Engineering',
    category: 'biomedical',
    projectLink: '/projects/1',
    metrics: [
      { label: 'Medical Devices', value: 'Diagnostic systems' },
      { label: 'Clinical Integration', value: 'Healthcare workflow' }
    ]
  },
  {
    id: '31',
    name: 'Clinical Data',
    category: 'biomedical',
    projectLink: '/projects/2',
    metrics: [
      { label: 'Patient Datasets', value: '120+ records' },
      { label: 'Health Records', value: 'BC Women\'s Hospital' }
    ]
  },
];