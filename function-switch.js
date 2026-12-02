function getUserPermission(role) {
  switch (role) {
    case "super admin":
      return ["update, edit, delete, create"];
    case "admin":
      return ["update, edit, create"];
    case "editor":
      return ["edit"];
    default:
      return [];
  }
}

console.log(getUserPermission("super admin"));
