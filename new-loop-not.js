const multi = 4;
let index = 1, result = 0;
while (result <= 500) {
  result = multi * index;
  if (result > 500) {
    break
  } 
  console.log(` ${index} * ${result}  `);
  index++
}