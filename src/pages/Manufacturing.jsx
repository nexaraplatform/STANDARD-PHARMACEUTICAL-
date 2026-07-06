import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  CheckCircle2,
  Clock,
  AlertCircle,
  ChevronRight,
  ClipboardCheck,
  FlaskConical,
  PackageCheck
} from 'lucide-react';

const stages = [
  { id: 'blending', name: 'Blending', icon: FlaskConical },
  { id: 'granulation', name: 'Granulation', icon: Clock },
  { id: 'tableting', name: 'Tableting', icon: ChevronRight },
  { id: 'coating', name: 'Coating', icon: ChevronRight },
  { id: 'packaging', name: 'Packaging', icon: PackageCheck },
];

const batches = [
  { id: 'BT-101', name: 'Paracetamol 500mg', stage: 'blending', status: 'In Progress', qa: 'Pending' },
  { id: 'BT-102', name: 'Ibuprofen 400mg', stage: 'tableting', status: 'In Progress', qa: 'Pending' },
  { id: 'BT-103', name: 'Amoxicillin 250mg', stage: 'packaging', status: 'Final Review', qa: 'Pass' },
  { id: 'BT-104', name: 'Vitamin C 1000mg', stage: 'granulation', status: 'Delayed', qa: 'Attention' },
];

const Manufacturing = () => {
  const { t } = useTranslation();

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-slate-800">{t('manufacturing')}</h1>
        <p className="text-slate-500">Batch Manufacturing & QA/QC Pipeline</p>
      </header>

      {/* Kanban Pipeline */}
      <div className="flex gap-6 overflow-x-auto pb-6 -mx-4 px-4 no-scrollbar">
        {stages.map((stage) => (
          <div key={stage.id} className="flex-shrink-0 w-80 space-y-4">
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-white shadow-sm">
                  <stage.icon size={18} className="text-executive-green" />
                </div>
                <h3 className="font-bold text-slate-700">{stage.name}</h3>
              </div>
              <span className="bg-slate-200 text-slate-600 text-xs font-bold px-2 py-0.5 rounded-full">
                {batches.filter(b => b.stage === stage.id).length}
              </span>
            </div>

            <div className="space-y-4">
              {batches.filter(b => b.stage === stage.id).map(batch => (
                <div key={batch.id} className="neumorphic-card p-5 border border-white/50 hover:border-executive-green/30 transition-all cursor-pointer group">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] font-bold text-slate-400 font-mono tracking-widest">{batch.id}</span>
                    <div className={`p-1 rounded-full ${
                      batch.qa === 'Pass' ? 'bg-green-100 text-green-600' :
                      batch.qa === 'Attention' ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-slate-400'
                    }`}>
                      <ClipboardCheck size={14} />
                    </div>
                  </div>

                  <h4 className="font-bold text-slate-800 mb-1">{batch.name}</h4>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-4">
                    <Clock size={12} />
                    <span>Est. 4h remaining</span>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <span className={`text-[10px] font-bold uppercase tracking-tighter ${
                      batch.status === 'Delayed' ? 'text-red-500' : 'text-executive-green'
                    }`}>
                      {batch.status}
                    </span>
                    <button className="text-slate-400 group-hover:text-executive-green transition-colors">
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              ))}

              <button className="w-full py-4 rounded-3xl border-2 border-dashed border-slate-300 text-slate-400 hover:border-executive-green hover:text-executive-green transition-all text-sm font-bold">
                + New Batch
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* QA/QC Checklist Preview */}
      <div className="neumorphic-card p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h3 className="text-xl font-bold text-slate-800">QA/QC Validation Checklist</h3>
            <p className="text-sm text-slate-500">Active Batch: BT-101 (Blending Stage)</p>
          </div>
          <button className="px-6 py-2 rounded-full bg-slate-800 text-white text-sm font-bold shadow-lg">
            Complete Inspection
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            "Machine Sterilization Verification",
            "Ingredient Proportion Calibration",
            "pH Level Analysis (Target 7.4)",
            "Density & Moisture Test",
            "Batch Coding Accuracy",
            "Safety Seal Integrity"
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 rounded-2xl bg-white/50 border border-white">
              <span className="text-slate-700 font-medium">{item}</span>
              <input type="checkbox" className="w-6 h-6 rounded-lg border-slate-300 text-executive-green focus:ring-executive-green" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Manufacturing;
