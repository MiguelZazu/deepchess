// Board editor of the analysis view: set up any position by hand (drag pieces on the board, add
// them from the palette, drag them off the board or erase them), choose the side to move and the
// castling rights, or paste a FEN / PGN. The result is analysed as a free board from that position.
import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { Chessboard, ChessboardProvider, SparePiece, type ChessboardOptions, type PieceRenderObject } from 'react-chessboard';
import { Chess, validateFen } from 'chess.js';
import { ClipboardPaste, Copy, Eraser, FlipVertical2, Hand, RotateCcw, Trash2, X } from 'lucide-react';
import { t } from '../i18n';
import { useLook } from '../lib/look';
import { PIECE_CODES } from '../lib/appearance';
import { summaryFromPgn } from '../lib/pgn';
import type { GameSummary } from '../lib/types';

const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
type Pos = Record<string, string>; // square → piece code (wK, bP…)
type Tool = string | 'erase' | null; // piece code to place, eraser, or move pieces
type Rights = { K: boolean; Q: boolean; k: boolean; q: boolean };

function fromFen(fen: string): { pos: Pos; turn: 'w' | 'b'; rights: Rights } {
  const [board, turn = 'w', castling = '-'] = fen.trim().split(/\s+/);
  const pos: Pos = {};
  board.split('/').forEach((row, r) => {
    let f = 0;
    for (const ch of row) {
      if (/\d/.test(ch)) f += Number(ch);
      else {
        const code = (ch === ch.toUpperCase() ? 'w' : 'b') + ch.toUpperCase();
        pos[`${'abcdefgh'[f]}${8 - r}`] = code;
        f++;
      }
    }
  });
  return {
    pos,
    turn: turn === 'b' ? 'b' : 'w',
    rights: { K: castling.includes('K'), Q: castling.includes('Q'), k: castling.includes('k'), q: castling.includes('q') },
  };
}

/** Castling rights that the position allows (king and rook on their starting squares). */
function possible(pos: Pos): Rights {
  return {
    K: pos.e1 === 'wK' && pos.h1 === 'wR',
    Q: pos.e1 === 'wK' && pos.a1 === 'wR',
    k: pos.e8 === 'bK' && pos.h8 === 'bR',
    q: pos.e8 === 'bK' && pos.a8 === 'bR',
  };
}

function toFen(pos: Pos, turn: 'w' | 'b', rights: Rights): string {
  const rows: string[] = [];
  for (let r = 8; r >= 1; r--) {
    let row = '';
    let empty = 0;
    for (const f of 'abcdefgh') {
      const p = pos[`${f}${r}`];
      if (!p) {
        empty++;
        continue;
      }
      if (empty) row += empty;
      empty = 0;
      row += p[0] === 'w' ? p[1] : p[1].toLowerCase();
    }
    rows.push(row + (empty ? empty : ''));
  }
  const ok = possible(pos);
  const castle = (['K', 'Q', 'k', 'q'] as const).filter((c) => rights[c] && ok[c]).join('') || '-';
  return `${rows.join('/')} ${turn} ${castle} - 0 1`;
}

/** Why the position can't be analysed (empty list = it can). */
function problems(pos: Pos, fen: string): string[] {
  const out: string[] = [];
  const count = (c: string) => Object.values(pos).filter((p) => p === c).length;
  if (count('wK') !== 1) out.push(count('wK') ? t('Solo puede haber un rey blanco.') : t('Falta el rey blanco.'));
  if (count('bK') !== 1) out.push(count('bK') ? t('Solo puede haber un rey negro.') : t('Falta el rey negro.'));
  if (Object.entries(pos).some(([sq, p]) => p[1] === 'P' && (sq[1] === '1' || sq[1] === '8')))
    out.push(t('No puede haber peones en la primera ni en la última fila.'));
  if (out.length) return out;
  const v = validateFen(fen);
  if (!v.ok) return [v.error ?? t('Posición no válida.')];
  // The side that is not to move can't be in check (it would be the other side's turn to capture the king).
  const parts = fen.split(' ');
  parts[1] = parts[1] === 'w' ? 'b' : 'w';
  try {
    if (new Chess(parts.join(' ')).inCheck()) out.push(t('El bando que no mueve está en jaque: cambia el turno.'));
  } catch {
    /* validated above */
  }
  return out;
}

interface Props {
  initialFen: string;
  orientation: 'white' | 'black';
  onClose: () => void;
  /** Analyse this position on the free board. */
  onPosition: (fen: string) => void;
  /** Open a pasted PGN as a game. */
  onGame: (g: GameSummary) => void;
}

