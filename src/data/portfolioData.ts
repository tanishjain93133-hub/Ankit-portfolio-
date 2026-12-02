export type SkillCategoryKey = 'technical' | 'competencies' | 'communication';

export interface SkillGroup {
  id: SkillCategoryKey;
  index: string;
  title: string;
  summary: string;
  items: {
    name: string;
    proficiency: number;
    detail: string;
    tools?: string;
  }[];
}

export type ProjectTypeKey = 'residential' | 'commercial' | 'infrastructure';

export interface ProjectCaseStudy {
  id: string;
  index: string;
  categoryKey: ProjectTypeKey;
  title: string;
  projectType: string;
  location: string;
  areaOrSpan: string;
  year: string;
  imageUrl: string;
  imageAlt: string;
  floorplanUrl?: string;
  floorplanAlt?: string;
  floorplanBg?: 'light' | 'dark';
  conceptAndChallenge: string;
  softwareUsed: string[];
  keyFeatures: string[];
  spaceBreakdown?: {
    zone: string;
    description: string;
  }[];
  layoutMetrics: {
    label: string;
    value: string;
  }[];
  drawingSheetRef: string;
}

export interface CertificateItem {
  id: string;
  index: string;
  title: string;
  issuer: string;
  credentialId: string;
  dateRange: string;
  status: string;
  grade?: string;
  imageUrl?: string;
  imageAlt?: string;
  verifyUrl?: string;
  summary: string;
  competencies: string[];
}

export interface StoryboardBeat {
  id: string;
  step: string;
  title: string;
  duration: string;
  cameraMove: string;
  narrativeFocus: string;
  previewTransform: {
    scale: number;
    x: string;
    y: string;
  };
}

export interface CinematicRenderPrompt {
  id: string;
  index: string;
  title: string;
  cameraAngle: string;
  lightingTemp: string;
  materialTextures: string;
  rendererSpecs: string;
  promptText: string;
}

export const CANDIDATE_PROFILE = {
  name: 'Ankit Suthar',
  designation: 'Aspiring Interior Designer & Spatial Planner',
  designationsCycle: [
    'Aspiring Interior Designer & Spatial Planner',
    'AutoCAD 2D & SketchUp 3D Specialist',
    'Civil Engineering Diploma Candidate',
    '3D Architectural Visual Storyteller',
  ],
  roleTitle: 'Aspiring Interior Designer & Spatial Planner · Civil Engineering Diploma',
  location: 'Ahmedabad, Gujarat, India',
  portraitUrl: '/assets/aistudio/WhatsApp_Image_2026-12-01_at_8.14.42_PM_1b7ccba9.jpeg',
  educationPrimary: 'Pursuing Diploma in Civil Engineering — Silver Oak University, Ahmedabad',
  educationSecondary: 'Secondary Education (RBSE / CBSE)',
  languages: ['English', 'Hindi'],
  headline: 'Bridging structural civil precision with luminous, human-centered interiors.',
  bioStatement:
    'I am Ankit Suthar, an aspiring Interior Designer and Spatial Planner currently pursuing a Diploma in Civil Engineering at Silver Oak University, Ahmedabad. Grounded in structural drafting and spatial logic, I transform blank floorplates into functional, daylight-driven environments using AutoCAD 2D working drawings and detailed SketchUp 3D models. By pairing technical layout planning with cinematic video walkthroughs and visual storytelling, I help clients experience the flow, proportion, and atmosphere of a space before a single brick is laid.',
  aboutTimeline: [
    {
      period: '2024 — Present',
      title: 'Diploma in Civil Engineering',
      institution: 'Silver Oak University, Ahmedabad',
      detail:
        'Building core proficiency in structural mechanics, orthographic projection, building materials, surveying, and AutoCAD working drawings.',
    },
    {
      period: 'Spatial Studio Practice',
      title: 'Interior Layout & 3D Visualization',
      institution: 'Independent Concept Portfolio',
      detail:
        'Applying civil engineering spatial rigor to residential apartments, boutique commercial cafés, and public infrastructure pavilions using SketchUp and video walkthroughs.',
    },
    {
      period: 'Foundational Schooling',
      title: 'Secondary Education (RBSE / CBSE)',
      institution: 'Mathematics & Technical Drawing Focus',
      detail:
        'Developed early geometric drafting habits, bilingual communication fluency (English & Hindi), and visual composition discipline.',
    },
  ],
  quickFacts: [
    {
      label: 'Academic Foundation',
      value: 'Diploma in Civil Engg. (Pursuing)',
      subtext: 'Silver Oak University, Ahmedabad · RBSE/CBSE',
    },
    {
      label: 'CAD & 3D Stack',
      value: 'AutoCAD & SketchUp',
      subtext: '2D Drafting, Elevations & 3D Layouts',
    },
    {
      label: 'Presentation Craft',
      value: '3D Video Walkthroughs',
      subtext: 'Camera Keyframing & Visual Storytelling',
    },
    {
      label: 'Communication',
      value: 'English & Hindi',
      subtext: 'Bilingual Client & Site Coordination',
    },
  ],
  contact: {
    email: 'ankitsuthar481@gmail.com',
    phone: '+91 77339 39955',
    location: 'Ahmedabad, Gujarat',
    availability: 'Open for Junior Interior Designer, Spatial Planner & CAD Visualizer Roles',
  },
};

