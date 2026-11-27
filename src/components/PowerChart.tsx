import React from 'react';
import { motion } from 'framer-motion';
import { NATIONS } from '../data/mock';

const PowerChart: React.FC = () => {
  const max = Math.max(...NATIONS.map((n) => n.power));

  return (
    <div className="w-full space-y-5">
      {NATIONS.map((nation, i) => (
        <div key={nation.name} className="group">
          <div className="flex items-end justify-between mb-2 gap-3">
            <div>
              <p className="font-[Cinzel] text-sm sm:text-base text-white tracking-wide">
                {nation.name}
              </p>
              <p className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#B0B0B0]">
                {nation.motto}
              </p>
            </div>
            <span className="font-[Cinzel] text-lg text-[#C9A84C] tabular-nums">
              {nation.power}
            </span>
          </div>
          <div className="h-2 bg-white/5 overflow-hidden">
            <motion.div
              className="h-full origin-left"
              style={{ background: `linear-gradient(90deg, ${nation.color}, #C62828)` }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: nation.power / max }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.1, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default PowerChart;
