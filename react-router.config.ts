import { type RouteConfig, index } from "@react-router/dev/routes";

// Register route modules here. Add new route files under `app/routes/` and
// reference them with `index("routes/<name>.tsx")` so react-router typegen
// and build tools pick them up.
export default [
  index("routes/home.tsx"),
  index("routes/login.tsx"),
  index("routes/attendance.tsx"),
] satisfies RouteConfig;