export const SKILL_CATEGORIES: SkillGroup[] = [
  {
    id: 'technical',
    index: '01',
    title: 'Technical Software',
    summary:
      'Precision 2D construction documentation paired with clean 3D volumetric modeling and timeline-based video post-production.',
    items: [
      {
        name: 'AutoCAD (2D Drafting & Working Drawings)',
        proficiency: 92,
        detail:
          'Dimensioned floor plans, furniture layouts, electrical/lighting grids, door-window schedules, and structural cross-sections ready for site execution.',
        tools: 'Layer Standards · Scale Plotting · Orthographic Sections',
      },
      {
        name: 'SketchUp (3D Modeling & Interior Layouts)',
        proficiency: 90,
        detail:
          'Full interior massing, bespoke cabinetry and joinery detailing, material mapping, and sun-shadow studies across seasonal daylight angles.',
        tools: 'Component Libraries · Scene Staging · Interior Elevations',
      },
      {
        name: 'Video Editing & Post-Production Suite',
        proficiency: 86,
        detail:
          'Assembling exported 3D walkthrough clips into rhythmic architectural reels with color grading, subtle motion typography, and ambient sound pacing.',
        tools: 'Timeline Cuts · Keyframe Transitions · Aspect Ratio Exports',
      },
    ],
  },
  {
    id: 'competencies',
    index: '02',
    title: 'Core Design Competencies',
    summary:
      'Civil engineering fundamentals applied directly to interior space optimization, ergonomics, and buildable detailing.',
    items: [
      {
        name: 'Spatial Planning & Circulation Zoning',
        proficiency: 89,
        detail:
          'Balancing primary movement corridors, furniture clearances, and sightlines to eliminate dead corners and maximize usable carpet area.',
        tools: 'Bubble Diagrams · Adjacency Matrices · Ergonomic Clearances',
      },
      {
        name: 'Civil & Structural Integration',
        proficiency: 91,
        detail:
          'Respecting load-bearing columns, beam drops, slab spans, and plumbing shafts when designing partition walls, false ceilings, and built-in storage.',
        tools: 'Column Grid Alignment · MEP Coordination · Material Quantities',
      },
      {
        name: 'Daylighting, Acoustics & Material Selection',
        proficiency: 85,
        detail:
          'Pairing low-maintenance finishes—such as engineered timber, matte terrazzo, and fluted acoustic panels—with natural ventilation strategies.',
        tools: 'Finish Palettes · Natural Light Orientation · Tactile Contrast',
      },
    ],
  },
  {
    id: 'communication',
    index: '03',
    title: 'Visual Communication',
    summary:
      'Translating technical drawings into clear, persuasive visual narratives for clients, architects, and site contractors.',
    items: [
      {
        name: '3D Visual Storytelling & Walkthroughs',
        proficiency: 88,
        detail:
          'Choreographing eye-level camera sequences that guide stakeholders smoothly from threshold arrival into key functional zones.',
        tools: 'Perspective Framing · Lighting Progression · Spatial Pacing',
      },
      {
        name: 'Presentation Decks & Design Documentation',
        proficiency: 87,
        detail:
          'Structuring mood boards, before-and-after layout comparisons, and annotated 2D-to-3D sheets for clear design reviews.',
        tools: 'Visual Hierarchy · Annotated Callouts · Client Walkthroughs',
      },
      {
        name: 'Bilingual Stakeholder Coordination',
        proficiency: 94,
        detail:
          'Articulating design intent clearly to studio leads in English while coordinating practical dimensions and finish details on site in Hindi.',
        tools: 'English & Hindi Fluency · Site Briefings · Client Presentations',
      },
    ],
  },
];

