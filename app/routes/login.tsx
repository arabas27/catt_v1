import { useState } from "react";
import { useNavigate } from "react-router";

export function meta() {
  return [{ title: "Login" }];
}

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function validate() {
    if (!email) return "Please enter email";
    if (!password) return "Please enter password";
    // rudimentary email check
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return "Enter a valid email";
    return null;
  }

  async function handleSubmit(e?: React.FormEvent) {
    e?.preventDefault();
    const v = validate();
    if (v) {
      setError(v);
      return;
    }
    setError(null);
    setLoading(true);

    // Mock auth: replace with real backend call later
    await new Promise((r) => setTimeout(r, 400));

    try {
      if (typeof window !== "undefined") {
        localStorage.setItem("auth-token", "demo-token");
        localStorage.setItem(
          "auth-user",
          JSON.stringify({ email, name: email.split("@")[0] })
        );
      }
      // Redirect to attendance page after login
      navigate("/attendance");
    } finally {
      setLoading(false);
    }
  }

  function demoFill() {
    setEmail("teacher@example.com");
    setPassword("password");
  }

  return (
    <main className="min-h-screen bg-slate-50 flex items-start justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white rounded-xl shadow p-6 mt-12"
      >
        <h1 className="text-xl font-semibold mb-2">Sign in</h1>
        <p className="text-sm text-slate-500 mb-4">
          Use your teacher account to continue.
        </p>

        <label className="block mb-3">
          <div className="text-xs text-slate-600 mb-1">Email</div>
          <input
            className="w-full border rounded px-3 py-2"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            inputMode="email"
            autoComplete="email"
          />
        </label>

        <label className="block mb-4">
          <div className="text-xs text-slate-600 mb-1">Password</div>
          <input
            className="w-full border rounded px-3 py-2"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
        </label>

        {error && <div className="text-sm text-red-600 mb-3">{error}</div>}

        <div className="flex gap-3">
          <button
            type="submit"
            className="flex-1 bg-emerald-600 text-white rounded-md py-2 font-medium"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
          <button
            type="button"
            onClick={demoFill}
            className="px-3 py-2 rounded-md border text-sm"
          >
            Demo
          </button>
        </div>

        <div className="mt-4 text-xs text-slate-500">
          This is a demo login. Replace auth logic with a real backend
          integration.
        </div>
      </form>
    </main>
  );
}
