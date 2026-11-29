export const ROWS = 6;
export const COLS = 7;

export type CellValue = 0 | 1 | 2; // 0 = Empty, 1 = Player (Human), 2 = AI (Minimax)
export type Board = CellValue[][];
export type DifficultyLevel = 'casual' | 'tactical' | 'grandmaster';

export interface DifficultyConfig {
  id: DifficultyLevel;
  label: string;
  depth: number;
  description: string;
}

export const DIFFICULTY_CONFIGS: Record<DifficultyLevel, DifficultyConfig> = {
  casual: {
    id: 'casual',
    label: 'Casual',
    depth: 2,
    description: '2-ply lookahead · Fast, approachable play',
  },
  tactical: {
    id: 'tactical',
    label: 'Tactical',
    depth: 4,
    description: '4-ply Alpha-Beta · Blocks threats & sets forks',
  },
  grandmaster: {
    id: 'grandmaster',
    label: 'Grandmaster',
    depth: 6,
    description: '6-ply Alpha-Beta · Deep center-ordered search',
  },
};

export interface ColumnEval {
  col: number;
  valid: boolean;
  score: number | null;
  label: string;
}

export interface AISearchResult {
  bestCol: number;
  bestScore: number;
  nodesEvaluated: number;
  branchesPruned: number;
  searchTimeMs: number;
  columnEvaluations: ColumnEval[];
}

export interface WinResult {
  winner: 1 | 2;
  line: Array<[number, number]>;
}

const CENTER_ORDER = [3, 2, 4, 1, 5, 0, 6];
const WIN_SCORE = 1_000_000;

export function createEmptyBoard(): Board {
  return Array.from({ length: ROWS }, () => Array<CellValue>(COLS).fill(0));
}

export function cloneBoard(board: Board): Board {
  return board.map((row) => [...row]);
}

export function getNextOpenRow(board: Board, col: number): number {
  if (col < 0 || col >= COLS) return -1;
  for (let r = ROWS - 1; r >= 0; r--) {
    if (board[r][col] === 0) return r;
  }
  return -1;
}

export function getValidColumns(board: Board): number[] {
  return CENTER_ORDER.filter((col) => board[0][col] === 0);
}

export function isBoardFull(board: Board): boolean {
  for (let c = 0; c < COLS; c++) {
    if (board[0][c] === 0) return false;
  }
  return true;
}

export function checkWin(board: Board): WinResult | null {
  // Horizontal
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c <= COLS - 4; c++) {
      const p = board[r][c];
      if (p !== 0 && p === board[r][c + 1] && p === board[r][c + 2] && p === board[r][c + 3]) {
        return {
          winner: p,
          line: [[r, c], [r, c + 1], [r, c + 2], [r, c + 3]],
        };
      }
    }
  }

  // Vertical
  for (let r = 0; r <= ROWS - 4; r++) {
    for (let c = 0; c < COLS; c++) {
      const p = board[r][c];
      if (p !== 0 && p === board[r + 1][c] && p === board[r + 2][c] && p === board[r + 3][c]) {
        return {
          winner: p,
          line: [[r, c], [r + 1, c], [r + 2, c], [r + 3, c]],
        };
      }
    }
  }

  // Diagonal down-right
  for (let r = 0; r <= ROWS - 4; r++) {
    for (let c = 0; c <= COLS - 4; c++) {
      const p = board[r][c];
      if (p !== 0 && p === board[r + 1][c + 1] && p === board[r + 2][c + 2] && p === board[r + 3][c + 3]) {
        return {
          winner: p,
          line: [[r, c], [r + 1, c + 1], [r + 2, c + 2], [r + 3, c + 3]],
        };
      }
    }
  }

  // Diagonal up-right
  for (let r = 3; r < ROWS; r++) {
    for (let c = 0; c <= COLS - 4; c++) {
      const p = board[r][c];
      if (p !== 0 && p === board[r - 1][c + 1] && p === board[r - 2][c + 2] && p === board[r - 3][c + 3]) {
        return {
          winner: p,
          line: [[r, c], [r - 1, c + 1], [r - 2, c + 2], [r - 3, c + 3]],
        };
      }
    }
  }

  return null;
}