export const PROJECT_CASE_STUDIES: ProjectCaseStudy[] = [
  {
    id: 'office-interior-design',
    index: '01',
    categoryKey: 'commercial',
    title: 'Office Interior Design — Corporate Workspace & Reception',
    projectType: 'Commercial Office Interior · 2D AutoCAD Floor Plan',
    location: 'Ahmedabad, Gujarat',
    areaOrSpan: '36+ Workstations · Full Floorplate',
    year: '2025 AutoCAD Plan',
    imageUrl: '/src/assets/images/project_commercial_cafe_1796139532020.jpg',
    imageAlt:
      '3D interior visualization of a modern collaborative workspace and lounge with acoustic ceiling baffles and warm ambient lighting.',
    floorplanUrl: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_3.22.47_PM_af3a0c54.jpeg',
    floorplanAlt:
      '2D AutoCAD floor plan of Office Interior Design showing Open Workspace, Team Work Area, Reception Area, Waiting Lounge, Meeting Area, Pantry, and Washroom.',
    floorplanBg: 'light',
    conceptAndChallenge:
      'A spacious and well-organized commercial office layout engineered in AutoCAD to support daily professional workflows, high-density ergonomic seating, and seamless client hospitality. The primary spatial goal was separating quiet individual focus rows and centralized team islands from the welcoming reception, waiting lounge, and private executive meeting zone.',
    softwareUsed: ['AutoCAD (2D Drafting & Furniture Layout)', 'SketchUp (3D Spatial Planning)', 'Circulation Zoning'],
    keyFeatures: [
      'Perimeter Individual Workstations paired with an 8-seat central Team Work Area to encourage collaboration without obstructing main aisles.',
      'Dedicated front-of-house Reception Area and L-shaped Waiting Lounge sofa separated cleanly from active work bays.',
      'Private Meeting / Executive Cabin positioned adjacent to reception for uninterrupted client interactions.',
      'Self-contained Pantry / Refreshment nook and separate Washroom facility anchored near the service entrance with indoor greenery accents.',
    ],
    spaceBreakdown: [
      {
        zone: 'Open Workspace',
        description:
          'A spacious and well-organized office area designed with multiple workstations to support daily professional activities.',
      },
      {
        zone: 'Individual Workstations',
        description:
          'Ergonomically arranged office desks with computers, chairs and storage facilities for employees.',
      },
      {
        zone: 'Team Work Area',
        description:
          'A centrally planned workstation layout that encourages teamwork, communication and productivity.',
      },
      {
        zone: 'Reception Area',
        description:
          'A welcoming entrance space with a reception desk and comfortable visitor seating.',
      },
      {
        zone: 'Waiting Lounge',
        description:
          'A comfortable seating arrangement with a modern sofa and decorative elements for visitors.',
      },
      {
        zone: 'Meeting Area',
        description:
          'A dedicated discussion space with seating arrangements for small meetings and client interactions.',
      },
      {
        zone: 'Pantry / Refreshment Area',
        description:
          'A designated space for employee refreshments and basic utility requirements.',
      },
      {
        zone: 'Washroom',
        description:
          'A separate toilet facility with a washbasin and essential sanitary fixtures.',
      },
      {
        zone: 'Interior Elements',
        description:
          'Indoor plants, functional furniture placement and proper circulation enhance the overall workplace environment.',
      },
    ],
    layoutMetrics: [
      {label: 'Workstations', value: '36 Seats'},
      {label: 'Functional Zones', value: '9 Areas'},
      {label: 'Pantry & Lounge', value: 'Included'},
      {label: 'CAD Format', value: '2D Plan'},
    ],
    drawingSheetRef: 'SHEET C-101 · OFFICE INTERIOR 2D PLAN',
  },
  {
    id: 'residential-interior-design',
    index: '02',
    categoryKey: 'residential',
    title: 'Residential Interior Design — Living, Bedrooms & Landscape',
    projectType: 'Residential Interior · 2D AutoCAD Floor Plan',
    location: 'Ahmedabad, Gujarat',
    areaOrSpan: 'Multi-Suite Floorplate + Sit-Outs',
    year: '2025 AutoCAD Plan',
    imageUrl: '/src/assets/images/project_residential_apartment_1796139534075.jpg',
    imageAlt:
      '3D interior visualization of a modern residential living and dining space with walnut joinery and warm cove lighting.',
    floorplanUrl: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_3.22.47_PM__1__d9e127b2.jpeg',
    floorplanAlt:
      '2D AutoCAD floor plan of Residential Interior Design showing Living Area, Dining Area, Master and Guest Bedrooms, Modular Kitchens, Bathrooms, Staircase, and Outdoor Landscape.',
    floorplanBg: 'dark',
    conceptAndChallenge:
      'A comprehensive residential floor plan drafted in AutoCAD balancing generous family living and dining zones with private sleeping suites, modular kitchens, and perimeter landscaped balconies. Special attention was placed on central staircase circulation, natural ventilation access, and clean wet-zone plumbing alignment.',
    softwareUsed: ['AutoCAD (2D Working Floor Plan)', 'SketchUp (3D Massing & Interior Layout)', 'Civil Space Zoning'],
    keyFeatures: [
      'Spacious Living and Dining zones anchored centrally around the main passage and staircase core for effortless family movement.',
      'Master and Guest Bedrooms furnished with king-size beds, side tables, full-height wardrobes, and attached modern bathrooms.',
      'Modular L/U-shaped Kitchen layouts calibrated with ergonomic countertop triangles, stove/sink placement, and utility storage.',
      'Perimeter Outdoor Landscape balconies with green plantation pockets and sit-out terraces linking interior rooms to daylight.',
    ],
    spaceBreakdown: [
      {
        zone: 'Living Area',
        description:
          'Spacious living area designed with comfortable seating, elegant furniture placement and a welcoming atmosphere.',
      },
      {
        zone: 'Dining Area',
        description:
          'Dedicated dining space with a well-arranged dining table for family gatherings and daily use.',
      },
      {
        zone: 'Master Bedroom',
        description:
          'A comfortable bedroom with a king-size bed, side tables, wardrobe and functional storage.',
      },
      {
        zone: 'Guest Bedroom',
        description:
          'A thoughtfully planned bedroom with essential furniture, wardrobe and relaxing interiors.',
      },
      {
        zone: 'Kitchen',
        description:
          'Modular kitchen layout with functional countertops, storage cabinets and efficient workspaces.',
      },
      {
        zone: 'Bathrooms',
        description:
          'Modern bathrooms with well-planned sanitary fixtures, washbasins and bathing areas.',
      },
      {
        zone: 'Passage & Staircase',
        description:
          'Well-organized circulation with easy accessibility and proper space utilization.',
      },
      {
        zone: 'Outdoor Landscape',
        description:
          'Green plantation areas and sit-out spaces that create a refreshing connection with nature.',
      },
    ],
    layoutMetrics: [
      {label: 'Living & Dining', value: 'Central Core'},
      {label: 'Bedrooms', value: 'Master + Guest'},
      {label: 'Vertical Core', value: 'Staircase'},
      {label: 'CAD Format', value: '2D Plan'},
    ],
    drawingSheetRef: 'SHEET R-201 · RESIDENTIAL INTERIOR 2D PLAN',
  },
  {
    id: 'residential-exterior-design',
    index: '03',
    categoryKey: 'residential',
    title: 'Residential Exterior Design — Modern Luxury Bungalow',
    projectType: 'Residential Exterior · SketchUp 3D Model',
    location: 'Ahmedabad, Gujarat',
    areaOrSpan: 'Bungalow + Landscape & Boundary',
    year: '2025 SketchUp 3D',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_4.05.28_PM_2f96f59c.jpeg',
    imageAlt:
      'SketchUp 3D model render of a modern luxury bungalow with vertical wooden cladding, charcoal-grey sloped entrance roof, marble porch steps, stone pathway, and illuminated boundary wall.',
    conceptAndChallenge:
      'A modern luxury bungalow designed in SketchUp with a contemporary geometric architectural style and distinct roof forms. Vertical wooden-texture cladding, large black aluminium-framed glazing, an elevated marble-finish entrance porch, landscaped lawns, an illuminated boundary wall, and a natural stone pathway create an inviting evening residential composition.',
    softwareUsed: [
      'SketchUp (3D Architectural Modeling)',
      'Exterior Material & Cladding Texturing',
      'Landscape & Night Lighting Setup',
    ],
    keyFeatures: [
      'Geometric facade pairing flat slab roofing with a modern charcoal-grey sloped metal canopy over the main entrance.',
      'Vertical wooden-texture exterior cladding contrasted against large black aluminium-framed glass windows and doors.',
      'Elevated marble-finish entrance porch with decorative columns, stylish steps, and a natural stone driveway pathway.',
      'Manicured lawns, tropical planters, ornate black metal boundary railings, and warm architectural LED & bollard lighting.',
    ],
    spaceBreakdown: [
      {
        zone: 'Architectural Concept',
        description:
          'A modern luxury bungalow designed with a contemporary geometric architectural style and unique roof forms.',
      },
      {
        zone: 'Exterior Cladding',
        description:
          'Vertical wooden-texture cladding is used on the exterior walls to create a warm and elegant appearance.',
      },
      {
        zone: 'Roof Design',
        description:
          'Combination of flat slab roofing and a sloped metal roof with a modern charcoal-grey finish.',
      },
      {
        zone: 'Windows & Glazing',
        description:
          'Large black aluminium-framed glass windows and doors provide natural lighting and visual connectivity.',
      },
      {
        zone: 'Entrance Design',
        description:
          'An elevated entrance porch with marble-finish flooring, decorative columns and stylish entrance steps.',
      },
      {
        zone: 'Landscape Design',
        description:
          'Beautifully planned green lawns, tropical plants, decorative shrubs and garden beds enhance the exterior.',
      },
      {
        zone: 'Boundary Design',
        description:
          'A modern compound wall with decorative black metal railings and illuminated pillars provides security and aesthetics.',
      },
      {
        zone: 'Outdoor Lighting',
        description:
          'Warm LED strip lights, wall lights, garden spotlights and decorative bollard lights highlight the architectural features.',
      },
      {
        zone: 'Driveway & Pathway',
        description:
          'A natural stone-finish pathway connects the main entrance with the front gate, creating an elegant approach.',
      },
    ],
    layoutMetrics: [
      {label: 'Model Type', value: '3D Bungalow'},
      {label: 'Roof System', value: 'Slab + Sloped'},
      {label: 'Facade Finish', value: 'Timber + Glass'},
      {label: '3D Elements', value: '9 Features'},
    ],
    drawingSheetRef: 'MODEL E-301 · RESIDENTIAL EXTERIOR 3D',
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-diploma-civil',
    index: '01',
    title: 'Diploma in Civil Engineering',
    issuer: 'Silver Oak University, Ahmedabad',
    credentialId: 'SOU-DCE-2024',
    dateRange: '2024 — Present',
    status: 'Pursuing',
    summary:
      'Core civil engineering curriculum bridging structural mechanics, building construction materials, surveying, and orthographic technical drafting.',
    competencies: ['Structural Grids & Load Paths', 'Building Construction', 'CAD Documentation'],
  },
  {
    id: 'cert-autocad-drafting',
    index: '02',
    title: 'AutoCAD Certification — Grade A',
    issuer: 'KICT Education Pvt. Ltd., Ahmedabad (ISO 9001:2015 · MSME)',
    credentialId: 'KICT/AUTOCAD/755',
    dateRange: '25-01-2025 to 24-03-2025 · Issued 02-08-2025',
    status: 'Grade A · Reg. No. 755',
    grade: 'Grade A',
    imageUrl: '/assets/aistudio/Certificate__51f507c4.jpg',
    imageAlt:
      'Official KICT Education Pvt. Ltd. AutoCAD Course Completion Certificate issued to Ankitkumar Shuthar with Grade A and Certificate No. KICT/AUTOCAD/755.',
    verifyUrl: 'https://kictindia.com/verification/',
    summary:
      'Completed intensive AutoCAD drafting certification with Grade A (Reg. No. 755), covering dimensioned 2D floor plans, interior layouts, electrical grids, and construction elevations.',
    competencies: ['AutoCAD 2D Drafting', 'Grade A Merit (60–100%)', 'Working Drawings & Elevations'],
  },
  {
    id: 'cert-sketchup-3d',
    index: '03',
    title: 'SketchUp 3D Modeling & Visual Storytelling',
    issuer: 'Spatial Visualization & Walkthrough Track',
    credentialId: 'SKP-3D-VIZ',
    dateRange: 'Completed 2025',
    status: 'Verified Skillset',
    summary:
      'Volumetric 3D interior modeling, bespoke joinery detailing, sun-shadow studies, and camera-keyframed video walkthrough assembly.',
    competencies: ['3D Spatial Massing', 'Custom Joinery', 'Video Walkthrough Editing'],
  },
  {
    id: 'cert-secondary-ed',
    index: '04',
    title: 'Secondary Education (RBSE / CBSE)',
    issuer: 'Board of Secondary Education',
    credentialId: 'EDU-SEC-FOUNDATION',
    dateRange: 'Completed',
    status: 'Credentialed',
    summary:
      'Foundational academic qualification emphasizing applied mathematics, geometry, and bilingual communication proficiency in English and Hindi.',
    competencies: ['Applied Geometry', 'English Proficiency', 'Hindi Proficiency'],
  },
];

