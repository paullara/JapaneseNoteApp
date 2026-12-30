export function getDashboardPath(role) {
  switch (role) {
    case "ADMIN":
      return "/admin/dashboard";
    case "USER":
      return "/dashboard";
  }
}
