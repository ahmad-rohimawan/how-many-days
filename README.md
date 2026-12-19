# How Many Days?

**English** · [Bahasa Indonesia](README.id.md)

**A single-file, zero-backend page that counts the days to your bills, validity dates, birthdays and events, sorted by what's closest.**

**[Open the live demo](https://ahmad-rohimawan.my.id/how-many-days/)**

---

## Why this exists
Due dates are scattered: a vehicle tax here, a document renewal there, a birthday somewhere else. This page keeps them in one list and answers one question: how many days left? No account, no server, no install.

## Features
- **Events.** Add, edit and delete items (bills, validity dates, birthdays, anything with a date) with a name (max 80 characters), a date, a category (tap a suggested chip, reuse one you made before, or type your own, max 40 characters) and a repeat rule (none, monthly, yearly).
- **Countdown.** The list is sorted from the nearest date and shows "12 days left", "Tomorrow" or "Today". Days left is the calendar-day difference between the event date and today, in the device time zone. Repeating events use their next occurrence.
- **Overdue.** Non-repeating events whose date has passed appear at the top as "Overdue by X days".
- **Month-end rules.** A monthly event on the 29th-31st falls on the last day of shorter months. A yearly 29 February falls on 28 February in non-leap years.
- **Mark as handled.** Repeating events move to the next occurrence. Non-repeating events ask "Next date?": a date moves the event there (not before today), leaving it empty moves it to the Archive, where it can be restored or deleted.
- **Backup.** Export all events to a JSON file and import them back. Import validates the file and rejects it entirely if anything is wrong.
- **Always current.** Days are recalculated when the tab becomes active again, and when the date changes while the page stays open.
- **English and Indonesian.** Switch the interface with the ID/EN toggle at the top right. The choice is remembered in this browser. The default is English, with the dark theme. A theme switch (sun/moon) sits next to the language toggle.
- **Scroll-wheel date picker.** Choose the day, month and year by scrolling, like an iOS date picker: mouse wheel, drag, touch, or the arrow, Page Up/Down, Home and End keys. The number of days follows the month and leap years, so 31 February cannot be chosen.
- **Dark and light theme**, responsive from phone to desktop, and labelled form controls.

## Screenshots
Sample data, English interface.

**Desktop**

<img src="docs/screenshot-desktop.png" alt="Desktop view: add-event form and the sorted event list" width="640">

**Mobile**

<img src="docs/screenshot-mobile.png" alt="Mobile view: add-event form and event list" width="260">

## Quick start
1. Download `index.html`.
2. Open it in a normal browser (Chrome, Edge, Safari, Firefox).
3. Fill in the form and press **Save Item**.

No install, no build step, no server, no account.

### Host it on GitHub Pages
1. Go to **Settings > Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select the `main` branch and the `/ (root)` folder, then save.

## How it works
```
Your browser ──► localStorage (this browser only)
      │
      └─► date rules → sorted list → JSON backup
```
Everything runs in your browser. The page has no backend, no analytics and loads no external resources.

- **Storage.** Data is saved in `localStorage` under the key `howManyDays.v1`. Clearing site data, or switching browser or device, loses it. Use **Export** to keep a backup.
- **Dates.** Days are counted on calendar days (UTC day numbers built from the local date), so daylight-saving changes cannot shift the result.
- **Vanilla JavaScript.** No framework and no dependencies.

### Backup file format
```json
{
  "app": "how-many-days",
  "version": 1,
  "exportedAt": "2026-12-19T03:00:00.000Z",
  "events": [
    {
      "id": "a1b2c3",
      "name": "Birthday",
      "date": "2000-02-29",
      "category": "Family",
      "repeat": "yearly",
      "handled": null,
      "archived": false
    }
  ]
}
```

| Field | Rule |
|---|---|
| `id` | unique, 1-64 characters of letters, digits, `_` or `-` |
| `name` | text, 1-80 characters after trimming |
| `date` | `YYYY-MM-DD`, a real calendar date, year 1900-2200 |
| `category` | optional text, up to 40 characters |
| `repeat` | `none`, `monthly` or `yearly` |
| `handled` | optional `YYYY-MM-DD`, the last handled occurrence of a repeating event |
| `archived` | optional boolean, only meaningful for `none` |

Import replaces all current data and asks for confirmation when data already exists. Files over 1 MB or with more than 2,000 events are rejected.

## Limits you should know
- **No reminders.** The page does not send notifications or add events to a calendar. It only shows the count when you open it.
- **One browser only.** There is no sync between devices. Use export and import to move data.
- **Not encrypted.** Data in `localStorage` and the export file are plain text, and anyone with access to your browser profile can read them. Do not enter card numbers, passwords or other sensitive data.
- **Security is not guaranteed.** All user input and imported content is rendered with `textContent` (the code never uses `innerHTML`), and a Content Security Policy is set through a meta tag. GitHub Pages cannot send custom headers, so header-only directives such as `frame-ancestors` have no effect.

## Feedback and requests
Suggestions and other requests are welcome. Please email [mail@ahmad-rohimawan.my.id](mailto:mail@ahmad-rohimawan.my.id).

## Credits
Built together with Claude (Anthropic).

## License
MIT. See [LICENSE](LICENSE).