export const VISUAL_PRESENTATION_COPY = {
  sectionTitle: '3D Visual Storytelling & Video Walkthroughs',
  leadHeadline: 'Turning static technical drawings into immersive spatial narratives.',
  bodyParagraph:
    'Clients rarely visualize spatial volume from 2D floor plans alone. Combining my SketchUp 3D modeling foundation with structured video editing, I produce rhythmic architectural walkthroughs that bring proportion, natural daylight progression, and material tactility to life. Each reel is paced deliberately—from exterior or threshold arrival through core living and working zones—allowing homeowners, studio leads, and contractors to approve design decisions with complete confidence.',
  reelImageUrl: '/src/assets/images/visual_walkthrough_reel_1796139532604.jpg',
  reelImageAlt:
    'Cinematic architectural walkthrough frame showing a sunlit modern timber and concrete gallery corridor with clean geometric shadows.',
  capabilities: [
    'Eye-level SketchUp camera pathing calibrated to realistic walking speeds (1.2 m/s).',
    'Synchronized 2D AutoCAD plan-to-3D perspective transitions for clear spatial orientation.',
    'Color-graded ambient lighting shifts demonstrating morning daylight versus evening artificial lighting.',
    'Clean title cards and bilingual voiceover/caption readiness in both English and Hindi.',
  ],
  storyboardBeats: [
    {
      id: 'beat-1',
      step: '01',
      title: 'Threshold & Structural Reveal',
      duration: '00:00 – 00:15',
      cameraMove: 'Slow dolly push-in at 1,550 mm eye height',
      narrativeFocus:
        'Establishes spatial scale, structural column rhythm, and immediate sightlines from the primary entrance.',
      previewTransform: {scale: 1.0, x: '0%', y: '0%'},
    },
    {
      id: 'beat-2',
      step: '02',
      title: 'Circulation & Daylight Flow',
      duration: '00:15 – 00:35',
      cameraMove: 'Smooth 45-degree panning glide across primary living/work axis',
      narrativeFocus:
        'Demonstrates unobstructed movement clearances and how natural window daylight illuminates deep interior zones.',
      previewTransform: {scale: 1.12, x: '-3%', y: '0%'},
    },
    {
      id: 'beat-3',
      step: '03',
      title: 'Joinery & Material Tactility',
      duration: '00:35 – 00:55',
      cameraMove: 'Shallow depth-of-field close-up rack along timber, stone, and terrazzo',
      narrativeFocus:
        'Highlights custom millwork junctions, fluted glass textures, and edge detailing modeled in SketchUp.',
      previewTransform: {scale: 1.18, x: '4%', y: '-2%'},
    },
    {
      id: 'beat-4',
      step: '04',
      title: '2D Plan Overlay & Evening Mood',
      duration: '00:55 – 01:15',
      cameraMove: 'Cross-dissolve from warm 3000K cove lighting back to annotated AutoCAD plan',
      narrativeFocus:
        'Ties atmospheric visual emotion directly back to measurable dimensions and buildable site documentation.',
      previewTransform: {scale: 1.06, x: '0%', y: '2%'},
    },
  ] as StoryboardBeat[],
};

