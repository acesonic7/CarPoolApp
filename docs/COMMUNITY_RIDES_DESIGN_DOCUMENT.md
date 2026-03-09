# Community Rides — Complete Design Document

## Deliverable B: UX Concept & Interaction Model

### UX Strategy Summary

Community Rides is designed around one core insight: **the mobility supply already exists socially — it just lacks coordination infrastructure.** The UX must therefore feel less like a booking system and more like a **community board with matching intelligence.**

The interaction model rests on three pillars:

#### Pillar 1: Reveal, Don't Create

The system's primary job is to surface what is already happening. Drivers are already travelling. Riders already need to go. The interface makes both sides visible to each other. This means the Home screen is not a search engine — it is a **living feed of local mobility**, showing rides offered and rides needed in the user's area, updated in near-real-time.

#### Pillar 2: Two Doors, One Room

Every session starts with a clear fork:
- **"I need a ride"** — opens the demand path
- **"I can offer a ride"** — opens the supply path

Both paths converge on the same shared data: published rides, posted requests, recurring routes. This means a driver who opens the app to offer a ride also sees requests nearby, creating organic matching through visibility alone, before any algorithmic intervention.

#### Pillar 3: Trust as Interface, Not Afterthought

Trust is not bolted on via star ratings after a trip. It is woven into every card, every detail screen, every match result. Users see **who** is driving, **how often** they drive, **whether they are verified**, and **whether a community or municipality vouches for them** — all before committing to a ride. Trust information is a first-class UI element, not metadata.

### Core Interaction Model

```
┌─────────────────────────────────────────────────┐
│                   HOME SCREEN                   │
│                                                 │
│  ┌───────────────┐    ┌───────────────┐         │
│  │  Need a ride  │    │ Offer a ride  │         │
│  └───────┬───────┘    └───────┬───────┘         │
│          │                    │                  │
│  ┌───────▼───────────────────▼───────┐          │
│  │     Living community feed:        │          │
│  │  • Next rides from your area      │          │
│  │  • Recent requests nearby         │          │
│  │  • Your recurring trips           │          │
│  │  • Alerts & reminders             │          │
│  └───────────────────────────────────┘          │
└─────────────────────────────────────────────────┘

NEED A RIDE PATH:
┌──────────┐    ┌──────────┐    ┌───────────────┐
│  Trip     │───▶│  Match   │───▶│  Ride Detail  │
│  Details  │    │  Results │    │  + Confirm    │
└──────────┘    └────┬─────┘    └───────────────┘
                     │ no matches
                ┌────▼─────┐
                │ Fallback │
                │ Actions  │
                └──────────┘

OFFER A RIDE PATH:
┌──────────┐    ┌──────────┐    ┌───────────────┐
│  Ride    │───▶│ Publish  │───▶│  Manage Ride  │
│  Details  │    │ Confirm  │    │  + Requests   │
└──────────┘    └──────────┘    └───────────────┘
```

### Information Hierarchy Principle

Every screen follows this priority order:
1. **Who** — driver name, trust signals
2. **When** — departure time, flexibility
3. **Where** — pickup point, destination
4. **How** — seats, contribution, preferences
5. **What kind** — recurring, one-off, supported, community

This order reflects how people actually evaluate informal rides in real life: *"Who's going? When? From where? Can I fit?"*

### State-Awareness Model

The system recognizes three user states and adapts accordingly:

| State | Behavior |
|---|---|
| **New user** | Prominent explanations, guided first flow, trust explainers |
| **Returning user** | Recurring trips surfaced, quick repost, saved routes |
| **Active-trip user** | Trip status prominent, contact driver/rider, return-trip prompts |

### Offline-Aware Design

Given rural and island connectivity constraints:
- Core screens use cached data where possible
- Ride cards show "last updated" timestamps
- Posting a request queues locally and syncs when connected
- A subtle connectivity indicator appears (never alarmist) when offline
- Saved/recurring trips remain accessible offline

---

## Deliverable D: Key User Journeys

### Journey 1: Resident requesting a one-off ride to town

**User:** Maria, 38, lives in a village 25 km from the main town. Needs to visit the tax office tomorrow morning.

**Step 1 — Open app**
Maria opens Citizen and sees the Home screen. The two main cards are visible: "Need a ride" and "Offer a ride." Below, she sees one ride offered for this afternoon (not useful) and no open requests.

**Step 2 — Tap "Need a ride"**
The trip details screen appears. Smart defaults suggest her village as origin (based on location). She types the first letters of the town name and selects it. She picks tomorrow's date, sets preferred time to 09:00, and sets flexibility to ±30 minutes. She leaves passengers at 1, one-way, no special needs.

**Step 3 — See available rides**
She taps "See available rides." The system checks for offers matching her route, time window, and nearby origins. Two results appear:

- **Ride A:** Kostas, verified phone, 5 completed rides, departing 08:45 from the village square, 2 seats, €3 contribution, one-off.
- **Ride B:** Eleni, recurring driver badge, departing 09:15 from a neighboring village (3 km away), 1 seat, free, recurring weekday route.

Both cards show trust badges, time, pickup point, and seats clearly.

**Step 4 — View ride detail**
Maria taps Ride A. She sees Kostas's profile summary: verified phone, 5 shared rides completed, no-smoking preference. Pickup is at the village square. Destination is the town center. She sees the "Request seat" button.

**Step 5 — Request seat**
She taps "Request seat." A confirmation screen shows: "You're requesting a seat with Kostas on [date] at 08:45 from Village Square to Town. He will be notified." She taps "Confirm."

**Step 6 — Wait for confirmation**
The ride moves to "Pending" in My Trips. Maria receives a notification 20 minutes later: "Kostas confirmed your seat. You're all set for tomorrow."

**Step 7 — Trip day**
On the morning of the trip, Maria sees a reminder notification: "Your ride with Kostas departs at 08:45 from Village Square." She arrives at the square and travels to town.

**Step 8 — Post-trip**
After the trip, the ride state moves to "Completed" in My Trips. Maria is gently prompted: "How was your trip?" — a simple thumbs-up/thumbs-down, not a complex review.

---

### Journey 2: Driver offering a routine village-to-town trip

**User:** Dimitris, 52, drives from his village to the main town every weekday morning for work. Has room for 2 passengers.

**Step 1 — Open app**
Dimitris opens Citizen and sees the Home screen. He notices a "Requests near you" section showing 1 request from a neighboring village for tomorrow morning. He also sees a prompt: "Going to town again? Repost your ride."

**Step 2 — Tap "Offer a ride"**
The ride creation screen appears. Because Dimitris has offered this ride before, the system shows: "Reuse your last trip? Village → Town, 07:30, 2 seats." He taps "Reuse."

**Step 3 — Quick edit**
The form is prefilled. He adjusts the departure time to 07:45 today. Pickup point is already set to "Village Square." He confirms 2 seats, contribution €2. He toggles "Make this a recurring ride" and selects Mon–Fri.

