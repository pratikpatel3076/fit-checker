import { ApiLogItem, PrivacyLedger } from '../types';

class LoggingService {
  private logs: ApiLogItem[] = [
    {
      id: 'log-init-01',
      timestamp: new Date(Date.now() - 1000 * 60 * 12).toLocaleTimeString(),
      endpoint: '/api/v1/fit-estimation/bayesian-prior',
      method: 'POST',
      payloadSummary: 'Category: dresses, Fabric: fab_silk_satin (2% stretch)',
      latencyMs: 142,
      modelType: 'SLM (Small Language Model)',
      status: 200,
      tokensUsed: 42
    },
    {
      id: 'log-init-02',
      timestamp: new Date(Date.now() - 1000 * 60 * 10).toLocaleTimeString(),
      endpoint: '/api/v1/explainability/generate-rationale',
      method: 'POST',
      payloadSummary: 'SKU: AUR-SLK-MD-01, Sizes: [XS, S, M, L, XL, XXL]',
      latencyMs: 380,
      modelType: 'LLM (Large Reasoning Model)',
      status: 200,
      tokensUsed: 284
    },
    {
      id: 'log-init-03',
      timestamp: new Date(Date.now() - 1000 * 60 * 8).toLocaleTimeString(),
      endpoint: '/api/v1/cv/extract-landmarks',
      method: 'POST',
      payloadSummary: 'Image hash: 0x8f2d... (landmarks: 18 keypoints, 0 raw images saved)',
      latencyMs: 210,
      modelType: 'Deterministic CV',
      status: 200
    },
    {
      id: 'log-init-04',
      timestamp: new Date(Date.now() - 1000 * 60 * 4).toLocaleTimeString(),
      endpoint: '/api/v1/fit-assistant/recommend',
      method: 'POST',
      payloadSummary: 'Shopper: H=165cm, W=58kg, Pref=regular, Category=dresses',
      latencyMs: 84,
      modelType: 'SLM (Small Language Model)',
      status: 200,
      tokensUsed: 18
    }
  ];

  private privacyLedger: PrivacyLedger = {
    rawImagesStored: 0,
    embeddingsProcessed: 14820,
    recordsAnonymized: 3410,
    gdprCompliant: true,
    lastAudited: 'Live Session (Edge Ephemeral)'
  };

  private listeners: Array<(logs: ApiLogItem[], ledger: PrivacyLedger) => void> = [];

  public logCall(item: Omit<ApiLogItem, 'id' | 'timestamp'>): ApiLogItem {
    const newLog: ApiLogItem = {
      ...item,
      id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      timestamp: new Date().toLocaleTimeString()
    };

    this.logs = [newLog, ...this.logs].slice(0, 50);

    // Update privacy ledger stats
    if (item.endpoint.includes('/cv/')) {
      this.privacyLedger.embeddingsProcessed += 1;
    }
    if (item.endpoint.includes('/fit-assistant') || item.endpoint.includes('/fit-estimation')) {
      this.privacyLedger.recordsAnonymized += 1;
    }

    this.notify();
    return newLog;
  }

  public getLogs(): ApiLogItem[] {
    return [...this.logs];
  }

  public getPrivacyLedger(): PrivacyLedger {
    return { ...this.privacyLedger };
  }

  public subscribe(fn: (logs: ApiLogItem[], ledger: PrivacyLedger) => void): () => void {
    this.listeners.push(fn);
    fn(this.logs, this.privacyLedger);
    return () => {
      this.listeners = this.listeners.filter(l => l !== fn);
    };
  }

  private notify() {
    this.listeners.forEach(fn => fn(this.logs, this.privacyLedger));
  }
}

export const loggingService = new LoggingService();
