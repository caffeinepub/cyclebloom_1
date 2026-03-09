import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useAddCycleEntry } from "@/hooks/useQueries";
import { Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { CycleEntry } from "../backend.d";

const SYMPTOMS = [
  "Cramps",
  "Bloating",
  "Headache",
  "Fatigue",
  "Mood swings",
  "Back pain",
  "Breast tenderness",
  "Nausea",
];

const FLOW_OPTIONS = [
  { value: "light", label: "Light", emoji: "💧" },
  { value: "medium", label: "Medium", emoji: "💧💧" },
  { value: "heavy", label: "Heavy", emoji: "💧💧💧" },
];

const MOODS = [
  { value: "Happy", label: "😊 Happy" },
  { value: "Calm", label: "😌 Calm" },
  { value: "Anxious", label: "😰 Anxious" },
  { value: "Sad", label: "😢 Sad" },
  { value: "Irritable", label: "😤 Irritable" },
  { value: "Energetic", label: "⚡ Energetic" },
  { value: "Tired", label: "😴 Tired" },
];

interface LogEntryFormProps {
  onSuccess?: () => void;
  compact?: boolean;
}

export function LogEntryForm({
  onSuccess,
  compact = false,
}: LogEntryFormProps) {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [flow, setFlow] = useState("medium");
  const [mood, setMood] = useState("");
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [notes, setNotes] = useState("");

  const { mutateAsync: addEntry, isPending } = useAddCycleEntry();

  const toggleSymptom = (symptom: string) => {
    setSymptoms((prev) =>
      prev.includes(symptom)
        ? prev.filter((s) => s !== symptom)
        : [...prev, symptom],
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!startDate) {
      toast.error("Please select a start date");
      return;
    }

    const startMs = new Date(startDate).getTime();
    const entryStartDate = BigInt(startMs) * 1_000_000n;
    const entryEndDate = endDate
      ? BigInt(new Date(endDate).getTime()) * 1_000_000n
      : undefined;

    const entry: CycleEntry = {
      startDate: entryStartDate,
      endDate: entryEndDate,
      flowIntensity: flow as CycleEntry["flowIntensity"],
      mood: mood || "Calm",
      symptoms,
      notes,
    };

    try {
      await addEntry(entry);
      toast.success("Period logged successfully! 🌸");
      setStartDate("");
      setEndDate("");
      setFlow("medium");
      setMood("");
      setSymptoms([]);
      setNotes("");
      onSuccess?.();
    } catch {
      toast.error("Failed to save. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Dates */}
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label
            htmlFor="startDate"
            className="text-xs font-semibold text-muted-foreground uppercase tracking-wide"
          >
            Start Date *
          </Label>
          <input
            data-ocid="log.start_date.input"
            id="startDate"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full h-10 px-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring/30"
          />
        </div>
        <div className="space-y-1.5">
          <Label
            htmlFor="endDate"
            className="text-xs font-semibold text-muted-foreground uppercase tracking-wide"
          >
            End Date
          </Label>
          <input
            data-ocid="log.end_date.input"
            id="endDate"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full h-10 px-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring/30"
          />
        </div>
      </div>

      {/* Flow intensity */}
      <div className="space-y-2">
        <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
          Flow Intensity
        </Label>
        <div className="grid grid-cols-3 gap-2" data-ocid="log.flow.select">
          {FLOW_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setFlow(opt.value)}
              className={`flex flex-col items-center gap-1 py-3 rounded-xl border-2 transition-all text-sm font-medium ${
                flow === opt.value
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-background text-muted-foreground hover:border-primary/40"
              }`}
            >
              <span className="text-base">{opt.emoji}</span>
              <span>{opt.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Mood */}
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
          Mood
        </Label>
        <Select value={mood} onValueChange={setMood}>
          <SelectTrigger
            data-ocid="log.mood.select"
            className="rounded-xl h-10"
          >
            <SelectValue placeholder="How are you feeling?" />
          </SelectTrigger>
          <SelectContent>
            {MOODS.map((m) => (
              <SelectItem key={m.value} value={m.value}>
                {m.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Symptoms */}
      <div className="space-y-2">
        <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
          Symptoms
        </Label>
        <div
          className={`grid ${compact ? "grid-cols-2" : "grid-cols-2"} gap-2`}
        >
          {SYMPTOMS.map((symptom) => {
            const symptomId = `symptom-${symptom.toLowerCase().replace(/\s+/g, "-")}`;
            return (
              <div
                key={symptom}
                className="flex items-center gap-2 py-2 px-3 rounded-xl border border-border/60 cursor-pointer hover:bg-accent/50 transition-colors"
              >
                <Checkbox
                  id={symptomId}
                  checked={symptoms.includes(symptom)}
                  onCheckedChange={() => toggleSymptom(symptom)}
                  className="rounded-md"
                />
                <Label
                  htmlFor={symptomId}
                  className="text-sm cursor-pointer font-normal"
                >
                  {symptom}
                </Label>
              </div>
            );
          })}
        </div>
      </div>

      {/* Notes */}
      <div className="space-y-1.5">
        <Label
          htmlFor="notes"
          className="text-xs font-semibold text-muted-foreground uppercase tracking-wide"
        >
          Notes
        </Label>
        <Textarea
          data-ocid="log.notes.textarea"
          id="notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="How are you really feeling today? Any observations..."
          className="rounded-xl resize-none min-h-[80px]"
          rows={3}
        />
      </div>

      <Button
        data-ocid="log.submit_button"
        type="submit"
        disabled={isPending}
        size="lg"
        className="w-full rounded-2xl h-12 font-semibold shadow-bloom"
      >
        {isPending ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Saving...
          </>
        ) : (
          "Save Entry 🌸"
        )}
      </Button>
    </form>
  );
}

export default function LogEntry() {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="bloom-bg px-5 pt-10 pb-8">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="font-display text-3xl font-semibold text-foreground tracking-tight">
            Log Your Cycle
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Track your period with care and intention
          </p>
        </motion.div>
      </div>
      <div className="px-5 -mt-4 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-card rounded-2xl shadow-bloom p-5"
        >
          <LogEntryForm />
        </motion.div>
      </div>
    </div>
  );
}
