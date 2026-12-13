---
title: "Erfurt mobil: one transit app, two experiences"
---
# Erfurt mobil: one transit app, two experiences

*Mayur Joshi · UX audit · December 2026*

**An independent UX audit of the Erfurt mobil app (EVAG) on iOS and Android. Ten screens, two devices, and one question: how quickly can a rider find out when the next bus leaves?**

|  |  |
| --- | --- |
| **Type** | Heuristic UX audit with a redesign proposal |
| **Devices** | iPhone 12 mini (iOS) and Samsung Galaxy S24 (Android) |
| **Screens** | Home, Departures, Connections, Ticket, Messages/Reports, on both platforms |
| **Date** | 13 December 2026 |
| **Status** | Independent study, not affiliated with EVAG |

## 1. Overview

I moved to Germany in October 2026 and use the Erfurt mobil app almost daily for buses, regional trains and my semester ticket. I own both an old iPhone and a newer Android phone, so I noticed something most users never see: the two apps look like siblings but behave like different products.

This case study documents those differences, ranks them by impact, explains the likely causes from a developer’s point of view, and proposes a unified design.

**The central question:** a public transport app has one primary job, which is answering “when is my next bus?” How well does each platform do it, and what else gets in the way?

## 2. Scope and method

- **What I reviewed:** 10 screenshots, taken the same night on both devices: Home, Departures, Connections, Ticket and Messages/Reports.
- **How I reviewed it:** a heuristic evaluation against Nielsen’s ten usability heuristics, with extra attention to consistency between platforms, information hierarchy, accessibility and localisation.
- **How I ranked findings:** by impact on the core task (find the next bus, choose a connection, show a valid ticket). High means it blocks or slows a core task. Medium means it causes friction or inconsistency. Polish means it affects quality perception.
- **What I did not do:** user testing, analytics review or access to the source code. Everything here is observation plus informed inference.

## 3. Summary of findings

The iOS build is organised around tasks: departures first, then shortcuts. The Android build is more editorial: a large hero banner first, then collapsible sections. Both are coherent on their own, but a rider who owns both phones would barely recognise them as the same product.

| # | Finding | Impact |
| --- | --- | --- |
| 1 | The next departure is buried on the Android home screen | High |
| 2 | Android connection results hide the information needed to choose | High |
| 3 | The disruption feed is citywide and unfiltered | High |
| 4 | Ticket validity is shown on iOS but not on Android | High |
| 5 | Android navigation shows only one label at a time | Medium |
| 6 | Different names for the same features | Medium |
| 7 | Date and time formats differ between platforms | Medium |
| 8 | Red text on dark backgrounds has weak contrast | Medium |
| 9 | Departures: search and stop previews differ | Medium |
| 10 | The iOS tab bar lets content bleed through its labels | Polish |
| 11 | Mixed languages in the interface | Polish |

## 4. Findings in detail

### High impact

**1. The next departure is buried on the Android home screen**

On iOS the nearby stops and their next buses sit roughly halfway down the first screen, with two stops and two departures each visible without scrolling. On Android, a full-width promotional banner, pagination dots, a Reports accordion and a Departures accordion come first. The first departure appears about three-quarters of the way down, and only one stop with one departure is visible.

The older, physically smaller iPhone therefore shows more of what matters than the newer, larger Galaxy.

*Heuristics affected:* visibility of system status, match between system and real world, aesthetic and minimalist design.

*Recommendation:* departures first on both platforms. Keep the editorial banner, but as a slim card below the task content.

![iPhone 12 mini (iOS): Home](/case-studies/erfurt-mobil/ios-home.jpg)
![Galaxy S24 (Android): Home](/case-studies/erfurt-mobil/android-home.jpg)

**2. Android connection results hide the information needed to choose**

On iOS the Connections screen opens with results already loaded from the current location. Each card shows departure and arrival times, total duration, number of transfers, walking time to the first stop and colour-coded line badges for the whole journey (for example a bus line, a second bus line, then a regional train). Results are grouped under “Today” and “Tomorrow”.

On Android I first have to tap “Show connections”. The results list then shows only times, duration and a transfer count. There are no line numbers, no walking time and no mode colours, so choosing between two similar connections means opening each one. Android does offer things iOS does not show in the same place: an “Earlier” button, a favourite-route star and a visible date and time selector.

*Heuristics affected:* recognition rather than recall, flexibility and efficiency of use.

*Recommendation:* put decision-critical data in the list itself: lines, transfers, walking time and a live delay indicator. Keep detail views for the step-by-step route.

![iPhone 12 mini (iOS): Connections](/case-studies/erfurt-mobil/ios-connections.jpg)
![Galaxy S24 (Android): Connections](/case-studies/erfurt-mobil/android-connections.jpg)

**3. The disruption feed is citywide and unfiltered**

Both platforms list disruptions for lines 90, 92, 3 and 6. None of those lines appeared in my nearby departures. On Android the latest report is also promoted to the home screen, and the bell icon carries a red badge, so the app signals urgency for information that does not affect me. The feed also mixes relative timestamps (“7 hours ago”) with absolute ones (“11.12.2026 14:19”), and Android shows the raw social-media source with an outdated bird icon.

*Heuristics affected:* match between system and real world, error prevention (alert fatigue), consistency.

*Recommendation:* filter messages by favourite stops and lines, with a toggle for “all of Erfurt”. Reserve badges for disruptions that affect the rider.

![iPhone 12 mini (iOS): Messages](/case-studies/erfurt-mobil/ios-messages.jpg)
![Galaxy S24 (Android): Reports](/case-studies/erfurt-mobil/android-reports.jpg)

**4. Ticket validity is shown on iOS but not on Android**

