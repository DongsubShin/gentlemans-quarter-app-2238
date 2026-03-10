# The Gentleman's Quarter — Product Requirements Document

**Version:** 1.0  
**Date:** October 26, 2023  
**Status:** Final Draft  

---

## 0. Project Overview

### Product

**Name:** gentlemans-quarter-app  
**Type:** Responsive Web Application (Mobile-First)  
**Deadline:** December 15, 2023  
**Status:** Final Draft  

### Description

The Gentleman's Quarter app is a comprehensive barber shop management and client engagement platform. It transitions the shop from a manual "text-and-walk-in" model to a high-efficiency digital ecosystem. The app allows clients to book appointments, join a real-time walk-in queue, and earn loyalty rewards, while providing the three barbers with robust tools for schedule management, CRM, and business analytics.

### Goals

1. **Eliminate Scheduling Friction:** Replace direct texting with an automated 24/7 booking engine.
2. **Optimize Shop Throughput:** Manage walk-ins and appointments in a single unified queue to minimize chair downtime.
3. **Increase Retention:** Implement a digital loyalty program and SMS reminders to reduce no-shows and encourage repeat visits.

### Target Audience

| Audience | Description |
|----------|-------------|
| **Primary** | **Local Clients:** Men aged 18–55 seeking premium grooming services with the convenience of digital booking. |
| **Secondary** | **The Barbers:** The 3-person staff (including the owner) who need to manage their daily workflow and track performance. |

### User Types

| Type | DB Value | Description | Key Actions |
|------|----------|-------------|-------------|
| **Client** | `0` | Registered customer | Book appointments, join queue, track loyalty points, pay online. |
| **Barber** | `1` | Shop staff member | Manage personal schedule, view assigned queue, add client notes. |
| **Admin** | `99` | Shop Owner | Full access to analytics, payroll reports, service pricing, and staff management. |

### User Status

| Status | DB Value | Behavior |
|--------|----------|----------|
| **Active** | `0` | Full access to booking and profile features. |
| **Suspended** | `1` | Restricted from booking due to repeated no-shows. Show: "Please contact the shop to re-enable booking." |
| **Withdrawn** | `2` | Account deactivated by user. Data anonymized after 30 days. |

### MVP Scope

**Included:**
- Real-time Appointment Booking & Walk-in Queueing.
- SMS Notifications (Reminders & "You're Next" alerts).
- Integrated Payments (Deposits & Full checkout).
- Loyalty Point System (Earn/Redeem).
- Admin Dashboard with Revenue & Barber Performance Analytics.

**Excluded (deferred):**
- In-app chat between barber and client.
- Inventory management for retail products.
- Multi-location support.

---

## 1. Terminology

### Core Concepts

| Term | Definition |
|------|------------|
| **The Quarter** | Refers to the physical shop and the digital brand. |
| **The Chair** | An active service session currently in progress. |
| **Walk-in Queue** | A dynamic list of non-scheduled clients waiting for the next available barber. |
| **Squire Points** | The name of the loyalty currency earned per dollar spent. |
| **No-Show Protection** | A policy requiring a 25% deposit for online bookings. |

### User Roles

| Role | Description |
|------|-------------|
| **Guest** | Can view service menu and estimated wait times but cannot join the queue or book. |
| **Client** | Authenticated user via Phone/OTP who can manage bookings and loyalty. |
| **Staff** | The 3 barbers who manage the execution of services. |
| **Admin** | The owner who manages shop-wide settings and financial data. |

### Status Values

| Enum | Values | Description |
|------|--------|-------------|
| **AppointmentStatus** | `PENDING`, `CONFIRMED`, `IN_CHAIR`, `COMPLETED`, `CANCELLED`, `NO_SHOW` | Tracks the lifecycle of a booking. |
| **QueueStatus** | `WAITING`, `NOTIFIED`, `SERVING`, `SKIPPED` | Tracks the lifecycle of a walk-in. |
| **PaymentStatus** | `UNPAID`, `DEPOSIT_PAID`, `PAID_IN_FULL`, `REFUNDED` | Tracks financial state of a visit. |

### Technical Terms

| Term | Definition |
|------|------------|
| **OTP** | One-Time Password sent via SMS for secure, passwordless login. |
| **Websocket** | Technology used to update the "Estimated Wait Time" in real-time without refreshing. |

---

## 2. System Modules

### Module 1 — Unified Booking & Queue Engine

This module manages the logic for both scheduled appointments and spontaneous walk-ins, ensuring no overlaps for the 3 barbers.

