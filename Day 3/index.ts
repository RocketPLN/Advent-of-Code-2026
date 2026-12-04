const input = Bun.file("input.txt");
const text = await input.text();

function Part1() {
  const map = text
    .trim()
    .split("\n")
    .map((s) => s.split(""));

  let squares = 0;

  for (let i = 0; i < map.length; i++) {
    const line = map[i]!;

    for (let j = 0; j < line.length; j++) {
      const place = line[j]!;

      if (place === "#") {
        for (let d = 1; i + d < map.length && j + d < line.length; d++) {
          if (
            map[i]![j + d] === "#" &&
            map[i + d]![j] === "#" &&
            map[i + d]![j + d] === "#"
          ) {
            squares++;
          }
        }
      }
    }
  }

  console.log(squares);
}
function Part2() {
  const map = text
    .trim()
    .split("\n")
    .map((s) => s.split(""));

  let squares = 0;

  const trees: { i: number; j: number }[] = [];

  for (let i = 0; i < map.length; i++) {
    const line = map[i]!;

    for (let j = 0; j < line.length; j++) {
      const place = line[j]!;

      if (place === "#") {
        trees.push({ i, j });
      }
    }
  }

  for (const a of trees) {
    for (const b of trees) {
      if (a === b) continue;

      const di = b.i - a.i;
      const dj = b.j - a.j;

      if (
        map[a.i + dj]?.[a.j - di] === "#" &&
        map[b.i + dj]?.[b.j - di] === "#"
      ) {
        squares++;
      }
    }
  }

  console.log("Part 2:", squares / 4);
}

Part1();
Part2();
