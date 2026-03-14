import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const tabs = [
  { id: 'discovery', label: 'Device Discovery' },
  { id: 'pairing', label: 'Pairing' },
  { id: 'transfers', label: 'Transfers' },
  { id: 'received', label: 'Received Files' }
];

const SidebarContent = ({ activeTab, onChange }) => (
  <div className="flex h-full flex-col">
    <div className="mb-10 flex items-center gap-3">
      <div className="h-10 w-10 overflow-hidden rounded-2xl border border-neon-500/40 bg-white/5 shadow-glow">
        <img
          src="https://imagedelivery.net/c2SKP8Bk0ZKw6UDgeeIlbw/45d44a8d-cdb2-4988-886b-5e93fe854b00/public"
          alt="Stranger Things"
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
      <div>
        <div className="text-sm uppercase tracking-[0.2em] text-slate-300">Hawkins Link</div>
        <div className="text-xs text-slate-500">Peer-to-Peer Delivery</div>
      </div>
    </div>
    <div className="space-y-4 text-xs uppercase tracking-[0.2em] text-slate-400">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onChange?.(tab.id)}
          className={`w-full rounded-2xl border px-4 py-3 text-left transition ${
            activeTab === tab.id
              ? 'border-neon-500/30 bg-white/5 text-neon-200'
              : 'border-white/10 bg-white/5 text-slate-400'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  </div>
);

const Sidebar = ({ activeTab, onChange, isOpen, onClose }) => (
  <>
    <aside className="hidden w-64 flex-shrink-0 border-r border-white/10 bg-cyber-900/95 p-6 md:block">
      <SidebarContent activeTab={activeTab} onChange={onChange} />
    </aside>

    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />
      )}
    </AnimatePresence>

    <AnimatePresence>
      {isOpen && (
        <motion.aside
          className="fixed left-0 top-0 z-50 h-full w-72 border-r border-white/10 bg-cyber-900/95 p-6 md:hidden"
          initial={{ x: '-100%' }}
          animate={{ x: 0 }}
          exit={{ x: '-100%' }}
          transition={{ type: 'spring', stiffness: 220, damping: 28 }}
        >
          <div className="mb-6 flex items-center justify-between">
            <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Navigation</div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-widest text-slate-200"
            >
              Close
            </button>
          </div>
          <SidebarContent
            activeTab={activeTab}
            onChange={(tab) => {
              onChange?.(tab);
              onClose?.();
            }}
          />
        </motion.aside>
      )}
    </AnimatePresence>
  </>
);

export default Sidebar;
