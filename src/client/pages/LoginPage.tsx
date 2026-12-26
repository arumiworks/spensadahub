import { useMutation } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { apiRequest } from "../lib/api";
import { useAppSession } from "../lib/auth-context";
import { useRouter } from "../lib/router";

declare global {
  interface Window {
    turnstile?: {
      render: (
        el: HTMLElement,
        opts: { sitekey: string; callback: (token: string) => void },
      ) => string;
    };
  }
}

const OAUTH_ERROR_MESSAGES: Record<string, string> = {
  google_not_configured: "Google sign-in is not enabled yet.",
  not_whitelisted:
    "This Google email is not on the school whitelist. Contact the Super Admin or Publication Team.",
  oauth_state_invalid: "Google login expired. Try again.",
  google_email_unverified: "Your Google email is not verified.",
};

export function LoginPage() {
  const { authStatus, refreshAuth } = useAppSession();
  const { searchParams, navigate } = useRouter();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [turnstileToken, setTurnstileToken] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string | null>(() => {
    const errCode = searchParams.get("error");
    return errCode ? (OAUTH_ERROR_MESSAGES[errCode] ?? "Could not sign in with Google.") : null;
  });

  const turnstileRef = useRef<HTMLDivElement | null>(null);
  const siteKey = authStatus?.turnstileSiteKey;

  useEffect(() => {
    if (!siteKey || !turnstileRef.current) return;
    const scriptId = "cf-turnstile-script";
    const renderWidget = () => {
      if (window.turnstile && turnstileRef.current) {
        turnstileRef.current.innerHTML = "";
        window.turnstile.render(turnstileRef.current, {
          sitekey: siteKey,
          callback: (token) => setTurnstileToken(token),
        });
      }
    };

    if (!document.getElementById(scriptId)) {
      const s = document.createElement("script");
      s.id = scriptId;
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      s.async = true;
      s.onload = renderWidget;
      document.head.appendChild(s);
    } else {
      renderWidget();
    }
  }, [siteKey]);

  const loginMutation = useMutation({
    mutationFn: () =>
      apiRequest("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({
          identifier,
          password,
          turnstileToken: turnstileToken || undefined,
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
  const logoSrc = brand?.logoAssetId
    ? `/api/assets/${brand.logoAssetId}`
    : "/icons/logo-smp1dawe.png";

  return (
    <div className="flex min-h-screen bg-[#f4f4f4]">
      <div className="mx-auto grid w-full max-w-5xl self-center bg-white md:grid-cols-2">
        <div className="flex flex-col justify-between bg-[#161616] p-8 text-white md:p-12">
          <div className="flex items-center gap-3">
            <img src={logoSrc} alt="" className="h-8 w-8 object-contain" />
            <p className="text-[16px] font-semibold">{brand?.appTitle ?? "SPENSADA HUB"}</p>
          </div>
          <div className="mt-12">
            <h1 className="text-[32px] leading-10 font-light">
              {brand?.schoolName ?? "SMP Negeri 1 Dawe Kudus"}
            </h1>
            <p className="mt-4 max-w-sm text-[16px] leading-6 text-[#c6c6c6]">
              Sign in to open the school template catalog, brand kit, and publication calendar.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center p-8 md:p-12">
          <h2 className="text-[28px] leading-9 font-normal text-[#161616]">Sign in</h2>
          <p className="mt-2 text-[14px] text-[#525252]">
            Use the email or username registered by the school admin.
          </p>

          {errorMsg ? <div className="ds-inline-error mt-6">{errorMsg}</div> : null}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setErrorMsg(null);
              loginMutation.mutate();
            }}
            className="mt-8 space-y-6"
          >
            <div>
              <label className="ds-label" htmlFor="login-identifier">
                Email or username
              </label>
              <input
                id="login-identifier"
                type="text"
                required
                autoComplete="username"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                className="ds-input"
              />
            </div>

            <div>
              <label className="ds-label" htmlFor="login-password">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="ds-input"
              />
            </div>

            {siteKey ? <div ref={turnstileRef} /> : null}

            <button
              type="submit"
              disabled={loginMutation.isPending}
              className="ds-btn-primary w-full"
            >
              {loginMutation.isPending ? "Signing in" : "Sign in"}
            </button>
          </form>

          {authStatus?.googleEnabled ? (
            <div className="mt-4">
              <a href="/api/auth/google/start" className="ds-btn-secondary w-full">
                Sign in with Google
              </a>
            </div>
          ) : null}

          <p className="mt-8 text-[14px] text-[#525252]">
            Need access? Contact the Publication Admin or SMP 1 Dawe IT Team.
          </p>
        </div>
      </div>
    </div>
  );
}
