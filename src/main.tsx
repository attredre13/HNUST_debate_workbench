import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './shared/tokens.css';
import { HnustPeakMark, MottoSeal } from './shared/hnust-motifs';

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <main style={{ maxWidth: 720, margin: '64px auto', padding: '0 24px' }}>
        <div className="wb-card" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <HnustPeakMark size={28} style={{ color: 'var(--wb-brand-primary)' }} />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <h1 style={{ margin: 0, fontSize: 18 }}>HNUST 辩论工作台 · 初始化底座就绪</h1>
              <MottoSeal />
            </div>
            <p style={{ margin: '4px 0 0', color: 'var(--wb-ink-secondary)' }}>
              M1 环境与共享设计令牌已就绪；将在 M3–M4 挂载五大模块与三套方案 Demo。
            </p>
          </div>
        </div>
      </main>
    </StrictMode>,
  );
}
