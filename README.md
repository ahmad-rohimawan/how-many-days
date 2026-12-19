# How Many Days?

Never wonder "how many days left?" again. Add your bills, validity dates, birthdays, and events, see them sorted by what's closest, and mark them as handled. No account needed.

A single `index.html` (plain HTML, CSS and JavaScript, no framework, no external library, no server). Open it in a browser or host it as a static site.

## Features

- **Events:** add, edit and delete events with a name (max 80 characters), a date, a category (free text, with suggestions from categories you already used, max 40 characters) and a repeat rule (none, monthly, yearly).
- **Countdown:** the list is sorted from the nearest date and shows "12 hari lagi", "Besok" or "Hari ini". Days left is the calendar-day difference between the event date and today, in the device time zone. Repeating events use their next occurrence.
- **Overdue:** non-repeating events whose date has passed appear at the top as "Terlewat X hari".
- **Month-end rules:** a monthly event on the 29th-31st falls on the last day of shorter months; a yearly 29 February falls on 28 February in non-leap years.
- **Mark as handled:** repeating events move to the next occurrence. Non-repeating events ask "Tanggal berikutnya?": a date moves the event there (not before today), leaving it empty moves it to the Archive, where it can be restored or deleted.
- **Backup:** export all events to a JSON file and import them back. Import validates the file and rejects it entirely if anything is wrong.
- **Refresh on return:** days are recalculated when the tab becomes active again and when the date changes while the page stays open.

The interface is in Indonesian.

## Run locally

Open `index.html` in a browser. No build step.

## Deploy to GitHub Pages

1. Go to **Settings > Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select the `main` branch and the `/ (root)` folder, then save.

The site is served from `index.html` at the repository root.

## Your data

- Data is stored in your browser's `localStorage` (key `howManyDays.v1`). It is **not** sent to any server and there is no login.
- Clearing site data or switching browser or device loses it. Use **Export** to keep a backup.
- Data is stored unencrypted, and the export file is plain text. Do not enter card numbers, passwords or other sensitive data.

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

## Security notes

- All user input and imported content is rendered with `textContent`; the code never uses `innerHTML`.
- A Content Security Policy is set through a meta tag and the page loads no external resources. GitHub Pages cannot send custom headers, so header-only directives such as `frame-ancestors` have no effect.
- This is not a security guarantee. Anyone with access to your browser profile can read the stored data.

## License

See [LICENSE](LICENSE).
