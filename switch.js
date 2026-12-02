const fruits = "mango";
switch (fruits) {
  case "apple":
    console.log("apple is $2 each");
    break;
  case "strawberry":
  case "fruit":
    console.log("strawberry and apple is $10");
    break;
  
  default:
    console.log("out of stock");
    
}