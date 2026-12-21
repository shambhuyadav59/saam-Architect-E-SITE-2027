import { EngagementType, ServiceItem } from '../types';

export const ENGAGEMENT_TYPES: EngagementType[] = [
  {
    id: 'initial-consultation',
    title: 'Initial Design Consultation',
    durationMinutes: 60,
    durationLabel: '60 Minutes',
    feeLabel: 'Complimentary',
    description:
      'A direct dialogue with Founder & Principal Architect Shambhu Yadav to discuss your site, architectural aspirations, functional brief, and project roadmap.',
    idealFor:
      'Clients commissioning private residences, townships, hospitals, or commercial spaces across Nepal and India.',
  },
  {
    id: 'feasibility-review',
    title: 'Project Review & Feasibility',
    durationMinutes: 90,
    durationLabel: '90 Minutes',
    feeLabel: 'NPR 15,000 / ₹9,500',
    description:
      'Comprehensive evaluation of plot survey, road access, solar orientation, municipal setbacks, Nepal Building Code compliance, and structural feasibility.',
    idealFor:
      'Landowners validating plot potential, masterplan density, or RCC structural direction prior to full design.',
  },
  {
    id: 'interior-briefing',
    title: 'Interior Architecture Briefing',
    durationMinutes: 60,
    durationLabel: '60 Minutes',
    feeLabel: 'NPR 10,000 / ₹6,500',
    description:
      'End-to-end interior spatial scoping covering bespoke walnut and oak millwork, backlit stone planes, indirect cove lighting, acoustics, and FF&E curation.',
    idealFor:
      'Homeowners, corporate directors, and luxury showroom owners transforming interior environments.',
  },
  {
    id: 'visualization-review',
    title: '3D Visualization & Walkthrough Review',
    durationMinutes: 45,
    durationLabel: '45 Minutes',
    feeLabel: 'NPR 8,000 / ₹5,000',
    description:
      'Review of day-to-dusk photometric renders, exterior material specification boards, and cinematic walkthrough animations prior to groundbreaking.',
    idealFor:
      'Families, developers, and cross-border investors seeking crystal-clear spatial validation.',
  },
];

export const STUDIO_ENGAGEMENTS: ServiceItem[] = [
  {
    id: 'architectural-design',
    number: '01',
    kicker: 'Masterplanning · Concept · Facade Architecture',
    title: 'Architectural Design',
    subtitle: 'Residences, Townships, Hospitals, Schools & Sacred Buildings',
    startingPrice: 'Starting at NPR 350 / sq.ft',
    currencyLabel: '(Approx. ₹220 / sq.ft · Custom township quotes)',
    description:
      'Bespoke luxury residences, residential townships, hospitals, schools, and sacred buildings conceived with spatial clarity, climate intelligence, and Mithila contextual sensitivity.',
    deliverables: [
      'Site Analysis, Zoning & Masterplanning Layouts',
      'Architectural Floor Plans & Neo-Classical / Contemporary Elevations',
      'Climate-Responsive Massing & Solar Orientation Studies',
      'Complete Concept Presentation Dossiers',
    ],
    icon: 'Compass',
  },
  {
    id: 'interior-architecture',
    number: '02',
    kicker: 'Space Planning · Millwork · Lighting & FF&E',
    title: 'Interior Architecture',
    subtitle: 'Private Residences, Executive Offices & Luxury Showrooms',
    startingPrice: 'Starting at NPR 400 / sq.ft',
    currencyLabel: '(Approx. ₹250 / sq.ft)',
    description:
      'End-to-end interior environments for private residences, corporate executive offices, and double-height commercial showrooms balancing acoustics, bespoke joinery, and tactile finishes.',
    deliverables: [
      'Space Planning & Furniture Circulation Drawings',
      'Custom Millwork, Wardrobe & Paneling Detailing',
      'Layered Cove Lighting & Reflected Ceiling Plans',
      'Stone, Veneer, Hardware & FF&E Curation',
    ],
    icon: 'Layers',
  },
  {
    id: '3d-visualization',
    number: '03',
    kicker: 'Day-to-Dusk Renders · Material Studies',
    title: '3D Visualization',
    subtitle: 'Photometric Exterior & Interior Renders',
    startingPrice: 'NPR 65,000 / full study',
    currencyLabel: '(Approx. ₹40,000 · Included in turnkey commissions)',
    description:
      'Photorealistic exterior and interior architectural visualizations enabling clients and developers to evaluate proportion, material finish boards, and day-to-dusk lighting before breaking ground.',
    deliverables: [
      'Daylight & 2700K Dusk Photometric Elevation Renders',
      'Exterior Material Palette Specification Boards',
      'Interior Atmosphere & Lighting Mood Studies',
      'High-Resolution Presentation Plates (Lumion / SketchUp)',
    ],
    icon: 'Eye',
    featured: true,
  },
  {
    id: 'walkthrough-animation',
    number: '04',
    kicker: 'Cinematic Architectural Sequences',
    title: 'Walkthrough Animation',
    subtitle: 'Immersive Camera & Arrival Choreography',
    startingPrice: 'Project-Based Scope',
    currencyLabel: '(Residential Villas & Township Launches)',
    description:
      'Immersive camera walkthroughs that communicate spatial volume, arrival sequence, landscape transitions, and interior atmosphere for investor and family approvals.',
    deliverables: [
      'Full HD / 4K Architectural Motion Sequences',
      'Arrival Forecourt & Streetscape Context Animation',
      'Interior Flow & Lighting Transition Choreography',
      'QR-Accessible Digital Client Showcase Links',
    ],
    icon: 'Film',
  },
  {
    id: 'working-drawings',
    number: '05',
    kicker: 'Plans · Sections · Joinery · Thresholds',
    title: 'Working Drawings & Detailing',
    subtitle: 'Zero-Ambiguity Site Execution Sets',
    startingPrice: 'Included in Full Architectural Scope',
    currencyLabel: '(Standalone AutoCAD drafting available)',
    description:
      'Dimensioned architectural construction sets covering floor plans, vertical cross-sections, wall assemblies, staircases, waterproof detailing, and custom elevation schedules.',
    deliverables: [
      'Dimensioned Architectural Working Plans (Sheet A-101 Series)',
      'Section A-A Vertical Datum & Envelope Wall Sections',
      'Waterproof Threshold, Pool Coping & Lift Shaft Callouts',
      'Electrical, Plumbing & Door/Window Joinery Schedules',
    ],
    icon: 'FileText',
  },
  {
    id: 'construction-documentation',
    number: '06',
    kicker: 'Structural Coordination · Municipal Approval · Site Support',
    title: 'Construction Documentation (Nepal)',
    subtitle: 'Seismic RCC Coordination & Municipal Submissions',
    startingPrice: '6% Project Valuation or Retainer',
    currencyLabel: '(Nepal Building Code & Cross-Border Coordination)',
    description:
      'Seismic-conscious RCC structural coordination via ETABS, municipal submission packages aligned with Nepal Building Code standards, and periodic site execution review.',
    deliverables: [
      'RCC Framing, Column & Footing Reinforcement Sets (Sheet S-001)',
      'ETABS Seismic Structural Coordination & Review',
      'Municipal Building Permit Drawing Packages (Nepal)',
      'Periodic Site Visits & Contractor Technical Clarification',
    ],
    icon: 'ShieldCheck',
  },
];
