import type {ProjectTypeKey} from '../data/portfolioData';

interface BlueprintSchematicsProps {
  type: ProjectTypeKey;
  sheetRef: string;
}

export function BlueprintSchematics({type, sheetRef}: BlueprintSchematicsProps) {
  return (
    <div className="relative w-full h-full min-h-[320px] bg-[#0E172A] text-slate-100 rounded-xl overflow-hidden border border-slate-800 flex flex-col justify-between p-5 font-mono">
      {/* Subtle Architectural Grid Background */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #38bdf8 1px, transparent 1px), linear-gradient(to bottom, #38bdf8 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Top Drawing Sheet Metadata */}
      <div className="relative z-10 flex items-center justify-between text-[11px] tracking-wider text-sky-300/90 border-b border-sky-400/20 pb-3">
        <span>{sheetRef}</span>
        <span className="tabular-nums">UNIT: MM · ANKIT SUTHAR CAD</span>
      </div>

      {/* Vector Drawing Viewport */}
      <div className="relative z-10 flex-1 flex items-center justify-center py-4">
        {type === 'residential' && (
          <svg
            viewBox="0 0 640 340"
            className="w-full h-full max-h-[300px]"
            role="img"
            aria-label="2D AutoCAD floorplan schematic for Residential Interior & Exterior Architecture"
          >
            {/* Outer Structural Wall */}
            <rect
              x="40"
              y="35"
              width="560"
              height="260"
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="3"
            />
            {/* Structural Columns */}
            {[
              [36, 31],
              [230, 31],
              [420, 31],
              [594, 31],
              [36, 289],
              [230, 289],
              [420, 289],
              [594, 289],
            ].map(([cx, cy], idx) => (
              <rect
                key={idx}
                x={cx}
                y={cy}
                width="10"
                height="10"
                fill="#38BDF8"
              />
            ))}

            {/* Living / Dining Fluted Glass Partition */}
            <line
              x1="280"
              y1="35"
              x2="280"
              y2="190"
              stroke="#38BDF8"
              strokeWidth="2"
              strokeDasharray="6 4"
            />
            {/* Bedroom Partitions */}
            <line x1="420" y1="35" x2="420" y2="295" stroke="#94A3B8" strokeWidth="2" />
            <line x1="420" y1="165" x2="600" y2="165" stroke="#94A3B8" strokeWidth="2" />

            {/* Built-in Walnut Wall Unit */}
            <rect
              x="48"
              y="268"
              width="220"
              height="20"
              fill="rgba(56,189,248,0.12)"
              stroke="#38BDF8"
              strokeWidth="1.5"
            />
            {/* L-Shape Sofa */}
            <path
              d="M 85 95 H 210 V 140 H 125 V 195 H 85 Z"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="1.5"
            />
            {/* Dining Table */}
            <rect
              x="315"
              y="95"
              width="75"
              height="120"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="1.5"
            />

            {/* Circulation Arrow */}
            <line
              x1="60"
              y1="230"
              x2="400"
              y2="230"
              stroke="#38BDF8"
              strokeWidth="1.25"
              strokeDasharray="4 4"
            />
            <polygon points="400,226 408,230 400,234" fill="#38BDF8" />

            {/* Dimension Lines */}
            <line x1="40" y1="18" x2="600" y2="18" stroke="#64748B" strokeWidth="1" />
            <text x="320" y="13" textAnchor="middle" fill="#94A3B8" fontSize="11">
              12,400 mm OVERALL SPAN
            </text>
            <text x="150" y="75" textAnchor="middle" fill="#E2E8F0" fontSize="11">
              LIVING ZONE
            </text>
            <text x="352" y="75" textAnchor="middle" fill="#E2E8F0" fontSize="11">
              DINING
            </text>
            <text x="510" y="105" textAnchor="middle" fill="#E2E8F0" fontSize="11">
              MASTER SUITE
            </text>
            <text x="510" y="235" textAnchor="middle" fill="#E2E8F0" fontSize="11">
              STUDY / BED 02
            </text>
            <text x="230" y="246" textAnchor="middle" fill="#38BDF8" fontSize="10">
              1,050 mm CLEAR PASSAGE
            </text>
          </svg>
        )}

        {type === 'commercial' && (
          <svg
            viewBox="0 0 640 340"
            className="w-full h-full max-h-[300px]"
            role="img"
            aria-label="2D AutoCAD zoning plan for Kala Brew and Studio Hub commercial cafe"
          >
            <rect
              x="40"
              y="35"
              width="560"
              height="260"
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="3"
            />
            {/* Zone Dividers */}
            <line
              x1="230"
              y1="35"
              x2="230"
              y2="295"
              stroke="#38BDF8"
              strokeWidth="1.5"
              strokeDasharray="6 4"
            />
            <line
              x1="415"
              y1="35"
              x2="415"
              y2="295"
              stroke="#38BDF8"
              strokeWidth="1.5"
              strokeDasharray="6 4"
            />
            {/* Terrazzo L-Counter */}
            <path
              d="M 70 70 H 190 V 195 H 150 V 110 H 70 Z"
              fill="rgba(56,189,248,0.14)"
              stroke="#38BDF8"
              strokeWidth="1.75"
            />
            {/* Communal Tables */}
            <rect x="270" y="75" width="110" height="45" fill="none" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="270" y="160" width="110" height="45" fill="none" stroke="#CBD5E1" strokeWidth="1.5" />
            {/* Acoustic Focus Booths */}
            {[65, 135, 205].map((by, i) => (
              <rect
                key={i}
                x="450"
                y={by}
                width="125"
                height="52"
                fill="rgba(56,189,248,0.08)"
                stroke="#E2E8F0"
                strokeWidth="1.5"
              />
            ))}
            {/* Acoustic Ceiling Baffle Grid Indicator */}
            {[255, 285, 315, 345, 375].map((bx, i) => (
              <line
                key={i}
                x1={bx}
                y1="235"
                x2={bx}
                y2="275"
                stroke="#38BDF8"
                strokeWidth="1.25"
                opacity="0.7"
              />
            ))}
            <text x="135" y="255" textAnchor="middle" fill="#E2E8F0" fontSize="11">
              ZONE A · ESPRESSO BAR
            </text>
            <text x="322" y="228" textAnchor="middle" fill="#E2E8F0" fontSize="11">
              ZONE B · COMMUNAL
            </text>
            <text x="512" y="282" textAnchor="middle" fill="#38BDF8" fontSize="11">
              ZONE C · FOCUS BOOTHS
            </text>
            <text x="320" y="18" textAnchor="middle" fill="#94A3B8" fontSize="11">
              ACOUSTIC GRADIENT · 2,100 SQ.FT SHELL
            </text>
          </svg>
        )}

        {type === 'infrastructure' && (
          <svg
            viewBox="0 0 640 340"
            className="w-full h-full max-h-[300px]"
            role="img"
            aria-label="Structural elevation drawing for Sabarmati Timber-Truss Footbridge"
          >
            {/* Water Datum Line */}
            <line x1="30" y1="270" x2="610" y2="270" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="8 4" />
            {/* Pier Columns */}
            <rect x="105" y="165" width="22" height="105" fill="rgba(56,189,248,0.18)" stroke="#E2E8F0" strokeWidth="2" />
            <rect x="513" y="165" width="22" height="105" fill="rgba(56,189,248,0.18)" stroke="#E2E8F0" strokeWidth="2" />

            {/* Lower Bridge Deck */}
            <line x1="40" y1="165" x2="600" y2="165" stroke="#E2E8F0" strokeWidth="3.5" />
            {/* Upper Timber Soffit Canopy */}
            <line x1="90" y1="80" x2="550" y2="80" stroke="#38BDF8" strokeWidth="3" />

            {/* Warren Steel Truss Diagonals */}
            <polyline
              points="115,165 170,80 225,165 280,80 335,165 390,80 445,165 500,80 525,165"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="2"
            />
            {/* Promenade Approach Ramps */}
            <line x1="40" y1="220" x2="105" y2="165" stroke="#94A3B8" strokeWidth="2" />
            <line x1="535" y1="165" x2="600" y2="220" stroke="#94A3B8" strokeWidth="2" />

            {/* Dimension Callouts */}
            <line x1="116" y1="45" x2="524" y2="45" stroke="#64748B" strokeWidth="1" />
            <text x="320" y="38" textAnchor="middle" fill="#38BDF8" fontSize="11">
              42,000 mm CLEAR STRUCTURAL SPAN
            </text>
            <text x="320" y="195" textAnchor="middle" fill="#E2E8F0" fontSize="11">
              4.5 m TIMBER DECK & GLASS BALUSTRADE
            </text>
            <text x="320" y="290" textAnchor="middle" fill="#94A3B8" fontSize="10">
              RIVERFRONT PROMENADE · 1:12 BARRIER-FREE ACCESS
            </text>
          </svg>
        )}
      </div>

      {/* Bottom Scale Bar */}
      <div className="relative z-10 flex items-center justify-between text-[11px] text-slate-400 border-t border-sky-400/20 pt-3">
        <span>PROJECTION: ORTHOGRAPHIC 2D</span>
        <span className="tabular-nums">0m —— 2m —— 5m</span>
      </div>
    </div>
  );
}
