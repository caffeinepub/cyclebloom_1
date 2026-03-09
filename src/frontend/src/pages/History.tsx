import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useCycleHistory, useDeleteCycleEntry } from "@/hooks/useQueries";
import { Loader2, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import type { CycleEntry } from "../backend.d";

function formatDate(time: bigint): string {
  const date = new Date(Number(time / 1_000_000n));
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

const flowColors: Record<string, string> = {
  light: "bg-blue-100 text-blue-700 border-blue-200",
  medium: "bg-rose-100 text-rose-700 border-rose-200",
  heavy: "bg-red-100 text-red-700 border-red-200",
};

const flowLabels: Record<string, string> = {
  light: "💧 Light",
  medium: "💧💧 Medium",
  heavy: "💧💧💧 Heavy",
};

function EntryCard({
  entry,
  index,
  onDelete,
  isDeleting,
}: {
  entry: CycleEntry;
  index: number;
  onDelete: (startDate: bigint) => void;
  isDeleting: boolean;
}) {
  const flowKey =
    typeof entry.flowIntensity === "string" ? entry.flowIntensity : "medium";
  const ocidIndex = index + 1;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
      data-ocid={`history.item.${ocidIndex}`}
      className="bg-card rounded-2xl p-4 shadow-xs border border-border/60"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-2">
            <span className="font-semibold text-sm text-foreground">
              {formatDate(entry.startDate)}
            </span>
            {entry.endDate && (
              <span className="text-xs text-muted-foreground">
                → {formatDate(entry.endDate)}
              </span>
            )}
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${flowColors[flowKey] ?? flowColors.medium}`}
            >
              {flowLabels[flowKey] ?? flowKey}
            </span>
          </div>

          {entry.mood && (
            <p className="text-xs text-muted-foreground mb-2">
              Mood:{" "}
              <span className="text-foreground font-medium">{entry.mood}</span>
            </p>
          )}

          {entry.symptoms.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {entry.symptoms.map((s) => (
                <Badge
                  key={s}
                  variant="secondary"
                  className="text-xs rounded-full px-2 py-0.5"
                >
                  {s}
                </Badge>
              ))}
            </div>
          )}

          {entry.notes && (
            <p className="text-xs text-muted-foreground/80 mt-2 line-clamp-2 italic">
              "{entry.notes}"
            </p>
          )}
        </div>

        <Button
          data-ocid={`history.delete_button.${ocidIndex}`}
          variant="ghost"
          size="icon"
          onClick={() => onDelete(entry.startDate)}
          disabled={isDeleting}
          className="shrink-0 rounded-xl text-muted-foreground hover:text-destructive hover:bg-destructive/10 h-8 w-8"
        >
          {isDeleting ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Trash2 className="w-3.5 h-3.5" />
          )}
        </Button>
      </div>
    </motion.div>
  );
}

export default function History() {
  const { data: entries, isLoading } = useCycleHistory();
  const {
    mutateAsync: deleteEntry,
    isPending: isDeleting,
    variables: deletingId,
  } = useDeleteCycleEntry();

  const sorted = entries
    ? [...entries].sort((a, b) => Number(b.startDate - a.startDate))
    : [];

  const handleDelete = async (startDate: bigint) => {
    try {
      await deleteEntry(startDate);
      toast.success("Entry deleted");
    } catch {
      toast.error("Failed to delete entry");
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
            Cycle History
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {sorted.length > 0
              ? `${sorted.length} entries recorded`
              : "Your cycle journal"}
          </p>
        </motion.div>
      </div>

      <div className="px-5 -mt-4 pb-8">
        {isLoading ? (
          <div className="space-y-3" data-ocid="history.loading_state">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-28 rounded-2xl" />
            ))}
          </div>
        ) : sorted.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            data-ocid="history.empty_state"
            className="flex flex-col items-center justify-center py-16 text-center"
          >
            <span className="text-5xl mb-4">🌸</span>
            <h3 className="font-display text-xl font-semibold text-foreground mb-2">
              No entries yet
            </h3>
            <p className="text-sm text-muted-foreground max-w-xs">
              Start logging your cycle to see your history and get personalized
              insights.
            </p>
          </motion.div>
        ) : (
          <div data-ocid="history.list" className="space-y-3">
            <AnimatePresence mode="popLayout">
              {sorted.map((entry, i) => (
                <EntryCard
                  key={entry.startDate.toString()}
                  entry={entry}
                  index={i}
                  onDelete={handleDelete}
                  isDeleting={isDeleting && deletingId === entry.startDate}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