**Step 4 — Publish**
He taps "Publish ride." Confirmation: "Your ride is live. Riders in your area can now see it. We'll notify you if someone requests a seat."

**Step 5 — Rider request arrives**
Within an hour, Maria (from Journey 1, or similar) requests a seat. Dimitris gets a notification: "Maria requested a seat on your ride tomorrow at 07:45." He taps "Confirm."

**Step 6 — Recurring management**
Because Dimitris set this as recurring, the ride auto-publishes each weekday. He can pause it from My Trips → Recurring if he takes a day off. Over time, he builds a small group of regular riders.

**Step 7 — Social reinforcement**
After 10 completed rides, Dimitris receives a "Frequent Driver" badge. His ride cards now show this, building trust for future riders.

---

### Journey 3: Elderly user seeking a trusted essential trip

**User:** Yiayia Katerina, 78, needs to visit the hospital in town for a medical appointment next Tuesday. She has limited smartphone skills and prefers trusted drivers.

**Step 1 — Open app (assisted or solo)**
Katerina opens the app. The Home screen is clean and readable. The "Need a ride" card is large with clear text. She taps it. (Alternatively, her granddaughter may have set up the app and saved the hospital as a frequent destination.)

**Step 2 — Enter trip details (simplified)**
Origin is prefilled (her village). She taps the destination field and sees a list of common destinations including "Hospital." She selects it. She picks Tuesday, sets time to 10:00, flexibility ±1 hour. She toggles "Elderly assistance needed" and "Trusted drivers only."

**Step 3 — Results**
The system filters for trusted/verified drivers only. One result appears:

- **Ride:** Stavros, municipality-verified volunteer, recurring Tuesday route, departing 09:30 from the village church, free, 3 seats, elderly-friendly marked.

If no result existed, the fallback screen would appear with large, clear options: "Post your request," "We'll notify drivers near you," and "Call for help" (linking to a support number or community coordinator).

**Step 4 — View and confirm**
Katerina sees Stavros's card with clear trust badges: "Verified volunteer," "Municipality-supported," "42 completed rides." She taps "Request seat." The confirmation is explicit and reassuring: "You've requested a ride with Stavros, a verified volunteer driver. He drives to the hospital every Tuesday. We'll let you know when he confirms."

**Step 5 — Notification**
Stavros confirms. Katerina sees a notification (large text): "Your ride to the hospital is confirmed. Tuesday at 09:30 from the Village Church with Stavros."

**Step 6 — Trip day**
A morning reminder appears. After the trip, the ride completes. The app asks: "Do you need a ride back?" If yes, it searches for return options or offers to post a return request.

---

### Journey 4: User needing both outbound and return trips

**User:** Nikos, 30, needs to go to the port to pick up a package and return the same day. No car available.

**Step 1 — Request outbound**
Nikos taps "Need a ride," enters Village → Port, selects today, 11:00, ±30 min. He toggles "Return trip" and sets return time to ~14:00.

**Step 2 — Outbound match**
The system finds a ride at 10:45 to the port. Nikos requests a seat and is confirmed.

**Step 3 — Return search**
The system simultaneously searches for return rides from Port → Village around 14:00. Two possibilities:
- **Match found:** A card appears below the outbound result: "Return ride available: Petros, 14:30, Port → Village, 1 seat." Nikos can request both.
- **No match:** The app shows: "No return ride yet. We'll save an alert and notify you if one appears. You can also post a return request now."

**Step 4 — Post return request**
Nikos taps "Post return request." It's prefilled: Port → Village, ~14:00, 1 passenger. The request goes live.

**Step 5 — Return match notification**
At 12:30, a driver posts a ride from Port → Village at 14:15. Nikos gets a notification: "A return ride is now available. Tap to view." He confirms and both legs are set.

**Step 6 — Trip management**
In My Trips, both outbound and return appear linked:
```
Today
├─ 10:45  Village → Port   with Anna    ✓ Confirmed
└─ 14:15  Port → Village   with Petros  ✓ Confirmed
```

---

### Journey 5: Municipality-supported route (future state)

**User:** The municipality of a small island identifies that no informal rides cover the Village Cluster X → Hospital route on Wednesdays, leaving elderly residents stranded.

**Step 1 — Demand signal**
The municipality dashboard shows aggregated data: 8 ride requests for Village Cluster X → Hospital on Wednesdays over the past month, 0 ride offers. Route flagged as "unserved."

**Step 2 — Assign designated driver**
Municipality staff assigns Giorgos, a verified volunteer with a municipality-supported badge, to cover this route on Wednesdays. They create a "Supported Route":
- Route: Village Cluster X → Hospital
- Day: every Wednesday
- Departure: 09:00
- Seats: 4
- Contribution: free (municipality-subsidized fuel)
- Driver: Giorgos (designated volunteer)
- Tags: supported, essential, elderly-friendly

**Step 3 — Route goes live**
The supported route appears in the app with a distinct "Supported route" badge. Riders searching Village Cluster X → Hospital on Wednesdays see Giorgos's ride at the top, clearly tagged.

**Step 4 — Rider books**
Katerina (Journey 3) or another elderly resident requests a seat. The flow is identical to normal rides but the trust level is highest: municipality-verified driver, supported route, designated volunteer.

**Step 5 — Reporting**
The municipality sees ride completion data: seats filled, demographics served, essential trips completed. This data supports decisions to continue, expand, or convert routes to formal micro-transit.

---

## Deliverable E: Complete UX Writing & Microcopy

### Primary Action Buttons

| Context | Copy |
|---|---|
| Home — rider CTA | **Need a ride** |
| Home — driver CTA | **Offer a ride** |
| Trip form — submit | **See available rides** |
| Match result — action | **Request a seat** |
| Driver form — submit | **Publish ride** |
| Confirm action | **Confirm** |
| Cancel action | **Cancel this ride** |
| Repost ride | **Offer this ride again** |
| Save recurring | **Save as recurring route** |
| Post request | **Post your request** |
| Share trip | **Share trip details** |

### Empty States

| Screen | Copy |
|---|---|
| Home — no nearby rides | **No rides near you right now.** Rides appear here as drivers from your area post them. You can also post a request to let drivers know you need a trip. |
| Match results — no matches | **No rides match your trip right now.** This happens — especially at unusual times. Here's what you can do next: |
| My Trips — first time | **No trips yet.** Once you request or offer a ride, your trips will appear here. |
| Notifications — empty | **Nothing new right now.** We'll notify you when a ride matches your request or when a rider needs your route. |
| Requests near you — none | **No requests near you right now.** When someone nearby needs a ride, it will appear here. |

### No-Match Fallback Actions

Displayed below the "No rides match" empty state, as actionable cards:

1. **Post your request** — "Let drivers in your area know you need this trip."
2. **Widen your time window** — "Try ±1 hour instead of ±30 minutes."
3. **Check nearby villages** — "Rides from [Village B] or [Village C] may work too."
4. **Save an alert** — "We'll notify you when a matching ride appears."
5. **Notify nearby drivers** — "We'll send a gentle nudge to drivers on this route."

### Confirmations

