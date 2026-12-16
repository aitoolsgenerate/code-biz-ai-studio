export type Direction = 'N' | 'E' | 'S' | 'W';

export type TileKind = 'wall' | 'floor' | 'water' | 'pad' | 'gate' | 'star';

export type ItemKind = 'gem' | 'wood';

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
  title: string;
  subtitle: string;
  concept: string;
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
      title: 'Starting Out',
      subtitle: 'Write your first Python commands to guide the explorer to the star.',
      concept: 'Modules & Sequential Execution',
      rows: 5,
      cols: 7,
      ...parsed,
      requiredItemsCount: 0,
      instructions: [
        'Import the player module at the top of your script.',
        'Call player.move_forward() to step one tile forward, or pass a step count like player.move_forward(4).',
        'Reach the glowing star tile to complete the level.',
      ],
      commands: [
        { code: 'import player', description: 'Loads movement commands for your explorer' },
        { code: 'player.move_forward()', description: 'Moves 1 tile in the direction you face' },
        { code: 'player.move_forward(4)', description: 'Moves 4 tiles forward in sequence' },
      ],
      hint: 'Count the tiles between your explorer and the star: there are 4 steps straight ahead.',
      starterCode: `import player

# Move 4 steps forward to reach the star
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
      '#..###*',
      '#.##.##',
      '#.##.##',
      '#E..###',
      '#######',
    ]);
    // Ensure row 1 col 3,4,5,6 open: let's write exact layout carefully
    const exact = makeGrid(6, 7, [
      '#######',
      '#.. ..#', // wait - fix!
    ]);
    void exact;
    const fixed = makeGrid(6, 7, [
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
      title: 'Movement with Functions',
      subtitle: 'Turn left and right to navigate corners and reach the exit star.',
      concept: 'Directional Functions & Rotation',
      rows: 6,
      cols: 7,
      ...fixed,
      requiredItemsCount: 0,
      instructions: [
        'Use player.move_forward(steps) to walk along straight paths.',
        'Use player.turn_left() and player.turn_right() to rotate 90 degrees.',
        'Combine turns and forward steps to navigate the L-shaped corridor.',
      ],
      commands: [
        { code: 'player.move_forward(2)', description: 'Walks forward 2 tiles' },
        { code: 'player.turn_left()', description: 'Rotates 90 degrees counter-clockwise' },
        { code: 'player.turn_right()', description: 'Rotates 90 degrees clockwise' },
      ],
      hint: 'Walk 2 steps East, turn left to face North, walk 3 steps, turn right, then walk 2 steps to the star.',
      starterCode: `import player

player.move_forward(2)
player.turn_left()
# Continue up the path and turn right toward the star
`,
      solutionCode: `import player