#### Main Features

1. **Dynamic Slot Calculation** — Calculates availability based on service duration and existing bookings.
2. **Wait-Time Estimator** — Uses historical data and current "In-Chair" status to predict walk-in wait times.
3. **Conflict Resolver** — Prevents a barber from being booked if they are currently serving a walk-in that has run over time.

#### Technical Flow

##### Joining the Walk-in Queue

1. User selects "Join Queue" on the home screen.
2. App checks if the user is logged in; if not, triggers OTP flow.
3. Backend validates that the user isn't already in the queue or booked for today.
4. On success:
   - User is added to `QueueTable` with status `WAITING`.
   - Frontend switches to "Live Queue View" showing position and estimated time.
5. On failure:
   - Error case → Show "You already have an active session" or "Shop is currently at capacity."

---

### Module 2 — Loyalty & CRM

Handles the "Squire Points" and individual client preferences to personalize the barbering experience.

#### Main Features

1. **Point Ledger** — Automatically adds 1 point per $1 spent.
2. **Style Profile** — Stores photos of previous cuts and specific barber notes (e.g., "Uses #2 guard, cowlick on left").
3. **Automated Rewards** — Generates a 50% off coupon code once a user hits 500 points.

#### Technical Flow

1. Barber marks appointment as `COMPLETED`.
2. Backend calculates points based on the final invoice amount.
3. `LoyaltyService` updates the user's `SquirePoints` balance.
4. If threshold (500) is met, a `RewardRecord` is created and an SMS is sent to the client.

---

### Module 3 — SMS Notification Service

Ensures high engagement and low no-show rates through timely communication.

#### Main Features

1. **Booking Confirmation** — Immediate SMS upon successful booking.
2. **24-Hour Reminder** — Sent the day before a scheduled appointment.
3. **"You're Next" Alert** — Sent to walk-ins when they are #1 in the queue and the barber is finishing the current client.

#### Technical Flow

1. Cron job runs every 15 minutes checking `AppointmentTable`.
2. Identifies appointments exactly 24 hours away with status `CONFIRMED`.
3. Triggers Twilio API to send personalized reminder with a "Cancel/Reschedule" link.

---

## 3. User Application

### 3.1 Page Architecture

**Stack:** React (Vite), React Router, Context API (State), Tailwind CSS.

#### Route Groups

| Group | Access |
|-------|--------|
| Public | Anyone (Landing, Menu, Wait Times) |
| Auth | Unauthenticated (OTP Login/Register) |
| Protected | Logged-in Clients |

#### Page Map

**Public**
| Route | Page |
|-------|------|
| `/` | Home (Shop Status + Wait Times) |
| `/services` | Service Menu & Pricing |
| `/gallery` | Lookbook (Photos of Barber Work) |

**Auth**
| Route | Page |
|-------|------|
| `/login` | Phone Number Input |
| `/verify` | OTP Verification |

**Protected**
| Route | Page |
|-------|------|
| `/dashboard` | Client Dashboard (Points, Next Appt) |
| `/book` | Booking Wizard (Barber -> Service -> Time) |
| `/queue` | Active Queue Tracker |
| `/profile` | Style Profile & History |
| `/billing` | Saved Cards & Receipts |

---

### 3.2 Feature List by Page

#### `/` — Home

- **Shop Status Indicator:** Real-time "Open/Closed" badge.
- **Live Wait Board:** Shows estimated wait time for each of the 3 barbers.
- **Quick Action Buttons:** "Book Appointment" and "Join Queue" CTAs.

#### `/book` — Booking Wizard

- **Barber Selection:** View profiles of the 3 barbers with their specialties.
- **Service Picker:** Select from Haircut, Beard Trim, Hot Shave, or Bundles.
- **Calendar Integration:** Interactive date/time picker showing only available slots.
- **Deposit Payment:** Stripe-powered credit card input for 25% deposit.

#### `/dashboard` — Client Dashboard

- **Loyalty Tracker:** Visual progress bar showing "Squire Points" toward next reward.
- **Upcoming Visit Card:** Details of the next appointment with "Add to Calendar" and "Get Directions."
- **Recent Activity:** Quick view of the last service received.

#### `/queue` — Active Queue Tracker

- **Position Counter:** "You are #2 in line."
- **Estimated Start Time:** Dynamic countdown.
- **Cancel Button:** Allows user to leave the queue.
- **Barber Assignment:** Shows which barber will be performing the service.

