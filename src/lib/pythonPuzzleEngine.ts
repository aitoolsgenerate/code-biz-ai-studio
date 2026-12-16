import { Direction, GridCoord, LevelItem, PythonLevel, TileKind } from '../data/pythonLevels';

export type StepEventKind =
  | 'start'
  | 'move'
  | 'turn'
  | 'collect'
  | 'push'
  | 'build'
  | 'print'
  | 'error'
  | 'win';

export interface ExecutionSnapshot {
  stepIndex: number;
  line: number;
  event: StepEventKind;
  message: string;
  playerRow: number;
  playerCol: number;
  playerDir: Direction;
  collectedIds: string[];
  woodCount: number;
  crates: GridCoord[];
  bridges: GridCoord[];
  gateUnlocked: boolean;
  prints: string[];
}

export interface ExecutionResult {
  success: boolean;
  errorMessage: string | null;
  errorLine: number | null;
  snapshots: ExecutionSnapshot[];
  finalPrints: string[];
}

const DIR_DELTA: Record<Direction, { dr: number; dc: number }> = {
  N: { dr: -1, dc: 0 },
  E: { dr: 0, dc: 1 },
  S: { dr: 1, dc: 0 },
  W: { dr: 0, dc: -1 },
};

const LEFT_TURN: Record<Direction, Direction> = { N: 'W', W: 'S', S: 'E', E: 'N' };
const RIGHT_TURN: Record<Direction, Direction> = { N: 'E', E: 'S', S: 'W', W: 'N' };

interface ParsedLine {
  lineNumber: number;
  indent: number;
  text: string;
}

const stripInlineComment = (raw: string): string => {
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch === "'" && !inDouble && raw[i - 1] !== '\\') inSingle = !inSingle;
    else if (ch === '"' && !inSingle && raw[i - 1] !== '\\') inDouble = !inDouble;
    else if (ch === '#' && !inSingle && !inDouble) {
      return raw.slice(0, i);
    }
  }
  return raw;
};

const splitArgs = (rawArgs: string): string[] => {
  const args: string[] = [];
  let current = '';
  let inSingle = false;
  let inDouble = false;
  let depth = 0;

  for (let i = 0; i < rawArgs.length; i++) {
    const ch = rawArgs[i];
    if (ch === "'" && !inDouble && rawArgs[i - 1] !== '\\') inSingle = !inSingle;
    else if (ch === '"' && !inSingle && rawArgs[i - 1] !== '\\') inDouble = !inDouble;
    else if (!inSingle && !inDouble) {
      if (ch === '(' || ch === '[') depth++;
      else if (ch === ')' || ch === ']') depth--;
      else if (ch === ',' && depth === 0) {
        if (current.trim()) args.push(current.trim());
        current = '';
        continue;
      }
    }
    current += ch;
  }
  if (current.trim()) args.push(current.trim());
  return args;
};

const evalExpr = (exprRaw: string, env: Record<string, string | number>): string | number => {
  const expr = exprRaw.trim();
  if (!expr) return '';

  // f-string support: f"Hello {name}"
  if (
    (expr.startsWith('f"') && expr.endsWith('"')) ||
    (expr.startsWith("f'") && expr.endsWith("'"))
  ) {
    const inner = expr.slice(2, -1);
    return inner.replace(/\{([^}]+)\}/g, (_, key) => {
      const val = evalExpr(key, env);
      return String(val);
    });
  }

  // String literal
  if (
    (expr.startsWith('"') && expr.endsWith('"')) ||
    (expr.startsWith("'") && expr.endsWith("'"))
  ) {
    return expr.slice(1, -1);
  }

  // Numeric literal
  if (/^-?\d+(\.\d+)?$/.test(expr)) {
    return Number(expr);
  }

  // Simple variable lookup
  if (/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(expr)) {
    if (expr in env) return env[expr];
    throw new Error(`NameError: name '${expr}' is not defined`);
  }

  // Simple binary arithmetic (+, -, *)
  const matchAdd = expr.match(/^(.+?)\s*([+\-*])\s*(.+)$/);
  if (matchAdd) {
    const left = evalExpr(matchAdd[1], env);
    const op = matchAdd[2];
    const right = evalExpr(matchAdd[3], env);
    if (op === '+') {
      if (typeof left === 'number' && typeof right === 'number') return left + right;
      return String(left) + String(right);
    }
    if (typeof left === 'number' && typeof right === 'number') {
      return op === '-' ? left - right : left * right;
    }
  }

  throw new Error(`Unsupported expression: ${expr}`);
};

