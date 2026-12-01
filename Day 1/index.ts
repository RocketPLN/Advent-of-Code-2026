const input = Bun.file("input.txt");
const text = await input.text();

function Part1() {
  const counter = new Map<string, number>();

  for (const line of text.split("\n")) {
    if (!line) break;
    const value = counter.get(line);
    if (value) counter.set(line, value + 1);
    else counter.set(line, 1);
  }

  const commonIndexes = counter
    .entries()
    .toArray()
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map((i) => Number(i[0]));

  console.log(`Common indexes: ${commonIndexes.join(", ")}`);

  const answer = commonIndexes.reduce((a, b) => a * b);
  console.log(`Answer: ${answer}`);
}

function Part2() {
  const counter = new Map<string, number>();

  for (const line of text.split("\n")) {
    if (!line) break;
    const value = counter.get(line);
    if (value) counter.set(line, value + 1);
    else counter.set(line, 1);
  }

  const commonIndexes = counter
    .entries()
    .toArray()
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3)
    .map((i) => Number(i[0]));

  console.log(`Least Common indexes: ${commonIndexes.join(", ")}`);

  const answer = commonIndexes.reduce((a, b) => a * b);
  console.log(`Answer: ${answer}`);
}

console.log("=============================");
console.log("Part 1");
Part1();
console.log("\n=============================\n");
console.log("Part 2");
Part2();
console.log("=============================");
