import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { type PhaseKey, painManagementTips, phaseData } from "@/lib/cycleData";
import { motion } from "motion/react";

const phases: PhaseKey[] = ["menstrual", "follicular", "ovulatory", "luteal"];

function TipCard({
  icon,
  label,
  content,
}: { icon: string; label: string; content: string }) {
  return (
    <div className="flex gap-3 items-start p-3 rounded-xl bg-accent/30">
      <span className="text-xl shrink-0 mt-0.5">{icon}</span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-0.5">
          {label}
        </p>
        <p className="text-sm text-foreground/80 leading-relaxed">{content}</p>
      </div>
    </div>
  );
}

const phaseTipIcons: Record<
  string,
  { diet: string; exercise: string; rest: string; emotional: string }
> = {
  menstrual: { diet: "🍵", exercise: "🧘", rest: "💤", emotional: "📔" },
  follicular: { diet: "🥗", exercise: "🏃", rest: "⚡", emotional: "🎨" },
  ovulatory: { diet: "🍓", exercise: "💃", rest: "☀️", emotional: "🗣️" },
  luteal: { diet: "🍫", exercise: "🏊", rest: "🌙", emotional: "🛁" },
};

const phaseTabStyles: Record<PhaseKey, string> = {
  menstrual:
    "data-[state=active]:bg-rose-100 data-[state=active]:text-rose-700",
  follicular:
    "data-[state=active]:bg-emerald-100 data-[state=active]:text-emerald-700",
  ovulatory:
    "data-[state=active]:bg-amber-100 data-[state=active]:text-amber-700",
  luteal:
    "data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700",
};

export default function SelfCare() {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="bloom-bg px-5 pt-10 pb-8">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="font-display text-3xl font-semibold text-foreground tracking-tight">
            Self-Care Guide
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Personalized care for every phase of your cycle
          </p>
        </motion.div>
      </div>

      <div className="px-5 -mt-4 pb-8 space-y-6">
        <Tabs defaultValue="menstrual">
          <TabsList className="grid grid-cols-4 w-full rounded-2xl h-auto p-1 bg-muted/60">
            {phases.map((phase) => (
              <TabsTrigger
                key={phase}
                value={phase}
                data-ocid={`selfcare.${phase}.tab`}
                className={`rounded-xl text-xs font-semibold py-2 transition-all ${phaseTabStyles[phase]}`}
              >
                <span className="hidden sm:inline">
                  {phaseData[phase].label}
                </span>
                <span className="sm:hidden">{phaseData[phase].emoji}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {phases.map((phase) => {
            const info = phaseData[phase];
            const icons = phaseTipIcons[phase];
            return (
              <TabsContent key={phase} value={phase} className="mt-4 space-y-4">
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Phase header card */}
                  <Card
                    className={`rounded-2xl border-2 ${info.borderColor} bg-gradient-to-br`}
                  >
                    <CardContent className={`p-4 ${info.bgColor} rounded-2xl`}>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl">{info.emoji}</span>
                        <div>
                          <h2 className="font-display text-lg font-semibold text-foreground">
                            {info.label} Phase
                          </h2>
                          <p
                            className={`text-xs font-semibold ${info.textColor}`}
                          >
                            {info.days} · {info.tagline}
                          </p>
                        </div>
                      </div>
                      <p className="text-sm text-foreground/80 leading-relaxed">
                        {info.description}
                      </p>
                    </CardContent>
                  </Card>

                  {/* Tips */}
                  <div className="space-y-2">
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground px-1">
                      Self-Care Tips
                    </h3>
                    <TipCard
                      icon={icons.diet}
                      label="Diet & Nutrition"
                      content={info.tips.diet}
                    />
                    <TipCard
                      icon={icons.exercise}
                      label="Movement & Exercise"
                      content={info.tips.exercise}
                    />
                    <TipCard
                      icon={icons.rest}
                      label="Rest & Recovery"
                      content={info.tips.rest}
                    />
                    <TipCard
                      icon={icons.emotional}
                      label="Emotional Wellbeing"
                      content={info.tips.emotional}
                    />
                  </div>
                </motion.div>
              </TabsContent>
            );
          })}
        </Tabs>

        {/* Pain Management Section */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-3"
        >
          <div className="flex items-center gap-2">
            <span className="text-lg">🩹</span>
            <h2 className="font-display text-xl font-semibold text-foreground">
              Pain Management
            </h2>
          </div>
          <p className="text-sm text-muted-foreground">
            Evidence-based strategies to manage period pain and discomfort
          </p>
          <div className="space-y-2">
            {painManagementTips.map((tip) => (
              <div
                key={tip.id}
                className="flex gap-3 items-start p-4 rounded-2xl bg-card border border-border/60 shadow-xs"
              >
                <span className="text-xl shrink-0 mt-0.5">{tip.icon}</span>
                <div>
                  <p className="text-sm font-semibold text-foreground mb-1">
                    {tip.title}
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {tip.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