| Event | Copy |
|---|---|
| Seat requested | **Seat requested.** We've let the driver know. You'll hear back soon. |
| Seat confirmed | **You're all set.** Your seat with [Name] on [Date] at [Time] is confirmed. |
| Ride published | **Your ride is live.** Riders in your area can see it now. We'll let you know if someone requests a seat. |
| Request posted | **Your request is posted.** Drivers near your route will see it. We'll notify you when a match appears. |
| Ride cancelled by driver | **This ride was cancelled by the driver.** We're sorry. Would you like to search for another ride or post a new request? |
| Ride cancelled by rider | **You've cancelled your seat.** We've notified the driver. |
| Recurring ride saved | **Recurring ride saved.** This ride will be published automatically on [days]. You can pause or edit it anytime from My Trips. |

### Trust Messages

| Badge | Label | Tooltip / Explanation |
|---|---|---|
| Verified phone | **Verified phone** | "This user's phone number has been verified." |
| Recurring driver | **Regular driver** | "This driver offers rides regularly on this route." |
| Frequent driver | **Frequent driver** | "This driver has completed [N] shared rides." |
| Community-supported | **Community-supported** | "This driver is recognized by a local community organization." |
| Municipality-verified | **Municipality-verified** | "This driver has been verified by the local municipality." |
| Designated volunteer | **Volunteer driver** | "This driver is a designated community volunteer." |
| Trusted route | **Trusted route** | "This route is regularly served and has a track record of completed rides." |

### Safety Prompts

| Context | Copy |
|---|---|
| Before first ride | **Your safety matters.** You can share trip details with a trusted contact, filter for verified drivers, and report any concerns. |
| Share trip | **Share this trip with someone you trust** so they know your travel plan. |
| Report | **Something doesn't feel right?** You can report a concern or block this user. Reports are reviewed and kept confidential. |
| Emergency | **Need urgent help?** Tap here to access emergency contacts or call local support. |
| Cancellation etiquette | **Cancelling is okay — but please let the other person know as early as possible.** Late cancellations affect everyone's plans. |

### Recurring Trip Reminders

| Context | Copy |
|---|---|
| Driver — ride about to publish | **Your recurring ride to [Town] publishes tomorrow at [Time].** All good, or do you need to pause it? |
| Driver — no riders yet | **Your ride to [Town] tomorrow has no riders yet.** It's still visible — someone may join. |
| Rider — regular route available | **[Name]'s ride to [Town] is available again this [Day].** Want to request a seat? |

### Contribution Explanation

| Context | Copy |
|---|---|
| Ride card label | **€[X] contribution** or **Free ride** |
| Explanation (on ride detail) | **Contributions are optional and help cover fuel costs. This is not a fare — it's a way to share the cost of a trip the driver is already making.** |
| Driver setting | **Would you like to suggest a small contribution?** This is entirely optional. Many drivers offer rides for free. If you'd like to suggest a fuel contribution, enter an amount. |

### Return-Trip Prompts

| Context | Copy |
|---|---|
| After outbound booking | **Do you also need a ride back?** We can search for return rides or save an alert. |
| No return found | **No return ride yet.** We'll notify you if one appears. You can also post a return request now. |
| Return available | **A return ride is now available.** [Name] is heading back at [Time]. Want to request a seat? |
| Reminder | **You have a ride to [Town] today but no return trip yet.** Want us to keep looking? |

### Tone Guidance for Future Writers

**Do say:** offer, share, request, community, trusted, available, nearby, flexible, ride, trip, seat, help, contribute
**Don't say:** dispatch, book, fare, charge, order, hail, surge, earn, rate, marketplace, transaction, client, customer, provider

**Voice characteristics:**
- First-person plural when speaking as the system: "We'll notify you"
- Second-person when speaking to the user: "Your ride is confirmed"
- Active voice: "Kostas confirmed your seat" not "Your seat was confirmed"
- Plain language: "Something went wrong" not "An error has occurred in the matching subsystem"
- Warm but not childish: "No rides right now" not "Oops! Looks like nobody's going your way 😢"

---

## Deliverable F: Components & Design System Guidance

### Component Inventory

#### 1. Ride Card

The most-used component in the system. Appears in match results, Home feed, My Trips.

```
┌─────────────────────────────────────────┐
│  [Trust badges]              [Seats: 2] │
│                                         │
│  Kostas                                 │
│  ● Regular driver · 12 rides            │
│                                         │
│  Village Square → Town Center           │
│  Tomorrow · 08:45                       │
│                                         │
│  Free ride          [Recurring: Mon-Fri]│
│                                         │
│  [Request a seat]                       │
└─────────────────────────────────────────┘
```

**Variants:**
- `ride-card-compact` — for Home feed (no CTA button, tap to expand)
- `ride-card-full` — for match results (with CTA)
- `ride-card-confirmed` — for My Trips (shows trip state)
- `ride-card-supported` — with municipality/community badge stripe

**Required props:**
- driverName, trustBadges[], departureTime, origin, destination, pickupPoint, seatsAvailable, contributionAmount | "free", rideType (one-off | recurring), supportTags[], rideState

**Accessibility:**
- Minimum tap target: 48×48dp for CTA
- Trust badges: icon + text label (never icon-only)
- Time in large, bold text
- Route in clear "A → B" format
- High contrast text on card background (minimum 4.5:1 ratio)

#### 2. Request Card

Shows posted ride requests from riders.

```
┌─────────────────────────────────────────┐
│  REQUEST                                │
│                                         │
│  Maria needs a ride                     │
│  Village → Hospital                     │
│  Tuesday · ~10:00 (±1 hour)             │
│  1 passenger · Elderly assistance       │
│  Trusted drivers preferred              │
│                                         │
│  [I can help]                           │
└─────────────────────────────────────────┘
```

**Variants:**
- `request-card-compact` — for driver's Home feed
- `request-card-detail` — for full request view
- `request-card-essential` — highlighted for essential trips (hospital, school, port)

#### 3. Trust Badge

Small inline component showing a single trust indicator.

```
[✓ Verified phone]  [★ Regular driver]  [🏛 Municipality-verified]
```

**Badge types:**
- `verified-phone` — checkmark icon, neutral
- `regular-driver` — star icon, warm
- `frequent-driver` — double-star icon, warm
- `community-supported` — people icon, community color
- `municipality-verified` — civic icon, civic color
- `volunteer` — heart icon, warm
- `trusted-route` — route icon, neutral

**Design rules:**
- Always show icon + text label (accessible)
- Maximum 3 badges visible on a card; overflow → "and 2 more" link
- Tap badge to see explanation tooltip
- Use muted colors, not loud alerts

#### 4. Route Chip

Compact display of a route, used in filters, saved trips, recurring routes.

```
[Village Square → Town Center]
[Port → Village]
```

**Variants:**
- `route-chip-static` — display only
- `route-chip-selectable` — tap to reuse or filter
- `route-chip-editable` — with edit icon

#### 5. Support Tag

Visual tag indicating ride category beyond standard.

