import { motion } from 'framer-motion';

export default function QuadLogo({ size = 48, className = '' }) {
  const w = size;
  const h = size * 0.7;

  return (
    <motion.div
      className={`inline-flex items-center flex-shrink-0 ${className}`}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', damping: 12, stiffness: 180, delay: 0.1 }}
    >
      <svg
        width={w}
        height={h}
        viewBox="0 0 100 70"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        overflow="visible"
      >
        <defs>
          <radialGradient id="wheelGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FF5C00" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#FF5C00" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FF8A00" />
            <stop offset="100%" stopColor="#FF5C00" />
          </linearGradient>
          <linearGradient id="seatGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#222" />
            <stop offset="100%" stopColor="#111" />
          </linearGradient>
        </defs>

        <motion.g
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <motion.path
            d="M18 38 Q10 38 8 44 L8 48 Q8 50 10 50 L90 50 Q92 50 92 48 L92 44 Q90 38 82 38 Z"
            fill="#1a1a1a"
            stroke="#FF5C00"
            strokeWidth="1"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' }}
            style={{ transformOrigin: '50px 44px' }}
          />

          <motion.path
            d="M22 38 Q26 24 38 20 L62 20 Q74 24 78 38 Z"
            fill="url(#bodyGrad)"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
          />

          <motion.path
            d="M14 38 L22 38 Q26 24 38 20 L62 20 Q74 24 78 38 L86 38 Q84 34 80 32 L74 28 L68 24 L62 20 L38 20 L32 24 L26 28 L20 32 Q16 34 14 38 Z"
            fill="#FF5C00"
            opacity="0.3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.25 }}
            transition={{ delay: 0.5 }}
          />

          <motion.rect
            x="38" y="12" width="24" height="10" rx="3"
            fill="url(#seatGrad)"
            stroke="#FF5C00"
            strokeWidth="0.8"
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: 1, scaleY: 1 }}
            transition={{ duration: 0.4, delay: 0.6 }}
            style={{ transformOrigin: '50px 17px' }}
          />

          <motion.rect
            x="42" y="13" width="16" height="5" rx="2"
            fill="#0a0a0a"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.75 }}
          />

          <motion.path
            d="M38 20 L34 38"
            stroke="#FFB800"
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.85, duration: 0.3 }}
          />
          <motion.path
            d="M62 20 L66 38"
            stroke="#FFB800"
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.9, duration: 0.3 }}
          />

          <motion.rect
            x="8" y="38" width="10" height="8" rx="1.5"
            fill="#FF5C00"
            initial={{ opacity: 0, x: -5 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
          />
          <motion.rect
            x="82" y="38" width="10" height="8" rx="1.5"
            fill="#FF5C00"
            initial={{ opacity: 0, x: 5 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
          />

          <motion.circle
            cx="26" cy="55" r="11"
            fill="#141414"
            stroke="#FF5C00"
            strokeWidth="2.5"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', damping: 10, stiffness: 280, delay: 0.5 }}
          />
          <motion.circle
            cx="26" cy="55" r="5"
            fill="#FF5C00"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', damping: 12, stiffness: 300, delay: 0.65 }}
          />
          <motion.circle
            cx="26" cy="55" r="2"
            fill="#FFB800"
            animate={{ rotate: 360 }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '26px 55px' }}
          />

          <motion.circle
            cx="74" cy="55" r="11"
            fill="#141414"
            stroke="#FF5C00"
            strokeWidth="2.5"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', damping: 10, stiffness: 280, delay: 0.55 }}
          />
          <motion.circle
            cx="74" cy="55" r="5"
            fill="#FF5C00"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', damping: 12, stiffness: 300, delay: 0.7 }}
          />
          <motion.circle
            cx="74" cy="55" r="2"
            fill="#FFB800"
            animate={{ rotate: -360 }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '74px 55px' }}
          />

          <motion.circle
            cx="26" cy="55" r="18"
            fill="url(#wheelGlow)"
            animate={{ opacity: [0.3, 0.6, 0.3], scale: [0.9, 1.1, 0.9] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.circle
            cx="74" cy="55" r="18"
            fill="url(#wheelGlow)"
            animate={{ opacity: [0.3, 0.6, 0.3], scale: [0.9, 1.1, 0.9] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
          />
        </motion.g>

        <motion.g
          initial={{ opacity: 0, x: -6 }}
          animate={{ opacity: [0, 0.8, 0], x: [-6, -20] }}
          transition={{ duration: 0.9, repeat: Infinity, repeatDelay: 2.5, delay: 1.5 }}
        >
          <line x1="10" y1="41" x2="2" y2="41" stroke="#FF5C00" strokeWidth="2" strokeLinecap="round" />
          <line x1="11" y1="45" x2="1" y2="45" stroke="#FF8A00" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="10" y1="49" x2="3" y2="49" stroke="#FF5C00" strokeWidth="1.5" strokeLinecap="round" />
        </motion.g>
      </svg>
    </motion.div>
  );
}
