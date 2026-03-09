import { Button } from "@/components/ui/button";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import { motion } from "motion/react";
import { type ReactNode, createContext, useContext } from "react";

interface AuthContextType {
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
  principal: string | null;
  isLoggingIn: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthGuard");
  return ctx;
}

function LoginScreen({
  onLogin,
  isLoggingIn,
}: { onLogin: () => void; isLoggingIn: boolean }) {
  return (
    <div className="min-h-screen bloom-bg flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="text-center max-w-sm"
      >
        <div className="mb-6 flex justify-center">
          <img
            src="/assets/generated/cyclebloom-logo-transparent.dim_120x120.png"
            alt="CycleBloom"
            className="w-24 h-24"
          />
        </div>
        <h1 className="font-display text-4xl font-semibold text-foreground mb-2 tracking-tight">
          CycleBloom
        </h1>
        <p className="text-muted-foreground text-base mb-2">
          Your personal cycle tracker & self-care companion
        </p>
        <p className="text-sm text-muted-foreground/70 mb-10">
          Track your cycle, understand your body, and bloom every day.
        </p>

        <div className="space-y-3">
          <Button
            onClick={onLogin}
            disabled={isLoggingIn}
            size="lg"
            className="w-full rounded-2xl text-base font-semibold h-14 shadow-bloom"
          >
            {isLoggingIn ? "Connecting..." : "Sign in to get started"}
          </Button>
          <p className="text-xs text-muted-foreground/60">
            Secured by Internet Identity. Your data stays private.
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export function AuthGuard({ children }: { children: ReactNode }) {
  const { identity, login, clear, isLoggingIn, isInitializing } =
    useInternetIdentity();
  const isAuthenticated = !!identity;
  const principal = identity?.getPrincipal().toString() ?? null;

  if (isInitializing) {
    return (
      <div className="min-h-screen bloom-bg flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <img
            src="/assets/generated/cyclebloom-logo-transparent.dim_120x120.png"
            alt="CycleBloom"
            className="w-16 h-16 animate-pulse"
          />
          <p className="text-muted-foreground text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginScreen onLogin={login} isLoggingIn={isLoggingIn} />;
  }

  const value: AuthContextType = {
    isAuthenticated,
    login,
    logout: clear,
    principal,
    isLoggingIn,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