```
[🏛 Supported route]  [❤ Community ride]  [⚕ Essential trip]
```

**Types:**
- `supported` — municipality/organizational backing
- `community` — volunteer or solidarity-based
- `essential` — hospital, school, port, public service
- `women-only` — gender-safety preference

#### 6. Pickup Point Selector

Lets users choose from known community pickup points rather than typing addresses.

```
┌─────────────────────────────────────────┐
│  Where should the driver pick you up?   │
│                                         │
│  [● Village Square]                     │
│  [  Church of Agios Nikolaos]           │
│  [  Pharmacy (main road)]              │
│  [  School entrance]                    │
│  [  Custom location...]                 │
└─────────────────────────────────────────┘
```

**Behavior:**
- Shows known points for the selected origin area
- Sorted by popularity/proximity
- Custom location as last option (free text)
- Large tap targets (full-width rows)
- Points can be community-sourced or municipality-defined

#### 7. Time Flexibility Selector

Lets users express how flexible their departure time is.

```
Preferred time: [09:00]
Flexibility:    [± 30 min ▼]

Options: exact | ± 15 min | ± 30 min | ± 1 hour | anytime morning | anytime afternoon
```

**Design rules:**
- Default to ± 30 min (not exact — encourages matching)
- Show what the window means: "Between 08:30 and 09:30"
- Large dropdown or segmented control, not a slider

#### 8. Recurring Trip Toggle

Lets drivers set a ride as recurring.

```
┌─────────────────────────────────────────┐
│  ☐ Make this a recurring ride           │
│                                         │
│  (expanded when checked:)               │
│  Days: [Mon] [Tue] [Wed] [Thu] [Fri]    │
│         [Sat] [Sun]                     │
│  Same time every day? [Yes]             │
│  Until: [No end date ▼]                 │
└─────────────────────────────────────────┘
```

#### 9. Safety Sheet

Bottom sheet that appears from ride detail or My Trips.

```
┌─────────────────────────────────────────┐
│  Safety & Help                          │
│                                         │
│  [Share trip with a trusted contact]    │
│  [Report a concern]                     │
│  [Block this user]                      │
│  [Emergency contacts]                   │
│  [How trust badges work]                │
│  [Cancel]                               │
└─────────────────────────────────────────┘
```

#### 10. Contact/Confirm Module

Action module at the bottom of ride detail screens.

```
── For riders ────────────────────────────
┌─────────────────────────────────────────┐
│  2 seats available                      │
│  [Request a seat]          [Message]    │
└─────────────────────────────────────────┘

── For drivers (after rider requests) ────
┌─────────────────────────────────────────┐
│  Maria requested a seat                 │
│  [Confirm]              [Decline]       │
└─────────────────────────────────────────┘
```

#### 11. Trip State Indicator

Shows current state of a trip in My Trips and detail screens.

**States:**
| State | Visual | Meaning |
|---|---|---|
| `pending` | Orange dot | Awaiting confirmation |
| `confirmed` | Green checkmark | Seat confirmed |
| `full` | Grey "full" label | No seats remaining |
| `departing-soon` | Pulsing blue | Departure within 1 hour |
| `in-progress` | Blue arrow | Trip underway |
| `completed` | Grey checkmark | Trip finished |
| `cancelled` | Red X | Trip cancelled |

#### 12. Fallback Action Card

Used in no-match screens. Each card represents one next-step option.

```
┌─────────────────────────────────────────┐
│  📝 Post your request                   │
│  Let drivers in your area know you      │
│  need this trip.                        │
│                                    [→]  │
└─────────────────────────────────────────┘
```

### Design System Guidance

#### Color Palette

| Role | Usage | Guidance |
|---|---|---|
| Primary | CTAs, active states | Warm civic blue or teal — trustworthy, not corporate |
| Secondary | Secondary actions | Muted warm grey |
| Trust | Trust badges, verification | Soft green |
| Community | Community/volunteer tags | Warm amber or earth tone |
| Essential | Essential trip highlights | Calm but distinct — soft red or deep orange |
| Supported | Municipality tags | Civic blue, distinct from primary |
| Danger | Cancel, report, errors | Clear red, used sparingly |
| Background | Cards, surfaces | Warm off-white, never stark white |

#### Typography

- **Headings:** Clear sans-serif, bold, minimum 18sp on mobile
- **Body:** Readable sans-serif, minimum 16sp
- **Labels:** 14sp, medium weight
- **Badges:** 12-13sp, medium weight, always with icon
- **Line height:** Generous (1.5× minimum for body text)
- **Never use all-caps for body text** — reduces readability for older users

#### Spacing & Touch

- **Minimum tap target:** 48×48dp (following WCAG/Material guidelines)
- **Card padding:** 16dp minimum
- **Spacing between cards:** 12dp
- **Button height:** 52dp minimum for primary CTAs
- **Form field height:** 56dp minimum

#### Iconography

- Use filled, solid icons (not thin outlines) — better visibility
- Always pair icons with text labels
- Icon size: minimum 24×24dp
- Avoid icon-only navigation for critical actions

#### Motion

- Minimal, purposeful animations
- Card transitions: simple fade or slide (200-300ms)
- No bounce, no overshoot, no playful motion — this is civic infrastructure
- Loading states: skeleton cards, not spinners

---

## Deliverable G: Edge Cases

### No Drivers Available

**Scenario:** A rider searches and no rides exist for their route/time.
**Handling:**
- Show fallback screen with clear next steps (post request, widen time, check nearby villages, save alert)
- Never show a blank screen or "No results"
- If essential trip, highlight community/volunteer or supported options
- Queue the request for driver notification if user opts in

### No Riders for a Driver

**Scenario:** A driver publishes a ride but no one requests a seat.
**Handling:**
- Ride remains published and visible
- Driver sees "No riders yet" in My Trips (not alarming)
- If the driver repeatedly has no riders, don't discourage — show "Your ride helps build a reliable network"
- Don't over-notify the driver about lack of demand

### Last-Minute Cancellation by Driver

**Scenario:** A driver cancels a confirmed ride 30 minutes before departure.
**Handling:**
- Rider receives immediate notification: "Your ride with [Name] was cancelled. We're looking for alternatives."
- System auto-searches for other rides in the same time window
- If alternatives exist, show them immediately in the notification
- If not, show: "No other rides right now. You can post an urgent request or contact [help number]."
- Driver's cancellation count is privately tracked (visible to system, not publicly shaming)
- Repeated late cancellations reduce trust score internally

### Last-Minute Cancellation by Rider

**Scenario:** A rider cancels 15 minutes before departure.
**Handling:**
- Driver receives notification: "[Name] cancelled their seat."
- Seat becomes available again immediately
- If other riders are on a waitlist, they are notified
- Rider sees: "You've cancelled. Please try to let drivers know earlier next time."
- No punitive action for occasional cancellation — this is a community service

### Rider No-Show

