import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';

type Terrain = 'plaine' | 'montagne' | 'foret' | 'mer' | 'cote' | 'brouillard';

const TERRAIN_COLORS: Record<Terrain, string> = {
  plaine: '#3d5c3a',
  montagne: '#6b6b6b',
  foret: '#1e3d28',
  mer: '#0a3a5c',
  cote: '#2a6a7a',
  brouillard: '#1a1a1e',
};

function hexPoints(cx: number, cy: number, size: number) {
  const pts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 180) * (60 * i - 30);
    pts.push(`${cx + size * Math.cos(angle)},${cy + size * Math.sin(angle)}`);
  }
  return pts.join(' ');
}

function buildGrid(cols: number, rows: number, size: number) {
  const w = size * Math.sqrt(3);
  const h = size * 1.5;
  const cells: {
    id: string;
    x: number;
    y: number;
    terrain: Terrain;
    revealed: boolean;
  }[] = [];

  const seed = [
    'mer', 'mer', 'cote', 'plaine', 'foret', 'plaine', 'montagne',
    'mer', 'cote', 'plaine', 'foret', 'foret', 'montagne', 'montagne',
    'cote', 'plaine', 'plaine', 'foret', 'plaine', 'montagne', 'plaine',
    'mer', 'mer', 'cote', 'plaine', 'plaine', 'foret', 'plaine',
  ] as Terrain[];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * w + (r % 2 === 1 ? w / 2 : 0) + size;
      const y = r * h + size;
      const idx = (r * cols + c) % seed.length;
      const dist = Math.hypot(c - cols / 2.2, r - rows / 2.5);
      const revealed = dist < 3.2;
      cells.push({
        id: `${c}-${r}`,
        x,
        y,
        terrain: revealed ? seed[idx] : 'brouillard',
        revealed,
      });
    }
  }
  return { cells, width: cols * w + size * 2, height: rows * h + size * 2 };
}

interface HexCanvasProps {
  interactive?: boolean;
  className?: string;
}

const HexCanvas: React.FC<HexCanvasProps> = ({ interactive = true, className = '' }) => {
  const size = 22;
  const { cells, width, height } = useMemo(() => buildGrid(11, 8, size), []);
  const [hover, setHover] = useState<string | null>(null);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="hexGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C62828" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#0D47A1" stopOpacity="0.3" />
          </linearGradient>
          <filter id="softGlow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {cells.map((cell, i) => {
          const isOpen = cell.revealed || revealed[cell.id];
          const terrain = isOpen
            ? cell.terrain === 'brouillard'
              ? 'plaine'
              : cell.terrain
            : 'brouillard';
          const isHover = hover === cell.id;
          return (
            <motion.polygon
              key={cell.id}
              points={hexPoints(cell.x, cell.y, size - 1.2)}
              fill={isHover && isOpen ? '#C62828' : TERRAIN_COLORS[terrain]}
              stroke={isHover ? '#C9A84C' : isOpen ? '#ffffff22' : '#ffffff08'}
              strokeWidth={isHover ? 1.6 : 0.8}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.012, duration: 0.4 }}
              style={{
                cursor: interactive ? 'pointer' : 'default',
                transformOrigin: `${cell.x}px ${cell.y}px`,
                filter: isHover ? 'url(#softGlow)' : undefined,
              }}
              onMouseEnter={() => interactive && setHover(cell.id)}
              onMouseLeave={() => setHover(null)}
              onClick={() => {
                if (!interactive || isOpen) return;
                setRevealed((prev) => ({ ...prev, [cell.id]: true }));
              }}
            />
          );
        })}
      </svg>
      {interactive && (
        <p className="absolute bottom-3 left-3 right-3 text-[10px] sm:text-xs tracking-widest uppercase text-[#B0B0B0]/opacity-80">
          Survolez · Cliquez pour lever le brouillard
        </p>
      )}
    </div>
  );
};

export default HexCanvas;
