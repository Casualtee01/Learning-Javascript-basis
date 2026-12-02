function getUserPermission(role) {
  switch (role) {
    case "principal":
      return ["update, record, accept, flag, delete"];
    case "vice principal":
      return ["update, record, accept, flag"];
    case "head master":
      return ["update, record, accept"];
    case "teacher":
      return ["record"];
    default:
      return [];
      
  }
}

console.log(getUserPermission("principal"));