export const CINEMATIC_3D_PROMPTS: CinematicRenderPrompt[] = [
  {
    id: 'prompt-hero',
    index: '01',
    title: 'Hero Landing Page Visual — Cyberpunk Blueprint Morph',
    cameraAngle: '24mm ultra-wide three-quarter architectural hero angle, 15° elevated tilt',
    lightingTemp: 'Dual-temperature contrast: 2800K warm recessed amber coves vs. 6500K electric cyan holographic wireframe edge light',
    materialTextures: 'Honed Calacatta marble slabs, brushed dark smoked oak wall slats, smoked bronze hardware, glowing emissive cyan vector grid',
    rendererSpecs: 'Octane Render / Cycles Path Tracing, 8K (7680×4320), ACES Filmic tone mapping, volumetric fog density 0.015, ray-traced reflections 12 bounces',
    promptText:
      'Explosive 3D architectural render of a luxury modern living room suspended inside a dark obsidian cyberpunk studio void, glowing electric cyan 2D AutoCAD blueprint lines seamlessly morphing left-to-right into photorealistic Calacatta marble flooring, warm fluted walnut wood paneling, and recessed 2800K amber LED cove lighting, crisp glass reflections, floating dimensional elevation markers, shot on 24mm tilt-shift lens, ray-traced ambient neon lighting, 8K resolution, Octane Render ultra-detailed architectural visualization.',
  },
  {
    id: 'prompt-commercial',
    index: '02',
    title: 'Dynamic Commercial Space Scene — Glass Lounge & LED Grid',
    cameraAngle: '35mm eye-level cinematic perspective (1,550 mm height) looking diagonally down the lounge axis',
    lightingTemp: '3000K warm architectural linear LED strips balanced by cool 5600K cyan rim accents on structural glass',
    materialTextures: 'Fluted smoked acoustic glass partitions, honed charcoal terrazzo, cognac leather lounge seating, anodized black aluminum mullions',
    rendererSpecs: 'V-Ray 6 / Octane Render, shallow depth of field f/2.2, 16:9 widescreen 8K, global illumination irradiance + light cache, subtle anamorphic flare',
    promptText:
      'High-energy architectural 3D interior render of an executive modern office lounge and café hub at night, floor-to-ceiling fluted glass partitions catching specular reflections, continuous warm 3000K recessed LED ceiling strips, subtle floating cyan 3D spatial grid lines hovering delicately above terrazzo counters, dramatic ray-traced ambient shadows, cinematic depth of field f/2.2, 35mm architectural lens, photorealistic luxury commercial interior, 8K Octane Render.',
  },
  {
    id: 'prompt-tooling',
    index: '03',
    title: 'Interactive Tooling Banner — AutoCAD to SketchUp Isometric Desk',
    cameraAngle: 'True 35° isometric architectural camera angle centered over precision studio workstation',
    lightingTemp: 'Deep obsidian studio backdrop with 5800K crisp cyan monitor glow and 2700K warm amber brass desk lamp rim light',
    materialTextures: 'Matte anodized slate aluminum laptop chassis, translucent frosted glass floating UI HUD panels, dark brushed carbon desk surface',
    rendererSpecs: 'Octane Render Isometric Studio Rig, 16:9 8K, crisp ray-traced caustics on frosted glass panels, zero motion blur, micro-bevel highlights',
    promptText:
      'Ultra-detailed isometric 3D architectural workstation setup on a sleek dark obsidian desk, precision aluminum laptop screen displaying glowing cyan 2D AutoCAD floorplan drafting lines rising physically out of the display and extruding into a glowing 3D SketchUp spatial apartment model, framed by floating translucent neon glass UI layers and warm amber gold measurement callouts, dramatic studio rim lighting, ray-traced glass reflections, 8K Octane Render.',
  },
  {
    id: 'prompt-reel',
    index: '04',
    title: 'Video Presentation Reel Cover — 9:16 Walkthrough Corridor',
    cameraAngle: '28mm vertical 9:16 central one-point perspective dolly shot at eye level',
    lightingTemp: '2900K warm architectural floor grazing lights intersecting cool 6200K cyan timeline HUD highlights',
    materialTextures: 'Board-formed dark architectural concrete, warm oiled teak soffits, ultra-clear low-iron glass balustrades, subtle atmospheric dust motes',
    rendererSpecs: 'Unreal Engine 5 Lumen / Octane Path Tracer, 9:16 vertical 4K/8K, cinematic camera motion-blur shutter 180°, volumetric light shafts',
    promptText:
      'Vertical 9:16 architectural 3D render frame capturing a futuristic luxury gallery corridor mid-walkthrough, dramatic one-point perspective vanishing point, subtle camera motion-blur light particles drifting through warm 2900K volumetric sunbeams, floating glowing cyan and amber gold video editing timeline markers along the bottom frame edge, rich ray-traced concrete and timber reflections, cinematic studio lighting, 8K Unreal Engine 5 / Octane Render aesthetic.',
  },
];

