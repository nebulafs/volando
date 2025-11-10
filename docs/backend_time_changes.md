# Backend Time Format Changes

This document details the changes needed in the Omega API backend to properly handle full Unix timestamps instead of hours-since-day-start format.

## Current Problem

The current backend expects time values in "hours since the day started" format (like the old `LOCAL_TIME / 3600` system), but the updated Volando client now sends full Unix timestamps in seconds for accurate timezone handling.

## Backend Changes Required

### 1. Update API Schema/Validation

Update the flight data model/schema to expect full Unix timestamps in seconds instead of hours-since-day-start:

**Before:**

```typescript
// Time values in hours (0-24 format, representing hours since day start)
fsTimeStart: number; // e.g., 12.5 (12:30 PM as decimal hours)
fsTimeStop: number; // e.g., 14.25 (2:15 PM as decimal hours)
```

**After:**

```typescript
// Time values as full Unix timestamps in seconds
fsTimeStart: number; // e.g., 1762439721 (full Unix timestamp)
fsTimeStop: number; // e.g., 1762446877 (full Unix timestamp)
```

### 2. Update Duration Validation Logic

**Before:**

```javascript
// Old duration calculation (hours since day start)
const duration = flight.fsTimeStop - flight.fsTimeStart; // Result in hours
```

**After:**

```javascript
// New duration calculation (full timestamps to get seconds, then convert to hours)
const durationInSeconds = flight.fsTimeStop - flight.fsTimeStart;
const durationInHours = durationInSeconds / 3600; // Convert seconds to hours
```

### 3. Update Flight Validation Function

Update any validation logic that checks for reasonable flight durations:

**Before:**

```javascript
function validateFlight(flight) {
  const duration = flight.fsTimeStop - flight.fsTimeStart;
  if (duration < 0 || duration > 24) {
    // Duration in hours
    throw new Error('Invalid flight duration');
  }
  // other validations...
}
```

**After:**

```javascript
function validateFlight(flight) {
  // Ensure timestamps are valid Unix timestamps (reasonably large numbers)
  if (flight.fsTimeStart < 1000000000 || flight.fsTimeStart > 3000000000) {
    throw new Error('Invalid start timestamp');
  }
  if (flight.fsTimeStop < 1000000000 || flight.fsTimeStop > 3000000000) {
    throw new Error('Invalid end timestamp');
  }

  // Check that end time is after start time
  if (flight.fsTimeStop <= flight.fsTimeStart) {
    throw new Error('End time must be after start time');
  }

  // Calculate duration in hours
  const durationInSeconds = flight.fsTimeStop - flight.fsTimeStart;
  const durationInHours = durationInSeconds / 3600;

  // Reasonable flight duration check (e.g., max 24 hours)
  if (durationInHours < 0 || durationInHours > 24) {
    throw new Error('Invalid flight duration');
  }

  // other validations...
}
```

### 4. Update Database Queries (if necessary)

If you have database queries that were doing time arithmetic assuming the old format, update them:

**Before:**

```sql
-- Assuming time values were stored as hours since day
WHERE fsTimeStop - fsTimeStart BETWEEN 0 AND 24
```

**After:**

```sql
-- With full Unix timestamps, time values are in seconds
WHERE (fsTimeStop - fsTimeStart) / 3600 BETWEEN 0 AND 24  -- Duration in hours
```

### 5. Update Response Formatting (if exposing time data)

If the API returns flight data that includes these time values, make sure the response handling still works correctly (it should, as it's just passing through the numbers).

### 6. Test Cases to Verify

Add/update test cases to verify the new time handling:

```javascript
// Test flight with duration crossing midnight (this would fail with old system)
const testFlight = {
  fsTimeStart: createTimestampFromZulu(82800, 5, 12, 2025), // 23:00 UTC (82800 seconds = 23*3600)
  fsTimeStop: createTimestampFromZulu(1800, 6, 12, 2025), // 00:30 UTC next day (1800 seconds = 30*60)
  // With new system: this will be handled correctly as full timestamps
  // With old system: duration would be negative (1800 - 82800)
};
```

## Benefits of This Change

1. **Accurate Duration Calculation**: Properly handles flights that cross day/month/year boundaries
2. **Timezone Accuracy**: Uses UTC timestamps, eliminating timezone-related calculation errors
3. **Future-Proof**: Unix timestamps are standard and won't break with different timezone rules
4. **Consistency**: Matches the client's robust ZULU time-based system

## Migration Strategy

1. Update the backend to handle both formats temporarily during transition
2. Add logging to track which format is being received
3. Ensure all validation logic works with Unix timestamps
4. Test thoroughly with various flight scenarios (including day/month/year transitions)
5. Remove old format support after successful deployment

This approach maintains the robust UTC-based time handling of the new client system while ensuring backend compatibility.
