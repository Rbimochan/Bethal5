import { ScreenHeader } from '../components/ScreenHeader';
import { Palette, Clock, Volume2, User, HelpCircle } from 'lucide-react';

export function Settings() {
  return (
    <div className="p-8 max-w-[1400px] mx-auto animate-in fade-in duration-300">
      <ScreenHeader
        title="Settings"
        description="Configure your study environment."
      >
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-surface rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors shadow-sm">
          Save Changes
        </button>
      </ScreenHeader>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="machined-card col-span-1 md:col-span-2 space-y-8">

          <div className="pb-6 border-b border-border">
            <h3 className="font-semibold text-primary mb-6 flex items-center gap-2">
              <Clock className="w-5 h-5 text-secondary" /> Timer Settings
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-secondary">Focus Duration</label>
                <div className="flex items-center gap-3">
                  <input type="number" defaultValue={25} className="minimal-input w-24 text-right font-mono text-lg" />
                  <span className="text-sm font-medium text-secondary">min</span>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-secondary">Short Break</label>
                <div className="flex items-center gap-3">
                  <input type="number" defaultValue={5} className="minimal-input w-24 text-right font-mono text-lg" />
                  <span className="text-sm font-medium text-secondary">min</span>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-secondary">Long Break</label>
                <div className="flex items-center gap-3">
                  <input type="number" defaultValue={15} className="minimal-input w-24 text-right font-mono text-lg" />
                  <span className="text-sm font-medium text-secondary">min</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pb-6 border-b border-border">
            <h3 className="font-semibold text-primary mb-6 flex items-center gap-2">
              <Palette className="w-5 h-5 text-secondary" /> Appearance
            </h3>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium text-primary mb-1">Theme</h4>
                  <p className="text-xs text-secondary">Select your interface color mode.</p>
                </div>
                <div className="flex gap-2 p-1 bg-highlight rounded-lg border border-border">
                  <button className="px-4 py-1.5 rounded bg-surface shadow-sm text-sm font-medium text-primary border border-border">Light</button>
                  <button className="px-4 py-1.5 rounded text-sm font-medium text-secondary hover:text-primary transition-colors">Dark</button>
                  <button className="px-4 py-1.5 rounded text-sm font-medium text-secondary hover:text-primary transition-colors">System</button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium text-primary mb-1">Accent Color</h4>
                  <p className="text-xs text-secondary">Personalize your focus elements.</p>
                </div>
                <div className="flex gap-3">
                  {['#F97316', '#3B82F6', '#10B981', '#8B5CF6', '#1A1A1A'].map(color => (
                    <button
                      key={color}
                      className={`w-8 h-8 rounded-full border-2 ${color === '#F97316' ? 'border-primary ring-2 ring-primary ring-offset-2' : 'border-transparent hover:scale-110 transition-transform shadow-sm'}`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium text-primary mb-1">Compact Mode</h4>
                  <p className="text-xs text-secondary">Reduce padding for smaller screens.</p>
                </div>
                <button className="w-12 h-6 bg-border rounded-full relative transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2">
                  <div className="w-5 h-5 bg-surface rounded-full shadow-sm absolute top-0.5 left-0.5 transition-transform" />
                </button>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-primary mb-6 flex items-center gap-2">
              <Volume2 className="w-5 h-5 text-secondary" /> Audio & Alerts
            </h3>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium text-primary mb-1">Timer Sounds</h4>
                  <p className="text-xs text-secondary">Play a sound when a session ends.</p>
                </div>
                <button className="w-12 h-6 bg-primary rounded-full relative transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2">
                  <div className="w-5 h-5 bg-surface rounded-full shadow-sm absolute top-0.5 right-0.5 transition-transform" />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium text-primary mb-1">Posture Rhythm</h4>
                  <p className="text-xs text-secondary">Remind me to stand every 2 sessions.</p>
                </div>
                <button className="w-12 h-6 bg-primary rounded-full relative transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2">
                  <div className="w-5 h-5 bg-surface rounded-full shadow-sm absolute top-0.5 right-0.5 transition-transform" />
                </button>
              </div>
            </div>
          </div>

        </div>

        <div className="space-y-6">
          <div className="machined-card">
            <h3 className="font-semibold text-primary mb-6 flex items-center gap-2">
              <User className="w-5 h-5 text-secondary" /> Profile
            </h3>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-highlight border-2 border-primary flex items-center justify-center text-xl font-mono font-bold text-primary shadow-sm">
                SO
              </div>
              <div>
                <h4 className="text-base font-bold text-primary leading-tight">Student OS</h4>
                <p className="text-sm text-secondary">student@os.dev</p>
              </div>
            </div>
            <button className="w-full py-2.5 bg-surface border border-border text-primary rounded-lg text-sm font-medium hover:bg-highlight hover:border-primary/20 transition-all shadow-sm">
              Edit Profile
            </button>
          </div>

          <div className="machined-card bg-highlight/30 border-dashed border-2">
            <h3 className="font-semibold text-primary mb-4 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-secondary" /> Support
            </h3>
            <p className="text-sm text-secondary mb-4 leading-relaxed">
              Need help organizing your study routine or encountering an issue? Check our documentation.
            </p>
            <button className="flex items-center justify-center gap-2 w-full py-2 bg-surface text-primary rounded-lg text-sm font-bold border border-border shadow-sm hover:border-primary/20 hover:text-accent transition-colors">
              Read the Docs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
