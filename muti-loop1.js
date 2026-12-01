const multi = 9;
let index = 1, result = 0;
do {
  result = multi * index;
  if (result > 1000) {
    break
  }
  console.log(` ${result} * ${index} `);
  index++
} while (result <= 1000)
