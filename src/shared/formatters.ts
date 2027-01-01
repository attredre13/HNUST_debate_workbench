/**
 * 通用格式化与阅读时长工具函数（零 React/DOM 依赖，双运行时兼容）。
 */

/** 按两位小数格式化人民币金额，避免浮点显示误差 */
export function formatCny(amountFenOrYuan: number, isFen = false): string {
  const yuan = isFen ? amountFenOrYuan / 100 : amountFenOrYuan;
  const fixed = yuan.toFixed(2);
  const parts = fixed.split('.');
  const intPart = (parts[0] ?? '0').replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `¥${intPart}.${parts[1] ?? '00'}`;
}

/** 估算辩论稿口播时长（默认语速 280 字/分钟，常见辩场 260–320 字/分钟） */
export function estimateSpeechMinutes(text: string, charsPerMinute = 280): {
  chars: number;
  minutesText: string;
} {
  const cleaned = text.replace(/\s+/g, '');
  const chars = cleaned.length;
  const totalSeconds = Math.round((chars / charsPerMinute) * 60);
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return {
    chars,
    minutesText: `${mins}分${secs.toString().padStart(2, '0')}秒`,
  };
}

/** 计算中文文本的简单字符 Jaccard 相似度（用于辩题查重） */
export function computeTextSimilarity(a: string, b: string): number {
  const norm = (s: string) =>
    s.replace(/[，。？！、：“”‘’（）()《》〈〉\s]/g, '').toLowerCase();
  const na = norm(a);
  const nb = norm(b);
  if (!na || !nb) return 0;
  if (na === nb) return 1;

  const bigrams = (s: string): Set<string> => {
    const out = new Set<string>();
    if (s.length < 2) {
      out.add(s);
      return out;
    }
    for (let i = 0; i < s.length - 1; i += 1) {
      out.add(s.slice(i, i + 2));
    }
    return out;
  };

  const sa = bigrams(na);
  const sb = bigrams(nb);
  let intersect = 0;
  for (const token of sa) {
    if (sb.has(token)) intersect += 1;
  }
  const union = sa.size + sb.size - intersect;
  return union === 0 ? 0 : Number((intersect / union).toFixed(4));
}

export function formatShortDate(isoDate: string): string {
  return isoDate.slice(0, 10);
}
