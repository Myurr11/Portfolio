---
title: "The bottom bar: one component, two design languages"
---
# The bottom bar: one component, two design languages, and a lot of drift

*Mayur Joshi · UX audit · December 2026*

**The bottom navigation bar is the most-tapped component in a mobile app. This case study compares how four popular apps draw it on iOS and Android, how Apple’s Liquid Glass look and Google’s Material 3 are actually being adopted, and how inconsistent the result is even inside iOS itself.**

| | |
|---|---|
| **Type** | Comparative UX audit with design and engineering recommendations |
| **Devices** | iPhone 12 mini (iOS), Samsung Galaxy S24 (Android), plus one screenshot from a friend’s iPhone 15 Pro |
| **Apps** | Instagram, YouTube, Gmail, WhatsApp |
| **Screens** | 9 screenshots of the bottom bar |
| **Date** | December 2026 |
| **Status** | Independent study, not affiliated with any of the apps |

## 1. Overview

While working on my first case study (a UX audit of the Erfurt mobil transit app), I noticed something outside that app: the bottom bar looked different in almost every app I opened, and different again between my two phones. I own an old iPhone and a current Android phone, which made it easy to compare the same apps side by side.

Three questions came out of that:

1. **Platform vs platform.** How do the same apps draw their bottom bar on iOS and Android?
2. **Liquid Glass vs Material.** Apple introduced Liquid Glass recently, while Google’s Material You has existed since 2021. Which of them are apps really using?
3. **iOS vs iOS.** Even within one platform and one version of the design language, is the bar consistent?

## 2. Scope and method

- **What I reviewed:** the bottom bar only, in four apps: Instagram, YouTube, Gmail and WhatsApp. Eight screenshots come from my own devices (four on the Galaxy S24, four on the iPhone 12 mini), and one is an Instagram screenshot from a friend’s iPhone 15 Pro.
- **How I reviewed it:** a heuristic evaluation focused on consistency and standards, visibility of system status (active state and badges), recognition rather than recall (labels), and legibility over changing content.
- **What I did not do:** user testing, source code review or measurements of contrast and touch targets. Where I name a cause, it is a hypothesis, not a confirmed fact.
- **Privacy:** profile photos and names are blurred in every figure.

## 3. Background: two design languages

**Apple’s Liquid Glass.** Introduced with iOS 26, it replaces the flat bar with a floating, translucent capsule that lets content show through. Apps built with the current SDK pick it up largely by being recompiled, and Apple provides a property list key (`UIDesignRequiresCompatibility`) that lets developers keep the previous look for now. Developers have reported that this opt-out is expected to go away in a future SDK. Apple’s documentation also offers an option to minimise the tab bar as a person scrolls.

**Google’s Material 3.** The Material 3 navigation bar is defined by a surface colour, filled icons and a pill-shaped **active indicator**, without a drop shadow. It describes a solid surface, not a translucent material. Material 3 Expressive, the newer iteration, adds docked and floating toolbar variants. Material You, the Android 12 theme system, arrived in 2021, so on paper Android has had its own modern navigation language for much longer than iOS has had Liquid Glass.

The interesting question is therefore not which system is newer, but **which one apps actually follow**.

## 4. Angle 1: the same apps on iOS and Android

| App | iPhone 12 mini (iOS) | Galaxy S24 (Android) |
|---|---|---|
| **Instagram** | Flat, full-width bar. No capsule and no active-state highlight. Red notification dots on Messages and Profile. | Floating, solid dark capsule with a lighter pill behind the active tab. |
| **YouTube** | Floating glass capsule. A lighter pill marks Home, and cards from the page show through the edge of the bar. | Full-width flat bar. Icons only, with a faint colour tint from the content behind it. Not capsule-shaped. |
| **Gmail** | Translucent bar with a blue pill indicator and a badge (22). The email list is blurred behind it. | Opaque, flat grey bar with a muted blue pill indicator and the same badge (22). |
| **WhatsApp** | Floating glass capsule with five tabs (Updates, Calls, Communities, Chats, You), labels on all, and badges on Calls (1) and Chats (15). | Flat bar with four tabs (Chats, Updates, Communities, Calls), labels on all, a green pill indicator and a Chats badge (15). |

#### Figure 1 · Instagram

![iPhone 12 mini (iOS)](/case-studies/bottom-navigation-bars/instagram-ios.jpg)
![Galaxy S24 (Android)](/case-studies/bottom-navigation-bars/instagram-android.jpg)

#### Figure 2 · YouTube

![iPhone 12 mini (iOS)](/case-studies/bottom-navigation-bars/youtube-ios.jpg)
![Galaxy S24 (Android)](/case-studies/bottom-navigation-bars/youtube-android.jpg)

#### Figure 3 · Gmail

![iPhone 12 mini (iOS)](/case-studies/bottom-navigation-bars/gmail-ios.jpg)
![Galaxy S24 (Android)](/case-studies/bottom-navigation-bars/gmail-android.jpg)

#### Figure 4 · WhatsApp

![iPhone 12 mini (iOS)](/case-studies/bottom-navigation-bars/whatsapp-ios.jpg)
![Galaxy S24 (Android)](/case-studies/bottom-navigation-bars/whatsapp-android.jpg)

### What stands out