**Scenario:** A rider confirms a seat but doesn't appear at the pickup point.
**Handling:**
- Driver can mark "Rider did not arrive" after a reasonable window (e.g., 10 min past departure)
- Rider receives: "It looks like you missed your ride. Was there a problem?"
- No-show count tracked privately
- Repeated no-shows surface a gentle message: "Showing up on time helps drivers trust the service."
- No automatic banning — community context may explain no-shows

### Delayed Departure

**Scenario:** Driver is running 20 minutes late.
**Handling:**
- Driver can update departure time from active trip screen (one-tap: "Running late — new time: [adjusted]")
- All confirmed riders receive notification: "[Name] is running about 20 min late. New departure: [time]."
- Riders can cancel without penalty
- No-show logic adjusts to new time

### No Return Trip Available

**Scenario:** User found an outbound ride but no return.
**Handling:**
- At booking confirmation: "Do you also need a ride back? We can search for return rides or save an alert."
- If no return found: "No return ride yet. We'll save an alert and notify you if one appears."
- Return alert stays active until trip day + end of day
- Periodic reminder on trip day: "Still no return ride. Want to post a request?"
- Post-trip, if still no return: suggest posting or calling community coordinator

### Connectivity Issues

**Scenario:** User is in a low-connectivity area (common in rural/island settings).
**Handling:**
- App caches Home screen data, My Trips, and recent search results
- Ride posting queues locally with a message: "Your ride will be published when you're back online."
- Subtle offline indicator (not a blocking modal)
- Forms remain usable offline — data syncs when connectivity returns
- Never lose user-entered data due to connectivity drop

### Vulnerable User Safety Concern

**Scenario:** An elderly woman or minor feels uncomfortable during a ride or before boarding.
**Handling:**
- Safety sheet accessible from any ride detail or active trip screen
- One-tap "Share trip with trusted contact" sends route, time, driver info
- Emergency button connects to local emergency number
- Report concern flow is simple and not buried
- Future: option to flag concern to community coordinator or municipality contact

### Conflicting Requests

**Scenario:** Two riders request the last seat on a ride simultaneously.
**Handling:**
- First-confirmed-first-served: the driver confirms riders in order of request
- Second rider receives: "This seat was just confirmed for another rider. We're looking for alternatives."
- If the ride has a waitlist enabled, second rider is added automatically
- System searches for other rides and shows alternatives

### Overbooking

**Scenario:** A driver has 2 seats but confirms 3 riders (e.g., due to a bug or manual error).
**Handling:**
- System prevents confirming more riders than available seats
- If a race condition occurs, the last-confirmed rider receives: "There was a seating conflict. Your seat couldn't be confirmed. We're looking for alternatives."
- Driver is notified of the conflict

### Privacy Concerns

**Scenario:** A user doesn't want their exact home location or full name visible.
**Handling:**
- Users can use first name + last initial (e.g., "Maria K.")
- Exact address is never required — pickup points are community locations
- Phone number is verified but not displayed publicly until mutual confirmation
- Profile visibility settings: choose what drivers/riders can see
- Vehicle details stored privately (visible only after ride confirmation)
- Location data used for matching, never shared with other users beyond pickup point

### Child/Minor Travelling

**Scenario:** A parent arranges a ride for their child with a trusted driver.
**Handling:**
- MVP: the guardian books on behalf of the child (their account, their notification)
- Ride request can indicate "Minor travelling" in special needs
- System surfaces only trusted/verified drivers for these requests
- Future: guardians can designate trusted drivers who are pre-approved for their children

### Simultaneous Offers on Same Route

**Scenario:** Multiple drivers offer rides on the same route at similar times.
**Handling:**
- All rides appear in match results — rider chooses
- Sort by departure time by default; trust badges influence visual hierarchy
- No algorithmic suppression of "competing" rides — this is not a marketplace
- If one ride fills up, riders naturally flow to alternatives

---

## Deliverable I: Future Roadmap

### Phase 0: Foundation (Pre-MVP)

**Duration:** 4–6 weeks
**Focus:** Technical infrastructure, design system, data model

- Set up project architecture (React Native or equivalent)
- Build core data model (users, rides, requests, trust)
- Implement authentication and phone verification
- Create design system components (ride card, request card, badges, forms)
- Define pickup point data structure
- Build notification infrastructure
- Internal testing with dummy data

### Phase 1: MVP Launch

**Duration:** 6–8 weeks after Phase 0
**Focus:** Core matching and trip flows

**Included:**
- Home screen with dual CTAs and local feed
- Need a ride flow (search → results → detail → request seat)
- Offer a ride flow (create → publish → manage)
- One-off rides and requests
- Basic recurring rides (driver-side)
- Ride detail with trust badges
- My Trips (upcoming, past, requests, offers)
- Basic notifications (ride confirmed, rider requested, cancellation)
- Fallback/no-match screen with next steps
- Safety/help section (report, block, share trip, emergency)
- Verified phone badge
- Basic pickup point selection
- Offline queuing for posted rides/requests

**Not included yet:**
- Contribution/payment flows
- Municipality layer
- Advanced matching
- Waitlists
- Analytics

**Pilot:** Deploy in 1–3 small communities. Seed with 10–20 drivers willing to post rides. Measure match rate, completion rate, user feedback.

### Phase 2: Recurring Routes & Trust Expansion

**Duration:** 4–6 weeks after MVP stabilization
**Focus:** Make repeat use effortless, deepen trust

**Additions:**
- Full recurring route management (pause, edit, bulk)
- Quick repost and smart shortcuts
- Rider-side saved routes and search patterns
- Frequent driver badge (auto-awarded after N rides)
- Regular driver badge (auto-awarded for recurring routes)
- Completed ride count on profiles
- Simple feedback (thumbs up/down after trip)
- Return-trip linking and alerts
- Alert subscriptions for unmatched routes
- Notification refinements (reminder timing, quiet hours)
- Contribution field on ride offers (no payment processing — just displayed)

### Phase 3: Community & Organizational Trust

**Duration:** 4–6 weeks
**Focus:** Enable community organizations and deeper trust networks

**Additions:**
- Community-supported badge (granted by a registered organization)
- Organization accounts (community association, church, social service)
- Trusted-drivers-only filter
- Women-only ride option (where culturally appropriate)
- Community coordinator role (can post rides/requests on behalf of others)
- Pickup point management by community (add/suggest points)
- Essential trip tagging (hospital, school, port, public service)
- Essential trip prioritization in matching
- Community guidelines and etiquette content
- Improved onboarding for elderly users (simplified flow variant)

### Phase 4: Municipality Support Layer

**Duration:** 6–8 weeks
**Focus:** Enable public-sector involvement without disrupting community UX

**Additions:**
- Municipality-verified driver badge
- Designated volunteer driver management
- Supported route creation (municipality-defined recurring routes)
- Supported route badge and visual distinction in ride results
- Subsidized/free ride tagging
- Voucher or subsidy tracking (basic — amount allocated, rides used)
- Municipality dashboard: demand heatmap, unserved routes, ride completion
- Route gap monitoring: flagging routes with demand but no supply
- Exportable reports for transport planning
- Assisted booking: coordinator books on behalf of user (phone-mediated)

