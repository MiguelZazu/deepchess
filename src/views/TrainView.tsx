import { Brain, Puzzle, Zap } from 'lucide-react';
import { PuzzlesTab } from './train/PuzzlesTab';
import { RushTab } from './train/RushTab';
import { CalcTab } from './train/CalcTab';
import { t } from '../i18n';
import { useIsMobile } from '../components/mobile';

export type TrainTab = 'puzzles' | 'rush' | 'calc';
const TABS: { id: TrainTab; label: string; icon: typeof Puzzle }[] = [
  { id: 'puzzles', get label() { return t('Problemas'); }, icon: Puzzle },
  { id: 'rush', get label() { return t('Contrarreloj'); }, icon: Zap },
  { id: 'calc', get label() { return t('Cálculo'); }, icon: Brain },
];

export function TrainView({ tab, onTab }: { tab: TrainTab; onTab: (t: TrainTab) => void }) {
  const mobile = useIsMobile();
  if (mobile) {
    // On phones the tabs live in the ☰ menu (Problemas / Contrarreloj).
    return <div className="m-page">{tab === 'rush' ? <RushTab /> : tab === 'calc' ? <CalcTab /> : <PuzzlesTab />}</div>;
  }
  return (
    <div className="page train">
      <div className="settings-tabs train-tabs" role="tablist">
        {TABS.map((x) => (
          <button key={x.id} role="tab" aria-selected={tab === x.id} className={tab === x.id ? 'active' : ''} onClick={() => onTab(x.id)}>
            <x.icon size={16} /> {x.label}
          </button>
        ))}
      </div>
      {tab === 'puzzles' && <PuzzlesTab />}
      {tab === 'rush' && <RushTab />}
      {tab === 'calc' && <CalcTab />}
    </div>
  );
}
