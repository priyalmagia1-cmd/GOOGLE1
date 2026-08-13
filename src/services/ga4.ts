import { GA4Event } from '../types';

type Listener = (event: GA4Event) => void;

class GA4Tracker {
  private listeners: Listener[] = [];
  private eventHistory: GA4Event[] = [];

  public track(eventName: GA4Event['eventName'], params: Record<string, any> = {}) {
    // Standard GTM / GA4 datalayer push simulation
    const event: GA4Event = {
      id: Math.random().toString(36).substring(2, 9),
      eventName,
      timestamp: new Date().toLocaleTimeString(),
      params: {
        ...params,
        utm_campaign: params.utm_campaign || 'google_gear_drop',
        utm_source: params.utm_source || 'google_store',
        utm_medium: params.utm_medium || 'web',
      },
    };

    // Push to window.dataLayer if available
    if (typeof window !== 'undefined') {
      (window as any).dataLayer = (window as any).dataLayer || [];
      (window as any).dataLayer.push({
        event: eventName,
        ecommerce: params,
      });
      console.log(`[GA4 Event Logged] ${eventName}:`, params);
    }

    this.eventHistory.unshift(event);
    if (this.eventHistory.length > 50) {
      this.eventHistory.pop();
    }

    this.listeners.forEach((listener) => listener(event));
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  public getHistory(): GA4Event[] {
    return [...this.eventHistory];
  }

  public clearHistory() {
    this.eventHistory = [];
  }
}

export const ga4 = new GA4Tracker();
