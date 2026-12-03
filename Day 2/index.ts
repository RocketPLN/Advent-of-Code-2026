const input = Bun.file("input.txt");
const text = await input.text();

function Part1(program: string) {
  const instruction = "roygbv";
  let distance = 0;
  let current = 0;

  for (const key of program.split("")) {
    const next = instruction.indexOf(key);
    let move = next - current;

    if (move <= 0) {
      move += instruction.length;
    }

    distance += move;
    current = next;
  }

  console.log(distance);
}

function Part2(program: string) {
  const instruction = "roygbv";
  const remaining = program.split("");

  let distance = 0;
  let current = 0;

  while (remaining.length > 0) {
    let bestMove = 0;
    let bestIndex = 0;

    for (let i = 0; i < remaining.length; i++) {
      const next = instruction.indexOf(remaining[i]!);
      let move = next - current;

      if (move <= 0) move += instruction.length;

      if (move > bestMove) {
        bestMove = move;
        bestIndex = i;
      }
    }

    distance += bestMove;
    current = instruction.lastIndexOf(remaining[bestIndex]!);
    remaining.splice(bestIndex, 1);
  }

  console.log(distance);
}

console.log("=============================");
console.log("Part 1");
Part1(text.trim());
console.log("\n=============================\n");
console.log("Part 2");
Part2(text.trim());
console.log("=============================");
