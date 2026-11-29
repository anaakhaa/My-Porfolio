import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Eye,
  EyeOff,
  Trophy,
  Cpu,
  User,
  Sparkles,
  SlidersHorizontal,
} from 'lucide-react';
import {
  ROWS,
  COLS,
  Board,
  DifficultyLevel,
  DIFFICULTY_CONFIGS,
  AISearchResult,
  ColumnEval,
  createEmptyBoard,
  cloneBoard,
  getNextOpenRow,
  checkWin,
  isBoardFull,
  computeBestAIMove,
  evaluatePlayerColumns,
} from '../utils/connectFourAI';
import { gameAudio } from '../utils/gameAudio';
import { EXECUTIVE_EASE, modalPanelVariants } from './motionPrimitives';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';
type TurnOwner = 1 | 2; // 1 = Human, 2 = Minimax AI

interface ConnectFourGameModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PREVIEW_BOARD: Board = [
  [0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 2, 0, 0, 0],
  [0, 0, 1, 1, 0, 0, 0],
  [0, 0, 2, 1, 2, 0, 0],
  [0, 1, 2, 2, 1, 0, 0],
  [1, 2, 1, 2, 1, 2, 0],
];

export const ConnectFourGameModal: React.FC<ConnectFourGameModalProps> = ({ isOpen, onClose }) => {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [board, setBoard] = useState<Board>(createEmptyBoard);
  const [turn, setTurn] = useState<TurnOwner>(1);
  const [firstPlayer, setFirstPlayer] = useState<TurnOwner>(1);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('tactical');
  const [showEvaluation, setShowEvaluation] = useState<boolean>(true);
  const [muted, setMuted] = useState<boolean>(false);

  const [hoveredCol, setHoveredCol] = useState<number>(3);
  const [lastMove, setLastMove] = useState<[number, number] | null>(null);
  const [winningLine, setWinningLine] = useState<Array<[number, number]>>([]);
  const [winner, setWinner] = useState<0 | 1 | 2>(0); // 0 = draw/none, 1 = human, 2 = AI
  const [moveCount, setMoveCount] = useState<number>(0);
  const [isAIThinking, setIsAIThinking] = useState<boolean>(false);

  const [lastAIStats, setLastAIStats] = useState<AISearchResult | null>(null);
  const [playerColEvals, setPlayerColEvals] = useState<ColumnEval[]>([]);
  const [scores, setScores] = useState({ player: 0, ai: 0, draws: 0 });

  const aiTimerRef = useRef<number | null>(null);

  const clearAITimer = useCallback(() => {
    if (aiTimerRef.current !== null) {
      window.clearTimeout(aiTimerRef.current);
      aiTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    gameAudio.setMuted(muted);
  }, [muted]);

  useEffect(() => {
    if (!isOpen) {
      clearAITimer();
    }
    return () => clearAITimer();
  }, [isOpen, clearAITimer]);

  const startMatch = useCallback(
    (starter: TurnOwner = firstPlayer) => {
      clearAITimer();
      const fresh = createEmptyBoard();
      setBoard(fresh);
      setTurn(starter);
      setLastMove(null);
      setWinningLine([]);
      setWinner(0);
      setMoveCount(0);
      setIsAIThinking(false);
      setLastAIStats(null);
      setPlayerColEvals([]);
      setGameState('PLAYING');
      gameAudio.playClick();
    },
    [clearAITimer, firstPlayer]
  );

  // Compute live column evaluation readout for the human player's turn when enabled
  useEffect(() => {
    if (!isOpen || gameState !== 'PLAYING' || !showEvaluation || turn !== 1 || isAIThinking) {
      return;
    }
    const evals = evaluatePlayerColumns(board, 3);
    setPlayerColEvals(evals);
  }, [isOpen, gameState, showEvaluation, turn, board, isAIThinking]);

  // Execute Minimax AI turn automatically with realistic 360ms pacing
  useEffect(() => {
    if (!isOpen || gameState !== 'PLAYING' || turn !== 2) return;

    setIsAIThinking(true);
    const depth = DIFFICULTY_CONFIGS[difficulty].depth;

    aiTimerRef.current = window.setTimeout(() => {
      const result = computeBestAIMove(board, depth);
      const row = getNextOpenRow(board, result.bestCol);
      if (row === -1) {
        setIsAIThinking(false);
        return;
      }

      const nextBoard = cloneBoard(board);
      nextBoard[row][result.bestCol] = 2;

      setBoard(nextBoard);
      setLastMove([row, result.bestCol]);
      setMoveCount((prev) => prev + 1);
      setLastAIStats(result);
      setIsAIThinking(false);

      const win = checkWin(nextBoard);
      if (win) {
        setWinner(win.winner);
        setWinningLine(win.line);
        setScores((prev) => ({ ...prev, ai: prev.ai + 1 }));
        setGameState('GAME_OVER');
        gameAudio.playLoss();
      } else if (isBoardFull(nextBoard)) {
        setWinner(0);
        setScores((prev) => ({ ...prev, draws: prev.draws + 1 }));
        setGameState('GAME_OVER');
        gameAudio.playDrop(true);
      } else {
        setTurn(1);
        gameAudio.playDrop(true);
      }
    }, 360);

    return () => clearAITimer();
  }, [isOpen, gameState, turn, board, difficulty, clearAITimer]);

  const handlePlayerDrop = useCallback(
    (col: number) => {
      if (gameState !== 'PLAYING' || turn !== 1 || isAIThinking) return;
      const row = getNextOpenRow(board, col);
      if (row === -1) return;

      const nextBoard = cloneBoard(board);
      nextBoard[row][col] = 1;

      setBoard(nextBoard);
      setLastMove([row, col]);
      setMoveCount((prev) => prev + 1);

      const win = checkWin(nextBoard);
      if (win) {
        setWinner(win.winner);
        setWinningLine(win.line);
        setScores((prev) => ({ ...prev, player: prev.player + 1 }));
        setGameState('GAME_OVER');
        gameAudio.playWin();
      } else if (isBoardFull(nextBoard)) {
        setWinner(0);
        setScores((prev) => ({ ...prev, draws: prev.draws + 1 }));
        setGameState('GAME_OVER');
        gameAudio.playDrop(false);
      } else {
        setTurn(2);
        gameAudio.playDrop(false);
      }
    },
    [board, gameState, isAIThinking, turn]
  );

  // Keyboard shortcuts (1-7 columns, Arrows + Space/Enter, R restart, E eval toggle, M mute, Esc pause)
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        if (gameState === 'PLAYING') {
          setGameState('PAUSED');
        } else if (gameState === 'PAUSED') {
          setGameState('PLAYING');
        } else {
          onClose();
        }
        return;
      }

      if (e.key.toLowerCase() === 'm') {
        setMuted((prev) => !prev);
        return;
      }

      if (e.key.toLowerCase() === 'e') {
        setShowEvaluation((prev) => !prev);
        return;
      }

      if (gameState === 'TITLE_MENU') {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          startMatch(firstPlayer);
        }
        return;
      }

      if (gameState === 'GAME_OVER') {
        if (e.key === 'Enter' || e.key === ' ' || e.key.toLowerCase() === 'r') {
          e.preventDefault();
          startMatch(firstPlayer);
        }
        return;
      }

      if (gameState === 'PLAYING') {
        if (e.key.toLowerCase() === 'r') {
          e.preventDefault();
          startMatch(firstPlayer);
          return;
        }
        if (e.key >= '1' && e.key <= '7') {
          e.preventDefault();
          const col = Number(e.key) - 1;
          setHoveredCol(col);
          handlePlayerDrop(col);
          return;
        }
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          setHoveredCol((prev) => (prev - 1 + COLS) % COLS);
          return;
        }
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          setHoveredCol((prev) => (prev + 1) % COLS);
          return;
        }
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handlePlayerDrop(hoveredCol);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, gameState, firstPlayer, hoveredCol, handlePlayerDrop, startMatch, onClose]);

  const winningSet = useMemo(() => {
    const s = new Set<string>();
    winningLine.forEach(([r, c]) => s.add(`${r}-${c}`));
    return s;
  }, [winningLine]);

  const bestRecommendedCol = useMemo(() => {
    if (playerColEvals.length === 0) return null;
    let best: ColumnEval | null = null;
    for (const item of playerColEvals) {
      if (item.valid && item.score !== null) {
        if (!best || (best.score !== null && item.score > best.score)) {
          best = item;
        }
      }
    }
    return best?.col ?? null;
  }, [playerColEvals]);

  if (!isOpen) return null;

  const activeConfig = DIFFICULTY_CONFIGS[difficulty];

  return (
    <div className="fixed inset-0 z-50 bg-[#f5faf6] text-[#132a1c] flex flex-col overflow-y-auto">
      {/* Compact Game Shell Top Bar */}
      <header className="border-b border-[#cfe3d5] bg-white px-4 sm:px-8 py-3 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              clearAITimer();
              onClose();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f5faf6] hover:bg-[#d9efe0] border border-[#cfe3d5] text-xs font-semibold text-[#132a1c] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#245c3d]" />
            <span>Back to Portfolio</span>
          </button>
          <span className="hidden sm:inline text-xs font-mono text-[#587a64]">
            Minimax Alpha-Beta Arena · {activeConfig.label} (Depth {activeConfig.depth})
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {gameState !== 'TITLE_MENU' && (
            <>
              <button
                type="button"
                onClick={() => setShowEvaluation((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  showEvaluation
                    ? 'bg-[#d9efe0] border-[#7ab893] text-[#132a1c]'
                    : 'bg-white border-[#cfe3d5] text-[#587a64] hover:text-[#132a1c]'
                }`}
                title="Toggle Move Evaluation Readout (E)"
              >
                {showEvaluation ? <Eye className="w-3.5 h-3.5 text-[#245c3d]" /> : <EyeOff className="w-3.5 h-3.5" />}
                <span className="hidden md:inline">AI Eval</span>
              </button>

              <button
                type="button"
                onClick={() => startMatch(firstPlayer)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-[#eef7f0] border border-[#cfe3d5] text-xs font-medium text-[#132a1c] transition-colors whitespace-nowrap shrink-0"
                title="Restart Match (R)"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#245c3d]" />
                <span className="hidden md:inline">Restart</span>
              </button>

              <button
                type="button"
                onClick={() => setGameState((prev) => (prev === 'PAUSED' ? 'PLAYING' : 'PAUSED'))}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-[#eef7f0] border border-[#cfe3d5] text-xs font-medium text-[#132a1c] transition-colors whitespace-nowrap shrink-0"
                title="Pause Match (Esc)"
              >
                <Pause className="w-3.5 h-3.5 text-[#245c3d]" />
                <span className="hidden md:inline">Pause</span>
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => setMuted((prev) => !prev)}
            className="p-2 rounded-lg bg-white hover:bg-[#eef7f0] border border-[#cfe3d5] text-[#3a5a46] hover:text-[#132a1c] transition-colors"
            aria-label={muted ? 'Unmute audio' : 'Mute audio'}
            title={muted ? 'Unmute (M)' : 'Mute (M)'}
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#245c3d]" />}
          </button>
        </div>
      </header>

      {/* Main Game Viewport */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-8 relative">
        {gameState === 'TITLE_MENU' ? (
          /* TITLE SCREEN */
          <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Side: Bespoke SVG Lockup & Setup */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-4">
                <svg
                  viewBox="0 0 72 72"
                  className="w-16 h-16 flex-shrink-0"
                  aria-hidden="true"
                >
                  <rect x="4" y="4" width="64" height="64" rx="16" fill="#d9efe0" stroke="#7ab893" strokeWidth="2" />
                  <circle cx="22" cy="24" r="7" fill="#245c3d" />
                  <circle cx="36" cy="36" r="7" fill="#d97706" />
                  <circle cx="50" cy="48" r="7" fill="#245c3d" />
                  <circle cx="36" cy="24" r="7" fill="#ffffff" stroke="#a8d5ba" strokeWidth="1.5" />
                  <circle cx="22" cy="48" r="7" fill="#d97706" />
                  <circle cx="50" cy="24" r="7" fill="#245c3d" />
                  <line x1="22" y1="24" x2="50" y2="48" stroke="#245c3d" strokeWidth="1.5" strokeDasharray="3 2" />
                </svg>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-[#245c3d] font-semibold">
                    Interactive AI Search Demo
                  </p>
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-[#132a1c] tracking-tight">
                    Minimax Connect-4
                  </h1>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#3a5a46] leading-relaxed max-w-xl">
                Challenge an adversarial game-tree agent powered by Minimax with Alpha-Beta pruning and center-first move ordering. Inspect real-time column evaluations as you play.
              </p>

              {/* Difficulty Selector */}
              <div className="space-y-2">
                <label className="text-xs font-mono font-semibold text-[#587a64] uppercase tracking-wider flex items-center gap-1.5">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#245c3d]" />
                  <span>Select AI Search Depth</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {(Object.keys(DIFFICULTY_CONFIGS) as DifficultyLevel[]).map((key) => {
                    const cfg = DIFFICULTY_CONFIGS[key];
                    const selected = difficulty === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => {
                          setDifficulty(key);
                          gameAudio.playClick();
                        }}
                        className={`p-3.5 rounded-2xl border text-left transition-all ${
                          selected
                            ? 'bg-[#245c3d] border-[#245c3d] text-white shadow-sm'
                            : 'bg-white border-[#cfe3d5] hover:border-[#7ab893] text-[#132a1c]'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-bold mb-1">
                          <span>{cfg.label}</span>
                          <span className={`font-mono ${selected ? 'text-[#d9efe0]' : 'text-[#245c3d]'}`}>
                            D{cfg.depth}
                          </span>
                        </div>
                        <p className={`text-[11px] leading-snug ${selected ? 'text-[#eef7f0]' : 'text-[#587a64]'}`}>
                          {cfg.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Match Options Row */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1 p-1 bg-white border border-[#cfe3d5] rounded-xl">
                  <button
                    type="button"
                    onClick={() => setFirstPlayer(1)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      firstPlayer === 1 ? 'bg-[#245c3d] text-white font-semibold' : 'text-[#3a5a46] hover:text-[#132a1c]'
                    }`}
                  >
                    You Move First
                  </button>
                  <button
                    type="button"
                    onClick={() => setFirstPlayer(2)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      firstPlayer === 2 ? 'bg-[#245c3d] text-white font-semibold' : 'text-[#3a5a46] hover:text-[#132a1c]'
                    }`}
                  >
                    AI Moves First
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setShowEvaluation((prev) => !prev)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    showEvaluation
                      ? 'bg-[#d9efe0] border-[#7ab893] text-[#132a1c]'
                      : 'bg-white border-[#cfe3d5] text-[#587a64]'
                  }`}
                >
                  {showEvaluation ? <Eye className="w-3.5 h-3.5 text-[#245c3d]" /> : <EyeOff className="w-3.5 h-3.5" />}
                  <span>Move Evaluation Readout: {showEvaluation ? 'On' : 'Off'}</span>
                </button>
              </div>

              <div className="pt-2 space-y-3">
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => startMatch(firstPlayer)}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#245c3d] hover:bg-[#1c4a31] text-white font-bold text-sm shadow-md transition-colors whitespace-nowrap"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Start Match</span>
                </motion.button>

                <p className="text-xs font-mono text-[#587a64]">
                  1–7 or Click Column to Drop · R Restart · E Toggle AI Eval · Esc Pause · M Mute
                </p>
              </div>
            </div>

            {/* Right Side: Live Architectural Board Preview */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="bg-white border border-[#cfe3d5] rounded-3xl p-5 sm:p-6 shadow-lg w-full max-w-md">
                <div className="flex items-center justify-between text-xs font-mono text-[#587a64] mb-4">
                  <span>6 × 7 Tactical Matrix</span>
                  <span>Alpha-Beta Pruning</span>
                </div>
                <div className="bg-[#d9efe0] border border-[#a8d5ba] rounded-2xl p-3 sm:p-4 grid grid-cols-7 gap-2">
                  {PREVIEW_BOARD.map((row, rIdx) =>
                    row.map((cell, cIdx) => (
                      <div
                        key={`${rIdx}-${cIdx}`}
                        className="aspect-square rounded-full bg-white border border-[#cfe3d5] flex items-center justify-center p-1"
                      >
                        {cell === 1 && (
                          <div className="w-full h-full rounded-full bg-[#245c3d] border-2 border-[#163d28] shadow-inner" />
                        )}
                        {cell === 2 && (
                          <div className="w-full h-full rounded-full bg-[#d97706] border-2 border-[#b45309] shadow-inner" />
                        )}
                      </div>
                    ))
                  )}
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-[#3a5a46]">
                  <span className="inline-flex items-center gap-2 font-medium">
                    <span className="w-3 h-3 rounded-full bg-[#245c3d] inline-block" />
                    You (Emerald)
                  </span>
                  <span className="inline-flex items-center gap-2 font-medium">
                    <span className="w-3 h-3 rounded-full bg-[#d97706] inline-block" />
                    Minimax AI (Amber)
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* ACTIVE PLAYFIELD */
          <div className="w-full max-w-4xl flex flex-col items-center">
            {/* Compact Perimeter HUD (Above Board, Never Obstructs Playfield) */}
            <div className="w-full bg-white border border-[#cfe3d5] rounded-2xl px-4 py-3 mb-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4 text-xs font-mono tabular-nums">
                <span className="inline-flex items-center gap-2 font-bold text-[#132a1c]">
                  <span className="w-3 h-3 rounded-full bg-[#245c3d] inline-block" />
                  <User className="w-3.5 h-3.5 text-[#245c3d]" />
                  You: {scores.player}
                </span>
                <span className="text-[#cfe3d5]">|</span>
                <span className="text-[#587a64]">Draws: {scores.draws}</span>
                <span className="text-[#cfe3d5]">|</span>
                <span className="inline-flex items-center gap-2 font-bold text-[#132a1c]">
                  <span className="w-3 h-3 rounded-full bg-[#d97706] inline-block" />
                  <Cpu className="w-3.5 h-3.5 text-[#d97706]" />
                  AI: {scores.ai}
                </span>
              </div>

              <div className="flex items-center gap-3 text-xs font-semibold">
                <span className="font-mono tabular-nums text-[#587a64]">Move #{moveCount}</span>
                <span className="px-3 py-1 rounded-lg bg-[#f5faf6] border border-[#cfe3d5] text-[#132a1c]">
                  {gameState === 'GAME_OVER'
                    ? winner === 1
                      ? 'Victory: You Connected 4'
                      : winner === 2
                        ? 'Minimax AI Connected 4'
                        : 'Match Draw'
                    : isAIThinking || turn === 2
                      ? `Minimax AI Searching (Depth ${activeConfig.depth})...`
                      : 'Your Turn · Drop a Disc'}
                </span>
              </div>
            </div>

            {/* Optional Move Evaluation Readout Row (per-column scores) */}
            {showEvaluation && (
              <div className="w-full max-w-[540px] mb-2 px-3 sm:px-4">
                <div className="grid grid-cols-7 gap-2 text-center">
                  {Array.from({ length: COLS }, (_, col) => {
                    const evalEntry = playerColEvals.find((e) => e.col === col);
                    const isBest = bestRecommendedCol === col && turn === 1 && !isAIThinking;
                    return (
                      <div
                        key={col}
                        className={`py-1 rounded-lg text-[11px] font-mono tabular-nums border transition-colors ${
                          isBest
                            ? 'bg-[#245c3d] text-white border-[#245c3d] font-bold'
                            : 'bg-white text-[#587a64] border-[#cfe3d5]'
                        }`}
                        title={`Column ${col + 1} Minimax heuristic score`}
                      >
                        {turn === 1 && evalEntry ? evalEntry.label : `C${col + 1}`}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Hover Drop Preview Rail */}
            <div className="w-full max-w-[540px] px-3 sm:px-4 mb-1.5">
              <div className="grid grid-cols-7 gap-2">
                {Array.from({ length: COLS }, (_, col) => {
                  const canDrop = gameState === 'PLAYING' && turn === 1 && !isAIThinking && getNextOpenRow(board, col) !== -1;
                  const showPreview = canDrop && hoveredCol === col;
                  return (
                    <div key={col} className="h-7 flex items-center justify-center">
                      {showPreview && (
                        <motion.div
                          layoutId="dropPreviewDisc"
                          transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                          className="w-6 h-6 rounded-full bg-[#245c3d]/85 border-2 border-[#163d28]"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 6x7 Interactive Connect-4 Playfield */}
            <div className="w-full max-w-[540px] bg-[#d9efe0] border-2 border-[#7ab893] rounded-3xl p-3 sm:p-4 shadow-lg">
              <div className="grid grid-cols-7 gap-2">
                {Array.from({ length: COLS }, (_, col) => {
                  const colValid = getNextOpenRow(board, col) !== -1 && gameState === 'PLAYING' && turn === 1 && !isAIThinking;
                  return (
                    <button
                      key={col}
                      type="button"
                      disabled={!colValid}
                      onMouseEnter={() => setHoveredCol(col)}
                      onFocus={() => setHoveredCol(col)}
                      onClick={() => handlePlayerDrop(col)}
                      aria-label={`Drop disc in column ${col + 1}`}
                      className={`flex flex-col gap-2 p-0.5 rounded-2xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#245c3d] ${
                        colValid ? 'cursor-pointer hover:bg-[#c5e5cf]/70' : 'cursor-default'
                      }`}
                    >
                      {Array.from({ length: ROWS }, (_, row) => {
                        const cell = board[row][col];
                        const isWinningCell = winningSet.has(`${row}-${col}`);
                        const isLastMove = lastMove?.[0] === row && lastMove?.[1] === col;

                        return (
                          <div
                            key={`${row}-${col}`}
                            className={`w-full aspect-square min-h-[40px] rounded-full bg-white border flex items-center justify-center p-1 transition-all ${
                              isWinningCell
                                ? 'border-[#245c3d] ring-2 ring-[#245c3d] ring-offset-1'
                                : 'border-[#cfe3d5]'
                            }`}
                          >
                            {cell !== 0 && (
                              <motion.div
                                initial={isLastMove ? { y: -140, opacity: 0.7 } : false}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ duration: 0.19, ease: EXECUTIVE_EASE }}
                                className={`w-full h-full rounded-full relative flex items-center justify-center ${
                                  cell === 1
                                    ? 'bg-[#245c3d] border-2 border-[#163d28]'
                                    : 'bg-[#d97706] border-2 border-[#b45309]'
                                }`}
                              >
                                <span
                                  className={`w-1/2 h-1/2 rounded-full border ${
                                    cell === 1 ? 'border-[#a8d5ba]/45' : 'border-amber-200/50'
                                  }`}
                                />
                              </motion.div>
                            )}
                          </div>
                        );
                      })}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* AI Telemetry & Control Hint Footer */}
            <div className="w-full max-w-[540px] mt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-[#587a64]">
              <span className="tabular-nums">
                {lastAIStats
                  ? `Last AI search: ${lastAIStats.nodesEvaluated.toLocaleString()} nodes · ${lastAIStats.branchesPruned.toLocaleString()} pruned · ${lastAIStats.searchTimeMs} ms`
                  : `Difficulty: ${activeConfig.label} (Depth ${activeConfig.depth})`}
              </span>
              <span>Keys: 1–7 Drop · R Restart</span>
            </div>
          </div>
        )}

        {/* PAUSED & GAME OVER OVERLAYS */}
        <AnimatePresence>
          {(gameState === 'PAUSED' || gameState === 'GAME_OVER') && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-20 bg-[#132a1c]/45 flex items-center justify-center p-4"
            >
              <motion.div
                variants={modalPanelVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="bg-white border border-[#cfe3d5] rounded-3xl max-w-md w-full p-7 shadow-2xl text-center space-y-5"
              >
                {gameState === 'PAUSED' ? (
                  <>
                    <div className="w-12 h-12 rounded-2xl bg-[#d9efe0] border border-[#a8d5ba] text-[#245c3d] flex items-center justify-center mx-auto">
                      <Pause className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-extrabold text-[#132a1c]">Match Paused</h2>
                      <p className="text-xs text-[#587a64] mt-1 font-mono">
                        {activeConfig.label} Mode · Move #{moveCount}
                      </p>
                    </div>
                    <div className="flex flex-col gap-2.5">
                      <button
                        type="button"
                        onClick={() => setGameState('PLAYING')}
                        className="w-full py-3 rounded-xl bg-[#245c3d] hover:bg-[#1c4a31] text-white font-bold text-sm transition-colors"
                      >
                        Resume Match
                      </button>
                      <button
                        type="button"
                        onClick={() => startMatch(firstPlayer)}
                        className="w-full py-2.5 rounded-xl bg-[#f5faf6] hover:bg-[#eef7f0] border border-[#cfe3d5] text-[#132a1c] font-semibold text-sm transition-colors"
                      >
                        Restart Match
                      </button>
                      <button
                        type="button"
                        onClick={() => setGameState('TITLE_MENU')}
                        className="w-full py-2.5 rounded-xl bg-white hover:bg-[#f5faf6] border border-[#cfe3d5] text-[#3a5a46] font-medium text-sm transition-colors"
                      >
                        Change Difficulty
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <div
                      className={`w-14 h-14 rounded-2xl border flex items-center justify-center mx-auto ${
                        winner === 1
                          ? 'bg-[#d9efe0] border-[#a8d5ba] text-[#245c3d]'
                          : winner === 2
                            ? 'bg-amber-50 border-amber-200 text-amber-700'
                            : 'bg-[#f5faf6] border-[#cfe3d5] text-[#3a5a46]'
                      }`}
                    >
                      {winner === 1 ? <Trophy className="w-7 h-7" /> : winner === 2 ? <Cpu className="w-7 h-7" /> : <Sparkles className="w-7 h-7" />}
                    </div>
                    <div>
                      <h2 className="text-2xl font-extrabold text-[#132a1c]">
                        {winner === 1 ? 'Victory!' : winner === 2 ? 'Minimax AI Wins' : 'Draw Game'}
                      </h2>
                      <p className="text-sm text-[#3a5a46] mt-1">
                        {winner === 1
                          ? `You outsmarted the Depth-${activeConfig.depth} Alpha-Beta engine in ${moveCount} moves.`
                          : winner === 2
                            ? `The Depth-${activeConfig.depth} Minimax engine connected four in ${moveCount} total moves.`
                            : `All 42 slots filled in a balanced ${moveCount}-move stalemate.`}
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2 bg-[#f5faf6] border border-[#cfe3d5] rounded-2xl p-3 text-xs font-mono tabular-nums">
                      <div>
                        <div className="text-[#587a64]">You</div>
                        <div className="text-base font-bold text-[#132a1c]">{scores.player}</div>
                      </div>
                      <div>
                        <div className="text-[#587a64]">Draws</div>
                        <div className="text-base font-bold text-[#132a1c]">{scores.draws}</div>
                      </div>
                      <div>
                        <div className="text-[#587a64]">AI</div>
                        <div className="text-base font-bold text-[#132a1c]">{scores.ai}</div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <button
                        type="button"
                        onClick={() => startMatch(firstPlayer)}
                        className="flex-1 py-3 rounded-xl bg-[#245c3d] hover:bg-[#1c4a31] text-white font-bold text-sm transition-colors whitespace-nowrap"
                      >
                        Play Again
                      </button>
                      <button
                        type="button"
                        onClick={() => setGameState('TITLE_MENU')}
                        className="flex-1 py-3 rounded-xl bg-[#f5faf6] hover:bg-[#eef7f0] border border-[#cfe3d5] text-[#132a1c] font-semibold text-sm transition-colors whitespace-nowrap"
                      >
                        Title Menu
                      </button>
                    </div>
                  </>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
