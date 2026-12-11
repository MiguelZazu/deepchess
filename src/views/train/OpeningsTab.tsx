import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Dices,
  Flame,
  GitBranch,
  GraduationCap,
  HelpCircle,
  Swords,
  Target,
  UserRound,
  Lightbulb,
  Loader2,
  Map as MapIcon,
  Shield,
  Play,
  RotateCcw,
  Search,
  Shuffle,
  Star,
  X,
} from 'lucide-react';
import { Board } from '../../components/Board';
import { FitBoard, MScreen, Sheet, TopBarSlot, useIsMobile } from '../../components/mobile';
import { useLook } from '../../lib/look';
import { hexA } from '../../lib/appearance';
import { t, tr } from '../../i18n';
import {
  bestStreak,
  dueAt,
  isDue,
  lineKey,
  lineMoves,
  markUnderstood,
  loadCourses,
  loadProgress,
  recordRun,
  saveBestStreak,
  saveProgress,
  type Course,
  type CourseLine,
  type Progress,
} from '../../lib/openingCourses';
import { localSan, useCourseDrill, type DrillMode } from '../../lib/useCourseDrill';
import { dueItems, pickNext, questionsFor } from '../../lib/openingTools';
import { MyOpenings, OpeningPuzzles, PlayFromHere, QuizPanel, TreeView } from './OpeningExtras';
import { lineWeight, loadRepertoire, OpeningMapView, RepertoireView, useOpeningMap } from './OpeningMap';
import type { Side } from '../../lib/openingCourses';

type Mode = 'courses' | 'map' | 'rep' | 'mine' | 'practice' | 'streak';
const IDEA_ARROW = 'rgba(66, 135, 245, 0.78)';
const IDEA_SQUARE = 'rgba(66, 135, 245, 0.32)';

export function OpeningsTab() {
  const [courses, setCourses] = useState<Course[] | null>(null);
  const [progress, setProgress] = useState<Progress>(loadProgress);
  const [mode, setMode] = useState<Mode>(() => (localStorage.getItem('dc:open-mode') as Mode) || 'courses');
  const [open, setOpen] = useState<{ course: string; line: string } | null>(null);
  const [repPractice, setRepPractice] = useState<Side | null>(null);
  const mobile = useIsMobile();

  useEffect(() => {
    loadCourses().then(setCourses);
  }, []);

  const byKey = useMemo(() => {
    const m = new Map<string, { course: Course; line: CourseLine }>();
    for (const c of courses ?? []) for (const l of c.lines) m.set(lineKey(l), { course: c, line: l });
    return m;
  }, [courses]);
  const learned = useMemo(() => Object.entries(progress).filter(([k, p]) => p.learned && byKey.has(k)).map(([k]) => byKey.get(k)!), [progress, byKey]);
  const due = useMemo(() => dueItems(learned, progress).length, [learned, progress]);

  const record = (line: CourseLine, perfect: boolean) => {
    const p = recordRun(loadProgress(), lineKey(line), perfect);
    saveProgress(p);
    setProgress(p);
  };
  const understood = (line: CourseLine) => {
    const p = markUnderstood(loadProgress(), lineKey(line));
    saveProgress(p);
    setProgress(p);
  };
  const switchMode = (m: Mode) => {
    setMode(m);
    setOpen(null);
    setRepPractice(null);
    try {
      localStorage.setItem('dc:open-mode', m);
    } catch {
      /* ignore */
    }
  };

  if (!courses) {
    return (
      <div className="empty-hint">
        <Loader2 size={18} className="spin" /> {t('Cargando aperturas…')}
      </div>
    );
  }

  const course = open && courses.find((c) => c.id === open.course);
  const openCourse = (c: Course, lineId?: string) => {
    switchMode('courses');
    const first = c.lines.find((l) => !l.sideline && !progress[lineKey(l)]?.learned) ?? c.lines[0];
    setOpen({ course: c.id, line: lineId ?? first.id });
  };
  // Courses with a line started, per side: the first suggestion for the repertoire.
  const started = (side: Side) =>
    courses.filter((c) => c.guided && c.side === side && c.lines.some((l) => progress[lineKey(l)])).map((c) => c.id);

  return (
    <div className={`openings2 ${mobile ? 'm-pad' : ''}`}>
      {mobile && !course && (
        <TopBarSlot>
          <select value={mode} onChange={(e) => switchMode(e.target.value as Mode)} aria-label={t('Modo')}>
            <option value="courses">{t('Aperturas')}</option>
            <option value="map">{t('Mapa')}</option>
            <option value="rep">{t('Repertorio')}</option>
            <option value="mine">{t('Tus aperturas')}</option>
            <option value="practice">{due ? t('Práctica ({n} para hoy)', { n: due }) : t('Práctica')}</option>
            <option value="streak">{t('Aleatorio (racha)')}</option>
          </select>
        </TopBarSlot>
      )}
      {!mobile && !course && (
        <div className="segmented open-modes">
          <button className={mode === 'courses' ? 'active' : ''} onClick={() => switchMode('courses')}>
            <GraduationCap size={16} /> {t('Aperturas')}
          </button>
          <button className={mode === 'map' ? 'active' : ''} onClick={() => switchMode('map')}>
            <MapIcon size={16} /> {t('Mapa')}
          </button>
          <button className={mode === 'rep' ? 'active' : ''} onClick={() => switchMode('rep')}>
            <Shield size={16} /> {t('Repertorio')}
          </button>
          <button className={mode === 'mine' ? 'active' : ''} onClick={() => switchMode('mine')}>
            <UserRound size={16} /> {t('Tus aperturas')}
          </button>
          <button className={mode === 'practice' ? 'active' : ''} onClick={() => switchMode('practice')}>
            <Dices size={16} /> {t('Práctica')}
            {due > 0 && <span className="due-dot">{due}</span>}
          </button>
          <button className={mode === 'streak' ? 'active' : ''} onClick={() => switchMode('streak')}>
            <Flame size={16} /> {t('Aleatorio (racha)')}
          </button>
        </div>
      )}

      {mode === 'courses' &&
        (course ? (
          <CourseView
            key={course.id}
            course={course}
            courses={courses}
            lineId={open!.line}
            progress={progress}
            onLine={(line) => setOpen({ course: course.id, line })}
            onBack={() => setOpen(null)}
            onResult={record}
            onUnderstood={understood}
          />
        ) : (
          <CourseGrid
            courses={courses}
            progress={progress}
            due={due}
            onReview={() => switchMode('practice')}
            onOpen={(c) => {
              const first = c.lines.find((l) => !progress[lineKey(l)]?.learned) ?? c.lines[0];
              setOpen({ course: c.id, line: first.id });
            }}
          />
        ))}
      {mode === 'map' && <OpeningMapView courses={courses} onOpen={(c) => openCourse(c)} />}
      {mode === 'rep' &&
        (repPractice ? (
          <RepPractice courses={courses} side={repPractice} progress={progress} onResult={record} onBack={() => setRepPractice(null)} />
        ) : (
          <RepertoireView
            courses={courses}
            progressCourses={{ white: started('white'), black: started('black') }}
            onOpen={openCourse}
            onPractice={setRepPractice}
          />
        ))}
      {mode === 'mine' && (
        <MyOpenings
          courses={courses}
          onOpen={(c, l) => {
            switchMode('courses');
            setOpen({ course: c.id, line: l.id });
          }}
        />
      )}
      {mode === 'practice' && <Practice learned={learned} progress={progress} onResult={record} onGo={() => switchMode('courses')} />}
      {mode === 'streak' && <Streak learned={learned} onResult={record} onGo={() => switchMode('courses')} />}
    </div>
  );
}

