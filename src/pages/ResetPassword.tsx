import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { friendlyError } from "../lib/errors";

const inputClass =
  "w-full rounded-xl border border-[#17352A]/15 bg-white px-4 py-3.5 text-sm text-[#17352A] outline-none transition placeholder:text-gray-400 focus:border-[#075B32] focus:ring-2 focus:ring-[#075B32]/10";

export default function ResetPassword() {
  const navigate = useNavigate();

  const [status, setStatus] = useState<"checking" | "ready" | "invalid">(
    "checking"
  );
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;

    // getSession waits until Supabase has read the token in the email link
    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (active) setStatus(data.session ? "ready" : "invalid");
      })
      .catch(() => {
        if (active) setStatus("invalid");
      });

    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (active && event === "PASSWORD_RECOVERY" && session) {
        setStatus("ready");
      }
    });

    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSaving(true);

    const { error: updateError } = await supabase.auth.updateUser({ password });

    if (updateError) {
      setError(friendlyError(updateError, "Unable to change your password. Please try again."));
      setSaving(false);
      return;
    }

    await supabase.auth.signOut();
    setMessage("Your password has been changed. Taking you to login...");
    setTimeout(() => navigate("/login", { replace: true }), 1800);
  }

  return (
    <section className="flex min-h-screen items-center justify-center bg-[#F7F4EC] px-4 pb-16 pt-32 md:pt-40">
      <div className="w-full max-w-md rounded-[2rem] border border-white bg-white p-7 shadow-xl sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#075B32]">
          Account security
        </p>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#17352A]">
          Set a new password
        </h1>

        {status === "checking" && (
          <p className="mt-6 text-sm text-[#17352A]/65">
            Checking your reset link...
          </p>
        )}

        {status === "invalid" && (
          <>
            <p role="alert" className="mt-6 text-sm leading-6 text-[#17352A]/70">
              This reset link is invalid or has expired. Enter your email on
              the login page and choose “Forgot password?” to get a new one.
            </p>
            <Link
              to="/login"
              className="mt-6 inline-flex rounded-xl bg-[#075B32] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#064526]"
            >
              Back to login
            </Link>
          </>
        )}

        {status === "ready" && (
          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div>
              <label
                htmlFor="new-password"
                className="mb-2 block text-sm font-medium text-[#17352A]"
              >
                New password
              </label>
              <input
                id="new-password"
                type="password"
                autoComplete="new-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="At least 8 characters"
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="confirm-new-password"
                className="mb-2 block text-sm font-medium text-[#17352A]"
              >
                Confirm new password
              </label>
              <input
                id="confirm-new-password"
                type="password"
                autoComplete="new-password"
                required
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                placeholder="Re-enter your password"
                className={inputClass}
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-red-100 bg-red-50 p-3 text-sm leading-6 text-red-700"
              >
                {error}
              </p>
            )}

            {message && (
              <p
                role="status"
                className="rounded-xl border border-green-100 bg-green-50 p-3 text-sm leading-6 text-[#075B32]"
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-xl bg-[#075B32] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#064526] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save new password"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