#### `/profile` — Style Profile

- **Photo Vault:** Gallery of photos uploaded by the barber of the client's past haircuts.
- **Preference Notes:** View-only list of hair preferences (e.g., "Natural neckline").
- **Account Settings:** Update name, email, and notification preferences.

---

## 4. Admin Dashboard

### 4.1 Page Architecture

**Access:** Barber or Admin role only.

| Route | Page |
|-------|------|
| `/admin` | Shop Overview (Today's Schedule) |
| `/admin/queue` | Live Queue Management |
| `/admin/clients` | CRM / Client List |
| `/admin/analytics` | Financial & Performance Reports |
| `/admin/staff` | Barber Shifts & Commissions |
| `/admin/settings` | Service Menu & Shop Hours |

---

### 4.2 Feature List by Page

#### `/admin` — Shop Overview

- **Master Calendar:** Drag-and-drop interface showing all 3 barbers' schedules.
- **Check-in Toggle:** Mark clients as "Arrived" to trigger the "In-Chair" status.
- **Daily Totals:** Real-time counter of revenue generated today.

#### `/admin/queue` — Live Queue Management

- **Manual Add:** Ability for barbers to add walk-ins who arrive without using the app.
- **Reorder Queue:** Drag-and-drop to adjust priority (e.g., for VIPs).
- **Summon Client:** Button to trigger the "You're Next" SMS manually.

#### `/admin/clients` — CRM

- **Searchable Database:** Filter by name, phone, or last visit date.
- **Detailed History:** View every past service, price paid, and barber assigned.
- **Note Editor:** Barbers can add private notes and upload "After" photos of haircuts.

#### `/admin/analytics` — Reports

- **Revenue Heatmap:** See busiest hours and days of the week.
- **Barber Performance:** Comparison of retention rates and average ticket size across the 3 barbers.
- **No-Show Rate:** Track percentage of missed appointments.

#### `/admin/settings` — Platform Settings

- **Service Management:** CRUD for services, durations, and prices.
- **Holiday Hours:** Set specific dates where the shop is closed.
- **SMS Templates:** Edit the wording of automated notifications.

---

## 5. Tech Stack

### Architecture

The system follows a decoupled architecture with a centralized API serving both the client-facing app and the admin dashboard.

```
gentlemans-quarter-app/
├── backend/    ← NestJS API (Node.js)
├── frontend/   ← React.js (Client App)
└── admin/      ← React.js (Admin Dashboard)
```

### Technologies

| Layer | Technology | Version | Purpose |
|-------|------------|---------|---------|
| Backend | NestJS | 10.x | Modular API framework |
| Language | TypeScript | 5.x | Type safety across the stack |
| ORM | TypeORM | 0.3.x | Database abstraction and migrations |
| Database | PostgreSQL | 15.x | Relational data for users, bookings, and logs |
| Frontend | React | 18.x | UI Library |
| Routing | React Router | 6.x | Client-side navigation |
| State | React Context | — | Global user and queue state |
| CSS | Tailwind CSS | 3.x | Utility-first styling |
| Build | Vite | 4.x | Fast development and bundling |

### Third-Party Integrations

| Service | Purpose |
|---------|---------|
| **Twilio** | SMS Gateway for OTP and reminders |
| **Stripe** | Payment processing for deposits and full payments |
| **Cloudinary** | Image hosting for style profile photos |
| **Google Maps API** | Location services and "Get Directions" |

### Key Decisions

| Decision | Rationale |
|----------|-----------|
| **OTP Login** | Barbershop clients prefer not to remember passwords; phone numbers are already the primary identifier. |
| **PostgreSQL** | Relational data is critical for complex scheduling logic and financial reporting. |
| **NestJS** | Provides a structured, scalable backend that handles dependency injection well for complex services like the Queue Engine. |

---

## 6. Open Questions

| # | Question | Context / Impact | Owner | Status |
|:-:|----------|-----------------|-------|--------|
| 1 | **Cancellation Window?** | How many hours before an appointment can a client cancel and still get their deposit back? | Client | ⏳ Open |
| 2 | **Commission Structure?** | Do the 3 barbers get a flat rate or a percentage? This impacts the Analytics module. | Client | ⏳ Open |
| 3 | **Walk-in Expiry?** | If a walk-in doesn't show up after the "You're Next" SMS, how long before they are auto-removed? | Product | ⏳ Open |
| 4 | **Hardware?** | Will there be a tablet at the shop front for manual walk-in check-ins? | Client | ⏳ Open |