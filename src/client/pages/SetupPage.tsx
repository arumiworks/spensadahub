import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { apiRequest } from "../lib/api";
import { useAppSession } from "../lib/auth-context";
import { useRouter } from "../lib/router";

export function SetupPage() {
  const { authStatus, refreshAuth } = useAppSession();
  const { navigate } = useRouter();

  const [name, setName] = useState("SMP 1 Dawe Publication Admin");
  const [email, setEmail] = useState(
    authStatus?.initialAdminEmailHint || "admin@smp1dawekudus.sch.id",
  );
  const [whatsapp, setWhatsapp] = useState("");
  const [password, setPassword] = useState("");
  const [seedInitialData, setSeedInitialData] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const setupMutation = useMutation({
    mutationFn: () =>
      apiRequest("/api/setup", {
        method: "POST",
        body: JSON.stringify({
          name,
          email,
          whatsapp: whatsapp || undefined,
          password,
          seedInitialData,
        }),
      }),
    onSuccess: async () => {
      await refreshAuth();
      navigate("/", { replace: true });
    },
    onError: (err: Error) => {
      setErrorMsg(err.message);
    },
  });

  const brand = authStatus?.brand;

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f4f4f4] p-4">
      <div className="w-full max-w-lg bg-white p-8">
        <div className="flex items-center gap-3">
          <img src="/icons/logo-smp1dawe.png" alt="" className="h-8 w-8 object-contain" />
          <h1 className="text-[28px] leading-9 font-normal text-[#161616]">
            Set up {brand?.appTitle ?? "SPENSADA HUB"}
          </h1>
        </div>

        <p className="mt-4 text-[14px] leading-5 text-[#525252]">
          Create the first Super Admin account. This page locks after setup is complete.
        </p>

        {errorMsg ? <div className="ds-inline-error mt-4">{errorMsg}</div> : null}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setErrorMsg(null);
            setupMutation.mutate();
          }}
          className="mt-8 space-y-6"
        >
          <div>
            <label className="ds-label" htmlFor="setup-name">
              Full name
            </label>
            <input
              id="setup-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="ds-input"
            />
          </div>

          <div>
            <label className="ds-label" htmlFor="setup-email">
              Admin email
            </label>
            <input
              id="setup-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="ds-input"
            />
          </div>

          <div>
            <label className="ds-label" htmlFor="setup-whatsapp">
              WhatsApp number
            </label>
            <input
              id="setup-whatsapp"
              type="tel"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              className="ds-input"
            />
          </div>

          <div>
            <label className="ds-label" htmlFor="setup-password">
              Password
            </label>
            <input
              id="setup-password"
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="ds-input"
            />
          </div>

          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={seedInitialData}
              onChange={(e) => setSeedInitialData(e.target.checked)}
              className="mt-1 h-4 w-4 accent-[#0f62fe]"
            />
            <span className="text-[14px] text-[#161616]">
              Load the 2026/2027 school catalog and calendar
            </span>
          </label>

          <button
            type="submit"
            disabled={setupMutation.isPending}
            className="ds-btn-primary w-full"
          >
            {setupMutation.isPending ? "Creating account" : "Create Super Admin"}
          </button>
        </form>
      </div>
    </div>
  );
}
