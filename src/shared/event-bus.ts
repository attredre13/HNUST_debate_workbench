/**
 * 类型安全的轻量跨模块事件总线（L0 shared）。
 * 用于解耦同级 L3 模块间通信（例如 AI 助手点击引用跳转到知识库条目）。
 */

export interface WorkbenchEventMap {
  'citation:open': { docId: string; title: string; kind: 'paper' | 'brief' | 'script' | 'motion' };
  'dataset:mutated': { source: string; summary: string };
  'toast:show': { message: string; level: 'info' | 'ok' | 'warn' | 'err' };
  'command-palette:open': Record<string, never>;
  'ai-drawer:toggle': { open?: boolean };
}

type Listener<K extends keyof WorkbenchEventMap> = (payload: WorkbenchEventMap[K]) => void;

class TypedEventBus {
  private listeners = new Map<keyof WorkbenchEventMap, Set<Listener<never>>>();

  on<K extends keyof WorkbenchEventMap>(event: K, handler: Listener<K>): () => void {
    let set = this.listeners.get(event);
    if (!set) {
      set = new Set();
      this.listeners.set(event, set);
    }
    set.add(handler as Listener<never>);
    return () => {
      set?.delete(handler as Listener<never>);
    };
  }

  emit<K extends keyof WorkbenchEventMap>(event: K, payload: WorkbenchEventMap[K]): void {
    const set = this.listeners.get(event);
    if (!set) return;
    for (const handler of set) {
      (handler as Listener<K>)(payload);
    }
  }
}

export const eventBus = new TypedEventBus();