export function buildPortfolioMarkdown(): string {
  const skillMarkdown = SKILL_CATEGORIES.map((group) => {
    const bullets = group.items
      .map((item) => `- **${item.name} (${item.proficiency}%):** ${item.detail}`)
      .join('\n');
    return `### ${group.index}. ${group.title}\n${group.summary}\n\n${bullets}`;
  }).join('\n\n');

  const projectsMarkdown = PROJECT_CASE_STUDIES.map((proj) => {
    const features = proj.keyFeatures.map((f) => `- ${f}`).join('\n');
    const spaceZones = proj.spaceBreakdown?.length
      ? `\n- **Space Description & Zone Program:**\n${proj.spaceBreakdown
          .map((z) => `  - **${z.zone}:** ${z.description}`)
          .join('\n')}`
      : '';
    return `### Project ${proj.index}: ${proj.title}
- **Project Type:** ${proj.projectType} (${proj.areaOrSpan} · ${proj.location})
- **Design Concept & Spatial Challenge:** ${proj.conceptAndChallenge}
- **Software Used:** ${proj.softwareUsed.join(', ')}
- **Key Features & Layout Details:**
${features}${spaceZones}`;
  }).join('\n\n---\n\n');

  const certsMarkdown = CERTIFICATES.map(
    (c) => `- **${c.title}** — ${c.issuer} (${c.dateRange} · ${c.status}): ${c.summary}`
  ).join('\n');

  const reelBullets = VISUAL_PRESENTATION_COPY.capabilities.map((c) => `- ${c}`).join('\n');

  return `# ${CANDIDATE_PROFILE.name} — ${CANDIDATE_PROFILE.designation}

**Education:** ${CANDIDATE_PROFILE.educationPrimary} | ${CANDIDATE_PROFILE.educationSecondary}  
**Core Stack:** AutoCAD · SketchUp (2D/3D) · Spatial Planning · Video Editing & 3D Storytelling  
**Languages:** ${CANDIDATE_PROFILE.languages.join(', ')}

---

## 1. Personal Bio & Statement

> **${CANDIDATE_PROFILE.headline}**

${CANDIDATE_PROFILE.bioStatement}

---

## 2. Skill Categories Breakdown

${skillMarkdown}

---

## 3. Selected Project Case Studies

${projectsMarkdown}

---

## 4. Certificates & Academic Credentials

${certsMarkdown}

---

## 5. Video & Visual Presentation

### ${VISUAL_PRESENTATION_COPY.leadHeadline}

${VISUAL_PRESENTATION_COPY.bodyParagraph}

**Walkthrough & Presentation Capabilities:**
${reelBullets}

---

## 6. Contact & Availability

- **Candidate:** ${CANDIDATE_PROFILE.name}
- **Location:** ${CANDIDATE_PROFILE.contact.location}
- **Email:** ${CANDIDATE_PROFILE.contact.email}
- **Phone:** ${CANDIDATE_PROFILE.contact.phone}
- **Languages:** ${CANDIDATE_PROFILE.languages.join(' · ')}
- **Status:** ${CANDIDATE_PROFILE.contact.availability}
`;
}

