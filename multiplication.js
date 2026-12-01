const multi = 2;
let index = 1, result = 0;
while (result <= 1000) {
  result = multi * index;
  console.log(` ${result} * ${index} `);
  index++
}