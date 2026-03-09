import { useAuth } from "@/components/auth/AuthGuard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useSaveUserSettings, useUserSettings } from "@/hooks/useQueries";
import { Loader2, LogOut } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function Settings() {
  const { data: settings, isLoading } = useUserSettings();
  const { mutateAsync: saveSettings, isPending } = useSaveUserSettings();
  const { logout, principal } = useAuth();

  const [cycleLength, setCycleLength] = useState(28);
  const [periodDuration, setPeriodDuration] = useState(5);

  useEffect(() => {
    if (settings) {
      setCycleLength(Number(settings.averageCycleLength));
      setPeriodDuration(Number(settings.periodDuration));
    }
  }, [settings]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await saveSettings({
        averageCycleLength: BigInt(cycleLength),
        periodDuration: BigInt(periodDuration),
      });
      toast.success("Settings saved! 🌸");
    } catch {
      toast.error("Failed to save settings");
    }
  };

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="bloom-bg px-5 pt-10 pb-8">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="font-display text-3xl font-semibold text-foreground tracking-tight">
            Settings
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Customize your cycle tracking experience
          </p>
        </motion.div>
      </div>

      <div className="px-5 -mt-4 pb-8 space-y-4">
        {/* Cycle settings */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="rounded-2xl shadow-xs border border-border/60">
            <CardContent className="p-5">
              <h2 className="font-display text-lg font-semibold text-foreground mb-4">
                Cycle Settings
              </h2>
              <form onSubmit={handleSave} className="space-y-5">
                <div className="space-y-1.5">
                  <Label
                    htmlFor="cycleLength"
                    className="text-xs font-semibold text-muted-foreground uppercase tracking-wide"
                  >
                    Average Cycle Length (days)
                  </Label>
                  <input
                    data-ocid="settings.cycle_length.input"
                    id="cycleLength"
                    type="number"
                    min={20}
                    max={45}
                    value={isLoading ? 28 : cycleLength}
                    onChange={(e) => setCycleLength(Number(e.target.value))}
                    className="w-full h-10 px-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring/30"
                  />
                  <p className="text-xs text-muted-foreground">
                    Typical range: 21–35 days (average: 28)
                  </p>
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="periodDuration"
                    className="text-xs font-semibold text-muted-foreground uppercase tracking-wide"
                  >
                    Period Duration (days)
                  </Label>
                  <input
                    data-ocid="settings.period_duration.input"
                    id="periodDuration"
                    type="number"
                    min={2}
                    max={10}
                    value={isLoading ? 5 : periodDuration}
                    onChange={(e) => setPeriodDuration(Number(e.target.value))}
                    className="w-full h-10 px-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring/30"
                  />
                  <p className="text-xs text-muted-foreground">
                    Typical range: 2–7 days (average: 5)
                  </p>
                </div>

                <Button
                  data-ocid="settings.save_button"
                  type="submit"
                  disabled={isPending || isLoading}
                  size="lg"
                  className="w-full rounded-2xl h-12 font-semibold shadow-bloom"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />{" "}
                      Saving...
                    </>
                  ) : (
                    "Save Settings"
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>

        {/* Account */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="rounded-2xl shadow-xs border border-border/60">
            <CardContent className="p-5">
              <h2 className="font-display text-lg font-semibold text-foreground mb-3">
                Account
              </h2>
              {principal && (
                <p className="text-xs text-muted-foreground font-mono mb-4 break-all bg-muted/50 p-2 rounded-lg">
                  {principal.slice(0, 20)}...{principal.slice(-8)}
                </p>
              )}
              <Button
                variant="outline"
                onClick={logout}
                className="w-full rounded-2xl h-11 border-destructive/30 text-destructive hover:bg-destructive/10 hover:text-destructive"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* About */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="rounded-2xl shadow-xs border border-border/60">
            <CardContent className="p-5">
              <div className="flex items-center gap-3 mb-3">
                <img
                  src="/assets/generated/cyclebloom-logo-transparent.dim_120x120.png"
                  alt="CycleBloom"
                  className="w-10 h-10"
                />
                <div>
                  <h2 className="font-display text-lg font-semibold text-foreground">
                    CycleBloom
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Your cycle companion
                  </p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                CycleBloom helps you understand and honor your natural cycle.
                Track your period, gain insights into each phase, and discover
                personalized self-care practices.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