export function buildSingleProjectMarkdown(proj: ProjectCaseStudy): string {
  const features = proj.keyFeatures.map((f) => `- ${f}`).join('\n');
  const spaceZones = proj.spaceBreakdown?.length
    ? `\n- **Space Description & Zone Program:**\n${proj.spaceBreakdown
        .map((z) => `  - **${z.zone}:** ${z.description}`)
        .join('\n')}`
    : '';
  return `### Project ${proj.index}: ${proj.title}
- **Project Type:** ${proj.projectType} (${proj.areaOrSpan} · ${proj.location})
- **Design Concept & Spatial Challenge:** ${proj.conceptAndChallenge}
- **Software Used:** ${proj.softwareUsed.join(', ')}
- **Key Features & Layout Details:**
${features}${spaceZones}`;
}

export function buildCinematicPromptsMarkdown(): string {
  return CINEMATIC_3D_PROMPTS.map(
    (p) => `### ${p.index}. ${p.title}
- **Camera Angle:** ${p.cameraAngle}
- **Lighting Temperature:** ${p.lightingTemp}
- **Material Textures:** ${p.materialTextures}
- **Renderer Specs:** ${p.rendererSpecs}
- **Generation Prompt:**
> ${p.promptText}`
  ).join('\n\n---\n\n');
}
