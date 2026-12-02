const months = "november";
switch (months) {
  case "january":
  case "february":
  case "march": 
  case "april":
    console.log("first quarter of the year");
    break;
  case "may":
  case "june": 
  case "july":
  case "august":
    console.log("second quarter of the year");
    break;
  case "september": 
  case "october": 
  case "november":
  case "december":
    console.log("third quarter of the year");
    break;
  default:
    console.log("invalid");

}