export function PositionEditor({ initialFen, orientation: initialOrientation, onClose, onPosition, onGame }: Props) {
  const init = useMemo(() => fromFen(initialFen), [initialFen]);
  const [pos, setPos] = useState<Pos>(init.pos);
  const [turn, setTurn] = useState<'w' | 'b'>(init.turn);
  const [rights, setRights] = useState<Rights>(init.rights);
  const [tool, setTool] = useState<Tool>(null);
  const [orientation, setOrientation] = useState(initialOrientation);
  const [paste, setPaste] = useState('');
  const [pasteError, setPasteError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const look = useLook();

  const fen = toFen(pos, turn, rights);
  const errors = problems(pos, fen);
  const can = possible(pos);
  const [fenText, setFenText] = useState(fen);
  useEffect(() => setFenText(fen), [fen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.documentElement.classList.add('m-locked');
    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('m-locked');
    };
  }, [onClose]);

  const load = (f: string) => {
    const p = fromFen(f);
    setPos(p.pos);
    setTurn(p.turn);
    setRights(p.rights);
  };
  const place = (sq: string, code: string | null) =>
    setPos((p) => {
      const n = { ...p };
      if (code) n[sq] = code;
      else delete n[sq];
      return n;
    });

  // Pieces drawn with the app's look (uploaded / chosen set), like the normal board.
  const pieces = useMemo<PieceRenderObject | undefined>(() => {
    if (!look.pieces) return undefined;
    const urls = look.pieces;
    return Object.fromEntries(
      PIECE_CODES.map((c) => [
        c,
        () => <img src={urls[c]} alt="" draggable={false} style={{ width: '100%', height: '100%', display: 'block', objectFit: 'contain', pointerEvents: 'none' }} />,
      ]),
    ) as PieceRenderObject;
  }, [look.pieces]);

  const options: ChessboardOptions = {
    id: 'position-editor',
    position: Object.fromEntries(Object.entries(pos).map(([sq, p]) => [sq, { pieceType: p }])),
    boardOrientation: orientation,
    animationDurationInMs: 0,
    pieces,
    showNotation: look.coords,
    lightSquareStyle: look.light,
    darkSquareStyle: look.dark,
    lightSquareNotationStyle: { color: look.lightNotation, fontWeight: 700 },
    darkSquareNotationStyle: { color: look.darkNotation, fontWeight: 700 },
    boardStyle: { borderRadius: 6, overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.35)', ...look.board },
    allowDragging: true,
    allowDragOffBoard: true,
    allowDrawingArrows: false,
    onPieceDrop: ({ piece, sourceSquare, targetSquare }) => {
      if (piece.isSparePiece) {
        if (targetSquare) place(targetSquare, piece.pieceType);
        return !!targetSquare;
      }
      setPos((p) => {
        const n = { ...p };
        const code = n[sourceSquare];
        delete n[sourceSquare];
        if (targetSquare && code) n[targetSquare] = code; // dropped off the board: removed
        return n;
      });
      return true;
    },
    onSquareClick: ({ square }) => {
      if (tool === 'erase') place(square, null);
      else if (tool) place(square, pos[square] === tool ? null : tool);
    },
    onSquareRightClick: ({ square }) => place(square, null),
  };

  const loadPaste = () => {
    const text = paste.trim();
    if (!text) return;
    setPasteError(null);
    if (validateFen(text).ok || /^[pnbrqkPNBRQK1-8]+(\/[pnbrqkPNBRQK1-8]+){7}$/.test(text.split(/\s+/)[0])) {
      load(text.split(/\s+/).length === 1 ? `${text} w - - 0 1` : text);
      setPaste('');
      return;
    }
    try {
      onGame(summaryFromPgn(text));
    } catch {
      setPasteError(t('No es un FEN ni un PGN válido.'));
    }
  };

  const toolBtn = (code: Tool, content: React.ReactNode, label: string) => (
    <button key={String(code)} className={`pe-tool${tool === code ? ' active' : ''}`} onClick={() => setTool(tool === code ? null : code)} aria-label={label} title={label}>
      {content}
    </button>
  );
  const palette = (color: 'w' | 'b') => (
    <div className="pe-palette">
      {['K', 'Q', 'R', 'B', 'N', 'P'].map((p) =>
        toolBtn(
          `${color}${p}`,
          <span className="pe-spare">
            <SparePiece pieceType={`${color}${p}`} />
          </span>,
          `${color === 'w' ? t('Blancas') : t('Negras')} ${p}`,
        ),
      )}
    </div>
  );

  const check = (c: keyof Rights, label: string) => (
    <label className={`pe-check${can[c] ? '' : ' off'}`}>
      <input type="checkbox" checked={rights[c] && can[c]} disabled={!can[c]} onChange={(e) => setRights({ ...rights, [c]: e.target.checked })} /> {label}
    </label>
  );

  return createPortal(
    <div className="pe-backdrop" onClick={onClose}>
      <div className="pe" role="dialog" aria-label={t('Editar posición')} onClick={(e) => e.stopPropagation()}>
        <div className="pe-head">
          <b>{t('Editar posición')}</b>
          <button className="icon-btn" onClick={onClose} aria-label={t('Cerrar')}>
            <X size={20} />
          </button>
        </div>
        <ChessboardProvider options={options}>
          <div className="pe-body">
            <div className="pe-boardcol">
              {palette(orientation === 'white' ? 'b' : 'w')}
              <div className="pe-board board-wrap" style={{ cursor: tool ? 'copy' : undefined } as CSSProperties}>
                <Chessboard />
              </div>
              {palette(orientation === 'white' ? 'w' : 'b')}
              <div className="pe-palette pe-tools">
                {toolBtn(null, <Hand size={18} />, t('Mover piezas'))}
                {toolBtn('erase', <Eraser size={18} />, t('Borrar piezas'))}
              </div>
              <p className="fine-print pe-help">
                {t('Arrastra las piezas para moverlas o sácalas del tablero para quitarlas. Para añadir, arrastra una pieza de la paleta o elígela y pulsa las casillas. Clic derecho borra.')}
              </p>
            </div>
            <div className="pe-side">
              <div className="pe-group">
                <span className="pe-label">{t('Turno')}</span>
                <div className="segmented">
                  <button className={turn === 'w' ? 'active' : ''} onClick={() => setTurn('w')}>
                    {t('Juegan blancas')}
                  </button>
                  <button className={turn === 'b' ? 'active' : ''} onClick={() => setTurn('b')}>
                    {t('Juegan negras')}
                  </button>
                </div>
              </div>
              <div className="pe-group">
                <span className="pe-label">{t('Enroques')}</span>
                <div className="pe-checks">
                  {check('K', t('Blancas O-O'))}
                  {check('Q', t('Blancas O-O-O'))}
                  {check('k', t('Negras O-O'))}
                  {check('q', t('Negras O-O-O'))}
                </div>
              </div>
              <div className="pe-row">
                <button className="btn small" onClick={() => load(START)}>
                  <RotateCcw size={14} /> {t('Posición inicial')}
                </button>
                <button className="btn small" onClick={() => setPos({})}>
                  <Trash2 size={14} /> {t('Vaciar tablero')}
                </button>
                <button className="btn small" onClick={() => setOrientation((o) => (o === 'white' ? 'black' : 'white'))}>
                  <FlipVertical2 size={14} /> {t('Girar')}
                </button>
              </div>
              <div className="pe-group">
                <span className="pe-label">FEN</span>
                <div className="pe-fen">
                  <input
                    className="input mono"
                    value={fenText}
                    spellCheck={false}
                    onChange={(e) => {
                      setFenText(e.target.value);
                      if (validateFen(e.target.value.trim()).ok) load(e.target.value.trim());
                    }}
                  />
                  <button
                    className="icon-btn"
                    onClick={() => {
                      void navigator.clipboard?.writeText(fen);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 1500);
                    }}
                    aria-label={t('Copiar FEN')}
                    title={copied ? t('Copiado') : t('Copiar FEN')}
                  >
                    <Copy size={16} />
                  </button>
                </div>
              </div>
              <div className="pe-group">
                <span className="pe-label">{t('Pegar FEN o PGN')}</span>
                <textarea
                  className="input"
                  rows={3}
                  value={paste}
                  onChange={(e) => setPaste(e.target.value)}
                  placeholder={t('Un FEN pone esa posición en el tablero; un PGN abre la partida entera.')}
                />
                {pasteError && <p className="sync-error">{pasteError}</p>}
                <button className="btn small" onClick={loadPaste} disabled={!paste.trim()}>
                  <ClipboardPaste size={14} /> {t('Cargar')}
                </button>
              </div>
              {errors.length > 0 && (
                <ul className="pe-errors">
                  {errors.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              )}
              <div className="pe-actions">
                <button className="btn ghost" onClick={onClose}>
                  {t('Cancelar')}
                </button>
                <button className="btn primary" disabled={errors.length > 0} onClick={() => onPosition(fen)}>
                  {t('Analizar esta posición')}
                </button>
              </div>
            </div>
          </div>
        </ChessboardProvider>
      </div>
    </div>,
    document.body,
  );
}
