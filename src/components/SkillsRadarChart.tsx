import {useState} from 'react';
import {motion} from 'motion/react';

interface RadarAxis {
  id: string;
  label: string;
  shortLabel: string;
  score: number;
  note: string;
}

const RADAR_AXES: RadarAxis[] = [
  {
    id: 'autocad',
    label: 'AutoCAD 2D Drafting',
    shortLabel: 'AutoCAD 2D',
    score: 92,
    note: 'Dimensioned plans, electrical grids, elevations & working drawings.',
  },
  {
    id: 'sketchup',
    label: 'SketchUp 3D Modeling',
    shortLabel: 'SketchUp 3D',
    score: 90,
    note: 'Interior volumetric modeling, joinery detailing & daylight studies.',
  },
  {
    id: 'spatial',
    label: 'Spatial Planning',
    shortLabel: 'Spatial Plan',
    score: 89,
    note: 'Ergonomic zoning, circulation clearances & furniture flow.',
  },
  {
    id: 'civil',
    label: 'Civil Engineering Logic',
    shortLabel: 'Civil Logic',
    score: 91,
    note: 'Structural column grids, beam depths & buildable material specs.',
  },
  {
    id: 'video',
    label: 'Video Walkthrough Editing',
    shortLabel: 'Video Edit',
    score: 86,
    note: 'Rhythmic camera pathing, pacing, color grading & reel assembly.',
  },
  {
    id: 'storytelling',
    label: 'Visual Storytelling',
    shortLabel: 'Storytelling',
    score: 88,
    note: 'Bilingual English/Hindi presentation decks & client narrative flow.',
  },
];

function polarPoint(angleDeg: number, radius: number, cx: number, cy: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  };
}

export function SkillsRadarChart() {
  const [hoveredId, setHoveredId] = useState<string>('autocad');
  const cx = 190;
  const cy = 180;
  const maxR = 115;

  const rings = [0.25, 0.5, 0.75, 1];
  const stepAngle = 360 / RADAR_AXES.length;

  const polygonPoints = RADAR_AXES.map((axis, idx) => {
    const pt = polarPoint(idx * stepAngle, (axis.score / 100) * maxR, cx, cy);
    return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
  }).join(' ');

  const activeAxis = RADAR_AXES.find((a) => a.id === hoveredId) ?? RADAR_AXES[0];

  return (
    <div className="glass-panel rounded-2xl p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <div className="lg:col-span-6 flex items-center justify-center">
        <svg
          viewBox="0 0 380 360"
          className="w-full max-w-[360px]"
          role="img"
          aria-label="Interactive architectural skills radar chart"
        >
          {/* Concentric Hexagonal Datum Rings */}
          {rings.map((ratio) => {
            const pts = RADAR_AXES.map((_, idx) => {
              const pt = polarPoint(idx * stepAngle, maxR * ratio, cx, cy);
              return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
            }).join(' ');
            return (
              <polygon
                key={ratio}
                points={pts}
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="1"
              />
            );
          })}

          {/* Axis Spokes */}
          {RADAR_AXES.map((axis, idx) => {
            const outer = polarPoint(idx * stepAngle, maxR, cx, cy);
            const labelPos = polarPoint(idx * stepAngle, maxR + 26, cx, cy);
            const isSelected = axis.id === hoveredId;
            return (
              <g
                key={axis.id}
                onMouseEnter={() => setHoveredId(axis.id)}
                onClick={() => setHoveredId(axis.id)}
                className="cursor-pointer"
              >
                <line
                  x1={cx}
                  y1={cy}
                  x2={outer.x}
                  y2={outer.y}
                  stroke={isSelected ? '#F59E0B' : 'rgba(6, 182, 212, 0.25)'}
                  strokeWidth={isSelected ? '1.5' : '1'}
                />
                <text
                  x={labelPos.x}
                  y={labelPos.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill={isSelected ? '#F59E0B' : '#CBD5E1'}
                  fontSize="10.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {axis.shortLabel}
                </text>
              </g>
            );
          })}

          {/* Animated Radar Polygon */}
          <motion.polygon
            initial={{opacity: 0, scale: 0.4}}
            whileInView={{opacity: 1, scale: 1}}
            viewport={{once: true, amount: 0.3}}
            transition={{duration: 0.75, ease: [0.16, 1, 0.3, 1]}}
            style={{transformOrigin: `${cx}px ${cy}px`}}
            points={polygonPoints}
            fill="rgba(6, 182, 212, 0.22)"
            stroke="#06B6D4"
            strokeWidth="2"
          />

          {/* Interactive Vertex Nodes */}
          {RADAR_AXES.map((axis, idx) => {
            const pt = polarPoint(idx * stepAngle, (axis.score / 100) * maxR, cx, cy);
            const isSelected = axis.id === hoveredId;
            return (
              <circle
                key={axis.id}
                cx={pt.x}
                cy={pt.y}
                r={isSelected ? 5.5 : 4}
                fill={isSelected ? '#F59E0B' : '#06B6D4'}
                stroke="#07090F"
                strokeWidth="1.5"
                className="cursor-pointer"
                onMouseEnter={() => setHoveredId(axis.id)}
                onClick={() => setHoveredId(axis.id)}
              />
            );
          })}
        </svg>
      </div>

      {/* Right Side Axis Inspector */}
      <div className="lg:col-span-6 space-y-5">
        <div>
          <div className="text-xs font-mono text-[#06B6D4]">
            COMPETENCY RADAR · INTERACTIVE SPECTRUM
          </div>
          <h3 className="mt-1.5 text-xl font-semibold text-white">
            Balanced Technical Drafting & Visual Craft
          </h3>
          <p className="mt-2 text-sm text-slate-300 leading-relaxed">
            Hover or click any vertex on the radar to inspect how civil engineering precision
            supports interior modeling and visual presentation.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#07090F]/80 border border-[#06B6D4]/30 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-semibold text-white">{activeAxis.label}</span>
            <span className="font-mono text-sm font-semibold text-[#F59E0B] tabular-nums">
              {activeAxis.score}%
            </span>
          </div>
          <p className="text-xs leading-relaxed text-slate-300">{activeAxis.note}</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {RADAR_AXES.map((axis) => (
            <button
              key={axis.id}
              type="button"
              onClick={() => setHoveredId(axis.id)}
              className={`px-3 py-2 rounded-lg text-left border transition-colors cursor-pointer ${
                hoveredId === axis.id
                  ? 'bg-[#06B6D4]/15 border-[#06B6D4] text-white'
                  : 'bg-white/5 border-white/10 text-slate-300 hover:text-white'
              }`}
            >
              <div className="text-[11px] font-mono text-slate-400 tabular-nums">
                {axis.score}%
              </div>
              <div className="text-xs font-medium truncate">{axis.shortLabel}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
