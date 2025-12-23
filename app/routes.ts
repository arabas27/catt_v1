import { type RouteConfig, index, route } from "@react-router/dev/routes";

// Register route modules for react-router dev tooling and typegen.
// Keep this file in sync with `react-router.config.ts` if you edit routes.
export default [
  index("routes/home.tsx"),
  route("login", "routes/login.tsx"),
  route("attendance", "routes/attendance.tsx"),
] satisfies RouteConfig;
