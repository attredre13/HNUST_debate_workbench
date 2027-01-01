import type { CSSProperties } from 'react';

interface MotifProps {
  className?: string;
  size?: number;
  style?: CSSProperties;
}

/**
 * 湖南科技大学「T + 人」科技之峰叠影抽象几何标识（inline SVG，零外链）。
 */
export function HnustPeakMark({ size = 24, className, style }: MotifProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {/* 叠影远峰 */}
      <path d="M2 19L10.5 5L14.5 11.5L17 8L22 19H2Z" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.4" />
      {/* 主峰三角形 + T 横梁 */}
      <path d="M5 19L12 6.5L19 19" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" />
      <path d="M7.5 12H16.5" stroke="currentColor" strokeWidth="1.8" />
      {/* 中心柱与人字基座 */}
      <path d="M12 12V15.5M12 15.5L9.2 19M12 15.5L14.8 19" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

/**
 * 文庙大成殿山花脊纹 1px 几何分割线（专用于方案 A《立言书院》报头下沿）。
 */
export function TempleRidgeDivider({ className }: { className?: string }) {
  return (
    <svg
      width="100%"
      height="8"
      viewBox="0 0 1200 8"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M0 7H540L560 2H640L660 7H1200" stroke="var(--wb-border-strong)" strokeWidth="1" />
      <path d="M580 5H620" stroke="var(--wb-accent)" strokeWidth="1.2" />
    </svg>
  );
}

/**
 * 「唯实惟新」校训藏书印章徽记（克制红泥框，无脉冲动画）。
 */
export function MottoSeal({ text = '唯实惟新' }: { text?: string }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: '1px solid var(--wb-accent)',
        color: 'var(--wb-accent)',
        fontFamily: 'var(--wb-font-serif)',
        fontSize: '11px',
        fontWeight: 600,
        letterSpacing: '0.12em',
        lineHeight: 1.2,
        padding: '2px 5px',
        borderRadius: '1px',
        userSelect: 'none',
        whiteSpace: 'nowrap',
      }}
      title="湖南科技大学校训：唯实惟新，至诚致志"
    >
      {text}
    </span>
  );
}
