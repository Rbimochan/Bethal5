import { useState } from 'react';
import { Save } from 'lucide-react';

interface JournalEntry {
  whatStudied: string;
  whatLearned: string;
  whatDifficult: string;
  tomorrowFocus: string;
}

export function JournalCard() {
  const [entry, setEntry] = useState<JournalEntry>({
    whatStudied: '',
    whatLearned: '',
    whatDifficult: '',
    tomorrowFocus: '',
  });

  const handleChange = (field: keyof JournalEntry) => (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setEntry((prev) => ({ ...prev, [field]: e.target.value }));
  };

  return (
    <div className="machined-card col-span-1 md:col-span-2 xl:col-span-1">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-primary">Daily Reflection</h3>
        <button className="text-secondary hover:text-accent transition-colors" title="Save Entry">
          <Save className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-3 flex-1 overflow-y-auto minimal-scrollbar">
        <div>
          <label className="block text-xs font-medium text-secondary mb-1">What did I study?</label>
          <textarea
            className="minimal-input resize-none h-16"
            value={entry.whatStudied}
            onChange={handleChange('whatStudied')}
            placeholder="e.g. Linear Algebra, vectors..."
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-secondary mb-1">What did I learn?</label>
          <textarea
            className="minimal-input resize-none h-16"
            value={entry.whatLearned}
            onChange={handleChange('whatLearned')}
            placeholder="e.g. The geometric meaning of dot products."
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-secondary mb-1">What was difficult?</label>
          <textarea
            className="minimal-input resize-none h-16"
            value={entry.whatDifficult}
            onChange={handleChange('whatDifficult')}
            placeholder="e.g. Understanding matrix factorization."
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-secondary mb-1">Tomorrow's focus</label>
          <textarea
            className="minimal-input resize-none h-16"
            value={entry.tomorrowFocus}
            onChange={handleChange('tomorrowFocus')}
            placeholder="e.g. Practice problems on LU factorization."
          />
        </div>
      </div>
    </div>
  );
}
