---
author: Cherry Studio
AIGC:
  Label: "1"
  ContentProducer: CherryStudio
  ProduceID: 01a2a748-4467-72a2-8a03-5ff3be55d19b
  ReservedCode1: ""
  ContentPropagator: CherryStudio
  PropagateID: 01a2a748-4467-72a2-8a03-5ff3be55d19b
  ReservedCode2: ""
---
# 🏫 Mirjagonj Model High School — School Website (Testing Only)

A complete, static, mobile-first school website. **No database** — login is hardcoded, session lives in localStorage. Built for TESTING purpose.

## 🚀 How to Run
Just open `index.html` in any browser. No build, no server needed.

## 🧪 Test Login Accounts (js/users.js)
| ID | Password | User |
|----|----------|------|
| 1001 | 1234 | Rahim Islam — Student, Class 10, Roll 5 |
| 1002 | 1234 | Mim Akter — Student, Class 9, Roll 2 |
| 2001 | admin123 | Kamal Sir — Teacher, Bangla |
| 9999 | admin999 | Head Admin |
| Vul dile | red error | "ID ba Password vul hoise" |

## 📄 Pages
| File | Page |
|------|------|
| index.html | Home: hero, stats, principal, why us, notices, events, gallery, footer |
| dashboard.html | Login-protected dashboard (guard: redirects to login if no session) |
| notice.html | 6 notices with date badges |
| teachers.html | 8 teacher cards |
| classes.html | Class 6–10 routine tables (click class tabs) |
| results.html | Marks table + GPA 4.80, Total 528, Position 3rd |
| admission.html | Admission form → "Application Received" success alert |
| contact.html | Contact form + address/phone + map placeholder |
| login.html | Hardcoded login, red error on wrong, localStorage session, logout |

## 🎨 Design
- Mobile-first, hamburger + bottom nav (Home, Notice, Login, Dashboard)
- Buttons ≥48px, big text, full-width images, stacked cards on mobile
- Blue #1E40AF + White + Yellow #FACC15, clean school look
- Fonts: Hind Siliguri + Inter
- Desktop: navbar on top, cards in grid, no bottom nav

## ⚠️ Disclaimer
Testing only — not a real institution website. Do not use real passwords.