function evaluateWindow(window: CellValue[], aiPlayer: CellValue): number {
  const humanPlayer: CellValue = aiPlayer === 2 ? 1 : 2;
  let aiCount = 0;
  let humanCount = 0;
  let emptyCount = 0;

  for (let i = 0; i < 4; i++) {
    if (window[i] === aiPlayer) aiCount++;
    else if (window[i] === humanPlayer) humanCount++;
    else emptyCount++;
  }

  if (aiCount === 4) return 10_000;
  if (humanCount === 4) return -10_000;
  if (aiCount === 3 && emptyCount === 1) return 18;
  if (aiCount === 2 && emptyCount === 2) return 4;
  if (humanCount === 3 && emptyCount === 1) return -22;
  if (humanCount === 2 && emptyCount === 2) return -3;
  return 0;
}

function scoreBoard(board: Board, aiPlayer: CellValue): number {
  let score = 0;

  // Center column control bonus
  const centerCol = Math.floor(COLS / 2);
  let centerCount = 0;
  for (let r = 0; r < ROWS; r++) {
    if (board[r][centerCol] === aiPlayer) centerCount++;
  }
  score += centerCount * 6;

  // Horizontal windows
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c <= COLS - 4; c++) {
      score += evaluateWindow(
        [board[r][c], board[r][c + 1], board[r][c + 2], board[r][c + 3]],
        aiPlayer
      );
    }
  }

  // Vertical windows
  for (let c = 0; c < COLS; c++) {
    for (let r = 0; r <= ROWS - 4; r++) {
      score += evaluateWindow(
        [board[r][c], board[r + 1][c], board[r + 2][c], board[r + 3][c]],
        aiPlayer
      );
    }
  }

  // Positive slope diagonals
  for (let r = 0; r <= ROWS - 4; r++) {
    for (let c = 0; c <= COLS - 4; c++) {
      score += evaluateWindow(
        [board[r][c], board[r + 1][c + 1], board[r + 2][c + 2], board[r + 3][c + 3]],
        aiPlayer
      );
    }
  }

  // Negative slope diagonals
  for (let r = 3; r < ROWS; r++) {
    for (let c = 0; c <= COLS - 4; c++) {
      score += evaluateWindow(
        [board[r][c], board[r - 1][c + 1], board[r - 2][c + 2], board[r - 3][c + 3]],
        aiPlayer
      );
    }
  }

  return score;
}

function formatEvalScore(score: number): string {
  if (score >= WIN_SCORE - 100) return 'WIN';
  if (score <= -(WIN_SCORE - 100)) return 'LOSS';
  if (score > 0) return `+${score}`;
  return `${score}`;
}

