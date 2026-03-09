import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface UserSettings {
    periodDuration: bigint;
    averageCycleLength: bigint;
}
export interface CycleEntry {
    endDate?: Time;
    mood: string;
    flowIntensity: FlowIntensity;
    notes: string;
    symptoms: Array<string>;
    startDate: Time;
}
export interface UserProfile {
    name: string;
}
export enum CyclePhase {
    follicular = "follicular",
    ovulatory = "ovulatory",
    menstrual = "menstrual",
    luteal = "luteal"
}
export enum FlowIntensity {
    heavy = "heavy",
    light = "light",
    medium = "medium"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addCycleEntry(entry: CycleEntry): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteCycleEntry(startDate: Time): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCurrentCyclePhase(): Promise<CyclePhase>;
    getCycleHistory(): Promise<Array<CycleEntry>>;
    getDaysUntilNextPeriod(): Promise<bigint>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    getUserSettings(): Promise<UserSettings>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    saveUserSettings(settings: UserSettings): Promise<void>;
    updateCycleEntry(startDate: Time, updatedEntry: CycleEntry): Promise<void>;
}
