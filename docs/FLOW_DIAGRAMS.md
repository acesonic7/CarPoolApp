# Community Rides — Flow Diagrams

> **For:** Dev team handoff & implementation reference
> **Renders in:** GitHub, Notion, Confluence, VS Code (Mermaid plugin)
> **Last updated:** 2026-03-09

---

## Table of Contents

1. [App Navigation Architecture](#1-app-navigation-architecture)
2. [Need a Ride — User Journey](#2-need-a-ride--user-journey)
3. [Offer a Ride — User Journey](#3-offer-a-ride--user-journey)
4. [Ride Lifecycle (State Machine)](#4-ride-lifecycle-state-machine)
5. [Request Lifecycle (State Machine)](#5-request-lifecycle-state-machine)
6. [Booking Lifecycle (State Machine)](#6-booking-lifecycle-state-machine)
7. [Trust & Matching System](#7-trust--matching-system)
8. [Notification System](#8-notification-system)
9. [Edge Cases & Fallback Flows](#9-edge-cases--fallback-flows)
10. [Screen Inventory & Route Map](#10-screen-inventory--route-map)

---

## 1. App Navigation Architecture

High-level map of every screen and how they connect.

```mermaid
graph TD
    ROOT["_layout.tsx<br/><b>Root Stack</b>"]

    ROOT --> TABS["(tabs)/_layout.tsx<br/><b>Tab Navigator</b>"]
    ROOT --> NR["need-ride/*<br/><b>Demand Flow</b>"]
    ROOT --> OR["offer-ride/*<br/><b>Supply Flow</b>"]
    ROOT --> RD["ride/[id]<br/><b>Ride Detail</b>"]
    ROOT --> RQD["request/[id]<br/><b>Request Detail</b>"]
    ROOT --> COM["community<br/><b>Trust Info</b>"]
    ROOT --> NOT["notifications<br/><b>Alerts</b>"]

    TABS --> HOME["(tabs)/index<br/><b>Home</b><br/>Living feed"]
    TABS --> RIDES["(tabs)/rides<br/><b>Rides</b><br/>Browse all"]
    TABS --> MYTRIPS["(tabs)/my-trips<br/><b>My Trips</b><br/>Personal"]
    TABS --> HELP["(tabs)/help<br/><b>Help</b><br/>Safety & info"]

    NR --> NR1["need-ride/index<br/><b>Search Form</b>"]
    NR --> NR2["need-ride/results<br/><b>Match Results</b>"]
    NR --> NR3["need-ride/no-match<br/><b>No Matches</b>"]
    NR --> NR4["need-ride/post-request<br/><b>Post Request</b>"]

    OR --> OR1["offer-ride/index<br/><b>Offer Form</b>"]
    OR --> OR2["offer-ride/confirm<br/><b>Published!</b>"]

    style HOME fill:#E6F4F3,stroke:#1B7F79,stroke-width:2px
    style RIDES fill:#E6F4F3,stroke:#1B7F79,stroke-width:2px
    style MYTRIPS fill:#E6F4F3,stroke:#1B7F79,stroke-width:2px
    style HELP fill:#E6F4F3,stroke:#1B7F79,stroke-width:2px
    style NR1 fill:#FFF7ED,stroke:#D97706,stroke-width:2px
    style NR2 fill:#FFF7ED,stroke:#D97706,stroke-width:2px
    style NR3 fill:#FFF7ED,stroke:#D97706,stroke-width:2px
    style NR4 fill:#FFF7ED,stroke:#D97706,stroke-width:2px
    style OR1 fill:#E8F5E9,stroke:#2D9F6F,stroke-width:2px
    style OR2 fill:#E8F5E9,stroke:#2D9F6F,stroke-width:2px
```

---

## 2. Need a Ride — User Journey

The complete demand-side flow: from wanting a ride to getting one (or posting a request).

```mermaid
flowchart TD
    START(("🏠 Home"))
    START -->|"Tap 'Need a ride'"| FORM

    subgraph SEARCH ["Search Form · /need-ride"]
        FORM["📝 Fill trip details<br/>From, To, Date, Time<br/>Flexibility, Passengers<br/>Special needs"]
        FORM -->|"Tap 'Find available rides'"| QUERY
        QUERY{"Store: searchRides()<br/>Filter by origin, dest,<br/>date, available seats"}
    end

    QUERY -->|"≥1 match"| RESULTS
    QUERY -->|"0 matches"| NOMATCH

    subgraph MATCH ["Match Results · /need-ride/results"]
        RESULTS["🎯 Show matching rides<br/>RideCard (full variant)<br/>Driver info + trust badges<br/>Route, time, contribution"]
        RESULTS -->|"Tap ride card"| DETAIL
        RESULTS -->|"No good fit"| FALLBACK1
    end

    subgraph NOMATCH_FLOW ["No Match · /need-ride/no-match"]
        NOMATCH["😔 No rides found"]
        NOMATCH --> FB1["Post your request<br/>Let drivers find you"]
        NOMATCH --> FB2["Widen time window<br/>±30 min → ±1 hour"]
        NOMATCH --> FB3["Check nearby villages<br/>Expand origin/dest"]
        NOMATCH --> FB4["Save an alert<br/>Get notified later"]
        NOMATCH --> FB5["Notify local drivers<br/>Ping community"]
    end

    FALLBACK1["💡 Fallback actions<br/>Post request / Widen window /<br/>Check nearby / Save alert"]
    FALLBACK1 -->|"Post your request"| POSTREQ

    FB1 -->|"Tap"| POSTREQ
    FB2 -->|"Tap"| FORM
    FB4 -->|"Tap"| MYTRIPS_END

    subgraph POST ["Post Request · /need-ride/post-request"]
        POSTREQ["📋 Request form<br/>Pre-filled from search<br/>+ Note to community<br/>+ Trusted drivers only toggle<br/>+ Essential trip flag<br/>+ Return ride toggle"]
        POSTREQ -->|"Tap 'Post request'"| POSTED
        POSTED["✅ Request posted<br/>Status: open"]
    end

    DETAIL["🚗 Ride Detail<br/>/ride/[id]"]
    DETAIL -->|"Tap 'Request a seat'"| BOOKING["📩 Seat requested<br/>Booking: requested"]

    POSTED -->|"Navigate"| MYTRIPS_END(("📋 My Trips"))
    BOOKING -->|"Driver confirms"| CONFIRMED(("✅ Confirmed"))

    style START fill:#1B7F79,color:#fff
    style CONFIRMED fill:#2D9F6F,color:#fff
    style MYTRIPS_END fill:#1B7F79,color:#fff
    style NOMATCH fill:#FEE2E2,stroke:#C2410C
```

---

## 3. Offer a Ride — User Journey

The complete supply-side flow: from having empty seats to publishing a ride.

```mermaid
flowchart TD
    START(("🏠 Home"))
    START -->|"Tap 'Offer a ride'"| FORM

    subgraph OFFER ["Offer Form · /offer-ride"]
        FORM["📝 Fill ride details"]

        FORM --> ROUTE["🗺️ Route<br/>From → To"]
        FORM --> SCHEDULE["🕐 Schedule<br/>Date + Departure time"]
        FORM --> CAPACITY["💺 Capacity<br/>1–4 available seats"]
        FORM --> PICKUP["📍 Pickup point<br/>Standard or custom"]
        FORM --> CONTRIB["💰 Contribution<br/>Free / Small amount (€)"]
        FORM --> RECUR["🔁 Recurrence<br/>One-time / Weekly days"]
        FORM --> PREFS["⚙️ Preferences<br/>No smoking, luggage OK,<br/>pet-friendly, women-only,<br/>elderly-friendly, child seat"]
        FORM --> RETURN["↩️ Return ride<br/>Toggle offer return"]

        ROUTE --> PUBLISH
        SCHEDULE --> PUBLISH
        CAPACITY --> PUBLISH
        PICKUP --> PUBLISH
        CONTRIB --> PUBLISH
        RECUR --> PUBLISH
        PREFS --> PUBLISH
        RETURN --> PUBLISH

        PUBLISH["Tap 'Publish ride'"]
    end

    PUBLISH -->|"Store: addRide()"| CONFIRM

    subgraph SUCCESS ["Confirmation · /offer-ride/confirm"]
        CONFIRM["🎉 Ride published!<br/>RideCard preview shown"]
        CONFIRM --> ACTION1["👀 View my rides<br/>→ My Trips tab"]
        CONFIRM --> ACTION2["↩️ Add return ride<br/>→ Offer form (pre-filled)"]
        CONFIRM --> ACTION3["🏠 Back to home<br/>→ Home tab"]
    end

    ACTION1 --> MYTRIPS(("📋 My Trips"))
    ACTION2 --> FORM
    ACTION3 --> HOME(("🏠 Home"))

    subgraph AFTER ["What happens next"]
        WAIT["⏳ Ride visible in<br/>community feed"]
        WAIT --> NOTIF["🔔 Notification:<br/>seat-requested"]
        NOTIF --> REVIEW["👤 Review rider<br/>profile & badges"]
        REVIEW -->|"Confirm"| CONFIRMED["✅ Booking confirmed"]
        REVIEW -->|"Decline"| DECLINED["❌ Booking declined"]
    end

    CONFIRM -.->|"Ride enters feed"| WAIT

    style START fill:#1B7F79,color:#fff
    style CONFIRMED fill:#2D9F6F,color:#fff
    style DECLINED fill:#C2410C,color:#fff
    style MYTRIPS fill:#1B7F79,color:#fff
    style HOME fill:#1B7F79,color:#fff
```

---

## 4. Ride Lifecycle (State Machine)

Every ride moves through these states. Key for backend implementation.

```mermaid
stateDiagram-v2
    [*] --> draft : Driver starts form

    draft --> published : Tap "Publish ride"
    draft --> [*] : Abandon form

    published --> full : All seats booked<br/>(availableSeats === 0)
    published --> departed : Driver departs<br/>(or auto at departure time)
    published --> cancelled : Driver cancels

    full --> published : Booking cancelled<br/>(seat freed)
    full --> departed : Driver departs
    full --> cancelled : Driver cancels

    departed --> completed : Trip finished<br/>(auto or manual)
    departed --> cancelled : Emergency cancel

    cancelled --> [*]
    completed --> [*]

    note right of published
        Visible in community feed.
        Riders can request seats.
        Driver can edit details.
    end note

    note right of full
        Hidden from search results.
        Existing bookings active.
        Waitlist possible (v2).
    end note

    note right of departed
        No new bookings allowed.
        Active trip tracking (v2).
        No-show marking enabled.
    end note

    note left of cancelled
        Triggers ride-cancelled
        notification to all
        confirmed riders.
    end note

    note left of completed
        Triggers feedback-prompt
        notification. Updates
        driver stats.
    end note
```

---

## 5. Request Lifecycle (State Machine)

Every ride request moves through these states.

```mermaid
stateDiagram-v2
    [*] --> open : Rider posts request

    open --> matched : Driver offers help<br/>(or system match)
    open --> expired : TTL reached<br/>(no response)
    open --> cancelled : Rider cancels

    matched --> fulfilled : Booking confirmed<br/>& trip completed
    matched --> open : Match falls through<br/>(driver cancels)
    matched --> cancelled : Rider cancels

    expired --> [*]
    cancelled --> [*]
    fulfilled --> [*]

    note right of open
        Visible in community feed.
        Shows in "Ride requests" tab.
        RequestCard with warm bg.
        Drivers see "I can help" CTA.
    end note

    note right of matched
        Booking created.
        Both parties notified.
        Pending confirmation flow.
    end note

    note left of expired
        Could trigger:
        - Retry suggestion
        - Alert subscription
        - Nearby village check
    end note

    note left of fulfilled
        Triggers feedback-prompt.
        Updates community stats.
        Trust badges evaluated.
    end note
```

---

## 6. Booking Lifecycle (State Machine)

The handshake between rider and driver for a single seat.

```mermaid
stateDiagram-v2
    [*] --> requested : Rider taps<br/>"Request a seat"

    requested --> confirmed : Driver confirms
    requested --> declined : Driver declines
    requested --> cancelled_by_rider : Rider cancels

    confirmed --> completed : Trip finished
    confirmed --> cancelled_by_rider : Rider cancels
    confirmed --> cancelled_by_driver : Driver cancels
    confirmed --> no_show : Rider didn't show

    declined --> [*]
    cancelled_by_rider --> [*]
    cancelled_by_driver --> [*]
    no_show --> [*]
    completed --> [*]

    note right of requested
        Driver receives
        "seat-requested"
        notification.
    end note

    note right of confirmed
        Rider receives
        "seat-confirmed"
        notification.
        Seat count decremented.
    end note

    note left of declined
        Rider receives
        "seat-declined"
        notification.
        Seat count unchanged.
    end note

    note right of completed
        Both receive
        "feedback-prompt".
        Trust badges updated.
    end note

    note left of no_show
        Affects rider trust.
        Seat wasted metric.
        Community flag (v2).
    end note
```

---

## 7. Trust & Matching System

How trust badges flow through the system and influence matching.

```mermaid
flowchart TD
    subgraph EARN ["How Badges Are Earned"]
        PHONE["📱 Phone verification<br/>→ <b>verified-phone</b>"]
        ID["🪪 ID verification<br/>→ <b>verified-identity</b>"]
        RIDES5["🚗 5+ completed rides<br/>0 cancellations<br/>→ <b>regular-driver</b>"]
        RIDES20["🚗 20+ completed rides<br/>→ <b>frequent-driver</b>"]
        COMMUNITY["👥 Community recognition<br/>Vouched by members<br/>→ <b>community-supported</b>"]
        MUNI["🏛️ Municipal endorsement<br/>Official verification<br/>→ <b>municipality-verified</b>"]
        VOL["🤝 Registered volunteer<br/>Essential services<br/>→ <b>designated-volunteer</b>"]
        ROUTE["📍 Regular route pattern<br/>Consistent trips<br/>→ <b>trusted-route</b>"]
    end

    subgraph DISPLAY ["Where Badges Appear"]
        RC["RideCard<br/>Below driver name<br/>(max 2 badges)"]
        RQC["RequestCard<br/>Below rider name<br/>(max 2 badges)"]
        RD_B["Ride Detail<br/>Full badge list<br/>in driver profile"]
        RQD_B["Request Detail<br/>Full badge list<br/>in rider profile"]
    end

    subgraph MATCHING ["How Trust Affects Matching"]
        FILTER{"Rider selected<br/>'Trusted drivers only'?"}
        FILTER -->|"Yes"| TRUSTED["Show only rides from<br/>drivers with ≥1 trust badge"]
        FILTER -->|"No"| ALL["Show all matching rides<br/>Badges visible but not<br/>used for filtering"]

        TRUSTED --> SORT["Sort by trust level<br/>municipality > frequent ><br/>regular > community"]
        ALL --> SORT
    end

    EARN --> DISPLAY
    DISPLAY --> MATCHING

    style MUNI fill:#2563EB,color:#fff
    style VOL fill:#2D9F6F,color:#fff
    style COMMUNITY fill:#D97706,color:#fff
```

### Badge Hierarchy (Implementation Reference)

```mermaid
graph LR
    subgraph TIER3 ["Tier 3 — Institutional"]
        MV["🏛️ municipality-verified"]
        DV["🤝 designated-volunteer"]
    end

    subgraph TIER2 ["Tier 2 — Earned"]
        FD["⭐ frequent-driver"]
        RD["🚗 regular-driver"]
        TR["📍 trusted-route"]
        CS["👥 community-supported"]
    end

    subgraph TIER1 ["Tier 1 — Basic"]
        VP["📱 verified-phone"]
        VI["🪪 verified-identity"]
    end

    TIER1 -->|"Activity builds"| TIER2
    TIER2 -->|"Recognition elevates"| TIER3

    style TIER3 fill:#EFF6FF,stroke:#2563EB,stroke-width:2px
    style TIER2 fill:#FFF7ED,stroke:#D97706,stroke-width:2px
    style TIER1 fill:#F0FDF4,stroke:#2D9F6F,stroke-width:2px
```

---

## 8. Notification System

How the app communicates events back to users.

```mermaid
flowchart TD
    subgraph TRIGGERS ["Events That Fire Notifications"]
        E1["Rider requests seat"]
        E2["Driver confirms booking"]
        E3["Driver declines booking"]
        E4["Driver cancels ride"]
        E5["Ride details updated"]
        E6["New ride matches request"]
        E7["Return ride available"]
        E8["Recurring ride reminder"]
        E9["Departure approaching"]
        E10["Trip completed"]
        E11["Alert criteria matched"]
    end

    subgraph TYPES ["Notification Types"]
        N1["🔵 seat-requested"]
        N2["🟢 seat-confirmed"]
        N3["🔴 seat-declined"]
        N4["🔴 ride-cancelled"]
        N5["🟡 ride-updated"]
        N6["🟢 match-found"]
        N7["🔵 return-available"]
        N8["🟡 recurring-reminder"]
        N9["🟡 departure-reminder"]
        N10["🟢 feedback-prompt"]
        N11["🔵 alert-triggered"]
    end

    E1 --> N1
    E2 --> N2
    E3 --> N3
    E4 --> N4
    E5 --> N5
    E6 --> N6
    E7 --> N7
    E8 --> N8
    E9 --> N9
    E10 --> N10
    E11 --> N11

    subgraph DELIVERY ["Notification Screen · /notifications"]
        LIST["📋 Notification list<br/>Filtered by current user<br/>Color-coded icons<br/>Relative timestamps"]
        LIST -->|"Tap with relatedRideId"| RIDE["→ /ride/[id]"]
        LIST -->|"Tap with relatedRequestId"| REQ["→ /request/[id]"]
    end

    N1 & N2 & N3 & N4 & N5 & N6 & N7 & N8 & N9 & N10 & N11 --> LIST

    style N2 fill:#E8F5E9,stroke:#2D9F6F
    style N6 fill:#E8F5E9,stroke:#2D9F6F
    style N10 fill:#E8F5E9,stroke:#2D9F6F
    style N3 fill:#FEE2E2,stroke:#C2410C
    style N4 fill:#FEE2E2,stroke:#C2410C
```

---

## 9. Edge Cases & Fallback Flows

### 9a. No Match → Recovery Paths

```mermaid
flowchart TD
    SEARCH["🔍 Search rides"]
    SEARCH -->|"0 results"| NOMATCH["😔 No matches"]

    NOMATCH --> PATH1
    NOMATCH --> PATH2
    NOMATCH --> PATH3
    NOMATCH --> PATH4
    NOMATCH --> PATH5

    PATH1["📋 Post a request<br/>Let drivers find you<br/>→ /need-ride/post-request"]
    PATH2["⏰ Widen time window<br/>Increase flexibility<br/>→ /need-ride (re-search)"]
    PATH3["🗺️ Check nearby villages<br/>Expand origin area<br/>→ /need-ride (re-search)"]
    PATH4["🔔 Save an alert<br/>Get notified on match<br/>→ My Trips (alerts)"]
    PATH5["📢 Notify local drivers<br/>Ping community<br/>→ Future: push notification"]

    PATH1 -->|"Community sees request"| MATCH["🚗 Driver offers help"]
    PATH4 -->|"New ride posted"| ALERT["🔔 alert-triggered"]
    ALERT --> MATCH

    MATCH --> BOOKING["📩 Booking flow"]

    style NOMATCH fill:#FEE2E2,stroke:#C2410C
    style MATCH fill:#E8F5E9,stroke:#2D9F6F
```

### 9b. Return Ride Flow

```mermaid
flowchart LR
    OUTBOUND["🚗 Outbound ride<br/>Town → Port<br/>09:00"]
    OUTBOUND -->|"returnRideId link"| RETURN["🚗 Return ride<br/>Port → Town<br/>14:00"]
    RETURN -->|"returnRideId link"| OUTBOUND

    RIDER["👤 Rider"]
    RIDER -->|"Book outbound"| OUTBOUND
    RIDER -->|"'Return ride available'<br/>link in ride detail"| RETURN
    RIDER -->|"Book return"| RETURN

    style OUTBOUND fill:#E6F4F3,stroke:#1B7F79,stroke-width:2px
    style RETURN fill:#E6F4F3,stroke:#1B7F79,stroke-width:2px
```

### 9c. Recurring Ride Pattern

```mermaid
flowchart TD
    DRIVER["🚗 Driver offers ride"]
    DRIVER -->|"Selects 'Recurring'"| RECURRING

    subgraph RECURRING ["Recurring Setup"]
        DAYS["Select days:<br/>Mon / Tue / Wed / Thu / Fri"]
        RULE["RecurringRule created<br/>frequency: weekly<br/>daysOfWeek: [1,3,5]<br/>startDate → endDate"]
    end

    RULE -->|"System generates"| INSTANCES

    subgraph INSTANCES ["Auto-Generated Rides"]
        R1["Mon 10 Mar<br/>type: recurring-instance"]
        R2["Wed 12 Mar<br/>type: recurring-instance"]
        R3["Fri 14 Mar<br/>type: recurring-instance"]
        R4["Mon 17 Mar<br/>..."]
    end

    INSTANCES -->|"Each ride gets"| REMINDERS["🔔 recurring-reminder<br/>notification before<br/>each instance"]

    style RECURRING fill:#FFF7ED,stroke:#D97706,stroke-width:2px
```

### 9d. Essential Trip Priority

```mermaid
flowchart TD
    REQUEST["📋 Ride request posted"]
    REQUEST --> CHECK{"Essential trip<br/>flag set?"}

    CHECK -->|"Yes"| ESSENTIAL
    CHECK -->|"No"| NORMAL

    subgraph ESSENTIAL ["Essential Trip Handling"]
        TAG["🏥 essential-trip tag<br/>Orange card accent"]
        PRIORITY["Higher visibility<br/>in community feed"]
        VOLUNTEER["Designated volunteers<br/>notified first"]
        SUPPORTED["May become<br/>community-supported ride"]
    end

    subgraph NORMAL ["Standard Request"]
        STANDARD["Regular visibility<br/>in request feed"]
    end

    ESSENTIAL --> FEED["Community feed"]
    NORMAL --> FEED

    style ESSENTIAL fill:#FFF7ED,stroke:#C2410C,stroke-width:2px
    style TAG fill:#FEE2E2,stroke:#C2410C
```

---

## 10. Screen Inventory & Route Map

Quick reference for implementation — every screen, its route, and key components.

```mermaid
graph TD
    subgraph TABS ["Tab Screens (Bottom Nav)"]
        T1["<b>Home</b><br/><code>app/(tabs)/index</code><br/>──────────<br/>• 2 CTA buttons<br/>• Nearby rides (RideCard compact)<br/>• Open requests (RequestCard)<br/>• Help card"]
        T2["<b>Rides</b><br/><code>app/(tabs)/rides</code><br/>──────────<br/>• Toggle: Offered / Requests<br/>• RideCard (full variant)<br/>• RequestCard list<br/>• Empty states"]
        T3["<b>My Trips</b><br/><code>app/(tabs)/my-trips</code><br/>──────────<br/>• Sections: Upcoming, Offers,<br/>  Requests, Past<br/>• RideCard (confirmed variant)<br/>• Status indicators"]
        T4["<b>Help</b><br/><code>app/(tabs)/help</code><br/>──────────<br/>• How it works (3 steps)<br/>• Trust & badges link<br/>• Safety tips<br/>• Emergency info"]
    end

    subgraph DEMAND ["Need a Ride Flow"]
        D1["<b>Search Form</b><br/><code>app/need-ride/index</code><br/>──────────<br/>• Chip selectors<br/>• Special needs toggles<br/>• ActionButton CTA"]
        D2["<b>Results</b><br/><code>app/need-ride/results</code><br/>──────────<br/>• Search summary chip<br/>• RideCard (full variant)<br/>• FallbackActionCards"]
        D3["<b>No Match</b><br/><code>app/need-ride/no-match</code><br/>──────────<br/>• 5 FallbackActionCards<br/>• Recovery paths"]
        D4["<b>Post Request</b><br/><code>app/need-ride/post-request</code><br/>──────────<br/>• Pre-filled form<br/>• Toggle controls<br/>• Community note field"]
    end

    subgraph SUPPLY ["Offer a Ride Flow"]
        S1["<b>Offer Form</b><br/><code>app/offer-ride/index</code><br/>──────────<br/>• Route + schedule<br/>• Contribution picker<br/>• Recurring setup<br/>• Preference chips"]
        S2["<b>Confirmation</b><br/><code>app/offer-ride/confirm</code><br/>──────────<br/>• Success animation<br/>• RideCard preview<br/>• 3 next-action buttons"]
    end

    subgraph DETAIL ["Detail Screens"]
        X1["<b>Ride Detail</b><br/><code>app/ride/[id]</code><br/>──────────<br/>• Driver profile + badges<br/>• Route visualization<br/>• Pickup point<br/>• 'Request a seat' CTA"]
        X2["<b>Request Detail</b><br/><code>app/request/[id]</code><br/>──────────<br/>• Rider profile + badges<br/>• Special needs<br/>• Trip category<br/>• 'I can help' CTA"]
    end

    subgraph SECONDARY ["Secondary Screens"]
        Y1["<b>Community</b><br/><code>app/community</code><br/>──────────<br/>• 8 badge explainers<br/>• Safety features<br/>• Community guidelines"]
        Y2["<b>Notifications</b><br/><code>app/notifications</code><br/>──────────<br/>• 11 notification types<br/>• Color-coded icons<br/>• Deep links to rides"]
    end
```

---

## Navigation Cross-Reference

| From | To | Trigger | Route |
|------|----|---------|-------|
| Home | Need a Ride | "Need a ride" button | `/need-ride` |
| Home | Offer a Ride | "Offer a ride" button | `/offer-ride` |
| Home | Rides tab | "See all rides →" | `/(tabs)/rides` |
| Home | Ride Detail | Tap RideCard | `/ride/[id]` |
| Home | Request Detail | Tap RequestCard | `/request/[id]` |
| Rides | Ride Detail | Tap RideCard | `/ride/[id]` |
| Rides | Request Detail | Tap RequestCard | `/request/[id]` |
| Rides | Need a Ride | Empty state CTA | `/need-ride` |
| Rides | Offer a Ride | Empty state CTA | `/offer-ride` |
| My Trips | Ride Detail | Tap RideCard | `/ride/[id]` |
| My Trips | Request Detail | Tap RequestCard | `/request/[id]` |
| My Trips | Need a Ride | Empty state CTA | `/need-ride` |
| Search Form | Results | "Find available rides" | `/need-ride/results` |
| Results | Ride Detail | Tap RideCard | `/ride/[id]` |
| Results | Post Request | Fallback CTA | `/need-ride/post-request` |
| No Match | Post Request | "Post request" card | `/need-ride/post-request` |
| No Match | Search Form | "Widen window" card | `/need-ride` |
| Post Request | My Trips | Success → navigate | `/(tabs)/my-trips` |
| Offer Form | Confirmation | "Publish ride" | `/offer-ride/confirm` |
| Confirmation | My Trips | "View my rides" | `/(tabs)/my-trips` |
| Confirmation | Offer Form | "Add return ride" | `/offer-ride` |
| Confirmation | Home | "Back to home" | `/(tabs)` |
| Ride Detail | Ride Detail | "Return ride" link | `/ride/[returnId]` |
| Ride Detail | Help | "Safety & help" link | `/(tabs)/help` |
| Help | Community | "Trust & badges" card | `/community` |
| Notifications | Ride Detail | Tap (with rideId) | `/ride/[id]` |
| Notifications | Request Detail | Tap (with requestId) | `/request/[id]` |

---

## Component Usage per Screen

| Component | Home | Rides | My Trips | Results | Ride Detail | Request Detail |
|-----------|:----:|:-----:|:--------:|:-------:|:-----------:|:--------------:|
| RideCard (compact) | ✅ | — | — | — | — | — |
| RideCard (full) | — | ✅ | — | ✅ | — | — |
| RideCard (confirmed) | — | — | ✅ | — | — | — |
| RequestCard | ✅ | ✅ | ✅ | — | — | — |
| TrustBadge | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| SupportTag | ✅ | ✅ | — | ✅ | ✅ | — |
| ActionButton | — | — | — | — | ✅ | ✅ |
| EmptyState | — | ✅ | ✅ | — | — | — |
| FallbackActionCard | — | — | — | ✅ | — | — |
| RouteChip | — | — | — | — | ✅ | ✅ |

---

## Data Flow Summary

```mermaid
flowchart LR
    subgraph CLIENT ["React Native Client"]
        SCREENS["16 Screens"]
        COMPONENTS["9 Components"]
        SCREENS --> COMPONENTS
    end

    subgraph STATE ["Zustand Store"]
        RIDES_S["rides: Ride[]"]
        REQUESTS_S["requests: RideRequest[]"]
        BOOKINGS_S["bookings: SeatBooking[]"]
        NOTIFS_S["notifications: AppNotification[]"]
        PICKUPS_S["pickupPoints: PickupPoint[]"]
        USER_S["currentUser: User"]
    end

    subgraph ACTIONS ["Store Actions"]
        A1["addRide()"]
        A2["updateRideStatus()"]
        A3["addRequest()"]
        A4["searchRides()"]
        A5["getNearbyRides()"]
        A6["loadMockData()"]
    end

    CLIENT <-->|"useAppStore(selector)"| STATE
    CLIENT -->|"dispatch"| ACTIONS
    ACTIONS -->|"mutate"| STATE

    subgraph FUTURE ["Future: Backend API"]
        API["REST / GraphQL"]
        DB["PostgreSQL"]
        PUSH["Push Notifications"]
    end

    STATE -.->|"Replace with API calls"| FUTURE

    style FUTURE fill:#f5f5f5,stroke:#999,stroke-dasharray: 5 5
```

---

> **Next steps for dev team:**
> 1. Review these flows against the PRD
> 2. Identify any missing edge cases
> 3. Use the state machine diagrams to implement backend status transitions
> 4. Reference the navigation table when wiring up deep links
> 5. Use the component usage matrix to plan testing coverage
