export type Direction = 'N' | 'E' | 'S' | 'W';

export type TileKind = 'wall' | 'floor' | 'water' | 'pad' | 'gate' | 'star';

export type ItemKind = 'gem' | 'wood' | 'coin';

export interface GridCoord {
  row: number;
  col: number;
}

export interface LevelItem {
  id: string;
  kind: ItemKind;
  row: number;
  col: number;
}

export interface PythonLevel {
  id: string;
  number: number;
  chapter: string;
  title: string;
  subtitle: string;
  concept: string;
  objectives: string[];
  rows: number;
  cols: number;
  grid: TileKind[][];
  start: { row: number; col: number; dir: Direction };
  items: LevelItem[];
  crates: GridCoord[];
  requiredPrintKeyword?: string;
  requiredItemsCount: number;
  requireAllCratesOnPads?: boolean;
  instructions: string[];
  commands: { code: string; description: string }[];
  hint: string;
  starterCode: string;
  solutionCode: string;
}

const makeGrid = (rows: number, cols: number, layout: string[]): {
  grid: TileKind[][];
  start: { row: number; col: number; dir: Direction };
  items: LevelItem[];
  crates: GridCoord[];
} => {
  const grid: TileKind[][] = [];
  let start: { row: number; col: number; dir: Direction } = { row: 1, col: 1, dir: 'E' };
  const items: LevelItem[] = [];
  const crates: GridCoord[] = [];
  let itemIdx = 0;

  for (let r = 0; r < rows; r++) {
    const rowTiles: TileKind[] = [];
    const line = layout[r] ?? '';
    for (let c = 0; c < cols; c++) {
      const ch = line[c] ?? '#';
      switch (ch) {
        case '#':
          rowTiles.push('wall');
          break;
        case '~':
          rowTiles.push('water');
          break;
        case 'P':
          rowTiles.push('pad');
          break;
        case 'D':
          rowTiles.push('gate');
          break;
        case '*':
          rowTiles.push('star');
          break;
        case 'N':
        case 'E':
        case 'S':
        case 'W':
          rowTiles.push('floor');
          start = { row: r, col: c, dir: ch };
          break;
        case 'G':
          rowTiles.push('floor');
          items.push({ id: `gem_${++itemIdx}`, kind: 'gem', row: r, col: c });
          break;
        case 'O':
          rowTiles.push('floor');
          items.push({ id: `coin_${++itemIdx}`, kind: 'coin', row: r, col: c });
          break;
        case 'T':
          rowTiles.push('floor');
          items.push({ id: `wood_${++itemIdx}`, kind: 'wood', row: r, col: c });
          break;
        case 'C':
          rowTiles.push('floor');
          crates.push({ row: r, col: c });
          break;
        default:
          rowTiles.push('floor');
      }
    }
    grid.push(rowTiles);
  }

  return { grid, start, items, crates };
};

