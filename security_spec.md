# Security Specification - Nomad Gear

## Data Invariants
1. A user can only access their own profile data.
2. A user can only create bookings for themselves (`userId` must match `auth.uid`).
3. Bookings are immutable once completed/cancelled (terminal state).
4. `createdAt` and `updatedAt` must be server-side timestamps.
5. All IDs must be valid alphanumeric strings.

## The Dirty Dozen Payloads
1. **Identity Spoofing**: Attempt to create a user profile with a different UID.
2. **Identity Spoofing**: Attempt to read another user's profile.
3. **Identity Spoofing**: Attempt to create a booking for another user.
4. **Identity Spoofing**: Attempt to read another user's booking.
5. **Privilege Escalation**: Attempt to update `role` to `admin` in a user profile.
6. **Data Integrity**: Attempt to set `createdAt` to a past date from the client.
7. **Resource Poisoning**: Attempt to inject 2MB of junk text into a `kitId` field.
8. **Resource Poisoning**: Attempt to use a `..//etc/passwd` style path as a document ID.
9. **State Shortcut**: Attempt to update a booking from `pending` to `completed` directly (if there were a transition logic, but here we'll just check terminal state).
10. **State Shortcut**: Attempt to modify a booking after it is `completed`.
11. **Malicious Query**: Attempt to list all bookings without a `where` filter on `userId`.
12. **Malicious Update**: Attempt to change the `userId` of an existing booking.

## Test Runner Plan
I will use the `firestore.rules` file to implement these constraints.