export function computeBestAIMove(board: Board, depth: number): AISearchResult {
  const startTime = performance.now();
  let nodesEvaluated = 0;
  let branchesPruned = 0;

  const validCols = getValidColumns(board);
  const workingBoard = cloneBoard(board);

  function minimax(
    b: Board,
    remainingDepth: number,
    alpha: number,
    beta: number,
    maximizing: boolean
  ): number {
    nodesEvaluated += 1;

    const win = checkWin(b);
    if (win) {
      if (win.winner === 2) return WIN_SCORE + remainingDepth;
      return -(WIN_SCORE + remainingDepth);
    }

    const moves = getValidColumns(b);
    if (moves.length === 0) return 0;
    if (remainingDepth === 0) {
      return scoreBoard(b, 2);
    }

    if (maximizing) {
      let maxEval = -Infinity;
      for (let i = 0; i < moves.length; i++) {
        const col = moves[i];
        const row = getNextOpenRow(b, col);
        b[row][col] = 2;
        const evalScore = minimax(b, remainingDepth - 1, alpha, beta, false);
        b[row][col] = 0;

        if (evalScore > maxEval) maxEval = evalScore;
        if (evalScore > alpha) alpha = evalScore;
        if (alpha >= beta) {
          branchesPruned += moves.length - 1 - i;
          break;
        }
      }
      return maxEval;
    } else {
      let minEval = Infinity;
      for (let i = 0; i < moves.length; i++) {
        const col = moves[i];
        const row = getNextOpenRow(b, col);
        b[row][col] = 1;
        const evalScore = minimax(b, remainingDepth - 1, alpha, beta, true);
        b[row][col] = 0;

        if (evalScore < minEval) minEval = evalScore;
        if (evalScore < beta) beta = evalScore;
        if (alpha >= beta) {
          branchesPruned += moves.length - 1 - i;
          break;
        }
      }
      return minEval;
    }
  }

  let bestCol = validCols[0] ?? 0;
  let bestScore = -Infinity;
  const evalByCol = new Map<number, number>();

  let alpha = -Infinity;
  const beta = Infinity;

  for (const col of validCols) {
    const row = getNextOpenRow(workingBoard, col);
    workingBoard[row][col] = 2;
    const score = minimax(workingBoard, Math.max(0, depth - 1), alpha, beta, false);
    workingBoard[row][col] = 0;

    evalByCol.set(col, score);
    if (score > bestScore) {
      bestScore = score;
      bestCol = col;
    }
    if (score > alpha) alpha = score;
  }

  const columnEvaluations: ColumnEval[] = Array.from({ length: COLS }, (_, col) => {
    const score = evalByCol.get(col) ?? null;
    return {
      col,
      valid: score !== null,
      score,
      label: score !== null ? formatEvalScore(score) : 'FULL',
    };
  });

  const searchTimeMs = Math.max(0.1, Number((performance.now() - startTime).toFixed(1)));

  return {
    bestCol,
    bestScore,
    nodesEvaluated,
    branchesPruned,
    searchTimeMs,
    columnEvaluations,
  };
}

/**
 * Evaluates current board columns from the human player's perspective
 * when the user requests live Move Evaluation Readout during their turn.
 */
export function evaluatePlayerColumns(board: Board, depth = 3): ColumnEval[] {
  const validCols = getValidColumns(board);
  const workingBoard = cloneBoard(board);
  const evalByCol = new Map<number, number>();

  function minimaxHuman(
    b: Board,
    remainingDepth: number,
    alpha: number,
    beta: number,
    maximizingHuman: boolean
  ): number {
    const win = checkWin(b);
    if (win) {
      if (win.winner === 1) return WIN_SCORE + remainingDepth;
      return -(WIN_SCORE + remainingDepth);
    }

    const moves = getValidColumns(b);
    if (moves.length === 0) return 0;
    if (remainingDepth === 0) return scoreBoard(b, 1);

    if (maximizingHuman) {
      let maxEval = -Infinity;
      for (const col of moves) {
        const row = getNextOpenRow(b, col);
        b[row][col] = 1;
        const val = minimaxHuman(b, remainingDepth - 1, alpha, beta, false);
        b[row][col] = 0;
        if (val > maxEval) maxEval = val;
        if (val > alpha) alpha = val;
        if (alpha >= beta) break;
      }
      return maxEval;
    } else {
      let minEval = Infinity;
      for (const col of moves) {
        const row = getNextOpenRow(b, col);
        b[row][col] = 2;
        const val = minimaxHuman(b, remainingDepth - 1, alpha, beta, true);
        b[row][col] = 0;
        if (val < minEval) minEval = val;
        if (val < beta) beta = val;
        if (alpha >= beta) break;
      }
      return minEval;
    }
  }

  for (const col of validCols) {
    const row = getNextOpenRow(workingBoard, col);
    workingBoard[row][col] = 1;
    const score = minimaxHuman(workingBoard, Math.max(0, depth - 1), -Infinity, Infinity, false);
    workingBoard[row][col] = 0;
    evalByCol.set(col, score);
  }

  return Array.from({ length: COLS }, (_, col) => {
    const score = evalByCol.get(col) ?? null;
    return {
      col,
      valid: score !== null,
      score,
      label: score !== null ? formatEvalScore(score) : 'FULL',
    };
  });
}
