import { memo, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { Chessboard, type ChessboardOptions } from 'react-chessboard';
import { Chess, type Square } from 'chess.js';
import type { Classification } from '../lib/types';
import { useLook } from '../lib/look';
import { hexA, PIECE_CODES } from '../lib/appearance';
import { CLASS_META, ClassIcon } from './ClassIcon';
import { moveSound, playSound } from '../lib/sound';

export interface BoardArrow {
  from: string;
  to: string;
  color: string;
}

interface Props {
  fen: string;
  orientation: 'white' | 'black';
  lastMove?: { from: string; to: string };
  badge?: { square: string; classification: Classification };
  arrows?: BoardArrow[];
  onMove?: (from: string, to: string, promotion?: string) => boolean;
  id?: string;
  /** Extra square tints, e.g. a hint: { e2: 'rgba(...)' }. */
  highlights?: Record<string, string>;
  /** Allow premoves for the side at the bottom (if enabled in the settings). */
  premove?: boolean;
  /** Free input: every click on a square is reported and the board itself never moves a piece. */
  onSquare?: (square: string) => void;
}

// The board only needs to redraw when what it shows changes. Its parent (e.g. the analysis view)
// re-renders many times per second while the engine thinks; without this every update redrew the
// 64 squares and could make piece animations stutter.
const StableChessboard = memo(Chessboard);

const PREMOVE_TINT = 'rgba(214, 69, 65, 0.55)';
/** Square marked with a right click (like Chess.com). */
const MARK_TINT = 'rgba(235, 97, 80, 0.8)';

export function Board({ fen, orientation, lastMove, badge, arrows = [], onMove, id = 'deepchess-board', highlights, premove, onSquare }: Props) {
  const [selected, setSelected] = useState<string | null>(null);
  const look = useLook();
  const me = orientation === 'white' ? 'w' : 'b';
  const turn = fen.split(' ')[1];
  // Premove: while it is the opponent's turn the player can queue one move; it is played as soon as
  // the position changes to the player's turn (if it is still legal).
  const premoving = !!premove && look.premove && turn !== me;
  const [queued, setQueued] = useState<{ from: string; to: string } | null>(null);
  const onMoveRef = useRef(onMove);
  onMoveRef.current = onMove;
  const onSquareRef = useRef(onSquare);
  onSquareRef.current = onSquare;
  // Right-click marks: toggled with a right click, cleared by a left click or a new position,
  // the same way as the arrows drawn with the right button.
  const [marks, setMarks] = useState<string[]>([]);
  useEffect(() => setMarks([]), [fen, id]);

  useEffect(() => {
    if (!queued || turn !== me || !onMoveRef.current) return;
    const q = queued;
    setQueued(null);
    const chess = new Chess(fen);
    const piece = chess.get(q.from as Square);
    const legal = chess.moves({ square: q.from as Square, verbose: true }).some((m) => m.to === q.to);
    if (!piece || piece.color !== me || !legal) return;
    const isPromo = piece.type === 'p' && (q.to[1] === '8' || q.to[1] === '1');
    onMoveRef.current(q.from, q.to, isPromo ? 'q' : undefined);
  }, [fen, turn, me, queued, onMove]);

  // Sound whenever the position changes through a move (played, replied or stepped through).
  const prevFen = useRef<string | null>(null);
  useEffect(() => {
    const prev = prevFen.current;
    prevFen.current = fen;
    if (prev === null || prev === fen || !lastMove) return;
    playSound(moveSound(prev, fen, lastMove));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fen]);

  // Forget a queued move when the board is reused for another game or the feature is turned off.
  useEffect(() => setQueued(null), [id, orientation, premove, look.premove]);

  const pieces = useMemo(() => {
    if (!look.pieces) return undefined;
    const urls = look.pieces;
    return Object.fromEntries(
      PIECE_CODES.map((c) => [
        c,
        () => (
          <img
            src={urls[c]}
            alt=""
            draggable={false}
            style={{ width: '100%', height: '100%', display: 'block', objectFit: 'contain', pointerEvents: 'none' }}
          />
        ),
      ]),
    );
  }, [look.pieces]);

  const targets = useMemo(() => {
    if (!selected || premoving) return [] as string[];
    try {
      return new Chess(fen).moves({ square: selected as Square, verbose: true }).map((m) => m.to);
    } catch {
      return [];
    }
  }, [fen, selected]);

  const tryMove = (from: string, to: string) => {
    const chess = new Chess(fen);
    const piece = chess.get(from as Square);
    const isPromo = piece?.type === 'p' && (to[1] === '8' || to[1] === '1');
    return onMoveRef.current?.(from, to, isPromo ? 'q' : undefined) ?? false;
  };

  type Handlers = Required<Pick<ChessboardOptions, 'canDragPiece' | 'onPieceDrop' | 'onSquareRightClick' | 'onSquareMouseDown' | 'onSquareClick'>>;
  const handlers: Handlers = {
    canDragPiece: ({ piece }) => (premoving ? piece.pieceType[0] === me : true),
    onPieceDrop: ({ sourceSquare, targetSquare }) => {
      setSelected(null);
      if (!targetSquare || sourceSquare === targetSquare) return false;
      if (premoving) {
        setQueued({ from: sourceSquare, to: targetSquare });
        return false;
      }
      return tryMove(sourceSquare, targetSquare);
    },
    onSquareRightClick: ({ square }) => {
      // A right click first cancels a queued premove; otherwise it marks / unmarks the square.
      if (queued || (premoving && selected)) {
        setQueued(null);
        setSelected(null);
        return;
      }
      setMarks((m) => (m.includes(square) ? m.filter((x) => x !== square) : [...m, square]));
    },
    onSquareMouseDown: (_, e) => {
      if (e.button === 0 && marks.length) setMarks([]);
    },
    onSquareClick: ({ square, piece }) => {
      if (onSquareRef.current) {
        onSquareRef.current(square);
        return;
      }
      if (premoving) {
        if (selected && square !== selected && !(piece && piece.pieceType[0] === me)) {
          setQueued({ from: selected, to: square });
          setSelected(null);
        } else if (piece && piece.pieceType[0] === me) {
          setSelected(square === selected ? null : square);
        } else {
          setQueued(null);
          setSelected(null);
        }
        return;
      }
      if (!onMove) return;
      if (selected && targets.includes(square)) {
        tryMove(selected, square);
        setSelected(null);
        return;
      }
      const turn = fen.split(' ')[1];
      if (piece && piece.pieceType[0] === turn) setSelected(square === selected ? null : square);
      else setSelected(null);
    },
  };
  const handlersRef = useRef(handlers);
  handlersRef.current = handlers;
  // Stable wrappers so the memoised options below don't change when only the callbacks do.
  const h = useMemo<Handlers>(
    () => ({
      canDragPiece: (a) => handlersRef.current.canDragPiece(a),
      onPieceDrop: (a) => handlersRef.current.onPieceDrop(a),
      onSquareRightClick: (a) => handlersRef.current.onSquareRightClick(a),
      onSquareMouseDown: (a, e) => handlersRef.current.onSquareMouseDown(a, e),
      onSquareClick: (a) => handlersRef.current.onSquareClick(a),
    }),
    [],
  );

  const arrowsKey = arrows.map((a) => a.from + a.to + a.color).join('|');
  const highlightsKey = JSON.stringify(highlights ?? {});
  const canMove = !!onMove;
  const options = useMemo<ChessboardOptions>(() => {
    const squareStyles: Record<string, CSSProperties> = {};
    const lm = look.lastMove;
    if (lastMove && lm.style !== 'off') {
      const base = badge && lm.classColor ? CLASS_META[badge.classification].color : look.highlight;
      const style: CSSProperties =
        lm.style === 'border'
          ? { boxShadow: `inset 0 0 0 4px ${hexA(base, Math.min(1, lm.opacity + 0.4))}` }
          : { boxShadow: `inset 0 0 0 200px ${hexA(base, lm.opacity)}` };
      if (lm.from) squareStyles[lastMove.from] = style;
      squareStyles[lastMove.to] = style;
    }
    for (const [sq, color] of Object.entries(highlights ?? {})) squareStyles[sq] = { boxShadow: `inset 0 0 0 200px ${color}` };
    if (queued) {
      squareStyles[queued.from] = { boxShadow: `inset 0 0 0 200px ${PREMOVE_TINT}` };
      squareStyles[queued.to] = { boxShadow: `inset 0 0 0 200px ${PREMOVE_TINT}` };
    }
    for (const sq of marks) squareStyles[sq] = { ...squareStyles[sq], boxShadow: `inset 0 0 0 200px ${MARK_TINT}` };
    if (selected) squareStyles[selected] = { boxShadow: `inset 0 0 0 200px ${premoving ? PREMOVE_TINT : hexA(look.highlight, 0.55)}` };
    for (const t of targets) {
      squareStyles[t] = {
        ...squareStyles[t],
        backgroundImage: 'radial-gradient(circle, rgba(10,20,40,0.32) 22%, transparent 24%)',
      };
    }

    return {
      id,
      position: fen,
      boardOrientation: orientation,
      animationDurationInMs: 130,
      pieces,
      showNotation: look.coords,
      lightSquareStyle: look.light,
      darkSquareStyle: look.dark,
      lightSquareNotationStyle: { color: look.lightNotation, fontWeight: 700 },
      darkSquareNotationStyle: { color: look.darkNotation, fontWeight: 700 },
      boardStyle: { borderRadius: 6, overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.35)', ...look.board },
      squareStyles,
      arrows: arrows.map((a) => ({ startSquare: a.from, endSquare: a.to, color: a.color })),
      allowDrawingArrows: true,
      clearArrowsOnPositionChange: true,
      allowDragging: canMove || premoving,
      canDragPiece: h.canDragPiece,
      onPieceDrop: h.onPieceDrop,
      onSquareRightClick: h.onSquareRightClick,
      onSquareMouseDown: h.onSquareMouseDown,
      onSquareClick: h.onSquareClick,
      squareRenderer: ({ square, children }) => (
        // react-chessboard skips `squareStyles` when a custom renderer is used, so apply them here.
        <div style={{ position: 'relative', width: '100%', height: '100%', ...squareStyles[square] }}>
          {children}
          {badge && badge.square === square && (
            <div className="square-badge">
              <ClassIcon c={badge.classification} size={26} />
            </div>
          )}
        </div>
      ),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fen, orientation, lastMove?.from, lastMove?.to, badge?.square, badge?.classification, arrowsKey, highlightsKey, queued, marks, selected, targets, premoving, look, pieces, id, canMove, me, h]);

  return (
    <div
      className="board-wrap"
      // A press on the board clears any text selection and never starts a native drag (see styles.css).
      onPointerDownCapture={(e) => {
        if (e.button === 0) window.getSelection()?.removeAllRanges();
      }}
      onDragStartCapture={(e) => e.preventDefault()}
    >
      <StableChessboard options={options} />
    </div>
  );
}
