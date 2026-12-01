const MULTIPLIER = 3;
let index = 1, result = 0;

while (result <= 1000) {
  result = index * MULTIPLIER; 
  if (result > 1000) {
    break;
  }
  console.log(`the result the is ${result} and the index is ${index}`);
  index++
}