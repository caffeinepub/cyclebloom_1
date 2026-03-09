import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { CycleEntry, CyclePhase, UserSettings } from "../backend.d";
import { useActor } from "./useActor";

export function useCurrentCyclePhase() {
  const { actor, isFetching } = useActor();
  return useQuery<CyclePhase>({
    queryKey: ["currentCyclePhase"],
    queryFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getCurrentCyclePhase();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useDaysUntilNextPeriod() {
  const { actor, isFetching } = useActor();
  return useQuery<bigint>({
    queryKey: ["daysUntilNextPeriod"],
    queryFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getDaysUntilNextPeriod();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCycleHistory() {
  const { actor, isFetching } = useActor();
  return useQuery<CycleEntry[]>({
    queryKey: ["cycleHistory"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCycleHistory();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUserSettings() {
  const { actor, isFetching } = useActor();
  return useQuery<UserSettings>({
    queryKey: ["userSettings"],
    queryFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getUserSettings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddCycleEntry() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (entry: CycleEntry) => {
      if (!actor) throw new Error("No actor");
      return actor.addCycleEntry(entry);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cycleHistory"] });
      queryClient.invalidateQueries({ queryKey: ["currentCyclePhase"] });
      queryClient.invalidateQueries({ queryKey: ["daysUntilNextPeriod"] });
    },
  });
}

export function useDeleteCycleEntry() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (startDate: bigint) => {
      if (!actor) throw new Error("No actor");
      return actor.deleteCycleEntry(startDate);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cycleHistory"] });
      queryClient.invalidateQueries({ queryKey: ["currentCyclePhase"] });
      queryClient.invalidateQueries({ queryKey: ["daysUntilNextPeriod"] });
    },
  });
}

export function useSaveUserSettings() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (settings: UserSettings) => {
      if (!actor) throw new Error("No actor");
      return actor.saveUserSettings(settings);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["userSettings"] });
    },
  });
}
