import React from 'react';
import { AuditEntry, NotifyFn } from '../types';
import { Activity, Settings } from 'lucide-react';

export interface SystemFlags {
  registrationOpen: boolean;
  teamAutoLock: boolean;
  aiCopilotEnabled: boolean;
  allowGradeEdits: boolean;
  maintenanceMode: boolean;
}

interface SystemTabProps {
  sysFlags: SystemFlags;
  setSysFlags: React.Dispatch<React.SetStateAction<SystemFlags>>;
  auditLog: AuditEntry[];
  notify: NotifyFn;
}

export const SystemTab: React.FC<SystemTabProps> = ({
  sysFlags,
  setSysFlags,
  auditLog,
  notify,
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-2xs">
        <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
          <Settings className="w-4 h-4 text-slate-700" />
          <span>Platform Feature & Override Switches</span>
        </h2>
        <div className="divide-y divide-slate-100 text-xs">
          {(
            [
              { key: 'registrationOpen', label: 'Course Registration Open', desc: 'Allow students to add/drop courses in SIS' },
              { key: 'teamAutoLock', label: 'Auto-Lock Course Teams', desc: 'Lock team membership after assignment deadlines' },
              { key: 'aiCopilotEnabled', label: 'AI Study Co-Pilot Enabled', desc: 'Enable multimodal AI Co-Pilot across Student Hub' },
              { key: 'allowGradeEdits', label: 'Allow Faculty Grade Edits', desc: 'Permit Professors/TAs to modify published grades' },
              { key: 'maintenanceMode', label: 'Maintenance Mode', desc: 'Restrict student/faculty logins during IT upgrades' },
            ] as const
          ).map((item) => {
            const enabled = sysFlags[item.key];
            return (
              <div key={item.key} className="py-3 flex items-center justify-between gap-3">
                <div>
                  <p className="font-bold text-slate-900">{item.label}</p>
                  <p className="text-[11px] text-slate-500">{item.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const next = !enabled;
                    setSysFlags((prev) => ({ ...prev, [item.key]: next }));
                    notify(`${item.label}: ${next ? 'ON' : 'OFF'}`, `Toggled "${item.label}" ${next ? 'ON' : 'OFF'}`);
                  }}
                  className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer shrink-0 ${
                    enabled ? 'bg-emerald-600' : 'bg-slate-300'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                      enabled ? 'translate-x-5 rtl:-translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-2xs">
        <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
          <Activity className="w-4 h-4 text-emerald-600" />
          <span>Live Audit Log</span>
        </h2>
        <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
          {auditLog.map((entry) => (
            <div key={entry.id} className="py-2.5 text-xs flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-slate-800">{entry.action}</p>
                <p className="text-[11px] text-slate-400">{entry.actor}</p>
              </div>
              <span className="text-[10px] font-mono text-slate-400 shrink-0">{entry.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