### Phase 5: Smarter Matching & Scaled Operations

**Duration:** Ongoing
**Focus:** Improve matching quality, support growth

**Additions:**
- Nearby-origin matching (riders from adjacent villages matched to drivers passing through)
- Grouped demand visualization (show clusters of unmet requests)
- Waitlist for full rides
- Automatic route suggestions for drivers based on demand patterns
- Cross-route matching (ride A covers 80% of your route — suggest transfer)
- Time-pattern learning (suggest rides based on user's historical patterns)
- Multi-rider coordination (one driver, pickup sequence)
- Performance analytics and operational dashboards
- API for third-party integration (municipality systems, social services)
- Multi-language support
- Accessibility audit and WCAG AA compliance certification

### Phase 6: Platform Maturity

**Duration:** Ongoing
**Focus:** Sustainability, scale, policy integration

**Additions:**
- Optional in-app contribution (payment integration for fuel sharing)
- Insurance and liability framework support
- Integration with existing public transport where available (show bus times alongside community rides)
- Inter-community ride matching (longer routes, multiple stops)
- Data-driven public transport restoration advocacy (evidence packages for authorities)
- Open data exports for mobility research
- White-label capabilities for different municipalities/regions
- Federated model: separate community instances with optional cross-matching

---

## Deliverable J: Data Model & Feature Logic

### High-Level Entity Model

```
┌──────────┐       ┌──────────┐       ┌──────────────┐
│   User   │──────▶│   Ride   │◀──────│   Request    │
└──────────┘       └──────────┘       └──────────────┘
     │                  │                    │
     │              ┌───┴───┐                │
     │              │       │                │
     ▼              ▼       ▼                ▼
┌──────────┐  ┌─────────┐ ┌────────┐  ┌──────────┐
│  Trust   │  │  Seat   │ │Recur.  │  │  Alert   │
│  Badge   │  │ Booking │ │ Rule   │  │Subscript.│
└──────────┘  └─────────┘ └────────┘  └──────────┘
```

### Entity Definitions

#### User

```
User {
  id:                UUID
  phone:             string (verified)
  firstName:         string
  lastInitial:       string
  profilePhoto:      URL | null
  role:              "resident" | "driver" | "coordinator" | "admin"
  verificationLevel: "phone" | "identity" | "municipality"
  communityId:       UUID | null      // optional community affiliation
  preferences: {
    defaultOrigin:     string | null
    defaultPickupPoint: UUID | null
    contactPreference: "in-app" | "phone" | "both"
    visibilityLevel:   "name-only" | "name-and-photo"
  }
  trustProfile: {
    completedRides:    number
    completedOffers:   number
    cancellations:     number
    lateCancel:        number
    noShows:           number
    badges:            TrustBadge[]
    reportCount:       number
    blockedUsers:      UUID[]
  }
  createdAt:         timestamp
  lastActiveAt:      timestamp
}
```

#### Ride (offer)

```
Ride {
  id:                UUID
  driverId:          UUID → User
  status:            "draft" | "published" | "full" | "departed"
                     | "completed" | "cancelled"
  rideType:          "one-off" | "recurring-instance"
  recurringRuleId:   UUID | null → RecurringRule

  origin:            string
  originCoords:      { lat, lng } | null
  destination:       string
  destinationCoords: { lat, lng } | null
  pickupPoint:       UUID → PickupPoint | null
  pickupPointCustom: string | null

  departureDate:     date
  departureTime:     time
  flexibilityMin:    number           // minutes of flexibility

  totalSeats:        number (1-6)
  availableSeats:    number (computed)

  contribution:      number | null    // null = free
  contributionNote:  string | null    // e.g., "fuel share"

  preferences: {
    noSmoking:       boolean
    luggageOk:       boolean
    petFriendly:     boolean
    womenOnly:       boolean
    elderlyFriendly: boolean
    childSeatAvail:  boolean
  }

  returnRideId:      UUID | null → Ride  // linked return ride
  supportTags:       SupportTag[]

  createdAt:         timestamp
  updatedAt:         timestamp
  departedAt:        timestamp | null
  completedAt:       timestamp | null
}
```

#### Request (ride needed)

```
Request {
  id:                UUID
  riderId:           UUID → User
  status:            "open" | "matched" | "fulfilled" | "expired"
                     | "cancelled"

  origin:            string
  originCoords:      { lat, lng } | null
  destination:       string
  destinationCoords: { lat, lng } | null
  pickupPointPref:   UUID → PickupPoint | null

  requestedDate:     date
  preferredTime:     time
  flexibilityMin:    number

  passengers:        number (1-4)
  returnNeeded:      boolean
  returnTime:        time | null
  returnFlexMin:     number | null

  specialNeeds: {
    elderlyAssist:   boolean
    childSeat:       boolean
    accessibility:   boolean
    luggage:         boolean
    womenOnly:       boolean
    trustedOnly:     boolean
  }

  tripCategory:      "routine" | "essential" | "volunteer" | "supported" | null
  matchedRideId:     UUID | null → Ride
  note:              string | null

  createdAt:         timestamp
  expiresAt:         timestamp
}
```

#### SeatBooking

```
SeatBooking {
  id:                UUID
  rideId:            UUID → Ride
  riderId:           UUID → User
  requestId:         UUID | null → Request

  status:            "requested" | "confirmed" | "declined"
                     | "cancelled-by-rider" | "cancelled-by-driver"
                     | "no-show" | "completed"

  seatsBooked:       number
  requestedAt:       timestamp
  confirmedAt:       timestamp | null
  cancelledAt:       timestamp | null
  completedAt:       timestamp | null
  feedbackGiven:     "positive" | "negative" | null
}
```

#### RecurringRule

```
RecurringRule {
  id:                UUID
  userId:            UUID → User
  type:              "ride-offer" | "ride-request"

  origin:            string
  destination:       string
  pickupPoint:       UUID → PickupPoint | null
  departureTime:     time
  totalSeats:        number | null     // for offers
  contribution:      number | null     // for offers

  daysOfWeek:        number[]          // 0=Sun, 1=Mon, ...6=Sat
  startDate:         date
  endDate:           date | null       // null = indefinite
  paused:            boolean

  preferences:       {} (same as Ride.preferences)

  createdAt:         timestamp
  lastGeneratedDate: date              // last date an instance was created
}
```

#### PickupPoint

```
PickupPoint {
  id:                UUID
  name:              string            // "Village Square"
  area:              string            // "Village Name"
  coords:            { lat, lng }
  type:              "square" | "church" | "school" | "pharmacy"
                     | "junction" | "bus-stop" | "port" | "hospital"
                     | "custom"
  addedBy:           "system" | "community" | "municipality" | "user"
  active:            boolean
}
```

#### TrustBadge

```
TrustBadge {
  type:              "verified-phone" | "verified-identity"
                     | "regular-driver" | "frequent-driver"
                     | "community-supported" | "municipality-verified"
                     | "designated-volunteer" | "trusted-route"
  awardedAt:         timestamp
  awardedBy:         "system" | UUID (org/municipality)
  expiresAt:         timestamp | null
}
```

#### SupportTag

```
SupportTag {
  type:              "supported-route" | "community-ride"
                     | "essential-trip" | "women-only"
                     | "volunteer-ride" | "subsidized"
  addedBy:           UUID (org/municipality) | "driver"
}
```

#### Notification

```
Notification {
  id:                UUID
  userId:            UUID → User
  type:              "seat-requested" | "seat-confirmed" | "seat-declined"
                     | "ride-cancelled" | "ride-updated" | "match-found"
                     | "return-available" | "recurring-reminder"
                     | "departure-reminder" | "feedback-prompt"
                     | "alert-triggered"
  relatedRideId:     UUID | null
  relatedRequestId:  UUID | null
  title:             string
  body:              string
  read:              boolean
  createdAt:         timestamp
}
```

#### AlertSubscription

```
AlertSubscription {
  id:                UUID
  userId:            UUID → User
  origin:            string
  destination:       string
  date:              date | null       // null = any date
  timeWindow: {
    from:            time
    to:              time
  }
  active:            boolean
  createdAt:         timestamp
  expiresAt:         timestamp         // auto-expire after N days
  lastTriggeredAt:   timestamp | null
}
```

### Matching Logic (Conceptual Algorithm)

```
function findMatchingRides(request):
    candidates = Rides.where(
        status = "published"
        AND departureDate = request.requestedDate
        AND availableSeats >= request.passengers
    )

    scored = candidates.map(ride => {
        score = 0

        // Origin matching
        if ride.origin == request.origin:
            score += 100
        elif distance(ride.originCoords, request.originCoords) < 5km:
            score += 70
        elif distance(ride.originCoords, request.originCoords) < 15km:
            score += 30

        // Destination matching
        if ride.destination == request.destination:
            score += 100
        elif distance(ride.destinationCoords, request.destinationCoords) < 5km:
            score += 70

        // Time compatibility
        timeDiff = abs(ride.departureTime - request.preferredTime)
        if timeDiff <= min(ride.flexibilityMin, request.flexibilityMin):
            score += 80 - (timeDiff / maxFlex * 40)

        // Trust compatibility
        if request.specialNeeds.trustedOnly:
            if not ride.driver.hasBadge("municipality-verified", "frequent-driver", "community-supported"):
                return null  // exclude
        if request.specialNeeds.womenOnly AND not ride.preferences.womenOnly:
            return null  // exclude

        // Special needs compatibility
        if request.specialNeeds.childSeat AND not ride.preferences.childSeatAvail:
            score -= 50
        if request.specialNeeds.elderlyAssist AND ride.preferences.elderlyFriendly:
            score += 20

        // Recurrence bonus
        if ride.rideType == "recurring-instance":
            score += 15  // slight preference for reliable recurring routes

        // Support bonus
        if ride.supportTags.includes("supported-route"):
            score += 10

        // Return trip bonus
        if request.returnNeeded AND ride.returnRideId != null:
            score += 25

        return { ride, score }
    })

    return scored
        .filter(s => s != null AND s.score > 30)
        .sortBy(s => -s.score)
```

### Ride State Machine

```
                    ┌──────────┐
                    │  draft   │
                    └────┬─────┘
                         │ publish
                    ┌────▼─────┐
               ┌───▶│published │◀───┐
               │    └────┬─────┘    │
               │         │          │
               │    seat confirmed  │ seat cancelled
               │         │          │ (seats reopen)
               │    ┌────▼─────┐    │
               │    │   full   │────┘
               │    └────┬─────┘
               │         │
          cancel│    departure time reached
               │         │
          ┌────▼────┐  ┌─▼────────┐
          │cancelled│  │ departed │
          └─────────┘  └────┬─────┘
                            │ trip ends
                       ┌────▼─────┐
                       │completed │
                       └──────────┘
```

### Request State Machine

```
          ┌──────┐
          │ open │
          └──┬───┘
             │
     ┌───────┼────────┐
     │       │        │
  matched  expired  cancelled
     │
  fulfilled
```

---

## Deliverable K: Build Recommendation

### Recommended Technology Stack

| Layer | Recommendation | Rationale |
|---|---|---|
| **Mobile app** | React Native (Expo) | Cross-platform, fast iteration, large ecosystem, good for small teams |
| **Design system** | React Native Paper or Tamagui | Material-based, accessible defaults, customizable theming |
| **Backend** | Supabase (PostgreSQL + Auth + Realtime) or Node.js + PostgreSQL | Supabase for speed-to-MVP; Node.js for more control |
| **Auth** | Phone-number OTP (Supabase Auth or Twilio Verify) | Matches the verified-phone trust model; accessible for all users |
| **Notifications** | Firebase Cloud Messaging (FCM) + APNs | Standard push notification infrastructure |
| **Geocoding** | OpenStreetMap/Nominatim or Mapbox (free tier) | OSM preferred for civic/non-commercial positioning; works offline in basic form |
| **Hosting** | Vercel (API) + Supabase (DB) or Railway | Simple, scalable, affordable for pilot |
| **Monitoring** | Sentry (errors) + PostHog (analytics) | Open-source-friendly, privacy-respecting options |

### Build Sequence

#### Sprint 0: Foundation (2 weeks)

**Goal:** Skeleton app, design system, data model, auth

- [ ] Set up React Native project with Expo
- [ ] Configure Supabase project (database, auth, realtime)
- [ ] Implement database schema (users, rides, requests, seat_bookings, pickup_points)
- [ ] Implement phone-number OTP authentication
- [ ] Create design system tokens (colors, typography, spacing)
- [ ] Build base components: Button, Card, Input, Badge, BottomSheet, Header
- [ ] Build Ride Card component (all variants)
- [ ] Build Request Card component
- [ ] Set up navigation structure (bottom tabs: Home, Rides, My Trips, Help)
- [ ] Seed database with sample pickup points for pilot area

**Deliverable:** Clickable skeleton app with auth, navigable screens (empty), and component library.

#### Sprint 1: Core Flows (2 weeks)

**Goal:** Need a ride + Offer a ride flows working end-to-end

- [ ] Build "Offer a ride" form (origin, destination, time, seats, pickup, contribution, preferences)
- [ ] Build ride publishing logic (write to DB, set status)
- [ ] Build "Need a ride" form (origin, destination, date, time, flexibility, passengers, needs)
- [ ] Build matching query (SQL function or API endpoint)
- [ ] Build match results list screen
- [ ] Build ride detail screen
- [ ] Build seat request flow (rider requests → driver notified → driver confirms)
- [ ] Build SeatBooking state management
- [ ] Set up push notifications (seat requested, seat confirmed, ride cancelled)

**Deliverable:** Two users can find each other — one offers, one requests, match happens, seat is confirmed.

#### Sprint 2: My Trips, States, Fallback (2 weeks)

**Goal:** Complete trip lifecycle and no-match handling

- [ ] Build My Trips screen (upcoming, past, my offers, my requests)
- [ ] Implement ride state machine (published → full → departed → completed)
- [ ] Implement request state machine (open → matched → fulfilled / expired)
- [ ] Build no-match fallback screen with action cards
- [ ] Build "Post request" flow (from fallback)
- [ ] Build alert subscription system (save alert → trigger on new ride match)
- [ ] Build cancellation flows (rider cancels, driver cancels, notifications sent)
- [ ] Build departure reminder notifications
- [ ] Implement basic offline caching (Home feed, My Trips)

**Deliverable:** Full trip lifecycle from search through completion, including empty states and cancellations.

#### Sprint 3: Trust, Safety, Recurring (2 weeks)

**Goal:** Trust system, safety features, recurring rides

- [ ] Implement trust badge system (verified-phone auto-awarded, frequent-driver calculated)
- [ ] Build trust badge display on ride cards and detail screens
- [ ] Build Community/Trust explainer screen
- [ ] Build safety sheet (share trip, report, block, emergency)
- [ ] Build report flow (simple form → stored for review)
- [ ] Build block-user logic (blocked users hidden from each other)
- [ ] Build trip-sharing feature (generate shareable trip summary)
- [ ] Build recurring ride creation (driver sets days, auto-generates instances)
- [ ] Build recurring ride management (pause, edit, view upcoming instances)
- [ ] Build "Reuse previous ride" shortcut

**Deliverable:** Trust-enriched ride experience, safety infrastructure, and recurring ride support.

#### Sprint 4: Polish, Return Trips, Pilot Prep (2 weeks)

**Goal:** Production-ready MVP

- [ ] Build return-trip linking (offer return leg, search for returns, alert on return availability)
- [ ] Build Home screen feed (nearby rides, nearby requests, your recurring routes, reminders)
- [ ] Build Help/Safety section (how it works, trust explained, safety tips, emergency info)
- [ ] Polish empty states with proper microcopy
- [ ] Polish all confirmation states
- [ ] Implement "widen search" and "check nearby villages" fallback actions
- [ ] Accessibility audit: tap targets, contrast, font sizes, screen reader labels
- [ ] Performance optimization: list virtualization, image lazy-loading
- [ ] Error handling: network failures, graceful degradation
- [ ] End-to-end testing of all user journeys
- [ ] Seed pilot community: onboard 10-20 drivers, set up pickup points
- [ ] Prepare community launch materials (simple how-to guide, posters with QR code)

**Deliverable:** Deployable MVP ready for community pilot.

### Wireframe Approach

Before building, create lo-fi wireframes for these critical screens:

1. Home (with both CTAs and feed)
2. Need a ride — trip form
3. Match results — list with ride cards
4. No match — fallback with actions
5. Ride detail — with trust, confirm, safety
6. Offer a ride — ride form
7. Offer confirmation
8. My Trips — overview
9. Recurring ride setup

**Tool recommendation:** Figma with auto-layout. Start with a mobile-first frame (375×812). Use a simple grid: 16px margins, 8px spacing unit.

### Pilot Testing Plan

**Pre-launch (1-2 weeks before):**
- Identify a pilot community (small island, rural cluster, or village group)
- Partner with 1-2 local organizations (community center, municipality office, church)
- Recruit 10-20 seed drivers through personal outreach
- Pre-populate pickup points for the pilot area
- Produce simple printed guides (for elderly users and non-digital participants)
- Set up a local WhatsApp or phone contact for support

**Soft launch (Weeks 1-2):**
- Invite seed drivers to post their regular routes
- Invite 30-50 residents to try finding rides
- Monitor match rate, ride completion, cancellations daily
- Collect qualitative feedback through short calls or in-person conversations
- Fix critical bugs in real-time

**Evaluation (Week 3-4):**
- Measure: rides posted, requests made, match rate, completion rate, trust badge distribution
- Identify: most-requested routes with no supply (mobility gaps)
- Gather: user satisfaction, trust perception, ease-of-use feedback
- Decide: iterate on MVP or expand to second community

### Design System File Structure

```
/design-system
  /tokens
    colors.ts
    typography.ts
    spacing.ts
    shadows.ts
  /components
    /RideCard
      RideCard.tsx
      RideCard.styles.ts
      RideCard.stories.tsx
    /RequestCard
    /TrustBadge
    /RouteChip
    /SupportTag
    /PickupPointSelector
    /TimeFlexibilitySelector
    /RecurringToggle
    /SafetySheet
    /ContactConfirmModule
    /TripStateIndicator
    /FallbackActionCard
    /EmptyState
  /layouts
    ScreenLayout.tsx
    CardListLayout.tsx
    FormLayout.tsx
```

### Key Technical Decisions

| Decision | Recommendation | Rationale |
|---|---|---|
| Matching: client or server? | **Server** | Matching logic must be consistent, not client-dependent |
| Real-time updates? | **Yes, via Supabase Realtime** | Riders need to see new rides appear; drivers need seat requests |
| Offline support? | **Read-only cache + write queue** | Essential for rural connectivity; full offline sync is overkill for MVP |
| Map integration? | **Minimal — pickup point list first** | Avoid map-heavy UX per design principles; add map view post-MVP |
| Contributions/payments? | **Display-only in MVP** | Show "€3 contribution" as info, not processed in-app until later |
| Admin panel? | **Post-MVP** | Municipality dashboard is Phase 4; use Supabase admin for now |
| Multi-language? | **English + pilot language in MVP** | Structure for i18n from day 1, ship 2 languages |
| Analytics? | **Basic event tracking from day 1** | Track key flows: search, match, request, confirm, cancel, complete |

---

## Appendix: Screen Inventory Summary

| # | Screen | Primary User | Priority |
|---|---|---|---|
| 1 | Home | All | MVP |
| 2 | Need a Ride — Trip Form | Rider | MVP |
| 3 | Match Results | Rider | MVP |
| 4 | No Match / Fallback | Rider | MVP |
| 5 | Post Request | Rider | MVP |
| 6 | Ride Detail | All | MVP |
| 7 | Offer a Ride — Form | Driver | MVP |
| 8 | Offer Confirmation | Driver | MVP |
| 9 | My Trips | All | MVP |
| 10 | My Trips — Ride Detail (confirmed) | All | MVP |
| 11 | Recurring Ride Setup | Driver | MVP |
| 12 | Notifications | All | MVP |
| 13 | Community / Trust | All | MVP |
| 14 | Help / Safety | All | MVP |
| 15 | Safety Sheet (bottom sheet) | All | MVP |
| 16 | Report Concern | All | MVP |
| 17 | Profile / Settings | All | MVP |
| 18 | Onboarding (first-time) | All | MVP |
| 19 | Return Trip Search | Rider | Sprint 4 |
| 20 | Alert Subscription Mgmt | Rider | Sprint 4 |
| 21 | Municipality Dashboard | Admin | Phase 4 |
| 22 | Designated Driver Mgmt | Admin | Phase 4 |
| 23 | Supported Route Directory | All | Phase 4 |
| 24 | Demand Heatmap | Admin | Phase 5 |