// ------------------------------------------------------------------ grid of cards

function CourseGrid({
  courses,
  progress,
  due,
  onReview,
  onOpen,
}: {
  courses: Course[];
  progress: Progress;
  due: number;
  onReview: () => void;
  onOpen: (c: Course) => void;
}) {
  const [q, setQ] = useState('');
  const [side, setSide] = useState<'all' | 'white' | 'black'>('all');
  const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const list = courses.filter(
    (c) => (side === 'all' || c.side === side) && (!q || norm(`${c.name.es} ${c.name.en} ${c.eco} ${c.first}`).includes(norm(q))),
  );
  const guided = list.filter((c) => c.guided);
  const rest = list.filter((c) => !c.guided);
  const card = (c: Course) => {
    const main = c.lines.filter((l) => !l.sideline);
    const done = main.filter((l) => progress[lineKey(l)]?.learned).length;
    const toReview = c.lines.filter((l) => isDue(progress[lineKey(l)])).length;
    return (
      <button key={c.id} className={`course-card ${c.guided ? 'guided' : ''}`} onClick={() => onOpen(c)}>
        <div className="cc-top">
          <span className={`piece-dot ${c.side}`} title={c.side === 'white' ? t('Juegas con blancas') : t('Juegas con negras')} />
          <span className="eco">{c.eco}</span>
          {toReview > 0 && <span className="cc-due">{t('{n} para repasar', { n: toReview })}</span>}
          {c.guided && (
            <span className="cc-level" title={t('Dificultad')}>
              {Array.from({ length: 3 }, (_, i) => (
                <Star key={i} size={12} className={i < c.level ? 'on' : ''} />
              ))}
            </span>
          )}
        </div>
        <div className="cc-name">{tr(c.name)}</div>
        <div className="cc-moves mono">{numberedLocal(c.first.split(' '))}</div>
        <div className="cc-foot">
          <div className="cc-bar">
            <i style={{ width: `${(done / main.length) * 100}%` }} />
          </div>
          <span className="muted">
            {done}/{main.length}
          </span>
        </div>
      </button>
    );
  };
  return (
    <div className="course-grid-wrap">
      {due > 0 && (
        <button className="card review-banner" onClick={onReview}>
          <RotateCcw size={18} />
          <span>
            <b>{due === 1 ? t('Tienes 1 variante para repasar hoy') : t('Tienes {n} variantes para repasar hoy', { n: due })}</b>
            <span className="muted">{t('Repasarlas justo cuando toca es lo que hace que no se olviden.')}</span>
          </span>
          <ArrowRight size={18} />
        </button>
      )}
      <div className="course-filters">
        <label className="search">
          <Search size={16} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('Buscar apertura…')} />
        </label>
        <div className="chip-group">
          {(
            [
              ['all', t('Todas')],
              ['white', t('Blancas')],
              ['black', t('Negras')],
            ] as const
          ).map(([id, label]) => (
            <button key={id} className={`chip ${side === id ? 'active' : ''}`} onClick={() => setSide(id)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      {guided.length > 0 && (
        <>
          <h3 className="section-title">
            <GraduationCap size={18} /> {t('Aperturas con teoría y explicaciones')} <span className="muted">({guided.length})</span>
          </h3>
          <div className="course-grid">{guided.map(card)}</div>
        </>
      )}
      {rest.length > 0 && (
        <details className="db-courses" open={!!q || undefined}>
          <summary className="section-title">
            {t('Más aperturas de la base de datos')} <span className="muted">({rest.length})</span>
            <span className="muted db-hint">{t('sin teoría: solo las jugadas y comentarios automáticos')}</span>
            <ChevronDown size={18} />
          </summary>
          <div className="course-grid">{rest.map(card)}</div>
        </details>
      )}
      {!list.length && <div className="empty-hint">{t('No hay aperturas con ese nombre.')}</div>}
    </div>
  );
}

const numberedLocal = (moves: string[]) => moves.map((m, i) => (i % 2 === 0 ? `${i / 2 + 1}.${localSan(m)}` : localSan(m))).join(' ');

// ------------------------------------------------------------------ one course

function CourseView({
  course,
  courses,
  lineId,
  progress,
  onLine,
  onBack,
  onResult,
  onUnderstood,
}: {
  course: Course;
  courses: Course[];
  lineId: string;
  progress: Progress;
  onLine: (id: string) => void;
  onBack: () => void;
  onResult: (l: CourseLine, perfect: boolean) => void;
  onUnderstood: (l: CourseLine) => void;
}) {
  const line = course.lines.find((l) => l.id === lineId) ?? course.lines[0];
  const [run, setRun] = useState(0);
  // Phases of a line: learn it with the explanations, answer why, play it from memory, review it.
  const [phase, setPhase] = useState<'learn' | 'quiz' | 'practice' | 'play' | 'puzzles'>('learn');
  useEffect(() => setPhase((p) => (p === 'puzzles' ? p : 'learn')), [lineId]);
  const lp = progress[lineKey(line)];
  // The course introduction opens the first variation (and any variation until you start learning).
  const showIntro = !line.sideline && (line === course.lines[0] || !course.lines.some((l) => progress[lineKey(l)]));
  const main = course.lines.filter((l) => !l.sideline);
  const done = main.filter((l) => progress[lineKey(l)]?.learned).length;
  const own = main.filter((l) => !l.extra);
  const extra = main.filter((l) => l.extra);
  const side = course.lines.filter((l) => l.sideline);
  const nextLine = () => {
    const i = course.lines.indexOf(line);
    const after = [...course.lines.slice(i + 1), ...course.lines.slice(0, i)];
    return after.find((l) => !progress[lineKey(l)]?.learned) ?? after[0];
  };
  const label = (l: CourseLine) => `${progress[lineKey(l)]?.learned ? '✓ ' : ''}${l.trap ? '⚠ ' : ''}${tr(l.name)}`;
  const mobile = useIsMobile();
  const [sheet, setSheet] = useState<'theory' | 'tree' | null>(null);
  const theoryEl = course.theory ? <TheoryView course={course} line={line} /> : undefined;
  const treeEl = course.lines.length > 1 ? <TreeView course={course} progress={progress} active={line} onPick={(l) => { setSheet(null); onLine(l.id); }} /> : undefined;
  const questions = useMemo(() => (course.guided ? questionsFor(course, line, courses) : []), [course, line, courses]);
  const endFen = useMemo(() => lineMoves(line).at(-1)?.after ?? '', [line]);
  const [hasPuzzles, setHasPuzzles] = useState(false);
  useEffect(() => {
    import('./OpeningExtras').then((m) => m.loadOpeningPuzzles()).then((all) => setHasPuzzles((all[course.id]?.length ?? 0) > 0));
  }, [course.id]);

  if (phase === 'play' && endFen)
    return <PlayFromHere key={lineKey(line)} fen={endFen} side={line.side} title={`${tr(course.name)} · ${tr(line.name)}`} onBack={() => setPhase('learn')} />;
  if (phase === 'puzzles') return <OpeningPuzzles course={course} onBack={() => setPhase('learn')} />;
  if (phase === 'quiz' && questions.length)
    return (
      <QuizScreen
        line={line}
        questions={questions}
        onDone={(ok) => ok && onUnderstood(line)}
        onClose={() => setPhase('learn')}
      />
    );

  const days = lp?.learned ? Math.ceil((dueAt(lp) - Date.now()) / 86_400_000) : 0;
  const phases = (
    <div className="phases">
      <button className={`ph ${lp?.learned ? 'ok' : ''} ${phase === 'learn' ? 'on' : ''}`} onClick={() => { setPhase('learn'); setRun(run + 1); }}>
        <span className="ph-n">{lp?.learned ? <Check size={12} /> : 1}</span> {t('Aprender')}
      </button>
      <button
        className={`ph ${lp?.understood ? 'ok' : ''}`}
        disabled={!questions.length}
        title={questions.length ? t('Preguntas: ¿por qué se juega cada jugada?') : t('Esta variante no tiene preguntas')}
        onClick={() => setPhase('quiz')}
      >
        <span className="ph-n">{lp?.understood ? <Check size={12} /> : 2}</span> {t('Entender')}
      </button>
      <button className={`ph ${(lp?.perfect ?? 0) >= 2 ? 'ok' : ''} ${phase === 'practice' ? 'on' : ''}`} onClick={() => { setPhase('practice'); setRun(run + 1); }}>
        <span className="ph-n">{(lp?.perfect ?? 0) >= 2 ? <Check size={12} /> : 3}</span> {t('Practicar')}
      </button>
      <span className={`ph static ${lp?.learned && days <= 0 ? 'due' : ''}`} title={t('Repaso espaciado: la variante vuelve a salir en Práctica cuando toca')}>
        <span className="ph-n">4</span>{' '}
        {!lp?.learned ? t('Repasar') : days <= 0 ? t('Repasar hoy') : days === 1 ? t('Repaso mañana') : t('Repaso en {n} días', { n: days })}
      </span>
    </div>
  );

  const sideGroup = side.length > 0 && (
    <optgroup label={t('Desvíos del rival ({n})', { n: side.length })}>
      {side.map((l) => (
        <option key={l.id} value={l.id}>
          {label(l)}
        </option>
      ))}
    </optgroup>
  );
  const selectEl = (
          <select value={line.id} onChange={(e) => onLine(e.target.value)} aria-label={t('Variante')}>
            {extra.length ? (
              <>
                <optgroup label={course.guided ? t('Curso') : t('Variantes')}>
                  {own.map((l) => (
                    <option key={l.id} value={l.id}>
                      {label(l)}
                    </option>
                  ))}
                </optgroup>
                {own.length > 0 && (
                  <optgroup label={t('Más variantes (base de datos)')}>
                    {extra.map((l) => (
                      <option key={l.id} value={l.id}>
                        {label(l)}
                      </option>
                    ))}
                  </optgroup>
                )}
                {!own.length &&
                  extra.map((l) => (
                    <option key={l.id} value={l.id}>
                      {label(l)}
                    </option>
                  ))}
              </>
            ) : side.length ? (
              <optgroup label={t('Curso')}>
                {own.map((l) => (
                  <option key={l.id} value={l.id}>
                    {label(l)}
                  </option>
                ))}
              </optgroup>
            ) : (
              own.map((l) => (
                <option key={l.id} value={l.id}>
                  {label(l)}
                </option>
              ))
            )}
            {sideGroup}
          </select>
  );

  const mobileHead = (
    <>
      <div className="m-info m-course-head">
        <button className="icon-btn" onClick={onBack} aria-label={t('Aperturas')} title={t('Aperturas')}>
          <ArrowLeft size={18} />
        </button>
        <span className={`piece-dot ${line.side}`} />
        <b className="m-ch-name">{tr(course.name)}</b>
        <span className="spacer" />
        {treeEl && (
          <button className="icon-btn" onClick={() => setSheet('tree')} aria-label={t('Árbol de variantes')} title={t('Árbol de variantes')}>
            <GitBranch size={18} />
          </button>
        )}
        {theoryEl && (
          <button className="icon-btn" onClick={() => setSheet('theory')} aria-label={t('Teoría')} title={t('Teoría')}>
            <BookOpen size={18} />
          </button>
        )}
        <span className="m-chip mono" title={t('{n} de {total} aprendidas', { n: done, total: main.length })}>
          {done}/{main.length}
        </span>
      </div>
      <div className="m-variant">{selectEl}</div>
      {phases}
      {theoryEl && (
        <Sheet open={sheet === 'theory'} title={`${t('Teoría')} · ${tr(course.name)}`} onClose={() => setSheet(null)}>
          {theoryEl}
        </Sheet>
      )}
      {treeEl && (
        <Sheet open={sheet === 'tree'} title={`${t('Árbol de variantes')} · ${tr(course.name)}`} onClose={() => setSheet(null)}>
          {treeEl}
        </Sheet>
      )}
    </>
  );

  const extrasEl = (status: string) => (
    <>
      {status === 'done' && questions.length > 0 && !lp?.understood && (
        <button className="btn" onClick={() => setPhase('quiz')}>
          <HelpCircle size={16} /> {t('¿Por qué?')}
        </button>
      )}
      {(status === 'done' || status === 'failed') && endFen && (
        <button className="btn" onClick={() => setPhase('play')} title={t('Sigue la partida contra Stockfish desde el final de la variante')}>
          <Swords size={16} /> {t('Jugar desde aquí')}
        </button>
      )}
    </>
  );

  return (
    <div className="course-view">
      {!mobile && (
        <div className="course-head">
          <button className="btn ghost small" onClick={onBack}>
            <ArrowLeft size={16} /> {t('Aperturas')}
          </button>
          <div className="course-title">
            <span className={`piece-dot ${line.side}`} />
            <h2>{tr(course.name)}</h2>
            <span className="muted">
              {t('{n} de {total} aprendidas', { n: done, total: main.length })}
            </span>
          </div>
          {hasPuzzles && (
            <button className="btn small" onClick={() => setPhase('puzzles')}>
              <Target size={15} /> {t('Problemas')}
            </button>
          )}
          <label className="variant-select">
            <span className="muted">{t('Variante')}</span>
            {selectEl}
          </label>
        </div>
      )}

      <Drill
        header={mobile ? mobileHead : phases}
        key={lineKey(line)}
        line={line}
        course={course}
        mode={phase === 'practice' ? 'practice' : 'learn'}
        runId={run}
        onResult={(p, l) => onResult(l, p)}
        theory={mobile ? undefined : theoryEl}
        tree={mobile ? undefined : treeEl}
        preface={
          showIntro && phase === 'learn'
            ? tr(course.intro) +
              (course.ideas.length ? `\n\n${t('Ideas clave')}:\n${course.ideas.map((x) => `• ${tr(x)}`).join('\n')}` : '')
            : phase === 'practice'
              ? t('Práctica de la variante: juega de memoria, sin indicaciones. La pista cuenta como error.')
              : undefined
        }
        actions={(status) =>
          status === 'done' || status === 'failed' ? (
            <>
              <button className="btn" onClick={() => setRun(run + 1)}>
                <RotateCcw size={16} /> {t('Repetir')}
              </button>
              {extrasEl(status)}
              <button className="btn primary" onClick={() => onLine(nextLine().id)}>
                {t('Siguiente variante')} <ArrowRight size={16} />
              </button>
            </>
          ) : (
            <>
              <button className="btn ghost" onClick={() => setRun(run + 1)}>
                <RotateCcw size={16} /> {t('Reiniciar')}
              </button>
              {mobile && hasPuzzles && (
                <button className="btn ghost" onClick={() => setPhase('puzzles')}>
                  <Target size={16} /> {t('Problemas')}
                </button>
              )}
            </>
          )
        }
      />
    </div>
  );
}

/** «Why?» questions on the board: the move asked about is drawn as an arrow. */
function QuizScreen({
  line,
  questions,
  onDone,
  onClose,
}: {
  line: CourseLine;
  questions: ReturnType<typeof questionsFor>;
  onDone: (allRight: boolean) => void;
  onClose: () => void;
}) {
  const moves = useMemo(() => lineMoves(line), [line]);
  const [ply, setPly] = useState<number | null>(null);
  const mobile = useIsMobile();
  const m = ply === null ? moves.at(-1) : moves[ply];
  const fen = ply === null ? (moves.at(-1)?.after ?? '') : moves[ply].before;
  const board = (
    <Board
      id="quiz-board"
      fen={fen}
      orientation={line.side}
      lastMove={ply === null && m ? { from: m.from, to: m.to } : undefined}
      arrows={ply !== null && m ? [{ from: m.from, to: m.to, color: IDEA_ARROW }] : []}
    />
  );
  const panel = (
    <div className="card ctc">
      <div className="ct-head">
        <span className="ct-avatar">
          <HelpCircle size={18} />
        </span>
        <div className="ct-who">
          <b>{t('Entender: ¿por qué?')}</b>
          <span className="muted">{tr(line.name)}</span>
        </div>
      </div>
      <QuizPanel questions={questions} onBoard={setPly} onDone={onDone} onClose={onClose} />
    </div>
  );
  if (mobile)
    return (
      <MScreen className="m-drill">
        <div className="m-ct">{panel}</div>
        <FitBoard>{board}</FitBoard>
      </MScreen>
    );
  return (
    <div className="train-layout">
      <section className="board-col">{board}</section>
      <aside className="panel ct-panel">{panel}</aside>
    </div>
  );
}

// ------------------------------------------------------------------ theory

function TheoryView({ course, line }: { course: Course; line: CourseLine }) {
  const th = course.theory!;
  const list = (title: string, items: { es: string; en: string }[] | undefined, cls: string) =>
    items && items.length > 0 ? (
      <section className={`th-sec ${cls}`}>
        <h4>{title}</h4>
        <ul>
          {items.map((x, i) => (
            <li key={i}>{tr(x)}</li>
          ))}
        </ul>
      </section>
    ) : null;
  return (
    <div className="theory">
      <p className="th-summary">{tr(th.summary)}</p>
      <section className="th-sec th-line">
        <h4>
          {t('Esta variante')}: {tr(line.name)}
        </h4>
        {line.intro && <p>{tr(line.intro)}</p>}
        <p className="mono muted th-moves">{numberedLocal(line.moves.map((m) => m.san))}</p>
      </section>
      {list(t('Objetivos y planes'), th.goals, 'th-goals')}
      {list(t('Puntos fuertes'), th.strengths, 'th-good')}
      {list(t('Puntos débiles'), th.weaknesses, 'th-bad')}
      {list(t('Qué evita'), th.avoids, 'th-avoids')}
      {th.structure && (
        <section className="th-sec th-structure">
          <h4>{t('Estructura y planes típicos')}</h4>
          <p>{tr(th.structure)}</p>
        </section>
      )}
      {course.ideas.length > 0 && list(t('Ideas clave'), course.ideas, 'th-ideas')}
    </div>
  );
}

// ------------------------------------------------------------------ board + coach panel

function Drill({
  line: lineProp,
  course,
  mode,
  runId,
  onResult,
  preface,
  actions,
  header,
  theory,
  tree,
  hideName,
  extra,
}: {
  line: CourseLine;
  course?: Course;
  extra?: Course[]; // more courses whose book moves count as right
  mode: DrillMode;
  runId: number;
  onResult: (perfect: boolean, line: CourseLine) => void;
  preface?: string;
  actions: (status: string) => ReactNode;
  header?: ReactNode;
  theory?: ReactNode; // desktop: shown in a «Teoría» tab next to the coach
  tree?: ReactNode; // desktop: «Árbol» tab
  hideName?: boolean; // practice: the variation is revealed at the end
}) {
  const [tab, setTab] = useState<'coach' | 'theory' | 'tree'>('coach');
  const look = useLook();
  const d = useCourseDrill(lineProp, mode, onResult, runId, preface, course, extra);
  const line = d.line ?? lineProp;
  const ended = d.status === 'done' || d.status === 'failed';
  const shownName = hideName && !ended ? t('Variante oculta: la elige el rival') : tr(line.name);
  const ideas = mode === 'learn' && d.drawing ? d.drawing : undefined;
  const logRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [d.log.length]);
  const pct = d.total ? (d.ply / d.total) * 100 : 0;
  const mobile = useIsMobile();

  const boardEl = (
    <Board
      id="course-board"
      fen={d.fen}
      orientation={line.side}
      lastMove={d.lastMove}
      badge={d.badge}
      arrows={[
        ...(ideas?.arrows ?? []).map((a) => ({ ...a, color: IDEA_ARROW })),
        ...(d.hintArrow ? [{ ...d.hintArrow, color: hexA(look.bestArrow, 0.9) }] : []),
      ]}
      highlights={ideas?.squares.length ? Object.fromEntries(ideas.squares.map((q) => [q, IDEA_SQUARE])) : undefined}
      onMove={d.status === 'play' ? d.onMove : undefined}
      premove
    />
  );
  const logEl = (
    <div className={`ct-log ${mobile ? 'm-ct-log' : ''}`} ref={logRef}>
      {d.log.map((m) => (
        <div key={m.id} className={`cm ${m.kind}`}>
          {m.kind === 'ok' && <Check size={16} className="cm-ico" />}
          {(m.kind === 'bad' || m.kind === 'fail') && <X size={16} className="cm-ico" />}
          {m.kind === 'reply' && <span className={`piece-dot small ${line.side === 'white' ? 'black' : 'white'}`} />}
          {m.kind === 'prompt' && <Play size={14} className="cm-ico" />}
          <div className="cm-body">
            {m.san && <b className="mono cm-san">{m.san} </b>}
            {m.text.split('\n\n').map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
  const actionsEl = (
    <>
      {d.status === 'play' && (
        <button className="btn" onClick={d.showHint} disabled={!!d.hintArrow}>
          <Lightbulb size={16} /> {t('Pista')}
        </button>
      )}
      {actions(d.status)}
    </>
  );

  if (mobile) {
    // Phone: course header and coach on top, the board as big as fits, buttons below.
    return (
      <MScreen className="m-drill">
        {header}
        <div className="m-ct">
          <div className="cc-bar thin">
            <i style={{ width: `${pct}%` }} />
          </div>
          {d.errors > 0 && (
            <span className="ct-errors m-ct-errors" title={t('Errores')}>
              <X size={13} /> {d.errors}
            </span>
          )}
          {logEl}
        </div>
        <FitBoard>{boardEl}</FitBoard>
        <div className="m-actions">{actionsEl}</div>
      </MScreen>
    );
  }

  return (
    <div className="train-layout">
      <section className="board-col">{boardEl}</section>
      <aside className="panel ct-panel">
        {header}
        <div className="card ctc">
          <div className="ct-head">
            <span className="ct-avatar">
              <GraduationCap size={18} />
            </span>
            <div className="ct-who">
              <b>{t('Entrenador')}</b>
              <span className="muted">{shownName}</span>
            </div>
            {d.errors > 0 && (
              <span className="ct-errors" title={t('Errores')}>
                <X size={14} /> {d.errors}
              </span>
            )}
          </div>
          {(theory || tree) && (
            <div className="segmented ct-tabs">
              <button className={tab === 'coach' ? 'active' : ''} onClick={() => setTab('coach')}>
                <GraduationCap size={15} /> {t('Entrenador')}
              </button>
              {tree && (
                <button className={tab === 'tree' ? 'active' : ''} onClick={() => setTab('tree')}>
                  <GitBranch size={15} /> {t('Árbol')}
                </button>
              )}
              {theory && (
                <button className={tab === 'theory' ? 'active' : ''} onClick={() => setTab('theory')}>
                  <BookOpen size={15} /> {t('Teoría')}
                </button>
              )}
            </div>
          )}
          {theory && tab === 'theory' ? (
            <div className="ct-theory">{theory}</div>
          ) : tree && tab === 'tree' ? (
            <div className="ct-theory">{tree}</div>
          ) : (
            <>
              <div className="cc-bar thin">
                <i style={{ width: `${pct}%` }} />
              </div>
              {logEl}
            </>
          )}
          <div className="puzzle-actions">{actionsEl}</div>
        </div>
      </aside>
    </div>
  );
}

// ------------------------------------------------------------------ practice & streak

type Picked = { course: Course; line: CourseLine };

const pickRandom = (list: Picked[], avoid?: CourseLine) => {
  const pool = list.length > 1 && avoid ? list.filter((x) => x.line !== avoid) : list;
  return pool[Math.floor(Math.random() * pool.length)];
};

function NoneLearned({ onGo }: { onGo: () => void }) {
  return (
    <div className="card drill-end">
      <GraduationCap size={34} className="muted" />
      <h3>{t('Todavía no has aprendido ninguna variante')}</h3>
      <p className="muted">{t('Abre una apertura, elige una variante y complétala sin errores. Después aparecerá aquí para practicarla.')}</p>
      <button className="btn primary" onClick={onGo}>
        {t('Ver aperturas')} <ArrowRight size={16} />
      </button>
    </div>
  );
}

function PickedHeader({ p, extra }: { p: Picked; extra?: ReactNode }) {
  return (
    <div className="card picked">
      <span className={`piece-dot ${p.line.side}`} />
      <div>
        <b>{tr(p.course.name)}</b>
        <div className="muted">{tr(p.line.name)}</div>
      </div>
      {extra}
    </div>
  );
}

/**
 * Practice of the whole repertoire of one colour: any line of its courses (deviations included),
 * the common ones more often, so the opponent can surprise you like in a real game.
 */
function RepPractice({
  courses,
  side,
  progress,
  onResult,
  onBack,
}: {
  courses: Course[];
  side: Side;
  progress: Progress;
  onResult: (l: CourseLine, p: boolean) => void;
  onBack: () => void;
}) {
  const map = useOpeningMap();
  const ids = loadRepertoire()?.[side] ?? [];
  const mine = useMemo(
    () => courses.filter((c) => ids.includes(c.id)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [courses, ids.join(',')],
  );
  const pool = useMemo(() => mine.flatMap((c) => c.lines.filter((l) => !l.trap).map((line) => ({ course: c, line }))), [mine]);
  const pick = (avoid?: CourseLine) => {
    if (!map || !pool.length) return null;
    const cands = pool.length > 1 ? pool.filter((p) => p.line !== avoid) : pool;
    // Popularity, a little less weight for lines you know well.
    const w = cands.map((p) => Math.sqrt(lineWeight(map, p.line.moves.map((m) => m.san))) * (progress[lineKey(p.line)]?.learned && !isDue(progress[lineKey(p.line)]) ? 0.5 : 1));
    let r = Math.random() * w.reduce((a, b) => a + b, 0);
    for (let i = 0; i < cands.length; i++) if ((r -= w[i]) <= 0) return cands[i];
    return cands[cands.length - 1];
  };
  const [cur, setCur] = useState<Picked | null>(null);
  const [run, setRun] = useState(0);
  const [played, setPlayed] = useState<CourseLine | null>(null);
  useEffect(() => {
    if (map && !cur) setCur(pick());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map]);
  if (!pool.length)
    return (
      <div className="empty-hint">
        {t('Añade cursos a tu repertorio para practicarlo.')}{' '}
        <button className="btn small" onClick={onBack}>
          {t('Volver')}
        </button>
      </div>
    );
  if (!cur)
    return (
      <div className="empty-hint">
        <Loader2 size={18} className="spin" />
      </div>
    );
  const next = () => {
    setPlayed(null);
    setCur(pick(cur.line));
    setRun(run + 1);
  };
  return (
    <Drill
      key={`${lineKey(cur.line)}-${run}`}
      line={cur.line}
      course={cur.course}
      mode="practice"
      runId={run}
      hideName
      extra={mine}
      onResult={(p, l) => {
        setPlayed(l);
        onResult(l, p);
      }}
      header={
        <>
          <button className="btn ghost small" style={{ alignSelf: 'flex-start' }} onClick={onBack}>
            <ArrowLeft size={16} /> {t('Repertorio')}
          </button>
          <p className="fine-print">
            {t('Práctica del repertorio: el rival elige sus jugadas según lo que más se juega, incluidos los desvíos. Responde con lo que has aprendido. Si juegas otra jugada de tus cursos no es error, pero te pedirá la de la variante que toca.')}
          </p>
          <div className="card picked">
            <span className={`piece-dot ${side}`} />
            <div>
              <b>{side === 'white' ? t('Repertorio con blancas') : t('Repertorio con negras')}</b>
              <div className="muted">{played ? `${tr(cur.course.name)} · ${tr(played.name)}` : '?'}</div>
            </div>
          </div>
        </>
      }
      actions={(status) =>
        status === 'done' || status === 'failed' ? (
          <>
            <button className="btn" onClick={() => setRun(run + 1)}>
              <RotateCcw size={16} /> {t('Repetir')}
            </button>
            <button className="btn primary" onClick={next}>
              <Shuffle size={16} /> {t('Otra variante')}
            </button>
          </>
        ) : (
          <button className="btn ghost" onClick={next}>
            {t('Saltar')} <ArrowRight size={16} />
          </button>
        )
      }
    />
  );
}

function Practice({
  learned,
  progress,
  onResult,
  onGo,
}: {
  learned: Picked[];
  progress: Progress;
  onResult: (l: CourseLine, p: boolean) => void;
  onGo: () => void;
}) {
  const [cur, setCur] = useState<Picked | null>(() => pickNext(learned, progress));
  const [run, setRun] = useState(0);
  const [played, setPlayed] = useState<CourseLine | null>(null);
  const due = dueItems(learned, progress).length;
  if (!cur) return <NoneLearned onGo={onGo} />;
  const next = () => {
    setPlayed(null);
    setCur(pickNext(learned, loadProgress(), cur.line));
  };
  const reviewing = isDue(progress[lineKey(cur.line)]) || !!played;
  return (
    <Drill
      key={`${lineKey(cur.line)}-${run}`}
      line={cur.line}
      course={cur.course}
      mode="practice"
      runId={run}
      hideName
      onResult={(p, l) => {
        setPlayed(l);
        onResult(l, p);
      }}
      header={
        <>
          <p className="fine-print">
            {t('Práctica con repaso espaciado: primero salen las variantes que toca repasar; el rival elige la rama, así que no sabrás cuál es hasta el final. La pista cuenta como error.')}
          </p>
          <div className="card picked">
            <span className={`piece-dot ${cur.line.side}`} />
            <div>
              <b>{tr(cur.course.name)}</b>
              <div className="muted">{played ? tr(played.name) : reviewing ? t('Repaso') : t('Práctica libre')}</div>
            </div>
            <span className={`chip ${due ? 'due' : ''}`}>{due ? t('{n} para repasar hoy', { n: due }) : t('Todo repasado ✓')}</span>
          </div>
        </>
      }
      actions={(status) =>
        status === 'done' || status === 'failed' ? (
          <>
            <button className="btn" onClick={() => setRun(run + 1)}>
              <RotateCcw size={16} /> {t('Repetir')}
            </button>
            <button className="btn primary" onClick={next}>
              <Shuffle size={16} /> {due ? t('Siguiente repaso') : t('Otra variante')}
            </button>
          </>
        ) : (
          <button className="btn ghost" onClick={next}>
            {t('Saltar')} <ArrowRight size={16} />
          </button>
        )
      }
    />
  );
}

function Streak({ learned, onResult, onGo }: { learned: Picked[]; onResult: (l: CourseLine, p: boolean) => void; onGo: () => void }) {
  const [cur, setCur] = useState<Picked | null>(null);
  const [streak, setStreak] = useState(0);
  const [over, setOver] = useState(false);
  const [best, setBest] = useState(bestStreak);
  const timer = useRef<number>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  if (!learned.length) return <NoneLearned onGo={onGo} />;

  const start = () => {
    setStreak(0);
    setOver(false);
    setCur(pickRandom(learned));
  };

  if (!cur) {
    return (
      <div className="card drill-end">
        <Flame size={36} className="flame" />
        <h3>{t('Modo aleatorio')}</h3>
        <p className="muted">
          {t('Te saldrán variantes aprendidas al azar, una detrás de otra. Si completas una sin errores, sumas 1 a la racha y pasas a la siguiente. Al primer error, se acaba.')}
        </p>
        <p>
          {t('Mejor racha')}: <b className="mono">{best}</b>
        </p>
        <button className="btn primary" onClick={start}>
          <Play size={16} /> {t('Empezar')}
        </button>
      </div>
    );
  }

  return (
    <Drill
      key={`${lineKey(cur.line)}-${streak}`}
      line={cur.line}
      course={cur.course}
      mode="streak"
      runId={0}
      onResult={(perfect) => {
        onResult(cur.line, perfect);
        if (perfect) {
          const n = streak + 1;
          saveBestStreak(n);
          setBest(bestStreak());
          timer.current = window.setTimeout(() => {
            setStreak(n);
            setCur(pickRandom(learned, cur.line));
          }, 1200);
        } else {
          saveBestStreak(streak);
          setBest(bestStreak());
          setOver(true);
        }
      }}
      header={
        <PickedHeader
          p={cur}
          extra={
            <span className="streak-count" title={t('Racha')}>
              <Flame size={20} className="flame" /> {streak}
            </span>
          }
        />
      }
      actions={() =>
        over ? (
          <>
            <span className="muted">{t('Racha final: {n} · Mejor: {best}', { n: streak, best })}</span>
            <button className="btn primary" onClick={start}>
              <RotateCcw size={16} /> {t('Empezar de nuevo')}
            </button>
          </>
        ) : null
      }
    />
  );
}
