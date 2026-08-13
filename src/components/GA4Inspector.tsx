import React, { useState, useEffect } from 'react';
import { Activity, X, Trash2, Code, ChevronRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ga4 } from '../services/ga4';
import { GA4Event } from '../types';

export const GA4Inspector: React.FC = () => {
  const { isGA4Open, setIsGA4Open } = useStore();
  const [events, setEvents] = useState<GA4Event[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<GA4Event | null>(null);

  useEffect(() => {
    setEvents(ga4.getHistory());

    const unsubscribe = ga4.subscribe((newEvent) => {
      setEvents(ga4.getHistory());
      if (!selectedEvent) {
        setSelectedEvent(newEvent);
      }
    });

    return () => unsubscribe();
  }, [selectedEvent]);

  if (!isGA4Open) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 w-full max-w-lg bg-[#202124] text-white rounded-3xl shadow-2xl border border-gray-700 overflow-hidden text-xs animate-slideUp">
      {/* Header */}
      <div className="bg-[#3C4043] px-4 py-3 flex items-center justify-between border-b border-gray-700">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span className="font-bold tracking-wide">GA4 Realtime Event Inspector</span>
          <span className="bg-emerald-900/80 text-emerald-300 px-2 py-0.5 rounded-full text-[10px] font-mono">
            {events.length} captured
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => {
              ga4.clearHistory();
              setEvents([]);
              setSelectedEvent(null);
            }}
            className="p-1 text-gray-400 hover:text-red-400"
            title="Clear Event Log"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setIsGA4Open(false)}
            className="p-1 text-gray-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Body */}
      <div className="flex h-64">
        {/* Event List */}
        <div className="w-1/2 border-r border-gray-700 overflow-y-auto divide-y divide-gray-800">
          {events.length === 0 ? (
            <div className="p-4 text-gray-400 text-center">
              No events recorded yet. Perform actions like adding to cart, searching, or clicking campaign CTAs.
            </div>
          ) : (
            events.map((evt) => (
              <button
                key={evt.id}
                onClick={() => setSelectedEvent(evt)}
                className={`w-full text-left p-2.5 transition-colors flex items-center justify-between ${
                  selectedEvent?.id === evt.id ? 'bg-[#1A73E8] text-white font-bold' : 'hover:bg-zinc-800 text-gray-300'
                }`}
              >
                <div>
                  <p className="font-mono text-[11px] leading-tight">{evt.eventName}</p>
                  <p className="text-[9px] opacity-70 mt-0.5">{evt.timestamp}</p>
                </div>
                <ChevronRight className="w-3 h-3 opacity-60" />
              </button>
            ))
          )}
        </div>

        {/* Selected Event Payload */}
        <div className="w-1/2 p-3 bg-zinc-950 overflow-y-auto font-mono text-[10px]">
          {selectedEvent ? (
            <div>
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-zinc-800">
                <span className="text-emerald-400 font-bold">{selectedEvent.eventName}</span>
                <Code className="w-3.5 h-3.5 text-gray-500" />
              </div>
              <pre className="text-gray-300 whitespace-pre-wrap break-all">
                {JSON.stringify(selectedEvent.params, null, 2)}
              </pre>
            </div>
          ) : (
            <div className="text-gray-500 text-center pt-8">Select an event to view dataLayer payload parameters.</div>
          )}
        </div>
      </div>

      <div className="bg-[#202124] px-3 py-1.5 text-[9px] text-gray-400 border-t border-gray-800 flex justify-between">
        <span>GTM Container: GTM-GOOGLE-GEAR-2026</span>
        <span>Campaign: google_gear_drop</span>
      </div>
    </div>
  );
};