player.move_forward(2)
player.turn_left()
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
      '#G..G.#',
      '#.#...#',
      '#N..G*#',
      '#######',
    ]);
    return {
      id: 'intro-level3',
      number: 3,
      title: 'Collecting items',
      subtitle: 'Gather every crystal gem on the map before stepping onto the star.',
      concept: 'Object Interaction with Methods',
      rows: 6,
      cols: 7,
      ...parsed,
      requiredItemsCount: 3,
      instructions: [
        'Move onto each crystal gem tile and call player.collect().',
        'All 3 gems must be collected before the star completes the mission.',
        'You can also use a Python for loop if you spot repeating steps.',
      ],
      commands: [
        { code: 'player.collect()', description: 'Picks up an item on your tile or directly ahead' },
        { code: 'player.move_forward(3)', description: 'Walks 3 steps forward' },
        { code: 'player.turn_right()', description: 'Rotates right 90 degrees' },
      ],
      hint: 'Head North 2 steps to the first gem, turn right and walk 3 steps to the second, turn right and walk 2 steps to the third, then turn left and step onto the star.',
      starterCode: `import player

player.move_forward(2)
player.collect()
# Turn right and collect the remaining 2 gems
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
      title: 'Pushing objects',
      subtitle: 'Clear the heavy crate onto the pressure pad so you can turn down to the star.',
      concept: 'State-Changing Actions & Spatial Logic',
      rows: 5,
      cols: 7,
      ...parsed,
      requiredItemsCount: 0,
      requireAllCratesOnPads: true,
      instructions: [
        'Walk right up to the wooden crate blocking the junction.',
        'Call player.push() while facing the crate to slide it onto the glowing pressure pad.',
        'Step into the cleared junction, turn right, and reach the star.',
      ],
      commands: [
        { code: 'player.push()', description: 'Pushes a crate 1 tile forward if space is open' },
        { code: 'player.move_forward()', description: 'Steps onto the cleared tile' },
        { code: 'player.turn_right()', description: 'Faces South toward the exit star' },
      ],
      hint: 'Move forward 1 step to stand in front of the crate, call player.push(), move forward onto the junction, turn right, and move forward 1 step.',
      starterCode: `import player

player.move_forward()
# Push the crate onto the pad, then turn South to the star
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
      title: 'Printing on screen',
      subtitle: 'Use Python variables and print() to transmit the unlock code to the laser gate.',
      concept: 'Strings, Variables & Standard Output',
      rows: 5,
      cols: 7,
      ...parsed,
      requiredPrintKeyword: 'OPEN',
      requiredItemsCount: 0,
      instructions: [
        'A security gate blocks the corridor until your script outputs the keyword OPEN.',
        'Use print("OPEN") or store it in a variable like code = "OPEN" and call print(code).',
        'After printing the code, walk 4 tiles East to reach the star.',
      ],
      commands: [
        { code: 'print("OPEN")', description: 'Prints text to the console and unlocks the gate' },
        { code: 'code = "OPEN"', description: 'Stores a text string inside a Python variable' },
        { code: 'player.move_forward(4)', description: 'Walks straight through the unlocked gate' },
      ],
      hint: 'Call print("OPEN") before calling player.move_forward(4).',
      starterCode: `import player

code = "OPEN"
# Print the variable below to unlock the gate, then move forward 4 tiles
`,
      solutionCode: `import player

code = "OPEN"
print(code)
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
      title: 'Building objects',
      subtitle: 'Collect timber and construct a bridge across the river channel.',
      concept: 'Resource Collection & Construction',
      rows: 5,
      cols: 8,
      ...parsed,
      requiredItemsCount: 1,
      instructions: [
        'Move onto the timber bundle and call player.collect() to store wood.',
        'Step up to the river edge so you are facing the water tile directly ahead.',
        'Call player.build() to place a sturdy bridge across the water, then walk to the star.',
      ],
      commands: [
        { code: 'player.collect()', description: 'Picks up timber needed for building' },
        { code: 'player.build()', description: 'Uses 1 timber to build a bridge on water ahead' },
        { code: 'player.move_forward(3)', description: 'Crosses the newly built bridge to the star' },
      ],
      hint: 'Move forward 1 step, collect() the timber, move forward 1 step to the river bank, call player.build(), then move_forward(3).',
      starterCode: `import player

player.move_forward()
player.collect()
# Walk to the water edge, build a bridge, and cross to the star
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
      title: "Apply what you've learned",
      subtitle: 'Combine printing, collecting, pushing, and bridge building in one mission.',
      concept: 'Integrated Problem Solving & Python Loops',
      rows: 6,
      cols: 9,
      ...parsed,
      requiredPrintKeyword: 'GO',
      requiredItemsCount: 2,
      requireAllCratesOnPads: true,
      instructions: [
        'Print "GO" to unlock the lower security gate.',
        'Walk North to collect the timber, turn East, push the crate onto the pressure pad, then head South to the lower corridor.',
        'Pass through the unlocked gate, build a bridge over the water, collect the final gem, and step onto the star.',
      ],
      commands: [
        { code: 'print("GO")', description: 'Unlocks the security gate with keyword GO' },
        { code: 'player.collect()', description: 'Collects timber and gems' },
        { code: 'player.push()', description: 'Pushes crate onto the pad' },
        { code: 'player.build()', description: 'Builds a bridge across the water tile' },
      ],
      hint: 'Start with print("GO"), go North 2 steps to collect timber, turn right, move 1, push() the crate, move 1, turn right, move 2 South, turn left, move 1 through the gate, build(), move 2 to the gem, collect(), then move 1 to the star.',
      starterCode: `import player

# Step 1: Unlock the gate with print("GO")
print("GO")

# Step 2: Collect timber at the top-left, push the crate, and cross the river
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
