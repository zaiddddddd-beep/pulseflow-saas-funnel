import type {
  ExperimentVariant,
  TelemetryEvent,
  TelemetryEventName,
  TelemetryPropertyValue,
} from "./types";

type TelemetryListener = (events: TelemetryEvent[]) => void;

export interface TelemetryLogger {
  track: (
    event: TelemetryEventName,
    variant: ExperimentVariant,
    properties?: Record<string, TelemetryPropertyValue>
  ) => TelemetryEvent;
  getEvents: () => TelemetryEvent[];
  clear: () => void;
  subscribe: (listener: TelemetryListener) => () => void;
}

const MAX_EVENTS = 100;

export function createTelemetryLogger(): TelemetryLogger {
  let events: TelemetryEvent[] = [];
  let sequence = 0;
  const listeners = new Set<TelemetryListener>();

  const notify = (): void => {
    const snapshot = [...events];
    listeners.forEach((listener) => listener(snapshot));
  };

  return {
    track(event, variant, properties = {}) {
      sequence += 1;
      const entry: TelemetryEvent = {
        id: `evt_${Date.now()}_${sequence}`,
        event,
        timestamp: new Date().toISOString(),
        variant,
        properties,
      };
      events = [entry, ...events].slice(0, MAX_EVENTS);
      notify();
      return entry;
    },
    getEvents() {
      return [...events];
    },
    clear() {
      events = [];
      notify();
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}
