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
  conceptAndChallenge: string;
  softwareUsed: string[];
  keyFeatures: string[];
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
    id: 'courtyard-horizon-residence',
    index: '01',
    categoryKey: 'residential',
    title: 'The Courtyard Horizon Residence',
    projectType: 'Residential Apartment · 3BHK Urban Dwelling',
    location: 'Satellite District, Ahmedabad',
    areaOrSpan: '1,450 sq.ft Carpet Area',
    year: '2026 Concept',
    imageUrl: '/src/assets/images/project_residential_apartment_1796139534075.jpg',
    imageAlt:
      'Photorealistic 3D interior render of a 3BHK modern apartment living and dining room with built-in walnut joinery and fluted glass partition.',
    conceptAndChallenge:
      'Designed for a multi-generational urban family, the original 3BHK builder floorplate suffered from a narrow, dark central corridor and fragmented living-dining sightlines. The objective was to unify the social core without compromising acoustic privacy for the adjacent study and bedrooms, while respecting existing RCC column grids and beam depths.',
    softwareUsed: ['AutoCAD (2D Working Drawings)', 'SketchUp (3D Interior Massing & Joinery)', 'Video Editing Suite'],
    keyFeatures: [
      'Replaced a solid masonry divider with a steel-framed fluted glass partition, allowing natural balcony daylight to penetrate 8.5 meters deep into the dining zone.',
      'Engineered a continuous 6.2-meter wall-to-wall walnut storage and media unit recessed cleanly between two structural columns.',
      'Designed a stepped peripheral cove ceiling (125 mm drop) to conceal split-AC ducting and indirect warm 3000K architectural lighting.',
      'Maintained minimum 1,050 mm clear circulation paths throughout the living, dining, and balcony threshold for effortless daily movement.',
    ],
    layoutMetrics: [
      {label: 'Carpet Area', value: '1,450 sq.ft'},
      {label: 'Living-Dining Span', value: '8.5 m × 4.4 m'},
      {label: 'Clear Passage', value: '1,050 mm'},
      {label: 'Drawing Scale', value: '1 : 50 CAD'},
    ],
    drawingSheetRef: 'SHEET A-101 · 3BHK FURNITURE & LIGHTING PLAN',
  },
  {
    id: 'kala-brew-studio-hub',
    index: '02',
    categoryKey: 'commercial',
    title: 'Kala Brew & Studio Hub',
    projectType: 'Commercial Office / Boutique Café',
    location: 'Navrangpura, Ahmedabad',
    areaOrSpan: '2,100 sq.ft Ground Floorplate',
    year: '2026 Concept',
    imageUrl: '/src/assets/images/project_commercial_cafe_1796139532020.jpg',
    imageAlt:
      'Interior render of Kala Brew and Studio Hub featuring a terrazzo espresso counter, acoustic timber ceiling baffles, and co-working booths.',
    conceptAndChallenge:
      'Converting a deep, rectangular commercial shell into a hybrid daytime café and focused co-working studio required careful acoustic separation and high-efficiency service flow. High footfall near the espresso bar risked disturbing deep-work tables, while an exposed 4.2-meter structural steel ceiling amplified ambient echo.',
    softwareUsed: ['AutoCAD (Zoning & MEP Layout)', 'SketchUp (3D Spatial & Millwork Model)', 'Video Walkthrough Editor'],
    keyFeatures: [
      'Established a clear three-zone acoustic gradient: lively front espresso bar, transitional communal high-tables, and semi-enclosed timber focus booths at the rear.',
      'Specified suspended oak acoustic ceiling baffles aligned perpendicular to the structural I-beams to dampen reverberation while preserving industrial volume.',
      'Detailed an L-shaped cast terrazzo service counter with ergonomic 900 mm prep height, concealed under-counter plumbing, and direct back-of-house pantry access.',
      'Integrated recessed floor power boxes and warm task lighting into every co-working booth to eliminate exposed cord clutter.',
    ],
    layoutMetrics: [
      {label: 'Total Floorplate', value: '2,100 sq.ft'},
      {label: 'Seating Capacity', value: '46 Covers'},
      {label: 'Ceiling Height', value: '4,200 mm'},
      {label: 'Drawing Scale', value: '1 : 75 CAD'},
    ],
    drawingSheetRef: 'SHEET C-204 · ZONING & CEILING BAFFLE GRID',
  },
  {
    id: 'sabarmati-timber-footbridge',
    index: '03',
    categoryKey: 'infrastructure',
    title: 'Sabarmati Timber-Truss Footbridge & Promenade',
    projectType: 'Civil Bridge / Public Infrastructure Integration',
    location: 'Riverfront Corridor, Ahmedabad',
    areaOrSpan: '42.0 m Clear Structural Span',
    year: '2026 Concept',
    imageUrl: '/src/assets/images/project_bridge_infrastructure_1796139531957.jpg',
    imageAlt:
      'Architectural visualization of a pedestrian steel-and-timber truss bridge connected to landscaped riverfront concrete seating and walkways.',
    conceptAndChallenge:
      'Drawing directly from Diploma Civil Engineering coursework, this concept explores how public infrastructure can feel as welcoming and tactile as an interior living room. The challenge was uniting a 42-meter pedestrian steel truss crossing with an accessible riverfront promenade—avoiding stark, sterile concrete barriers in favor of shaded rest alcoves and human-scale lighting.',
    softwareUsed: ['AutoCAD (Structural Elevation & Site Plan)', 'SketchUp (3D Truss Massing & Promenade)', 'Video Editing Suite'],
    keyFeatures: [
      'Paired an exposed structural steel Warren truss frame with a warm slatted timber soffit canopy to reduce solar heat gain and introduce interior-grade warmth.',
      'Integrated continuous curved precast concrete planter benches along the lower riverfront walkway, creating pocket social nodes without obstructing cycle lanes.',
      'Engineered 1:12 barrier-free approach ramps with slip-resistant brushed stone paving and 1,100 mm laminated glass balustrades for uninterrupted water views.',
      'Concealed linear 2700K LED grazing strips inside truss chords and bench overhangs for glare-free evening pedestrian safety.',
    ],
    layoutMetrics: [
      {label: 'Clear Span', value: '42.0 m'},
      {label: 'Deck Width', value: '4.5 m'},
      {label: 'Ramp Gradient', value: '1 : 12 ADA'},
      {label: 'Drawing Scale', value: '1 : 100 CAD'},
    ],
    drawingSheetRef: 'SHEET S-302 · TRUSS ELEVATION & PROMENADE',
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
    return `### Project ${proj.index}: ${proj.title}
- **Project Type:** ${proj.projectType} (${proj.areaOrSpan} · ${proj.location})
- **Design Concept & Spatial Challenge:** ${proj.conceptAndChallenge}
- **Software Used:** ${proj.softwareUsed.join(', ')}
- **Key Features & Layout Details:**
${features}`;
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
  return `### Project ${proj.index}: ${proj.title}
- **Project Type:** ${proj.projectType} (${proj.areaOrSpan} · ${proj.location})
- **Design Concept & Spatial Challenge:** ${proj.conceptAndChallenge}
- **Software Used:** ${proj.softwareUsed.join(', ')}
- **Key Features & Layout Details:**
${features}`;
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
