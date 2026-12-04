const input = Bun.file("input.txt");
const text = (await input.text()).trim();

function isValid(barcode: string, k: number) {
  const pattern = Array(k).fill("?");

  for (let i = 0; i < barcode.length; i++) {
    const color = barcode[i];
    const pos = i % k;

    if (color === "?") {
      continue;
    }

    if (pattern[pos] === "?") {
      pattern[pos] = color;
    } else if (pattern[pos] !== color) {
      return false;
    }
  }

  return true;
}

function solve(barcode: string) {
  for (let k = 1; k <= barcode.length; k++) {
    if (isValid(barcode, k)) {
      return k;
    }
  }
  return barcode.length;
}

function Part1() {
  let sum = 0;

  for (const barcode of text.split("\n")) {
    sum += solve(barcode);
  }

  console.log(sum);
}

function Part2() {
  const barcode = text.split("\n").join("");

  console.log(solve(barcode));
}

Part1();
Part2();
