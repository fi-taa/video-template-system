import { Template } from '../types/template';

export const sampleTemplates: Template[] = [
  {
    id: 'saas-demo',
    name: 'SaaS Product Demo',
    duration: 20,
    thumbnail: '/api/placeholder/300/200',
    category: 'SaaS',
    description: 'Professional SaaS product demo template with clean UI motion graphics and minimal text overlays. Perfect for showcasing key features in 20 seconds.',
    tags: ['saas', 'demo', 'product', 'ui', 'motion'],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
    structure: {
      segments: [
        { start: 0, end: 2, type: 'opening', description: 'Product name/logo animation - Establish brand identity' },
        { start: 2, end: 6, type: 'demo-shot', description: 'Rotating or moving UI/product render - Showcase interface' },
        { start: 6, end: 10, type: 'feature-text', description: 'Key feature highlights overlay - Deliver value message' },
        { start: 10, end: 14, type: 'use-case', description: 'Animation or mock-usage scene - Show benefit in action' },
        { start: 14, end: 16, type: 'cta', description: 'Button-style text (e.g. "Try Now") - Prompt interaction' },
        { start: 16, end: 20, type: 'outro', description: 'Logo and tagline animation - Reinforce branding' }
      ]
    }
  },
  {
    id: 'product-showcase',
    name: 'Product Feature Highlight',
    duration: 10,
    thumbnail: '/api/placeholder/300/200',
    category: 'Product',
    description: 'Popular social media product showcase with animated text overlays and smooth transitions. Perfect for highlighting product features in 10 seconds.',
    tags: ['product', 'showcase', 'social-media', 'animated'],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
    structure: {
      segments: [
        { start: 0, end: 2, type: 'title', description: 'Product name appears with animation' },
        { start: 2, end: 4, type: 'product-rotation', description: 'Product image/3D model rotates' },
        { start: 4, end: 6, type: 'feature-text', description: 'Key feature text overlay appears' },
        { start: 6, end: 8, type: 'cta', description: 'Call-to-action button appears' },
        { start: 8, end: 10, type: 'branding', description: 'Brand logo and tagline' }
      ]
    }
  },
  {
    id: '1',
    name: 'Modern Intro',
    duration: 5,
    thumbnail: '/api/placeholder/300/200',
    category: 'Intro',
    description: 'A sleek, modern introduction template with animated text and smooth transitions.',
    tags: ['intro', 'modern', 'animated'],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: '2',
    name: 'Product Showcase',
    duration: 8,
    thumbnail: '/api/placeholder/300/200',
    category: 'Showcase',
    description: 'Perfect for highlighting product features with zoom effects and callouts.',
    tags: ['product', 'showcase', 'zoom'],
    createdAt: new Date('2024-01-02'),
    updatedAt: new Date('2024-01-02')
  },
  {
    id: '3',
    name: 'Call to Action',
    duration: 3,
    thumbnail: '/api/placeholder/300/200',
    category: 'CTA',
    description: 'High-impact call-to-action template with bold text and compelling visuals.',
    tags: ['cta', 'action', 'bold'],
    createdAt: new Date('2024-01-03'),
    updatedAt: new Date('2024-01-03')
  },
  {
    id: '4',
    name: 'Testimonial',
    duration: 6,
    thumbnail: '/api/placeholder/300/200',
    category: 'Social Proof',
    description: 'Customer testimonial template with quote styling and background blur effects.',
    tags: ['testimonial', 'quote', 'customer'],
    createdAt: new Date('2024-01-04'),
    updatedAt: new Date('2024-01-04')
  },
  {
    id: '5',
    name: 'Data Visualization',
    duration: 7,
    thumbnail: '/api/placeholder/300/200',
    category: 'Data',
    description: 'Animated charts and graphs template for presenting data and statistics.',
    tags: ['data', 'charts', 'analytics'],
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05')
  },
  {
    id: '6',
    name: 'Team Introduction',
    duration: 4,
    thumbnail: '/api/placeholder/300/200',
    category: 'Team',
    description: 'Introduce team members with photo grids and animated name reveals.',
    tags: ['team', 'people', 'introduction'],
    createdAt: new Date('2024-01-06'),
    updatedAt: new Date('2024-01-06')
  },
  {
    id: '7',
    name: 'Pricing Table',
    duration: 5,
    thumbnail: '/api/placeholder/300/200',
    category: 'Pricing',
    description: 'Animated pricing comparison table with highlight effects.',
    tags: ['pricing', 'comparison', 'table'],
    createdAt: new Date('2024-01-07'),
    updatedAt: new Date('2024-01-07')
  },
  {
    id: '8',
    name: 'Outro',
    duration: 4,
    thumbnail: '/api/placeholder/300/200',
    category: 'Outro',
    description: 'Professional outro template with contact information and social links.',
    tags: ['outro', 'contact', 'social'],
    createdAt: new Date('2024-01-08'),
    updatedAt: new Date('2024-01-08')
  }
];

export const getTemplatesByCategory = (category: string): Template[] => {
  return sampleTemplates.filter(template => template.category === category);
};

export const getTemplateById = (id: string): Template | undefined => {
  return sampleTemplates.find(template => template.id === id);
};

export const searchTemplates = (query: string): Template[] => {
  const lowercaseQuery = query.toLowerCase();
  return sampleTemplates.filter(template => 
    template.name.toLowerCase().includes(lowercaseQuery) ||
    template.description?.toLowerCase().includes(lowercaseQuery) ||
    template.tags?.some(tag => tag.toLowerCase().includes(lowercaseQuery))
  );
};
