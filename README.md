# Live Dashlets for EspoCRM

**Key figures and goals that bring the EspoCRM dashboard to life.** Each tile shows a trend, a curve and the records behind it, and you add them in one click. Every figure respects the access rights of the person looking at it.

[![License: AGPL v3](https://img.shields.io/badge/license-AGPL--3.0-blue.svg)](LICENSE)
![EspoCRM 10.0.3+](https://img.shields.io/badge/EspoCRM-10.0.3%2B-5c7cfa.svg)
![PHP 8.3+](https://img.shields.io/badge/PHP-8.3%2B-777bb4.svg)

![From an empty tab to a working dashboard: the gallery, one style for every tile, a goal of your own, one team at a time](docs/demo.gif)

## Why Live Dashlets

Out of the box, EspoCRM dashboards offer record lists, the stream, a calendar and four charts that only cover opportunities. There is no "how many leads this month, and is that better than last month?" tile, and no goal tracking, unless you write reports or code.

Live Dashlets adds two dashlet types, **Key Figure** and **Goal**, which you configure in their options without writing code. It also makes the dashboard quicker to fill: a gallery of 16 ready-made indicators shows your real figures before you add them.

- **One click to add.** A visible "+ Add" button opens a gallery of ready-made indicators with live previews. A click puts the indicator on the dashboard, already set up.
- **Figures that tell a story.** Each figure shows its change against the same point of the previous period, in figures and as a cumulative curve.
- **One click to drill down.** Clicking a tile lists the records behind the figure.
- **Same permissions as everywhere else.** Two people can see different numbers on the same tile, because each one only counts the records they are allowed to read.

![A dashboard built with Live Dashlets](docs/screenshots/dashboard.png)

## Features

### A gallery of ready-made indicators

Click **+ Add** on the dashboard, or **Add Dashlet** in its menu. The gallery starts with **Next Actions** and **What happened**, followed by 16 indicators in five groups: Prospecting, Sales, Activities, Support, and Accounts and contacts. Each card already shows your figure, its trend and its curve. One click adds the indicator to the top of the dashboard, titled in your language; add as many as you like, then click **Done**.

New tiles line up from left to right after the small tiles at the top of the dashboard. A tall dashlet in the way (a stream, a list) moves down one row. The gallery only offers indicators on data you can read. Its **Build your own** section adds an empty Key Figure or Goal, and links to the full list of EspoCRM dashlets.

![The gallery of ready-made indicators](docs/screenshots/gallery.png)

### Key Figure

A number with the period and the change against the previous period, for example "27 new leads this month, +50 % vs 18". Resting the pointer on "vs 18" gives the comparison in full: "+9 vs 18 by Oct 17".

- **What the figure counts.** Resting the pointer on the tile's title, or giving it the keyboard focus, shows the entity and filters, what is counted or added up, the dates of the period and of the comparison, and a reminder that only the records you can read are counted. It opens on hover, keyboard focus or a tap.
- **A fair comparison.** By default, the previous period is cut at the same point: on November 17, this month is compared with October 1 to 17. You can also compare with the whole previous period, or turn the comparison off.
- **The curve of the period.** It shows the cumulative value day by day: the current period in color, the previous one as a thin grey line. Hover the curve to read both values on a given day.
- **When a decrease is good news.** The option of that name turns falling figures green, for things you want to see go down, such as open cases or overdue tasks.

![Hovering the curve shows the value on that day and the previous period's](docs/screenshots/tooltip.png)

### Goal

A progress bar toward a target, with:
- a marker showing where you should be at this point of the period;
- a status: **On track**, **Behind** or **Reached**, which the bar also shows: green when on track or reached, amber when behind;
- what is left to do and the number of days left, until the goal is reached.

### The records behind a figure

Click a tile, or press Enter when it has focus, to list the records it counts. The list uses the same filters and period, and the standard list API, so the same permissions. It shows the name, the added-up amount, the date that places the record in the period, and the assigned user, most recent first.

![Clicking "Won this quarter" lists the deals behind the amount](docs/screenshots/records.png)

### Next Actions

A dashlet that turns the dashboard into a to-do list for the day: who to contact, why, and a button to do it. It shows the current user's own records, ranked by urgency and stake:

![Next Actions: who to contact, why, and a button to do it](docs/screenshots/next-actions.png)

| Situation | Group | When | Main action |
|---|---|---|---|
| Task overdue or due today | Late or Today | "3 days late", "Today" | Complete |
| Call or meeting today, or planned and never closed | Today or Late | "2:30 PM", "Due 9:30 AM" | Call, open or close out |
| New lead never contacted | To follow up | "Never contacted" | Call |
| Open deal without a recent exchange | To follow up | "18 days quiet" | Call |
| Meeting held without a next step | To follow up | "No next step" | Plan the next step |

- **Laid out like What happened.** The rows are grouped under **Late**, **Today** and **To follow up**, one line each: what to do and for whom, when, and the main action as a button at the end of the line. **All / Late / Today**, with their counts, and the type menu (tasks, calls, meetings, leads, deals) narrow the list.
- **Why, in one line.** Under the name, each row says what the action is about: the details of the task, the agenda of the call or the meeting, what the lead wrote, the notes of the meeting held, or, for a deal, the last exchange ("Email on Nov 7: Quote attached"). The **Why** switch shows or hides that line. It only uses fields the user may read, and stays out when there is nothing to say.
- **A click opens the row**: the full reason with its links, the last exchange, the phone number ready to copy, and every action: call or complete, send an email through EspoCRM's composer (nothing is sent automatically), schedule a reminder, postpone to the next working day, next Monday, next week or a date you pick, open the records.
- **Call** dials the number, then asks in the row how it went (answered, no answer, message left) and what comes next. Saving records the call and creates the follow-up.
- **+ Create**, in the dashlet's heading, adds a task, a call, a meeting or a note in a few keystrokes: what, for whom (searched among the records you can read), and when (today, tomorrow, Monday or a date). Enter creates it, assigned to you, and it can be undone. **More fields…** opens EspoCRM's full window with what you typed. A note is posted on the chosen record's stream.

![+ Create: a task for an account, tomorrow, in a few keystrokes](docs/screenshots/next-actions-create.png)
- **A row leaves the list** once it is handled, or when a next step is planned for that record. Folded, the list keeps to the size of the dashlet; the rows that no longer fit go under **Show more**.

![The call panel shows the number and the last exchange](docs/screenshots/next-actions-call.png)

- **The last exchange** appears when you are about to call or close out a meeting: its type, date, author and note.
- **Undo** stays available for 8 seconds after completing, postponing or saving a call, and longer while the pointer is on it. It also removes what the action created.
- **What you just did stays in view.** A card takes the place of the row, with the person, the result, your note and the tasks added, all clickable. **Done today** lists the day's work and survives a reload.

![After a call: the result, the note, the follow-up task and Undo](docs/screenshots/next-actions-done.png)

- **To sort out** gathers tasks overdue by more than 30 days (adjustable) at the bottom of the dashlet, out of the daily list. They can be reviewed one by one or closed together, after a confirmation, and this too can be undone.
- **"Last exchange"** is computed from the held calls and meetings and the emails linked to the record, its account or its contacts, among those the user is allowed to read. It is only as complete as what is recorded in the CRM.

### What happened

A dashlet that answers "what happened recently?": calls and meetings held, emails, notes posted in the stream, contacts and accounts added, deals won or lost, tasks completed. One line per event says who, what, the result and the time; a click shows the rest.

- **One line per event.** The person and their company, the result ("Answered", "No answer", "Won · $5,120") and the time, grouped by day.
- **The details on a click.** What was written about the call, the meeting or the email, who did it, how long it lasted, and the next step planned on the same record.
- **Notes on demand.** The **Notes** switch adds the first line of each note under the name, for those who want more at a glance.
- **The stream's notes.** A note posted on a record shows under that record, with its text; a note posted to people or teams shows its first words. Who may see a note follows EspoCRM's own rule: the record's stream, or the people it was posted to.
- **Whose actions.** Me, My team (by default), or Everything I can see, from the narrowest to the widest. Without a team, **My team** is not offered: **Me** shows your own actions. The type menu narrows the list to calls, meetings, emails, additions, deals, tasks or stream notes.
- **What's new.** A blue dot marks what arrived since your last visit.
- **Only what matters.** Emails count only when they are linked to an account, a contact, a lead, a deal or a case. Contacts added together to the same account make one line.

Like everything else, the list only shows records the viewer can read, and it only tells who did something through fields the viewer can read. A deal's time is the time it was last changed, if that was on its close date; otherwise only the day is shown.

### Options without code

| Option | What it does |
|---|---|
| Entity | Any entity you can read, custom entities included |
| Primary filter and additional filters | The entity's own filters, such as "Won", "Open", "Held" or "Only my" |
| Indicator | Number of records, or the sum or average of a number or currency field |
| Period | Today, this week, month, quarter or year, the fiscal quarter or year, the last 7 or 30 days, or all time |
| Date used for the period | Which date places a record in the period: created at, close date, converted at… |
| Compare with | The previous period at the same point, the whole previous period, or nothing |
| Target | For a Goal |
| Team | Whose records the tile counts: as the dashboard (the default), everything you can see, or one team, yours or another one |
| Highlight | Fills one tile with color to make it stand out |
| Auto-refresh | Every 30 seconds up to every 10 minutes |

![The options of a Key Figure](docs/screenshots/options.png)

### One style for every dashlet

The top of the **+ Add** window sets the style and the color of every Live dashlet at once: the figures and goals, **Next Actions** and **What happened**. The cards of the window preview each style, and a click shows on the dashboard right away; there is nothing to set dashlet by dashlet.

- **EspoCRM** (the default) looks like the rest of EspoCRM: its font sizes, buttons, labels and checkboxes, in the theme's colors. Figures are a little larger than the text, the change is plain green or red text, goals give their status with EspoCRM's labels, and the icons of Next Actions and What happened are small and grey, red only for what is late. At rest, a tile shows its figure and its change, or a goal its bar; the period, the status, what the figure is compared to and what is left appear with the pointer or the keyboard focus, in place. Touch screens show everything.
- **Minimal** stays neutral, with the change in a line under the figure.
- **Outline** draws a line around the dashlet, with no fill or shadow, and sets the figures in a monospaced font.
- **Big figure** lets the number fill the tile in a narrow font, with the change beside it and the comparison below; a goal reads as 20 segments. Its font ships with the extension (Barlow Condensed, SIL Open Font License), so nothing is loaded from outside EspoCRM.
- **Highlight**, in a tile's options, fills that one tile with color. Keep it for one headline figure per dashboard.

An administrator makes the current choice the company's with **Apply to the whole company**, or sets it in **Administration → Customization → Live Dashlets**. Each user can choose another one for their own dashboard, at the top of the **+ Add** window or in **Preferences → User Interface**, and go back to the company's at any time. The administrator decides whether users may choose (see [Administration](#administration)).

Green, amber and red keep their meaning on every style: they are left to trends and statuses.

### One team at a time

For someone in several teams, the same line of the **+ Add** window chooses whose work the dashboard shows: all of their teams, or one of them. Figures, goals, the records behind them and the **Team** view of What happened then count only the records assigned to a member of that team, and each tile names the team beside its period. Next Actions stays personal. The choice is kept for each user.

**A team per tile.** The **Team** option of a key figure or a goal overrides the dashboard's choice for that tile: everything you can see, or the records assigned to the members of one team. It can be your own team or another one, such as a sales team's figure beside the support team's. Another team is offered to those who may read it and every user, and the server ignores it for anyone else: its members are not theirs to know. In every case, only the records you may read are counted.

![The top of the + Add window sets the style and the color of every dashlet](docs/screenshots/styles.png)

Colors come from the active theme, so tiles follow light and dark themes. The layout adapts to the height of the tile, which varies from one theme to another.

![The same dashboard with EspoCRM's Dark theme](docs/screenshots/dashboard-dark.png)

### A ready-made dashboard template

Installing the extension creates a **Live dashboard** template in **Administration → Dashboard Templates**. On a new installation it contains:
- the next actions;
- new and converted leads this month;
- the amount won this quarter, highlighted;
- open cases;
- two goals, "My calls this month" and "Quarterly revenue";
- the stream and tasks.

Adjust the targets, then deploy it. EspoCRM deploys a template to the users or the team you choose; the extension adds **Deploy to Everyone** to every template, which gives it to all active users in one click:
- their own tabs are kept, unless you choose to replace them;
- deploying again resets the tab they got to the template, layout and dashlet settings included, instead of adding it a second time, including a tab deployed by an earlier version. That is how new goal targets reach everyone; changes users made to that tab are replaced, as with EspoCRM's own deployment;
- you can lock the dashboard of regular users (not administrators): dashlets can then no longer be added, moved or resized. As with EspoCRM's own lock, each user can still unlock it from **Edit Dashboard**.

Nothing is imposed on anyone until you deploy.

**A template looks like the dashboard.** In **Administration → Dashboard Templates**, a template is shown as the dashboard itself, over the whole width: each dashlet with its figures, in the company's style. The figures are yours, as a preview; each user will see their own. Editing works as on the dashboard: **+ Add** opens the same gallery, each dashlet has its own edit and remove buttons, and dashlets are moved and resized by dragging. In a template, Next Actions does not act on any record: its buttons only say it is a preview.

![A dashboard template, edited as the dashboard](docs/screenshots/template.png)

### Details that matter

- **Animations.** Figures count up, curves draw themselves, bars fill in, and a reached goal gets a light sweep. Nothing loops. Nothing moves when the system asks for reduced motion.
- **Time zones and calendars.** Periods follow each user's time zone and first day of the week, and the fiscal year setting.
- **Currencies.** Amounts are added up in the default currency, like EspoCRM's own charts, and displayed with the system's currency format and separators.
- **Languages.** English and French.

## Administration

**Administration → Customization → Live Dashlets** has two panels.

**Activation.** **Enable Live Dashlets** turns everything on or off. When off:

- the gallery and the **+ Add** button go, and **Add Dashlet** opens EspoCRM's own list, without the Live dashlets (on the dashboard, in Preferences, in Administration and in dashboard templates);
- the Live tiles already on dashboards stay where they are and say that Live Dashlets is turned off by the administrator; the server no longer computes their figures;
- the options leave the users' Preferences.

Dashboards are kept: turning Live Dashlets on again brings every tile back as it was.

**Options**, shown while Live Dashlets is on: the company's **Tile style** and **Tile color**, each with a **Users can change it** box. When users can change an option, they find it in **Preferences → User Interface** and at the top of the **+ Add** window. A user follows the company's value until they choose another one: only a choice that differs from it is stored, so a later change by the administrator reaches everyone who had not chosen otherwise. When the box is unticked, the company's value applies to everyone and the choice leaves Preferences and the window. The team a user of several teams looks at stays their own choice.

| Setting | Key | Default |
|---|---|---|
| Enable Live Dashlets | `liveDashletsEnabled` | `true` |
| Tile style | `liveDashletsStyle` | `native` (EspoCRM) |
| Users can change it | `liveDashletsStyleUserEditable` | `true` |
| Tile color | `liveDashletsColor` | `primary` |
| Users can change it | `liveDashletsColorUserEditable` | `true` |

## Permissions and privacy

- Next Actions lists the user's own records through the same strict access control. Its buttons call EspoCRM's standard API, and they only appear when the user is allowed to act: no phone number without read access to the field, no call button without the right to create or edit calls.
- The server checks read access to the entity and to every field used (the added-up field and the date field). Records are selected with EspoCRM's strict access control, the same as list views. A sales rep with "own" access only counts their own leads.
- The option lists and the gallery only offer entities and fields the user can read. A tile on an entity the user cannot read says so, without sending a request.
- Nothing leaves your EspoCRM: no external service, no tracking.

## Installation

1. Download `live-dashlets-1.8.0.zip` from the [latest release](../../releases/latest).
2. In EspoCRM, go to **Administration → Extensions**, upload the ZIP and click **Install**.
3. Optional: in **Administration → Dashboard Templates**, open **Live dashboard**, adjust the goal targets and deploy it, to chosen users or with **Deploy to Everyone**.

Requirements: EspoCRM 10.0.3 or later, PHP 8.3 or later. Tested on EspoCRM 10.0.3 and 10.0.11.

To update, install the new ZIP over the old one. Updating to 1.8.0 adds the settings above, Live Dashlets on and users free to choose, so nothing changes for anyone. To uninstall, go to **Administration → Extensions**: the template and the settings added in 1.8.0 are removed, and dashboards already deployed keep working (EspoCRM skips dashlets that no longer exist).

## Adding your own ready-made indicators

The gallery is defined in metadata, so you can add company-specific indicators without code, for example in `custom/Espo/Custom/Resources/metadata/app/liveDashlets.json`:

```json
{
    "presetList": [
        "__APPEND__",
        {
            "name": "bigDeals",
            "group": "sales",
            "dashlet": "LiveDashletsKpi",
            "width": 1,
            "height": 1,
            "options": {
                "entityType": "Opportunity",
                "primaryFilter": "won",
                "metric": "count",
                "dateField": "closeDate",
                "period": "currentQuarter",
                "comparison": "toDate"
            }
        }
    ]
}
```

Give it a title in `custom/Espo/Custom/Resources/i18n/en_US/LiveDashlets.json` (`{"presets": {"bigDeals": "Big deals"}}`), then clear the cache.

## How it works

- **Figures.** `GET LiveDashlets/metric` selects the ids of the readable records with EspoCRM's select builder (strict access control, primary and bool filters, period), then aggregates them with `COUNT`, `SUM` or `AVG` through `id IN (subquery)`. A join added by a filter therefore cannot count a record twice.
- **Curves.** With `series=true`, the endpoint also returns cumulative values per day, or per hour for "Today". They are grouped in SQL in the user's time zone.
- **Next actions.** `GET LiveDashlets/actions` builds the list on request; nothing is stored. Changes go through the standard record API, with its validation and hooks.
- **Dashboard.** `clientDefs.Home.view` points the home page to a view that extends EspoCRM's dashboard and adds the gallery. If another extension also replaces the home dashboard view, only one of them can be active.
- **Records list.** The modal queries the standard list API with `primary`, `bool` and `between` where items. It passes the user's time zone explicitly, so the list matches the figure.
- **Packaging.** The front end ships as a bundle declared in `app/client.json`.

## Development

The project uses [espo-extension-tools](https://github.com/espocrm/extension-tools). Point the `site` symlink to an EspoCRM installation, then:

```bash
npm install
npm run sync          # copy src/ to the EspoCRM site
npm run clear-cache   # after a metadata change
npm run extension     # build build/live-dashlets-<version>.zip
```

### Demo data

The screenshots above were taken on EspoCRM 10.0.11 with data from `dev/demo-data.php`, about 1,200 records:
- accounts, contacts, leads and opportunities since April, with phone numbers from a range reserved for fiction;
- calls, meetings, emails, tasks and cases since August, plus planned calls and meetings for the next two weeks.

The data is shared among the active users and their teams, with activity that grows over time. Record names follow the system language (English or French). The records are created silently (no stream entries, no notifications). Leads, deals, tasks and planned calls get a realistic description, or none, as Next Actions shows it. The script lists what it creates in `data/live-dashlets-demo.json`, and marks accounts, contacts and cases "Demo data (Live Dashlets)." in their description, so that `dev/demo-data-remove.php` can delete them, along with every email, call, meeting and task attached to them, including those added since. Neither script is part of the ZIP.

```bash
# From the EspoCRM root, as the web server user. Use only on a test instance.
php demo-data.php [--seed=101] [--boost=1.25]
php demo-data-remove.php
```

`dev/demo-dashboard.php` then adds a showcase to a user's dashboard, as four extra tabs: the next actions, a complete cockpit, every ready-made indicator, and the periods and calculations. The user's own tabs are left untouched.

```bash
php demo-dashboard.php [--user=admin]
php demo-dashboard.php [--user=admin] --remove
```

## License

Copyright (C) 2026 Alexis SANTIN.

Live Dashlets is free software, released under the [GNU Affero General Public License v3.0 or later](LICENSE), the same license as EspoCRM.