export function executePythonLevel(level: PythonLevel, sourceCode: string): ExecutionResult {
  const rawLines = sourceCode.split('\n');
  const parsedLines: ParsedLine[] = [];

  for (let i = 0; i < rawLines.length; i++) {
    const cleaned = stripInlineComment(rawLines[i]).replace(/\s+$/, '');
    if (!cleaned.trim()) continue;
    const indent = cleaned.length - cleaned.trimStart().length;
    parsedLines.push({
      lineNumber: i + 1,
      indent,
      text: cleaned.trim(),
    });
  }

  // Mutable simulation state
  let playerRow = level.start.row;
  let playerCol = level.start.col;
  let playerDir: Direction = level.start.dir;
  const collectedIds = new Set<string>();
  let woodCount = 0;
  const crates: GridCoord[] = level.crates.map((c) => ({ ...c }));
  const bridges: GridCoord[] = [];
  let gateUnlocked = !level.requiredPrintKeyword;
  const prints: string[] = [];
  let playerImported = false;
  let aborted = false;
  let errorMessage: string | null = null;
  let errorLine: number | null = null;

  const snapshots: ExecutionSnapshot[] = [
    {
      stepIndex: 0,
      line: 1,
      event: 'start',
      message: 'Ready to run your Python script.',
      playerRow,
      playerCol,
      playerDir,
      collectedIds: [],
      woodCount: 0,
      crates: crates.map((c) => ({ ...c })),
      bridges: [],
      gateUnlocked,
      prints: [],
    },
  ];

  const pushSnapshot = (line: number, event: StepEventKind, message: string) => {
    if (snapshots.length > 450) {
      throw new Error('RuntimeError: Maximum step limit exceeded (possible infinite loop).');
    }
    snapshots.push({
      stepIndex: snapshots.length,
      line,
      event,
      message,
      playerRow,
      playerCol,
      playerDir,
      collectedIds: Array.from(collectedIds),
      woodCount,
      crates: crates.map((c) => ({ ...c })),
      bridges: bridges.map((b) => ({ ...b })),
      gateUnlocked,
      prints: [...prints],
    });
  };

  const failAt = (line: number, msg: string) => {
    aborted = true;
    errorMessage = msg;
    errorLine = line;
    pushSnapshot(line, 'error', msg);
  };

  const getTileAt = (r: number, c: number): TileKind => {
    if (r < 0 || r >= level.rows || c < 0 || c >= level.cols) return 'wall';
    return level.grid[r][c];
  };

  const hasBridgeAt = (r: number, c: number) => bridges.some((b) => b.row === r && b.col === c);
  const crateIndexAt = (r: number, c: number) => crates.findIndex((cr) => cr.row === r && cr.col === c);
  const uncollectedItemAt = (r: number, c: number): LevelItem | undefined =>
    level.items.find((it) => it.row === r && it.col === c && !collectedIds.has(it.id));

  const requireImport = (line: number): boolean => {
    if (!playerImported) {
      failAt(line, "NameError: name 'player' is not defined. Add 'import player' at the top.");
      return false;
    }
    return true;
  };

  const doMoveForward = (line: number, steps: number) => {
    if (!requireImport(line)) return;
    if (steps < 0 || !Number.isInteger(steps)) {
      failAt(line, 'ValueError: move_forward() expects a positive integer.');
      return;
    }
    for (let s = 0; s < steps; s++) {
      if (aborted) return;
      const { dr, dc } = DIR_DELTA[playerDir];
      const nr = playerRow + dr;
      const nc = playerCol + dc;
      const tile = getTileAt(nr, nc);

      if (tile === 'wall') {
        failAt(line, 'Blocked by trees! Turn left or right before moving into an obstacle.');
        return;
      }
      if (tile === 'water' && !hasBridgeAt(nr, nc)) {
        failAt(
          line,
          'Water blocks the path! Collect timber and call player.build() in front of the river.'
        );
        return;
      }
      if (tile === 'gate' && !gateUnlocked) {
        failAt(
          line,
          `The security gate is locked! Call print("${level.requiredPrintKeyword ?? 'OPEN'}") first.`
        );
        return;
      }
      if (crateIndexAt(nr, nc) !== -1) {
        failAt(line, 'A crate is blocking the path! Call player.push() to move it.');
        return;
      }

      playerRow = nr;
      playerCol = nc;
      pushSnapshot(line, 'move', `Moved forward to (${nr}, ${nc}).`);
    }
  };

  const doTurnLeft = (line: number) => {
    if (!requireImport(line)) return;
    playerDir = LEFT_TURN[playerDir];
    pushSnapshot(line, 'turn', `Turned left — now facing ${playerDir}.`);
  };

  const doTurnRight = (line: number) => {
    if (!requireImport(line)) return;
    playerDir = RIGHT_TURN[playerDir];
    pushSnapshot(line, 'turn', `Turned right — now facing ${playerDir}.`);
  };

  const doCollect = (line: number) => {
    if (!requireImport(line)) return;
    let item = uncollectedItemAt(playerRow, playerCol);
    if (!item) {
      const { dr, dc } = DIR_DELTA[playerDir];
      item = uncollectedItemAt(playerRow + dr, playerCol + dc);
    }
    if (!item) {
      failAt(line, 'Nothing to collect here. Move onto an item tile before calling player.collect().');
      return;
    }
    collectedIds.add(item.id);
    if (item.kind === 'wood') woodCount += 1;
    pushSnapshot(
      line,
      'collect',
      item.kind === 'wood'
        ? 'Collected timber bundle (+1 wood).'
        : item.kind === 'coin'
          ? 'Collected golden coin!'
          : 'Collected crystal gem!'
    );
  };

  const doPush = (line: number) => {
    if (!requireImport(line)) return;
    const { dr, dc } = DIR_DELTA[playerDir];
    const targetR = playerRow + dr;
    const targetC = playerCol + dc;
    const cIdx = crateIndexAt(targetR, targetC);
    if (cIdx === -1) {
      failAt(line, 'No crate directly in front of you to push.');
      return;
    }
    const destR = targetR + dr;
    const destC = targetC + dc;
    const destTile = getTileAt(destR, destC);
    if (
      destTile === 'wall' ||
      (destTile === 'water' && !hasBridgeAt(destR, destC)) ||
      (destTile === 'gate' && !gateUnlocked) ||
      crateIndexAt(destR, destC) !== -1
    ) {
      failAt(line, 'Cannot push crate — the space behind it is blocked.');
      return;
    }
    crates[cIdx] = { row: destR, col: destC };
    pushSnapshot(line, 'push', `Pushed crate to (${destR}, ${destC}).`);
  };

  const doBuild = (line: number) => {
    if (!requireImport(line)) return;
    if (woodCount < 1) {
      failAt(line, 'You need timber first! Move to the timber bundle and call player.collect().');
      return;
    }
    const { dr, dc } = DIR_DELTA[playerDir];
    const targetR = playerRow + dr;
    const targetC = playerCol + dc;
    const targetTile = getTileAt(targetR, targetC);
    if (targetTile !== 'water' || hasBridgeAt(targetR, targetC)) {
      failAt(line, 'Stand directly facing a water tile before calling player.build().');
      return;
    }
    woodCount -= 1;
    bridges.push({ row: targetR, col: targetC });
    pushSnapshot(line, 'build', 'Built a wooden bridge across the river!');
  };

  const functions: Record<string, { params: string[]; body: ParsedLine[] }> = {};
  const globalEnv: Record<string, string | number> = {};

  const collectBlock = (startIdx: number, parentIndent: number): { block: ParsedLine[]; nextIdx: number } => {
    const block: ParsedLine[] = [];
    let idx = startIdx;
    while (idx < parsedLines.length && parsedLines[idx].indent > parentIndent) {
      block.push(parsedLines[idx]);
      idx++;
    }
    return { block, nextIdx: idx };
  };

  const executeBlock = (lines: ParsedLine[], env: Record<string, string | number>) => {
    let i = 0;
    while (i < lines.length && !aborted) {
      const current = lines[i];
      const text = current.text;
      const line = current.lineNumber;

      try {
        if (text === 'import player' || text.startsWith('from player import')) {
          playerImported = true;
          i++;
          continue;
        }

        if (text === 'pass') {
          i++;
          continue;
        }

        // Function definition: def foo(x):
        const defMatch = text.match(/^def\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*\(([^)]*)\)\s*:$/);
        if (defMatch) {
          const fnName = defMatch[1];
          const params = defMatch[2]
            .split(',')
            .map((p) => p.trim())
            .filter(Boolean);
          const { block, nextIdx } = collectBlock(i + 1, current.indent);
          if (block.length === 0) {
            failAt(line, `IndentationError: expected an indented block after 'def ${fnName}'`);
            return;
          }
          functions[fnName] = { params, body: block };
          i = nextIdx;
          continue;
        }

        // For loop: for i in range(...):
        const forMatch = text.match(/^for\s+([a-zA-Z_][a-zA-Z0-9_]*)\s+in\s+range\(([^)]+)\)\s*:$/);
        if (forMatch) {
          const loopVar = forMatch[1];
          const rangeArgs = splitArgs(forMatch[2]).map((a) => Number(evalExpr(a, env)));
          let start = 0;
          let stop = 0;
          if (rangeArgs.length === 1) {
            stop = rangeArgs[0];
          } else if (rangeArgs.length >= 2) {
            start = rangeArgs[0];
            stop = rangeArgs[1];
          }
          if (Number.isNaN(start) || Number.isNaN(stop)) {
            failAt(line, 'TypeError: range() arguments must be integers.');
            return;
          }
          const { block, nextIdx } = collectBlock(i + 1, current.indent);
          if (block.length === 0) {
            failAt(line, 'IndentationError: expected an indented block inside for loop.');
            return;
          }
          const safeStop = Math.min(stop, start + 100);
          for (let val = start; val < safeStop && !aborted; val++) {
            env[loopVar] = val;
            executeBlock(block, env);
          }
          i = nextIdx;
          continue;
        }

        // print(...)
        const printMatch = text.match(/^print\((.*)\)$/);
        if (printMatch) {
          const args = splitArgs(printMatch[1]).map((a) => String(evalExpr(a, env)));
          const output = args.join(' ');
          prints.push(output);
          if (
            level.requiredPrintKeyword &&
            output.toUpperCase().includes(level.requiredPrintKeyword.toUpperCase())
          ) {
            gateUnlocked = true;
          }
          pushSnapshot(
            line,
            'print',
            gateUnlocked && level.requiredPrintKeyword
              ? `Printed "${output}" — security gate unlocked!`
              : `Printed "${output}"`
          );
          i++;
          continue;
        }

        // player.method(...)
        const playerCallMatch = text.match(/^player\.([a-zA-Z_][a-zA-Z0-9_]*)\(([^)]*)\)$/);
        if (playerCallMatch) {
          const method = playerCallMatch[1];
          const rawArg = playerCallMatch[2].trim();
          if (method === 'move_forward') {
            const steps = rawArg ? Number(evalExpr(rawArg, env)) : 1;
            doMoveForward(line, steps);
          } else if (method === 'turn_left') {
            doTurnLeft(line);
          } else if (method === 'turn_right') {
            doTurnRight(line);
          } else if (method === 'collect') {
            doCollect(line);
          } else if (method === 'push') {
            doPush(line);
          } else if (method === 'build') {
            doBuild(line);
          } else {
            failAt(line, `AttributeError: module 'player' has no attribute '${method}'`);
          }
          i++;
          continue;
        }

        // Variable assignment: x = expr
        const assignMatch = text.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*(.+)$/);
        if (assignMatch && !text.includes('==')) {
          env[assignMatch[1]] = evalExpr(assignMatch[2], env);
          i++;
          continue;
        }

        // Custom function call: my_fn(...)
        const fnCallMatch = text.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\(([^)]*)\)$/);
        if (fnCallMatch) {
          const fnName = fnCallMatch[1];
          const fnDef = functions[fnName];
          if (!fnDef) {
            failAt(line, `NameError: name '${fnName}' is not defined`);
            return;
          }
          const callArgs = splitArgs(fnCallMatch[2]).map((a) => evalExpr(a, env));
          const localEnv: Record<string, string | number> = { ...env };
          fnDef.params.forEach((p, idx) => {
            if (idx < callArgs.length) localEnv[p] = callArgs[idx];
          });
          executeBlock(fnDef.body, localEnv);
          i++;
          continue;
        }

        failAt(line, `SyntaxError: could not parse statement '${text}'`);
        return;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Python execution error';
        failAt(line, message);
        return;
      }
    }
  };

  executeBlock(parsedLines, globalEnv);

  if (aborted) {
    return {
      success: false,
      errorMessage,
      errorLine,
      snapshots,
      finalPrints: prints,
    };
  }

  // Evaluate victory conditions at the end of execution
  const endTile = getTileAt(playerRow, playerCol);
  const allItemsCollected = collectedIds.size >= level.requiredItemsCount;
  const allCratesOnPads =
    !level.requireAllCratesOnPads ||
    crates.every((cr) => getTileAt(cr.row, cr.col) === 'pad');

  const lastLine = parsedLines.length > 0 ? parsedLines[parsedLines.length - 1].lineNumber : 1;

  if (endTile !== 'star') {
    const msg = 'Your script finished, but the explorer has not reached the star yet.';
    return {
      success: false,
      errorMessage: msg,
      errorLine: lastLine,
      snapshots: [
        ...snapshots,
        {
          ...snapshots[snapshots.length - 1],
          stepIndex: snapshots.length,
          line: lastLine,
          event: 'error',
          message: msg,
        },
      ],
      finalPrints: prints,
    };
  }

  if (!allItemsCollected) {
    const msg = `Reached the star, but you still need to collect ${
      level.requiredItemsCount - collectedIds.size
    } more item(s).`;
    return {
      success: false,
      errorMessage: msg,
      errorLine: lastLine,
      snapshots: [
        ...snapshots,
        {
          ...snapshots[snapshots.length - 1],
          stepIndex: snapshots.length,
          line: lastLine,
          event: 'error',
          message: msg,
        },
      ],
      finalPrints: prints,
    };
  }

  if (!allCratesOnPads) {
    const msg = 'Reached the star, but the crate must be pushed onto the pressure pad.';
    return {
      success: false,
      errorMessage: msg,
      errorLine: lastLine,
      snapshots: [
        ...snapshots,
        {
          ...snapshots[snapshots.length - 1],
          stepIndex: snapshots.length,
          line: lastLine,
          event: 'error',
          message: msg,
        },
      ],
      finalPrints: prints,
    };
  }

  const winSnapshot: ExecutionSnapshot = {
    ...snapshots[snapshots.length - 1],
    stepIndex: snapshots.length,
    line: lastLine,
    event: 'win',
    message: `Level ${level.number} complete! All objectives solved.`,
  };

  return {
    success: true,
    errorMessage: null,
    errorLine: null,
    snapshots: [...snapshots, winSnapshot],
    finalPrints: prints,
  };
}
