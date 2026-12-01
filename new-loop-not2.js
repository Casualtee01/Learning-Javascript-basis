const multi = 10;
let index = 1, result = 0;
while (result <= 1000) {
  result = multi * index;
  if (result > 1000) {
  break
  }
  console.log(` ${index} * ${result} `);
  index++
}