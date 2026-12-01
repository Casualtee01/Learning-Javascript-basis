const multi = 3;
let index = 1, result = 0;
do {
  result = multi * index;
  console.log(` ${index} * ${result} `);
  index++
} while(result <=1000)