export const PYTHON_LEVELS: PythonLevel[] = [
  (() => {
    const parsed = makeGrid(5, 7, [
      '#######',
      '#..##.#',
      '#E...*#',
      '#.#.#.#',
      '#######',
    ]);
    return {
      id: 'intro-level1',
      number: 1,
      chapter: 'Chapter 1 · Basics',
      title: 'Starting Out',
      subtitle: 'Write your first Python commands to guide the explorer to the golden exit star.',
      concept: 'Python Environment & Sequential Commands',
      objectives: [
        'Import the player module',
        'Move forward 4 steps along the stone path',
        'Reach the golden exit door',
      ],
      rows: 5,
      cols: 7,
      ...parsed,
      requiredItemsCount: 0,
      instructions: [
        'Every game script starts with import player so Python knows how to move your explorer.',
        'Use player.move_forward() to walk 1 tile, or player.move_forward(4) to walk 4 tiles.',
        'Click Run Code to watch your explorer follow your instructions step by step!',
      ],
      commands: [
        { code: 'import player', description: 'Connects your code to the explorer robot' },
        { code: 'player.move_forward()', description: 'Moves 1 tile straight ahead' },
        { code: 'player.move_forward(4)', description: 'Moves 4 tiles straight ahead' },
      ],
      hint: 'Count the empty path tiles in front of your robot: 4 steps East reaches the exit star!',
      starterCode: `import player

# Move 4 steps forward to reach the exit!
player.move_forward()
`,
      solutionCode: `import player

player.move_forward(4)
`,
    };
  })(),

  (() => {
    const parsed = makeGrid(6, 7, [
      '#######',
      '#.#..*#',
      '#.#.###',
      '#.#.###',
      '#E..###',
      '#######',
    ]);
    return {
      id: 'intro-level2',
      number: 2,
      chapter: 'Chapter 1 · Functions',
      title: 'Movement with Functions',
      subtitle: 'Create reusable Python functions and turn left or right around corners.',
      concept: 'Defining Functions (def) & Turning',
      objectives: [
        'Define or call reusable movement functions',
        'Turn left and right to navigate corners',
        'Reach the golden exit door',
      ],
      rows: 6,
      cols: 7,
      ...parsed,
      requiredItemsCount: 0,
      instructions: [
        'Functions let you group commands under one name using def my_function():.',
        'Use player.turn_left() and player.turn_right() to steer around corners.',
        'Call your function or combine turns and steps to reach the exit star.',
      ],
      commands: [
        { code: 'def step_and_turn():', description: 'Defines a reusable Python function' },
        { code: 'player.turn_left()', description: 'Turns 90 degrees counter-clockwise' },
        { code: 'player.turn_right()', description: 'Turns 90 degrees clockwise' },
      ],
      hint: 'Walk 2 steps East, turn_left() to face North, walk 3 steps up, turn_right(), then move_forward(2).',
      starterCode: `import player

def go_up_path():
    player.move_forward(2)
    player.turn_left()

go_up_path()
# Finish the climb and turn right to the exit!
`,
      solutionCode: `import player

def go_up_path():
    player.move_forward(2)
    player.turn_left()

go_up_path()
player.move_forward(3)
player.turn_right()
player.move_forward(2)
`,
    };
  })(),

  (() => {
    const parsed = makeGrid(6, 7, [
      '#######',
      '#.....#',
      '#O..G.#',
      '#.#...#',
      '#N..O*#',
      '#######',
    ]);
    return {
      id: 'intro-level3',
      number: 3,
      chapter: 'Chapter 2 · Logic',
      title: 'Collecting Items',
      subtitle: 'Pick up every coin and crystal gem before stepping through the exit.',
      concept: 'Item Collection & Path Planning',
      objectives: [
        'Collect all 3 coins & gems on the map',
        'Navigate around forest hedges',
        'Reach the exit door after collecting everything',
      ],
      rows: 6,
      cols: 7,
      ...parsed,
      requiredItemsCount: 3,
      instructions: [
        'Move onto each coin or gem tile and call player.collect() to pick it up.',
        'You must collect all 3 items before the exit star completes the mission.',
        'Watch the Items counter at the top of the game stage as you test!',
      ],
      commands: [
        { code: 'player.collect()', description: 'Picks up a coin, gem, or timber item' },
        { code: 'player.move_forward(3)', description: 'Walks 3 steps forward' },
        { code: 'player.turn_right()', description: 'Rotates right 90 degrees' },
      ],
      hint: 'Go North 2 steps and collect(), turn right and move 3 to the gem and collect(), turn right and move 2 to the coin and collect(), then turn left and step onto the exit!',
      starterCode: `import player

player.move_forward(2)
player.collect()
# Turn right and collect the remaining items!
`,
      solutionCode: `import player

player.move_forward(2)
player.collect()
player.turn_right()
player.move_forward(3)
player.collect()
player.turn_right()
player.move_forward(2)
player.collect()
player.turn_left()
player.move_forward()
`,
    };
  })(),

  (() => {
    const parsed = makeGrid(5, 7, [
      '#######',
      '###.###',
      '#E.CP.#',
      '###*###',
      '#######',
    ]);
    return {
      id: 'intro-level4',
      number: 4,
      chapter: 'Chapter 2 · Puzzles',
      title: 'Pushing Objects',
      subtitle: 'Push the wooden crate onto the glowing target pad to clear your path.',
      concept: 'Sequencing & Spatial Problem Solving',
      objectives: [
        'Walk up to the blocking wooden box',
        'Push the box onto the glowing purple pad',
        'Turn South into the cleared path to exit',
      ],
      rows: 5,
      cols: 7,
      ...parsed,
      requiredItemsCount: 0,
      requireAllCratesOnPads: true,
      instructions: [
        'A heavy wooden box blocks the corridor junction.',
        'Stand directly facing the box and call player.push() to slide it 1 tile forward.',
        'Once the box sits on the glowing pad, step onto the junction and turn right toward the exit.',
      ],
      commands: [
        { code: 'player.push()', description: 'Pushes a box 1 tile forward' },
        { code: 'player.move_forward()', description: 'Steps onto the cleared tile' },
        { code: 'player.turn_right()', description: 'Turns South toward the exit' },
      ],
      hint: 'Move forward 1 step, call player.push(), move forward 1 step onto the junction, turn_right(), and move_forward(1).',
      starterCode: `import player

player.move_forward()
# Push the box onto the pad, then turn to the exit!
`,
      solutionCode: `import player

player.move_forward()
player.push()
player.move_forward()
player.turn_right()
player.move_forward()
`,
    };
  })(),

  (() => {
    const parsed = makeGrid(5, 7, [
      '#######',
      '#######',
      '#E.D.*#',
      '#######',
      '#######',
    ]);
    return {
      id: 'intro-level5',
      number: 5,
      chapter: 'Chapter 3 · Output',
      title: 'Printing on Screen',
      subtitle: 'Use Python print() and string variables to unlock the laser security door.',
      concept: 'Strings, Variables & print() Output',
      objectives: [
        'Print the secret password "OPEN" on screen',
        'Verify the message in the Output Console',
        'Walk through the unlocked door to exit',
      ],
      rows: 5,
      cols: 7,
      ...parsed,
      requiredPrintKeyword: 'OPEN',
      requiredItemsCount: 0,
      instructions: [
        'The laser door stays locked until your Python script prints the secret word OPEN.',
        'Store text inside quotes like secret = "OPEN", then call print(secret).',
        'After printing the secret word, walk 4 steps East through the open door!',
      ],
      commands: [
        { code: 'print("OPEN")', description: 'Displays text on screen and unlocks the door' },
        { code: 'secret = "OPEN"', description: 'Saves text inside a variable' },
        { code: 'player.move_forward(4)', description: 'Walks straight through the unlocked door' },
      ],
      hint: 'Call print("OPEN") (or print(secret)) before calling player.move_forward(4).',
      starterCode: `import player

secret = "OPEN"
# Print secret on screen to unlock the laser door, then move forward!
`,
      solutionCode: `import player

secret = "OPEN"
print(secret)
player.move_forward(4)
`,
    };
  })(),

  (() => {
    const parsed = makeGrid(5, 8, [
      '####~###',
      '####~###',
      '#ET.~.*#',
      '####~###',
      '####~###',
    ]);
    return {
      id: 'intro-level6',
      number: 6,
      chapter: 'Chapter 3 · Construction',
      title: 'Building Objects',
      subtitle: 'Collect timber planks and build a sturdy bridge across the river.',
      concept: 'Resource Gathering & Building Structures',
      objectives: [
        'Collect the timber bundle (+1 wood)',
        'Stand at the river edge and build a bridge',
        'Cross the bridge to reach the exit',
      ],
      rows: 5,
      cols: 8,
      ...parsed,
      requiredItemsCount: 1,
      instructions: [
        'Water blocks your way! Walk onto the timber bundle and call player.collect().',
        'Step up to the river edge so you are facing the water tile directly in front of you.',
        'Call player.build() to place a wooden bridge over the water, then walk across!',
      ],
      commands: [
        { code: 'player.collect()', description: 'Picks up timber planks for building' },
        { code: 'player.build()', description: 'Builds a bridge on the water tile ahead' },
        { code: 'player.move_forward(3)', description: 'Walks across the bridge to the exit' },
      ],
      hint: 'Move forward 1, collect(), move forward 1 to face the river, call player.build(), then move_forward(3).',
      starterCode: `import player

player.move_forward()
player.collect()
# Walk to the water edge, build a bridge, and cross!
`,
      solutionCode: `import player

player.move_forward()
player.collect()
player.move_forward()
player.build()
player.move_forward(3)
`,
    };
  })(),

  (() => {
    const parsed = makeGrid(6, 9, [
      '#########',
      '#########',
      '#T.CP####',
      '#.#.#####',
      '#N..D~G*#',
      '#########',
    ]);
    return {
      id: 'intro-level7',
      number: 7,
      chapter: 'Chapter 4 · Final Project',
      title: "Apply What You've Learned",
      subtitle: 'Master all skills—printing, collecting, pushing, and building—to earn your certificate!',
      concept: 'Master Mission & Certificate Project',
      objectives: [
        'Print "GO" to unlock the lower laser gate',
        'Collect timber and push the box onto the pad',
        'Build a bridge, collect the gem, and finish!',
      ],
      rows: 6,
      cols: 9,
      ...parsed,
      requiredPrintKeyword: 'GO',
      requiredItemsCount: 2,
      requireAllCratesOnPads: true,
      instructions: [
        'Use print("GO") to open the security door in the lower hallway.',
        'Head North to collect timber, turn right, push the box onto the pad, then head South.',
        'Cross through the open door, build a bridge over the river, grab the final gem, and reach the star to unlock your Certificate!',
      ],
      commands: [
        { code: 'print("GO")', description: 'Unlocks the security gate' },
        { code: 'player.collect()', description: 'Collects timber and crystal gems' },
        { code: 'player.push()', description: 'Slides the crate onto the pad' },
        { code: 'player.build()', description: 'Builds a bridge over the river' },
      ],
      hint: 'print("GO") -> move_forward(2) -> collect() -> turn_right() -> move_forward() -> push() -> move_forward() -> turn_right() -> move_forward(2) -> turn_left() -> move_forward() -> build() -> move_forward(2) -> collect() -> move_forward().',
      starterCode: `import player

# Final Mission: Combine print, collect, push, and build!
print("GO")
player.move_forward(2)
player.collect()
`,
      solutionCode: `import player

print("GO")
player.move_forward(2)
player.collect()
player.turn_right()
player.move_forward()
player.push()
player.move_forward()
player.turn_right()
player.move_forward(2)
player.turn_left()
player.move_forward()
player.build()
player.move_forward(2)
player.collect()
player.move_forward()
`,
    };
  })(),
];

