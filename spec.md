# CycleBloom

## Current State
New project. No existing backend or frontend code.

## Requested Changes (Diff)

### Add
- Period cycle tracking: log period start/end dates, symptoms, flow intensity, and mood
- Cycle history view: list of past cycles with dates and logged data
- Self-care recommendations: personalized tips based on cycle phase (menstrual, follicular, ovulatory, luteal)
- Period pain management tips: categorized advice (heat therapy, diet, exercise, rest, remedies)
- Cycle phase detection: calculate current phase based on last period start and average cycle length
- Dashboard: show current phase, days until next period, and phase-specific care tips
- Settings: configure average cycle length and period duration

### Modify
- None (new project)

### Remove
- None (new project)

## Implementation Plan
1. Backend (Motoko):
   - Data types: CycleEntry (id, startDate, endDate, flowIntensity, symptoms, mood, notes), UserSettings (cycleLength, periodDuration)
   - APIs: addCycleEntry, updateCycleEntry, getCycleHistory, getUserSettings, saveUserSettings, getCurrentPhase
   - Phase calculation logic based on last period start and cycle length

2. Frontend:
   - Dashboard page: current phase card, days counter, phase tips, quick-log button
   - Log Period page: form to log start/end date, flow (light/medium/heavy), symptoms (checkboxes), mood, notes
   - History page: list of past cycle entries
   - Self-Care page: tabbed tips by category (menstrual phase, follicular, ovulatory, luteal) and pain management section
   - Settings page: cycle length and period duration inputs
   - Bottom navigation bar for main sections
