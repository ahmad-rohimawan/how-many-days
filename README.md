# How Many Days?

**English** · [Bahasa Indonesia](README.id.md)

**A small one-page app that tells you how many days are left until your bills, renewals, birthdays and anything else with a date. The closest one is always on top.**

**[Try it live](https://ahmad-rohimawan.my.id/how-many-days/)**

---

## Why this exists
My due dates were everywhere: vehicle tax in one place, a document renewal in another, a birthday in my head. I wanted one list that answers a single question: how many days left? So this page does just that. No account, no server, nothing to install.

## What it does
- **Items.** Add anything that has a date: a bill, an installment, a document expiry, a birthday. Each item has a name (up to 80 characters), a date, a category, and a repeat setting (none, monthly or yearly). For categories you can tap one of 23 suggestions (shown in the language you picked), reuse one you made earlier, or hit **+ Custom** and type your own (up to 40 characters).
- **Countdown.** The list is sorted by the nearest date and shows things like "12 days left", "Tomorrow" or "Today". It counts calendar days in your device's time zone. Repeating items use their next occurrence. On desktop the countdown sits on the right of each row, and turns blue when 7 days or fewer are left.
- **Overdue.** One-time items that are already past show up at the top as "Overdue by X days".
- **Month-end dates.** A monthly item on the 29th to 31st lands on the last day of shorter months. A yearly 29 February lands on 28 February in non-leap years.
- **Handled and Done.** For repeating items, **Mark as handled** moves them to the next occurrence. One-time items have a **Done** button that sends them straight to the Archive.
- **Archive.** Appears once you have something archived. You can restore or delete items from there.
- **Undo.** Made a mistake? **Undo** takes back the last change, up to 30 steps. **Keep** clears that history. It only lives in memory, so it disappears when you close the page, and it clears itself when the list becomes empty.
- **Add form that stays out of the way.** It is collapsed when you already have items, and open when the list is empty or you are editing.
- **Guided tour.** The **i** button walks you through the page in 11 steps, in your language. Where there is no data yet, it shows a clearly labelled preview.
- **Confirmations.** Deleting an item or importing a file asks you first, in a dialog inside the page, with the safe button focused by default.
- **Backup.** Export everything to a JSON file and import it back later. Import checks the whole file first and rejects it if anything is wrong. If you already have items, you choose **Merge** or **Replace all**.
- **Search and filter.** Once you have 6 or more active items, a search box and a category filter appear above the list. Search matches the name and the category, ignoring upper and lower case. This only changes what you see, never your data, and it resets when you reload the page.
- **Always up to date.** Days are recalculated when you come back to the tab and when midnight passes. The header shows today's date with a live clock and stays visible while you scroll.
- **English and Indonesian.** Switch with the EN/ID toggle at the top right. Your choice is remembered. It starts in English with the dark theme, and the sun/moon switch changes the theme.
- **Scroll-wheel date picker.** Pick the day, month and year like on an iPhone: mouse wheel, drag, touch, or the keyboard (arrows, Page Up/Down, Home, End). **Today** resets it. The days follow the month and leap years, so 31 February is simply not available.
- **Works on any screen.** Up to 1280 px wide with one item per row on desktop, and a stacked layout on phones.

## Screenshots
Sample data, English interface.

**Desktop**

<img src="docs/screenshot-desktop.png" alt="Desktop view with the add-item form open and the sorted item list" width="720">

**Mobile**

<img src="docs/screenshot-mobile.png" alt="Mobile view: item list with the collapsed add-item form" width="260">

## Quick start
1. Download `index.html`.
2. Open it in any modern browser (Chrome, Edge, Safari, Firefox).
3. Fill in the form and press **Save Item**.

That is it. No install, no build step, no server, no account.

### Host it on GitHub Pages
1. Go to **Settings > Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Pick the `main` branch and the `/ (root)` folder, then save.

## How it works
```
Your browser ──► localStorage (this browser only)
      │
      └─► date rules → sorted list → JSON backup
```
Everything runs in your browser. There is no backend, no analytics, and the page loads nothing from other sites.

- **Storage.** Your data lives in `localStorage` under the key `howManyDays.v1`. If you clear site data or switch browser or device, it is gone, so export a backup now and then.
- **Dates.** Days are counted as calendar days (UTC day numbers built from your local date), so daylight saving changes cannot shift the result.
- **Plain JavaScript.** No framework, no dependencies.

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
| `id` | unique, 1-64 characters: letters, digits, `_` or `-` |
| `name` | text, 1-80 characters after trimming |
| `date` | `YYYY-MM-DD`, a real calendar date, year 1900-2200 |
| `category` | optional text, up to 40 characters |
| `repeat` | `none`, `monthly` or `yearly` |
| `handled` | optional `YYYY-MM-DD`, the last handled occurrence of a repeating item |
| `archived` | optional boolean, only meaningful when `repeat` is `none` |

When you import and already have items, you choose:

- **Merge.** An item whose `id` is already in your list is replaced by the one in the file, even if yours is newer (the backup has no edit time to compare). A new `id` is added, unless an item with the same name (ignoring upper and lower case), date and repeat already exists, in which case it is skipped. Your other items stay. If the result would pass 2,000 items, the import is cancelled.
- **Replace all.** Your current items are deleted and replaced by the file.

Both can be reversed with **Undo** until you close the page. Files over 1 MB or with more than 2,000 items are rejected.

## Good to know
- **No reminders.** The page won't notify you or add anything to your calendar. You see the count when you open it.
- **Undo doesn't survive closing the page.** The history is kept in memory only.
- **One browser at a time.** There is no sync between devices. To move your data, export and import.
- **Not encrypted.** What's in `localStorage` and in the export file is plain text, and anyone who can open your browser profile can read it. Please don't store card numbers, passwords or other sensitive data here.
- **No security guarantees.** Everything you type or import is shown with `textContent` (the code never uses `innerHTML`), and a Content Security Policy is set through a meta tag. GitHub Pages can't send custom headers, so header-only rules such as `frame-ancestors` don't apply.

## Tests
The date rules, validation and merge logic have automated tests. They need [Node.js](https://nodejs.org) 20 or newer, and only for development: the page itself still needs nothing.

```bash
node --test "tests/*.test.js"
```

The tests read the script straight from `index.html`, so there is no second copy of the logic to keep in sync. If you edit the script, update the hash in the `Content-Security-Policy` meta tag too, or the browser will block the script.

## Feedback
Ideas and requests are welcome. Send them to [mail@ahmad-rohimawan.my.id](mailto:mail@ahmad-rohimawan.my.id).

## Support
If this page saves you a missed due date, you can support the project through [GitHub Sponsors](https://github.com/sponsors/ahmad-rohimawan), [SociaBuzz](https://sociabuzz.com/ahmad_rohimawan/support) or [Trakteer](https://trakteer.id/ahmad.rohimawan/gift).

## Credits
Built together with Claude (Anthropic).

## License
Copyright (c) 2026 Ahmad Rohimawan. All rights reserved. See [LICENSE](LICENSE).
