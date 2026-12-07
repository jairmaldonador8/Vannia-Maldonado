# Booking API contract (frontend ⇄ backend)

Timezone: `America/Merida`. All instants are ISO‑8601 with offset.

## GET /api/availability/days?month=YYYY-MM
200 → `{ "month": "2026-12", "days": [{ "date": "2026-12-08", "available": true }] }`

## GET /api/availability?date=YYYY-MM-DD
200 → `{ "date": "2026-12-08", "timezone": "America/Merida", "slots": [{ "start": "...", "end": "..." }] }`

## POST /api/bookings
Body (JSON):
```json
{
  "name": "string (2–80)",
  "phone": "string, MX 10 digits or E.164",
  "email": "optional email",
  "reason": "rinoplastia | septoplastia | valoracion | otro",
  "notes": "optional string ≤ 500",
  "slotStart": "ISO instant returned by /api/availability",
  "consent": true,
  "website": "" // honeypot — must be empty
}
```
- 201 → `{ "id": "uuid", "start": "...", "end": "...", "status": "confirmed", "calendarAdded": true, "whatsappNotified": true, "whatsappUrl": "https://wa.me/52...?text=..." }`
- 400 → `{ "error": "validation", "fields": { "phone": "mensaje" } }`
- 409 → `{ "error": "slot_taken" }`
- 429 → `{ "error": "rate_limited" }`
- 503 → `{ "error": "unavailable" }` (producción sin base de datos; la UI ofrece WhatsApp)

`whatsappUrl` is a click-to-chat fallback the UI shows after success.

When integration env vars are missing the API runs in **mock mode**: deterministic slots, bookings kept in memory, notifications logged to console. The UI must work end-to-end locally without any credentials.
