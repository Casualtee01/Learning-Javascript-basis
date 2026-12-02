const day = "saturday";
switch (day) {
  case "sunday":
  case "monday":
    console.log("it's a new weeek");
    break;
  case "tuesday":
  case "wednesday":
  case "thursday":
    console.log("it's mid week");
    break;
  case "friday":
  case "saturday":
    console.log("it's weekend");
    break;
  default:
    console.log("invalid day");
}