export const BONUS_CHALLENGES: PythonLevel[] = [
  (() => {
    const parsed = makeGrid(6, 7, [
      '#######',
      '#O.O.O#',
      '#.###.#',
      '#E...*#',
      '#######',
      '#######',
    ]);
    return {
      id: 'challenge-loops',
      number: 1,
      chapter: 'Bonus Challenge',
      title: 'Looping Staircase',
      subtitle: 'Use a Python for loop to walk and collect coins cleanly in fewer lines.',
      concept: 'for Loops with range()',
      objectives: [
        'Use a for i in range(...) loop',
        'Reach the star in as few lines as possible',
      ],
      rows: 6,
      cols: 7,
      ...parsed,
      requiredItemsCount: 0,
      instructions: [
        'Try solving the straight sprint using a Python for loop: for i in range(4):.',
        'Remember to indent commands inside the loop with 4 spaces (press Tab).',
      ],
      commands: [
        { code: 'for i in range(4):', description: 'Repeats the indented block 4 times' },
        { code: '    player.move_forward()', description: 'Indented command inside the loop' },
      ],
      hint: 'Write for i in range(4): followed by 4 spaces and player.move_forward().',
      starterCode: `import player

for i in range(4):
    player.move_forward()
`,
      solutionCode: `import player

for i in range(4):
    player.move_forward()
`,
    };
  })(),

  (() => {
    const parsed = makeGrid(6, 7, [
      '#######',
      '#O...G#',
      '#.###.#',
      '#N...*#',
      '#######',
      '#######',
    ]);
    return {
      id: 'challenge-treasure-loop',
      number: 2,
      chapter: 'Bonus Challenge',
      title: 'Treasure Perimeter Run',
      subtitle: 'Combine functions and collection logic to sweep the top corridor and exit.',
      concept: 'Functions & Multi-Item Collection',
      objectives: [
        'Collect the coin and the crystal gem',
        'Navigate the upper corridor and reach the exit star',
      ],
      rows: 6,
      cols: 7,
      ...parsed,
      requiredItemsCount: 2,
      instructions: [
        'Head North 2 tiles to pick up the golden coin, turn right, walk 4 tiles to the crystal gem, then turn right and head South to the star!',
      ],
      commands: [
        { code: 'player.collect()', description: 'Collects coins and gems' },
        { code: 'player.turn_right()', description: 'Turns 90 degrees clockwise' },
      ],
      hint: 'Move forward 2 -> collect() -> turn_right() -> move_forward(4) -> collect() -> turn_right() -> move_forward(2).',
      starterCode: `import player

# Sweep the treasure corridor!
player.move_forward(2)
player.collect()
`,
      solutionCode: `import player

player.move_forward(2)
player.collect()
player.turn_right()
player.move_forward(4)
player.collect()
player.turn_right()
player.move_forward(2)
`,
    };
  })(),
];
