import React, { useState } from 'react';
import { X, Bell, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ga4 } from '../services/ga4';

export const DropAlertModal: React.FC = () => {
  const { isDropAlertOpen, setIsDropAlertOpen, showToast } = useStore();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [preferences, setPreferences] = useState({
    apparel: true,
    tech: true,
    limited: true,
  });

  if (!isDropAlertOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    ga4.track('campaign_cta_click', {
      cta_text: 'GET DROP ALERTS',
      subscriber_email: email,
      utm_campaign: 'google_gear_drop',
      utm_source: 'drop_countdown_banner',
      preferences,
    });

    setSubmitted(true);
    showToast('Subscribed to Google Gear Drop notifications!');
  };

  const handleClose = () => {
    setIsDropAlertOpen(false);
    setSubmitted(false);
    setEmail('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative border border-gray-100">
        
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-700 bg-gray-100 rounded-full"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="w-12 h-12 bg-blue-50 text-[#1A73E8] rounded-2xl flex items-center justify-center mb-4">
              <Bell className="w-6 h-6" />
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-1">Get Google Gear Drop Alerts</h3>
            <p className="text-xs text-gray-600 mb-6 leading-relaxed">
              Never miss a limited edition drop. Be the first to get early access links and exclusive release codes directly in your inbox.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5">
                  Your Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="alex.developer@google.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A73E8]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2">
                  Drop Category Alerts
                </label>
                <div className="space-y-2 text-xs">
                  <label className="flex items-center gap-2 text-gray-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={preferences.apparel}
                      onChange={(e) => setPreferences({ ...preferences, apparel: e.target.checked })}
                      className="rounded text-[#1A73E8]"
                    />
                    <span>Limited Apparel & Hoodies</span>
                  </label>
                  <label className="flex items-center gap-2 text-gray-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={preferences.tech}
                      onChange={(e) => setPreferences({ ...preferences, tech: e.target.checked })}
                      className="rounded text-[#1A73E8]"
                    />
                    <span>Tech Accessories & Everyday Carry</span>
                  </label>
                  <label className="flex items-center gap-2 text-gray-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={preferences.limited}
                      onChange={(e) => setPreferences({ ...preferences, limited: e.target.checked })}
                      className="rounded text-[#1A73E8]"
                    />
                    <span>Collector Pins & Special Edition Bundles</span>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#1A73E8] hover:bg-[#1557b0] text-white font-bold py-3.5 px-4 rounded-xl shadow-md transition-all text-sm tracking-wide mt-2"
              >
                NOTIFY ME ON NEXT DROP
              </button>
            </form>

            <p className="text-[10px] text-gray-400 text-center mt-4">
              Campaign code: <span className="font-mono text-gray-500">utm_campaign=google_gear_drop</span>
            </p>
          </div>
        ) : (
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-emerald-50 text-[#34A853] rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">You're on the list!</h3>
            <p className="text-xs text-gray-600 mb-6">
              We will send drop notifications for <strong className="text-gray-900">{email}</strong> before public announcements.
            </p>
            <button
              onClick={handleClose}
              className="bg-[#202124] text-white font-bold text-xs py-3 px-6 rounded-xl hover:bg-[#1A73E8] transition-colors"
            >
              DONE
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
