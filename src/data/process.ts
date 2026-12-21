import { ProcessStep } from '../types';

export const CLIENT_JOURNEY: ProcessStep[] = [
  {
    stepNumber: '01',
    title: 'Brief & Site Study',
    duration: '1–2 Weeks',
    description:
      'Every commission begins with direct dialogue on family or institutional lifestyle, plot survey verification, road access, Terai solar orientation, and municipal setback and bye-law review.',
    keyDeliverables: [
      'Client lifestyle & program discovery',
      'Plot survey, road access & solar orientation',
      'Municipal setback & bye-law review',
    ],
    focus: 'Context, Climate & Feasibility',
  },
  {
    stepNumber: '02',
    title: 'Concept Architecture',
    duration: '2–3 Weeks',
    description:
      'Translating brief and site parameters into disciplined spatial zoning, preliminary floor plan options, and neo-classical or contemporary massing proportions.',
    keyDeliverables: [
      'Spatial zoning & adjacency diagrams',
      'Preliminary floor plan options',
      'Massing & architectural character direction',
    ],
    focus: 'Proportion, Circulation & Character',
  },
  {
    stepNumber: '03',
    title: '3D Visualization',
    duration: '2–3 Weeks',
    description:
      'In-house photorealistic day-to-dusk exterior renders, interior atmosphere studies, exterior material specification boards, and cinematic walkthrough animations so every detail is verified before site work.',
    keyDeliverables: [
      'Photorealistic day & dusk exterior renders',
      'Interior atmosphere & material palette boards',
      'Walkthrough animation for full spatial clarity',
    ],
    focus: 'Photometric Fidelity & Material Validation',
  },
  {
    stepNumber: '04',
    title: 'Technical Documentation',
    duration: '3–4 Weeks',
    description:
      'Dimensioned AutoCAD working drawings, cross-sections, waterproof wall assemblies, seismic-resilient ETABS RCC structural coordination, and MEP/joinery schedules built for zero-ambiguity site legibility.',
    keyDeliverables: [
      'Dimensioned working drawings & sections (Sheet A-101)',
      'RCC structural coordination & ETABS review (Sheet S-001)',
      'Electrical, plumbing & joinery schedules',
    ],
    focus: 'Buildable Precision & Seismic Integrity',
  },
  {
    stepNumber: '05',
    title: 'Build Support',
    duration: 'Duration of Construction',
    description:
      'Single-studio accountability through Nepal municipal permit documentation, physical material sampling, contractor clarification, and periodic site visits safeguarding design intent.',
    keyDeliverables: [
      'Municipal permit documentation (Nepal Building Code)',
      'Material sampling & contractor clarification',
      'Periodic site visits to safeguard design intent',
    ],
    focus: 'Execution Fidelity & Handover',
  },
];

export interface TechnicalSheet {
  id: string;
  sheetCode: string;
  title: string;
  scale: string;
  category: 'Architectural Documentation' | 'Structural Coordination';
  image: string;
  summary: string;
}

export const TECHNICAL_SHEETS: TechnicalSheet[] = [
  {
    id: 'sheet-a101',
    sheetCode: 'SHEET A-101',
    title: 'Ground Floor Plan & 5 Construction Callouts',
    scale: 'Scale 1:100 · 1:20 · 1:10',
    category: 'Architectural Documentation',
    image: '/assets/portfolio/tech-sheet-a101.jpg',
    summary:
      'Complete villa technical ground floor plan with curtain wall threshold, carport column & footing, staircase foyer, swimming pool coping/overflow drain, and elevator core callouts.',
  },
  {
    id: 'sheet-s001',
    sheetCode: 'SHEET S-001',
    title: 'RCC Framing & Reinforcement Details',
    scale: 'Structural Coordination · ETABS',
    category: 'Structural Coordination',
    image: '/assets/portfolio/tech-rcc-structural.jpg',
    summary:
      'Seismic-resilient RCC structural axonometric cutaway, typical column-beam junction, isolated footing & foundation section, RC staircase reinforcement, and column/beam schedules.',
  },
  {
    id: 'section-aa',
    sheetCode: 'SECTION A-A',
    title: 'Vertical Datum & Spatial Section Study',
    scale: 'Scale 1:100',
    category: 'Architectural Documentation',
    image: '/assets/portfolio/tech-section-aa.jpg',
    summary:
      'Three-story residential vertical datum section articulating foundation, double-height living volume, stairwell circulation, and rooftop terrace levels.',
  },
  {
    id: 'envelope-wall',
    sheetCode: 'DETAILS 01–06',
    title: 'Envelope Wall Section & Assembly Details',
    scale: 'Scale 1:50 · 1:20',
    category: 'Architectural Documentation',
    image: '/assets/portfolio/tech-envelope-wall.jpg',
    summary:
      'Detailed foundation & ground slab waterproofing, cantilevered balcony connection, roof parapet & solar panel assembly, pergola connection, glass balustrade, and pool edge timber deck.',
  },
  {
    id: 'presentation-plan',
    sheetCode: 'PRESENTATION PLAN',
    title: 'Annotated Ground Floor Zoning & Furniture',
    scale: 'Scale 1/4" = 1\'-0"',
    category: 'Structural Coordination',
    image: '/assets/portfolio/tech-ground-floor-plan.jpg',
    summary:
      'Annotated 37\'-3" × 26\'-10" residential floor plan integrating road access, interlocking paver parking, granite kitchen counters, open ventilation shaft, and furniture circulation.',
  },
];
