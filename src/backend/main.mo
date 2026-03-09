import Array "mo:core/Array";
import Iter "mo:core/Iter";
import List "mo:core/List";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Int "mo:core/Int";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Map "mo:core/Map";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Type
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  // User Profile Management Functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Cycle Phases
  public type CyclePhase = {
    #menstrual;
    #follicular;
    #ovulatory;
    #luteal;
  };

  public type FlowIntensity = {
    #light;
    #medium;
    #heavy;
  };

  public type CycleEntry = {
    startDate : Time.Time;
    endDate : ?Time.Time;
    flowIntensity : FlowIntensity;
    symptoms : [Text];
    mood : Text;
    notes : Text;
  };

  module CycleEntry {
    public func compareByStartDateDesc(e1 : CycleEntry, e2 : CycleEntry) : Order.Order {
      switch (Int.compare(e1.startDate, e2.startDate)) {
        case (#equal) { #equal };
        case (#less) { #greater };
        case (#greater) { #less };
      };
    };
  };

  public type UserSettings = {
    averageCycleLength : Nat;
    periodDuration : Nat;
  };

  let cycleEntries = Map.empty<Principal, List.List<CycleEntry>>();
  let userSettings = Map.empty<Principal, UserSettings>();

  // Add Cycle Entry
  public shared ({ caller }) func addCycleEntry(entry : CycleEntry) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can add cycle entries");
    };

    let existingEntries = switch (cycleEntries.get(caller)) {
      case (null) { List.empty<CycleEntry>() };
      case (?entries) { entries };
    };

    existingEntries.add(entry);
    cycleEntries.add(caller, existingEntries);
  };

  // Update Cycle Entry
  public shared ({ caller }) func updateCycleEntry(startDate : Time.Time, updatedEntry : CycleEntry) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can update cycle entries");
    };

    switch (cycleEntries.get(caller)) {
      case (null) { Runtime.trap("No cycle entries found for user") };
      case (?entries) {
        let updatedList = entries.map<CycleEntry, CycleEntry>(
          func(entry) {
            if (entry.startDate == startDate) { updatedEntry } else { entry };
          }
        );
        cycleEntries.add(caller, updatedList);
      };
    };
  };

  // Delete Cycle Entry
  public shared ({ caller }) func deleteCycleEntry(startDate : Time.Time) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can delete cycle entries");
    };

    switch (cycleEntries.get(caller)) {
      case (null) { Runtime.trap("No cycle entries found for user") };
      case (?entries) {
        let filteredEntries = entries.filter(
          func(entry) { entry.startDate != startDate }
        );
        cycleEntries.add(caller, filteredEntries);
      };
    };
  };

  // Get Cycle History
  public query ({ caller }) func getCycleHistory() : async [CycleEntry] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view cycle history");
    };

    switch (cycleEntries.get(caller)) {
      case (null) { [] };
      case (?entries) { entries.toArray().sort(CycleEntry.compareByStartDateDesc) };
    };
  };

  // Save User Settings
  public shared ({ caller }) func saveUserSettings(settings : UserSettings) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can save settings");
    };
    userSettings.add(caller, settings);
  };

  // Get User Settings
  public query ({ caller }) func getUserSettings() : async UserSettings {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view settings");
    };

    switch (userSettings.get(caller)) {
      case (null) { { averageCycleLength = 28; periodDuration = 5 } };
      case (?settings) { settings };
    };
  };

  // Calculate Current Cycle Phase
  public query ({ caller }) func getCurrentCyclePhase() : async CyclePhase {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can calculate cycle phase");
    };

    let settings = switch (userSettings.get(caller)) {
      case (null) { { averageCycleLength = 28; periodDuration = 5 } };
      case (?s) { s };
    };

    let entries = switch (cycleEntries.get(caller)) {
      case (null) { List.empty<CycleEntry>() };
      case (?e) { e };
    };

    if (entries.isEmpty()) { Runtime.trap("No cycle entries found") };

    let sortedEntries = entries.toArray().sort(CycleEntry.compareByStartDateDesc);

    if (sortedEntries.size() == 0) { Runtime.trap("No cycle entries found") };

    let mostRecentEntry = sortedEntries[0];
    let now = Time.now();
    let daysSinceStart = (now - mostRecentEntry.startDate) / (24 * 3600 * 1000000000);

    if (daysSinceStart < settings.periodDuration) {
      return #menstrual;
    };

    if (daysSinceStart < 14) {
      return #follicular;
    };

    if (daysSinceStart < 17) {
      return #ovulatory;
    };

    #luteal;
  };

  // Get Days Until Next Period
  public query ({ caller }) func getDaysUntilNextPeriod() : async Int {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view cycle info");
    };

    let settings = switch (userSettings.get(caller)) {
      case (null) { { averageCycleLength = 28; periodDuration = 5 } };
      case (?s) { s };
    };

    let entries = switch (cycleEntries.get(caller)) {
      case (null) { List.empty<CycleEntry>() };
      case (?e) { e };
    };

    if (entries.isEmpty()) { Runtime.trap("No cycle entries found") };

    let sortedEntries = entries.toArray().sort(CycleEntry.compareByStartDateDesc);

    if (sortedEntries.size() == 0) { Runtime.trap("No cycle entries found") };

    let mostRecentEntry = sortedEntries[0];
    let now = Time.now();
    let daysSinceStart = (now - mostRecentEntry.startDate) / (24 * 3600 * 1000000000);

    settings.averageCycleLength - daysSinceStart;
  };
};