- **There is no single pattern per platform.** Instagram’s capsule appears on Android but not on my iPhone, while YouTube’s capsule appears on iPhone but not on Android. If anything, the *newer-looking* version of Instagram is on Android.
- **The pill indicator is the one shared element.** Gmail and WhatsApp use the Material-style active pill on both platforms, which means a Material 3 idea is being carried onto iOS.
- **Information architecture drifts, not just styling.** WhatsApp has five tabs on iOS and four on Android. Chats is the first tab on Android and the fourth on iOS, and there is a You tab only on iOS. Style differences are expected between platforms, but moving the main destination changes how the app is learned.
- **Labels are inconsistent.** WhatsApp labels every tab on both platforms, while Instagram and YouTube are icon-only. For a rider on a train that is a nuisance. For a new user it is guesswork.

## 5. Angle 2: Liquid Glass vs Material in practice

On my iPhone, two of the four apps (YouTube and WhatsApp) show the floating glass capsule, and a third (Gmail) shows a translucent bar. On my Android phone, **none of the four uses a translucent material**. Instagram has adopted the capsule *shape* but as a flat, solid surface, which is a glass look without the glass.

That is a real asymmetry. Apple’s change reached apps quickly because it is largely automatic: recompile against the new SDK and the system component changes. On Android, Material is a library that apps choose to follow, and large products usually replace it with their own branded components. Blur effects also carry rendering costs on a wide range of hardware. These are my hypotheses and they would need confirmation from the teams involved.

Glass also has a cost. In the screenshots, content shows through the bar: blurred text sits behind the WhatsApp labels, and page cards sit at the edge of the YouTube capsule. The same issue appeared in the Erfurt mobil app, where list content bled through the iOS tab bar labels. A translucent bar raises the risk of reduced legibility exactly where people tap most.

## 6. Angle 3: iOS is not consistent with itself

On **one phone** (my iPhone 12 mini), the four apps show four different bars:

1. Instagram: a flat, full-width bar from the previous design generation.
2. YouTube: a floating glass capsule.
3. WhatsApp: a floating glass capsule with labels.
4. Gmail: a translucent full-width bar with a Material-style pill.

The most striking case is **the same app on two devices**. A friend’s iPhone 15 Pro shows Instagram with a floating glass capsule, while my iPhone 12 mini shows Instagram with the older flat bar.

#### Figure 5 · Instagram on two iPhones

![Friend’s iPhone 15 Pro](/case-studies/bottom-navigation-bars/instagram-ios15pro.jpg)
![My iPhone 12 mini](/case-studies/bottom-navigation-bars/instagram-ios.jpg)

I cannot tell from screenshots why. Plausible explanations include:

- **Different app or OS versions** on the two phones.
- **A staged rollout or an A/B test**, where only some accounts or devices get the new bar.
- **A device-level rule** that the app uses to decide when to enable the new bar.
- **A custom-drawn bar** that does not use the system tab bar component, so it does not inherit Liquid Glass automatically.
- **Accessibility settings** such as Reduce Transparency, which change how glass is drawn.

For a user, the cause does not matter. The result is that the app has no single, predictable look, which weakens the expectations that the platform’s design language is supposed to create.

## 7. Findings, ranked

| # | Finding | Impact |
|---|---|---|
| 1 | The same app has different tab structures per platform (WhatsApp: 5 tabs vs 4, and Chats moves from 4th to 1st) | High |
| 2 | One iPhone shows four different bar styles across four apps | High |
| 3 | The same app (Instagram) shows different bars on different iPhones | High |
| 4 | Translucent bars let content show through icons and labels | Medium |
| 5 | Android apps borrow the capsule shape but not the material, so adoption looks half-finished | Medium |
| 6 | Label policy varies: some bars label every tab, others show icons only | Medium |
| 7 | Active state is shown in at least three ways (pill, filled icon, no highlight) | Medium |

## 8. Recommendations

**For product and design teams**

- Keep the **information architecture the same** on both platforms (tab order, count and names) and let style differ only at the component level.
- Label every tab when there are three or more destinations, or have a clear rule for when icons alone are enough.
- Choose one active-state pattern per app and use it everywhere.
- Test the bar over **busy, high-contrast content**, with Reduce Transparency and Increase Contrast switched on.

**For developers**

- Prefer the platform’s **standard components** (`UITabBar` or SwiftUI `TabView` on iOS, the Material `NavigationBar` on Android). They inherit platform redesigns automatically, which is what makes Liquid Glass adoption cheap. Custom-drawn bars have to be redesigned by hand.
- Treat the iOS opt-out key as a short-term tool, with a dated plan to remove it.
- Make rollout state visible internally: if only some devices or accounts get a new bar, QA should know which, and support teams should be able to tell users why their app looks different.
- Build one navigation model that both platforms read from, so a tab cannot exist on one platform and not the other without a deliberate decision.

## 9. Limitations and next steps

- The study rests on a single device per platform and a single account per phone. App versions, OS versions and staged rollouts could explain some of what I observed, and I have not confirmed the iOS version on each phone.
- The iPhone 15 Pro screenshot belongs to a friend’s account and is used here only to show the bar.
- I looked at four apps and only at the bottom bar, not at the full flows behind it.
- Next, I would verify the iOS and app versions on each device, add three or four more apps (for example a banking app and a maps app), measure contrast of icons and labels over real content, and test whether people find the main destination faster with labelled or icon-only bars.

## 10. Reflection

The lesson I take from this is that **a design language is only as consistent as its adoption path**. Apple made adoption cheap and mostly automatic, and the result is a bar that looks new almost everywhere, yet not everywhere. Android has a mature design system, but apps follow it selectively, so the bar there varies by brand. In both cases the person holding the phone sees something different from app to app, and sometimes from phone to phone.

For anyone building a cross-platform product, the practical takeaway is to decide what must stay constant (structure, names, order, active state) and what is allowed to follow the platform (shape, material, motion), and to write that rule down.
