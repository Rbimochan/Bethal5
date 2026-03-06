import { useState, useEffect, useCallback } from 'react';
import { Play, Pause, RotateCcw, SkipForward } from 'lucide-react';
import type { PomodoroMode, PostureMode } from '../types';
import { CircularControlButton } from './CircularControlButton';

const MODE_DURATIONS = {
  focus: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
};

export function TimerCard() {
  const [mode, setMode] = useState<PomodoroMode>('focus');
  const [posture, setPosture] = useState<PostureMode>('sit');
  const [timeLeft, setTimeLeft] = useState(MODE_DURATIONS.focus);
  const [isActive, setIsActive] = useState(false);

  const switchMode = useCallback((newMode: PomodoroMode) => {
    setMode(newMode);
    setTimeLeft(MODE_DURATIONS[newMode]);
    setIsActive(false);
  }, []);

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(MODE_DURATIONS[mode]);
  };

  const skipTimer = useCallback(() => {
    if (mode === 'focus') switchMode('shortBreak');
    else if (mode === 'shortBreak') switchMode('focus');
    else switchMode('focus');
  }, [mode, switchMode]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => {
          if (time <= 1) {
             clearInterval(interval!);
             setTimeout(() => skipTimer(), 0);
             return 0;
          }
          return time - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, skipTimer]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div className="machined-card col-span-1 md:col-span-2 xl:col-span-2 relative overflow-hidden bg-primary text-surface border-none p-8">
      {/* Background Accent Grid */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

      <div className="relative z-10 flex flex-col h-full justify-between">
        <div className="flex items-center justify-between mb-8">
          <div className="flex gap-2 bg-surface/10 p-1 rounded-full backdrop-blur-sm">
            {(['focus', 'shortBreak', 'longBreak'] as PomodoroMode[]).map((m) => (
              <button
                key={m}
                onClick={() => switchMode(m)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${mode === m ? 'bg-surface text-primary shadow-sm' : 'text-surface/70 hover:text-surface'}`}
              >
                {m === 'focus' ? 'Focus' : m === 'shortBreak' ? 'Short Break' : 'Long Break'}
              </button>
            ))}
          </div>

          <button
            onClick={() => setPosture(posture === 'sit' ? 'stand' : 'sit')}
            className={`px-3 py-1.5 rounded-full border text-xs font-mono font-bold uppercase transition-colors ${posture === 'sit' ? 'border-surface/20 text-surface/70' : 'bg-surface text-primary border-surface'}`}
            title="Toggle Posture (Sit/Stand)"
          >
            {posture}
          </button>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center py-4">
          <div className="font-mono text-[7rem] leading-none font-bold tracking-tighter tabular-nums mb-8 select-none">
            {formatTime(timeLeft)}
          </div>

          <div className="flex items-center gap-6">
            <CircularControlButton
              variant="secondary"
              size="lg"
              onClick={resetTimer}
              className="bg-surface/10 text-surface border-surface/20 hover:bg-surface/20"
              aria-label="Reset Timer"
            >
              <RotateCcw className="w-5 h-5" />
            </CircularControlButton>

            <CircularControlButton
              variant="primary"
              size="xl"
              onClick={toggleTimer}
              isActive={isActive}
              className={isActive ? 'bg-accent text-surface' : 'bg-surface text-primary'}
              aria-label={isActive ? 'Pause Timer' : 'Start Timer'}
            >
              {isActive ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
            </CircularControlButton>

            <CircularControlButton
              variant="secondary"
              size="lg"
              onClick={skipTimer}
              className="bg-surface/10 text-surface border-surface/20 hover:bg-surface/20"
              aria-label="Skip Session"
            >
              <SkipForward className="w-5 h-5" />
            </CircularControlButton>
          </div>
        </div>
      </div>
    </div>
  );
}
