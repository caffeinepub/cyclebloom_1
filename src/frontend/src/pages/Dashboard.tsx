import LogEntryModal from "@/components/LogEntryModal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useCurrentCyclePhase,
  useDaysUntilNextPeriod,
} from "@/hooks/useQueries";
import { type PhaseKey, phaseData } from "@/lib/cycleData";
import { Calendar, Droplets } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { CyclePhase } from "../backend.d";

function phaseKeyFromEnum(phase: CyclePhase | undefined): PhaseKey {
  if (!phase) return "menstrual";
  return phase as PhaseKey;
}

const phaseBgStyles: Record<PhaseKey, string> = {
  menstrual: "from-rose-100 to-rose-50",
  follicular: "from-emerald-100 to-emerald-50",
  ovulatory: "from-amber-100 to-amber-50",
  luteal: "from-purple-100 to-purple-50",
};

const phaseRingStyles: Record<PhaseKey, string> = {
  menstrual: "ring-rose-300",
  follicular: "ring-emerald-300",
  ovulatory: "ring-amber-300",
  luteal: "ring-purple-300",
};

export default function Dashboard() {
  const [logModalOpen, setLogModalOpen] = useState(false);
  const { data: phase, isLoading: phaseLoading } = useCurrentCyclePhase();
  const { data: daysUntil, isLoading: daysLoading } = useDaysUntilNextPeriod();

  const phaseKey = phaseKeyFromEnum(phase);
  const info = phaseData[phaseKey];

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Header gradient */}
      <div className="bloom-bg px-5 pt-10 pb-8">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm text-muted-foreground font-body mb-1">
            Good day,
          </p>
          <h1 className="font-display text-3xl font-semibold text-foreground tracking-tight">
            How are you feeling?
          </h1>
        </motion.div>
      </div>

      <div className="px-5 -mt-4 space-y-4 pb-6">
        {/* Current Phase Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {phaseLoading ? (
            <Skeleton
              className="h-44 rounded-2xl"
              data-ocid="dashboard.loading_state"
            />
          ) : (
            <Card
              className={`rounded-2xl shadow-bloom border-0 bg-gradient-to-br ${phaseBgStyles[phaseKey]} overflow-hidden`}
            >
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-2xl">{info.emoji}</span>
                      <span
                        className={`text-xs font-semibold uppercase tracking-widest ${info.textColor}`}
                      >
                        {info.days}
                      </span>
                    </div>
                    <h2 className="font-display text-2xl font-semibold text-foreground mb-1">
                      {info.label} Phase
                    </h2>
                    <p
                      className={`text-sm font-semibold ${info.textColor} mb-2`}
                    >
                      {info.tagline}
                    </p>
                  </div>
                  <div
                    className={`ring-2 ${phaseRingStyles[phaseKey]} rounded-full p-3 bg-white/60`}
                  >
                    <Droplets className={`w-6 h-6 ${info.textColor}`} />
                  </div>
                </div>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  {info.description}
                </p>
              </CardContent>
            </Card>
          )}
        </motion.div>

        {/* Days until next period */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="rounded-2xl shadow-xs border border-border/60 bg-card">
            <CardContent className="p-5">
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-primary/10 p-3">
                  <Calendar className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide font-semibold mb-0.5">
                    Next Period
                  </p>
                  {daysLoading ? (
                    <Skeleton className="h-7 w-28" />
                  ) : daysUntil !== undefined ? (
                    <p className="font-display text-2xl font-semibold text-foreground">
                      {Number(daysUntil)}{" "}
                      {Number(daysUntil) === 1 ? "day" : "days"} away
                    </p>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      Log your cycle to get predictions
                    </p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Self-care tip of the day */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="rounded-2xl shadow-xs border border-border/60 bg-card">
            <CardContent className="p-5">
              <p className="text-xs text-muted-foreground uppercase tracking-wide font-semibold mb-2">
                Today's Self-Care Tip
              </p>
              <p className="text-sm text-foreground leading-relaxed">
                {info.selfCareTip}
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick log button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Button
            data-ocid="dashboard.log_button"
            onClick={() => setLogModalOpen(true)}
            size="lg"
            className="w-full rounded-2xl text-base font-semibold h-14 shadow-bloom"
          >
            <Droplets className="w-5 h-5 mr-2" />
            Log Today's Period
          </Button>
        </motion.div>
      </div>

      <LogEntryModal
        open={logModalOpen}
        onClose={() => setLogModalOpen(false)}
      />
    </div>
  );
}