The iOS ticket screen shows a green “Valid” status next to the ticket name, plus Edit and menu actions. The Android ticket screen shows the same details (name, ticket number, validity dates) and a “Select another ticket” button, but no validity indicator. For a screen that may be shown to an inspector, a clear status is the most important element.

*Heuristics affected:* visibility of system status.

*Recommendation:* show an explicit status chip (Valid, Expired, Not yet valid) at the top of the ticket on both platforms.

![iPhone 12 mini (iOS): Ticket](/case-studies/erfurt-mobil/ios-ticket.jpg)
![Galaxy S24 (Android): Ticket](/case-studies/erfurt-mobil/android-ticket.jpg)

### Medium impact

**5. Android navigation labels only the active tab.** Four of five tabs are icon-only, and the Connections icon is not a common convention. iOS labels every tab. Labelling all tabs removes guesswork at almost no cost in space.

**6. The same features have different names.** iOS uses Messages with News and Schedule changes. Android uses Reports with Latest news and Timetable changes. Users who switch devices, or follow help articles, have to translate. One vocabulary should be defined once and used on both platforms.

**7. Date and time formats differ.** iOS shows 9:25 AM and “1 Dec 2026 to 31 Dec 2026”. Android shows 09:25 and “01.12.2026 until 31.12.2026”. Part of this may come from each phone’s region setting, which would mean the app follows the system correctly. Even so, content strings such as “6:39 p.m.” inside messages carry their own format. A German transit app should default to 24-hour times and let the system locale override only deliberately.

**8. Red text on dark backgrounds has weak contrast.** Small red labels, section titles and the active tab on both platforms look close to or below the 4.5:1 ratio recommended for small text (WCAG 2.2, level AA). This is a visual estimate; a measured check against the real colour tokens is a planned follow-up.

**9. Departures: search and previews differ.** On iOS the search field is always visible and stops expand in place. On Android search is a separate tab, and only the first stop shows departures in the list. Stop names are also formatted differently (“Schmalkalden, Stadion” versus “Stadion” with the city as a subtitle).

![iPhone 12 mini (iOS): Departures](/case-studies/erfurt-mobil/ios-departures.jpg)
![Galaxy S24 (Android): Departures](/case-studies/erfurt-mobil/android-departures.jpg)

### Polish

**10. iOS tab bar transparency.** The translucent floating bar lets list content show through its labels on Messages, Connections and Departures, which hurts legibility.

**11. Mixed languages.** The interface is in English, but ticket names, stop names and parts of the content are German. This is understandable for an international audience, but it deserves an intentional language strategy.

## 5. What the app does well

- **iOS:** task-first home screen, whole-journey connection cards, a clear ticket status and consistently labelled navigation.
- **Android:** a clear “Read more” call to action on the hero, visible date and time controls and an “Earlier” button on Connections, source attribution on news and an unread badge.
- **Both:** a recognisable brand, consistent type and iconography, fast access to nearby stops and a clean ticket view.

## 6. Likely root causes (a developer’s view)

I have not seen the code, so these are hypotheses based on behaviour.

- **Two separate implementations.** Shared brand assets (fonts, colours, icons) but different information architecture suggest that each platform is built and specified separately, or that the shared design spec stops at the visual level.
- **Content is not separated from presentation.** Time strings that differ inside message text suggest that some content is delivered pre-formatted instead of as timestamps with a locale-aware formatter.
- **Feature parity is managed manually.** Ticket status, unread badges and result previews exist on one platform but not the other, which is typical when roadmaps diverge.
- **Platform conventions applied at the wrong level.** Native conventions (translucent bars, segmented controls) are fine at the component level, but the screen hierarchy should be shared.

## 7. Redesign proposal

The goal is one information architecture with native components.

**Home screen, in this order**

1. Nearby or favourite stops with the next three departures each, with line badges and time-until-departure (“in 6 min”) for the next hour.
2. A quick-action row: Ticket, Connections, Search.
3. Disruptions filtered to my favourites, shown as a compact banner only when relevant.
4. A slim editorial card for news and campaigns.

**Connection result card (both platforms)**

- Departure and arrival times, duration and transfer count.
- Walking time to the first stop.
- Colour-coded line badges for each leg (bus, tram, regional train).
- A delay chip when the real-time feed reports one.

**System-wide rules**

- One vocabulary: Home, Departures, Connections, Messages, Ticket.
- All tabs labelled on both platforms.
- 24-hour times by default; relative time for departures in the next 60 minutes.
- A status chip on every ticket.
- Messages filtered by favourite stops and lines, with an explicit “All messages” option.
- Accessibility baseline: 4.5:1 contrast for small text, 44 pt and 48 dp minimum touch targets, and support for larger system fonts.

**How I would measure success**

- Time to find the next departure from a cold start.
- Taps needed to identify which line to take from the Connections list.
- Share of users who open a message that is relevant to their stops.

## 8. Limitations

- The audit rests on screenshots from one session on two devices. App versions, account state, time of day and region settings can explain some differences.
- Some Android screens were captured at night, so results such as “first departure 09:25” reflect the timetable at that moment.
- I did not run user tests. The findings are expert-review hypotheses, not validated user behaviour.
- Contrast and touch target sizes are visual estimates and should be verified with design tokens and device tests.
- Names, ticket numbers and the ticket code have been removed from all material shown here.

## 9. Reflection

The most useful lesson was how much value hides in a result list. The iOS connection card answers “which bus do I take, and how long do I walk?” before I tap anything, and that single decision removes a whole screen of effort. The second lesson was about teams: when two platforms are built in parallel, consistency has to be specified as behaviour (what appears first, what it is called, how it is formatted), not only as colours and fonts.

If I continued this project, I would run a five-person task test on both platforms, measure contrast with the real tokens, and prototype the unified home screen and connection card in Figma.

