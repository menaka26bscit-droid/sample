# EDUVIA — Student Benefits Assistance Platform

> Eduvia is a responsive web application for discovering student support programs and organizing
> eligibility, applications, documents, and progress. This README reflects the checked-in
> implementation. It is a React/Vite website, not a Flutter or Android application.

## Contents

1. [Project Title](#1-project-title)
2. [App Name and APK File Name](#2-app-name-and-apk-file-name)
3. [Tagline](#3-tagline)
4. [Project Overview](#4-project-overview)
5. [Problem Statement](#5-problem-statement)
6. [Proposed Solution](#6-proposed-solution)
7. [Objectives](#7-objectives)
8. [Key Features](#8-key-features)
9. [Target End Users](#9-target-end-users)
10. [User Roles and Use Cases](#10-user-roles-and-use-cases)
11. [UI Layouts](#11-ui-layouts)
12. [Technical Architecture](#12-technical-architecture)
13. [Technical Flow](#13-technical-flow)
14. [Technologies Used](#14-technologies-used)
15. [Project Folder Structure](#15-project-folder-structure)
16. [Installation and Setup Instructions](#16-installation-and-setup-instructions)
17. [How to Run the Application](#17-how-to-run-the-application)
18. [APK Build and Installation Instructions](#18-apk-build-and-installation-instructions)
19. [Testing and Validation](#19-testing-and-validation)
20. [Future Enhancements](#20-future-enhancements)
21. [Project Benefits](#21-project-benefits)
22. [Conclusion](#22-conclusion)

## 1. Project Title

**EDUVIA — Student Benefits Assistance Platform**

## 2. App Name and APK File Name

| Item | Repository status |
|---|---|
| App name | Eduvia |
| Package name | `eduvia` (from `package.json`) |
| APK file name | None; this repository has no Android project or APK |
| Build artifact | `npm run build` produces a web bundle in `dist/` |

The current application is a browser-based React/Vite project. An APK filename cannot be
accurately specified until an Android wrapper or native Android project is added.

## 3. Tagline

> **Unlock Every Student Benefit You’ve Earned**

This tagline appears on the implemented welcome splash screen.

## 4. Project Overview

Eduvia is a student support web application for browsing a bundled catalog of scholarships,
financial assistance, and educational support programs. Students can maintain an academic profile,
review rule-based eligibility matches, bookmark benefits and guides, prepare application packets,
track documents and activities, and review in-app reminders.

The interface is implemented as a responsive React single-page application. Supabase provides
email/password authentication, per-student data persistence, and private document storage when
configured. Benefit entries, application guidance, and FAQs are defined in source files rather
than loaded from a verified external program directory.

**Important scope:** the project brief also mentioned citizens comparing service costs. That
description does not match the checked-in EDUVIA application. No general service-cost calculator
or price-comparison feature is implemented, so this README documents EDUVIA’s actual student
benefits functionality instead.

## 5. Problem Statement

Students may need to search across different kinds of support programs, understand their
requirements, prepare documents, and keep track of deadlines and application progress. Eduvia’s
implemented interface brings these tasks together in one student-oriented workspace. The
repository does not include user-research evidence or integrations that verify program details
with institutions.

## 6. Proposed Solution

Eduvia combines a profile-based benefits catalog with a rules-based eligibility matcher, program
details and document checklists, a student document vault, saved guides, an application packet
tracker, activity history, and in-app notifications.

The application packet workflow records drafts and submitted states inside the student’s Eduvia
record. It does **not** transmit an application to a university, benefit provider, or external
review system.

## 7. Objectives

The objectives supported by the current implementation are to:

- Present student assistance programs in searchable categories.
- Compare profile attributes with the eligibility rules stored for each catalog entry.
- Help students organize saved programs, guides, application notes, and required documents.
- Persist an authenticated student’s profile and progress across sessions through Supabase.
- Provide responsive navigation and accessible interactive controls for desktop and mobile
  browsers.

These features are organization and planning aids; the eligibility result is not an official
provider decision.

## 8. Key Features

The following features are present in the source code:

- **Student accounts:** email/password sign-up and sign-in through Supabase Auth; registration
  captures student, institution, academic-year, enrollment, major, and housing details.
- **Eligibility profile:** editable GPA, enrollment, housing, income tier, first-generation,
  Pell-eligible, international-student, and accessibility-support attributes.
- **Rules-based matching:** computes a match score and lists met/unmet criteria for each benefit.
  “Eligible” and “likely” are application-generated estimates, not official determinations.
- **Benefit discovery:** keyword search, category and program-pillar filters, eligible-only
  filtering, and sorting by match, estimated value, or deadline.
- **Program details:** descriptions, estimated values, deadlines, processing estimates, eligibility
  criteria, application steps, and required-document guidance.
- **Saved items:** bookmark benefits and guides for a personal shortlist. These are included in
  the student data record.
- **Application packet tracker:** create or update drafts, record a submitted status, checklist
  completion, a note, and a reference code; review or remove packets in the progress view.
  Submission is only recorded in Eduvia and is not sent to a provider.
- **Document checklist and vault:** mark requirements ready, filter and search the checklist, and
  upload, open, replace, or remove private PDF, PNG, and JPEG files (maximum 10 MB) when Supabase
  Storage is configured.
- **In-app notifications:** display activity updates, newly introduced catalog entries, and
  reminders for catalog deadlines within 14 days; notification read state is stored with student
  data. These are not push notifications.
- **Activities and learning:** activity timeline, upcoming deadlines, and an eight-question
  student-benefits quiz with feedback and persisted score summaries.
- **Progress overview:** document readiness, learning milestones, application counts, and values
  derived from the local application statuses.
- **Guides and FAQs:** bundled playbooks, application steps, document descriptions, FAQs, and a
  campus-advisor question form. The form only displays a local confirmation; it does not send or
  persist a message.
- **Responsive interface:** desktop navigation, mobile bottom navigation, light/dark themes, and
  a welcome splash screen.

Program catalog data and deadlines are defined in [`src/data/benefits.ts`](./src/data/benefits.ts).
They are not synchronized with provider systems and should be verified with official sources.

## 9. Target End Users

The implemented product is for **students** exploring scholarships, financial assistance, and
educational support. Registration and matching support undergraduate and graduate academic
profiles.

Citizens, general customers, and people comparing service costs are not the target audience of
this codebase; those use cases would require a different product scope.

## 10. User Roles and Use Cases

Only a student account role is implemented. The repository contains no provider, reviewer, or
administrator portal.

| Role | Implemented use cases |
|---|---|
| Student | Register/sign in; update an academic profile; discover and match programs; save benefits and guides; prepare and track application packets; manage documents; review activities, notifications, and learning progress |

Application statuses such as “under review” and “approved” are represented in the UI data model,
but the application has no provider-side integration to receive status changes. The current packet
workflow creates and updates drafts or locally recorded submissions.

## 11. UI Layouts

The screens and views below are implemented in `src/components/` and selected by the main
application component:

| Layout | Implemented content |
|---|---|
| Welcome splash and sign-in | Eduvia welcome screen, theme control, Supabase sign-in ([`SplashScreen.tsx`](./src/components/SplashScreen.tsx), [`LoginView.tsx`](./src/components/LoginView.tsx)) |
| Student registration/account | Account credentials and student/institution details ([`RegistrationView.tsx`](./src/components/RegistrationView.tsx)) |
| Home dashboard | Student summary, matched benefits, important updates, and quick navigation ([`HomeView.tsx`](./src/components/HomeView.tsx)) |
| Benefit discovery | Searchable benefit cards, filters, sorting, categories, and pillars ([`DiscoverView.tsx`](./src/components/DiscoverView.tsx)) |
| Eligibility matcher | Student-profile controls, criteria results, and estimated matches ([`EligibilityView.tsx`](./src/components/EligibilityView.tsx)) |
| Benefit details/application drawer | Program details, eligibility explanation, document list, and packet form ([`BenefitDrawer.tsx`](./src/components/BenefitDrawer.tsx)) |
| Documents | Required-document checklist, readiness filters, uploads, and private file actions ([`DocumentsView.tsx`](./src/components/DocumentsView.tsx)) |
| Activities | Activity timeline, deadlines, and benefits-awareness quiz ([`ActivitiesView.tsx`](./src/components/ActivitiesView.tsx)) |
| Progress | Learning milestones, document readiness, and application packet tracking ([`ProgressView.tsx`](./src/components/ProgressView.tsx)) |
| Saved items | Bookmarked benefits and guides ([`SavedView.tsx`](./src/components/SavedView.tsx)) |
| Guides | Playbooks, step-by-step application guidance, FAQs, and advisor-contact form ([`GuidesView.tsx`](./src/components/GuidesView.tsx)) |

**Screenshots:** no screenshot files are included in the repository. The logo is rendered as inline
SVG and icons use `lucide-react`; there is no checked-in screenshot or image asset to embed.

## 12. Technical Architecture

```mermaid
flowchart TD
    subgraph FRONTEND["EDUVIA frontend"]
        UI["React UI<br/>src/components"]
        APP["App state and tab navigation<br/>src/App.tsx"]
        LOGIC["TypeScript utilities, types, and hooks<br/>src/utils · src/types · src/hooks"]
        CATALOG["Static benefits, guides, and FAQs<br/>src/data/benefits.ts"]
        LOCAL["Browser localStorage<br/>theme and sign-in cooldown"]
        CLIENT["Supabase JS client<br/>src/lib/supabase.ts"]

        UI -->|"user actions and callbacks"| APP
        APP -->|"view state and props"| UI
        APP -->|"eligibility, notifications, validation"| LOGIC
        LOGIC -->|"calculated results"| APP
        APP -->|"catalog lookups"| CATALOG
        APP -->|"theme and login guard only"| LOCAL
        APP --> CLIENT
    end

    subgraph BACKEND["Supabase backend"]
        AUTH["Supabase Auth<br/>email and password"]
        RLS["Row Level Security policies<br/>auth.uid() = user_id<br/>storage folder = auth.uid()"]
        DATA["student_data table<br/>one JSONB student record per user"]
        STORAGE["Private student-documents bucket<br/>PDF, PNG, JPEG · 10 MB maximum"]
    end

    CLIENT -->|"sign-up and sign-in"| AUTH
    AUTH -->|"session and user identity"| CLIENT
    CLIENT -->|"select and upsert student_data"| DATA
    DATA -->|"student JSONB record"| CLIENT
    CLIENT -->|"upload, remove, signed URL request"| STORAGE
    STORAGE -->|"private file / short-lived signed URL"| CLIENT
    AUTH -->|"authenticated user identity"| RLS
    RLS -.->|"restricts row access"| DATA
    RLS -.->|"restricts user storage folder"| STORAGE

    classDef ui fill:#eff6ff,stroke:#2563eb,color:#172554,stroke-width:1.5px
    classDef logic fill:#ecfdf5,stroke:#059669,color:#064e3b,stroke-width:1.5px
    classDef backend fill:#f5f3ff,stroke:#7c3aed,color:#2e1065,stroke-width:1.5px
    classDef secure fill:#fff7ed,stroke:#ea580c,color:#431407,stroke-width:1.5px
    classDef policy fill:#fef3c7,stroke:#d97706,color:#451a03,stroke-width:1.5px
    class UI,APP,LOCAL ui
    class LOGIC,CATALOG logic
    class CLIENT,AUTH,DATA backend
    class STORAGE secure
    class RLS policy
    linkStyle default stroke:#64748b,stroke-width:1.5px
```

The student JSONB record includes profile, saved IDs, applications, document metadata, activities,
quiz progress, and notification state. RLS is enforced by the policies in
[`supabase/schema.sql`](./supabase/schema.sql); uploaded file contents remain in the separate
private Storage bucket.

## 13. Technical Flow

```mermaid
flowchart TD
    START["Student opens EDUVIA"]

    subgraph ACCESS["1. Registration, sign-in, and profile loading"]
        REGISTER["Register with email, password,<br/>and student details"]
        LOGIN["Sign in with email and password"]
        AUTH["Supabase Auth"]
        SESSION{"Authenticated session available?"}
        CONFIRM["If confirmation is required,<br/>confirm email and return to sign-in"]
        LOAD["Load student_data by user ID"]
        ROW{"Student record exists?"}
        VALIDATE["Validate saved student record"]
        VALID{"Record shape is valid?"}
        DEFAULTS["Initialize default student data<br/>and registration metadata when available"]
        APPSTATE["Hydrate EDUVIA app state"]
        LOAD_ERROR["Show load error with retry or sign-out"]

        START --> REGISTER
        START --> LOGIN
        REGISTER -->|"signUp + account metadata"| AUTH
        LOGIN -->|"signInWithPassword"| AUTH
        AUTH --> SESSION
        SESSION -->|"No: confirmation pending"| CONFIRM
        CONFIRM -.->|"after confirmation"| LOGIN
        SESSION -->|"Yes"| LOAD
        LOAD --> ROW
        ROW -->|"No"| DEFAULTS
        ROW -->|"Yes"| VALIDATE
        VALIDATE --> VALID
        VALID -->|"Yes"| APPSTATE
        VALID -->|"No"| LOAD_ERROR
        DEFAULTS --> APPSTATE
    end

    subgraph BENEFITS["2. Profile matching and benefit planning"]
        PROFILE["Create or update student profile"]
        MATCH["Evaluate bundled benefit rules<br/>calculate score and met/unmet criteria"]
        DISCOVER["Discover benefits<br/>search, filter, and sort"]
        DETAILS["Review benefit details<br/>value, deadline, steps, requirements"]
        SAVED["Save or remove benefits and guides"]
        PACKET["Create or update application packet<br/>draft or locally recorded submission"]
        TRACK["Review packet in progress tracker"]

        APPSTATE --> PROFILE
        PROFILE --> MATCH
        MATCH --> DISCOVER
        DISCOVER --> DETAILS
        DETAILS --> SAVED
        SAVED --> APPSTATE
        DETAILS --> PACKET
        PACKET --> TRACK
        TRACK --> APPSTATE
    end

    subgraph DOCUMENTS["3. Document checklist and secure upload sub-flow"]
        CHECKLIST["Review checklist or mark a document ready"]
        ATTACH["Optionally attach a file"]
        FILE_OK{"PDF, PNG, or JPEG;<br/>non-empty and within 10 MB?"}
        REJECT["Show file validation error"]
        UPLOAD["Upload to private Storage<br/>user ID / generated file ID"]
        DOC_META["Save document metadata and activity"]

        DETAILS --> CHECKLIST
        CHECKLIST --> APPSTATE
        CHECKLIST --> ATTACH
        ATTACH --> FILE_OK
        FILE_OK -->|"No"| REJECT
        REJECT -.-> ATTACH
        FILE_OK -->|"Yes"| UPLOAD
        UPLOAD --> DOC_META
        DOC_META -->|"save record"| PERSIST
        DOC_META --> APPSTATE
    end

    subgraph LEARNING["4. Activities, learning, notifications, and views"]
        QUIZ["Complete 8-question benefits quiz"]
        RESULT["Record quiz score and activity"]
        NOTIFICATIONS["Generate in-app updates<br/>activity, new catalog IDs,<br/>deadlines within 14 days"]
        READ["Mark notifications as read"]
        DASHBOARD["Refresh dashboard and progress views<br/>profile, matches, documents, packets, quiz"]

        APPSTATE --> QUIZ
        QUIZ --> RESULT
        RESULT --> APPSTATE
        APPSTATE --> NOTIFICATIONS
        NOTIFICATIONS --> DASHBOARD
        NOTIFICATIONS --> READ
        READ --> APPSTATE
        APPSTATE --> DASHBOARD
    end

    subgraph PERSISTENCE["5. Student data persistence"]
        SAVE_QUEUE["Queue student data save<br/>350 ms debounce"]
        PERSIST["Supabase upsert under RLS"]
        TABLE["student_data<br/>JSONB row scoped to authenticated user"]

        APPSTATE -->|"profile, saves, packets, activities, quiz, read state change"| SAVE_QUEUE
        SAVE_QUEUE --> PERSIST
        PERSIST --> TABLE
        TABLE -.->|"loaded on a later session"| LOAD
    end

    classDef action fill:#eff6ff,stroke:#2563eb,color:#172554,stroke-width:1.5px
    classDef state fill:#ecfdf5,stroke:#059669,color:#064e3b,stroke-width:1.5px
    classDef backend fill:#f5f3ff,stroke:#7c3aed,color:#2e1065,stroke-width:1.5px
    classDef secure fill:#fff7ed,stroke:#ea580c,color:#431407,stroke-width:1.5px
    classDef decision fill:#fef3c7,stroke:#d97706,color:#451a03,stroke-width:1.5px
    classDef error fill:#fef2f2,stroke:#dc2626,color:#450a0a,stroke-width:1.5px
    class START,REGISTER,LOGIN,PROFILE,MATCH,DISCOVER,DETAILS,SAVED,PACKET,TRACK,CHECKLIST,ATTACH,QUIZ,RESULT,NOTIFICATIONS,READ,DASHBOARD action
    class APPSTATE,SAVE_QUEUE state
    class AUTH,LOAD,VALIDATE,PERSIST,TABLE backend
    class UPLOAD,DOC_META secure
    class SESSION,ROW,VALID,FILE_OK decision
    class CONFIRM,LOAD_ERROR,REJECT error
    linkStyle default stroke:#64748b,stroke-width:1.5px
```

Application packets are saved in EDUVIA’s student record; no provider submission or external
application-status feed is implemented. Notification generation is in-app only, and the document
upload branch uses the owner-scoped policies described in
[`supabase/schema.sql`](./supabase/schema.sql).

## 14. Technologies Used

Versions below are the declared ranges in `package.json`; `package-lock.json` records resolved
install versions.

| Purpose | Technology |
|---|---|
| UI | React `^19.1.0`, React DOM `^19.1.0` |
| Language | TypeScript `^5.8.3` |
| Bundler and development server | Vite `^6.3.5`, `@vitejs/plugin-react` `^4.4.1` |
| Styling | Tailwind CSS `^4.1.4`, `@tailwindcss/vite` `^4.1.4` |
| Backend client | `@supabase/supabase-js` `^2.121.0` |
| Icons | `lucide-react` `^0.511.0` |
| Unit tests | Vitest `^3.1.3` |

The project also declares React and React DOM type packages. No Flutter, Dart, Android Gradle
project, or native application framework is declared.

## 15. Project Folder Structure

Tracked project files relevant to EDUVIA:

```text
.
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── supabase/
│   └── schema.sql
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── index.css
    ├── vite-env.d.ts
    ├── components/
    │   ├── ActivitiesView.tsx
    │   ├── ApplicationsView.tsx
    │   ├── BenefitCard.tsx
    │   ├── BenefitDrawer.tsx
    │   ├── BenefitsLearningActivity.tsx
    │   ├── CategoryIcon.tsx
    │   ├── DiscoverView.tsx
    │   ├── DocumentsView.tsx
    │   ├── EduviaLogo.tsx
    │   ├── EligibilityView.tsx
    │   ├── GuidesView.tsx
    │   ├── Header.tsx
    │   ├── HomeView.tsx
    │   ├── LoginView.tsx
    │   ├── MobileNav.tsx
    │   ├── NotificationCenter.tsx
    │   ├── ProgressView.tsx
    │   ├── RegistrationView.tsx
    │   ├── SavedView.tsx
    │   ├── SplashScreen.tsx
    │   └── StudentBenefitsSection.tsx
    ├── data/
    │   └── benefits.ts
    ├── hooks/
    │   └── useLocalStorage.ts
    ├── lib/
    │   ├── studentData.test.ts
    │   ├── studentData.ts
    │   └── supabase.ts
    ├── types/
    │   ├── benefits.ts
    │   └── studentData.ts
    └── utils/
        ├── auth.test.ts
        ├── auth.ts
        ├── documents.test.ts
        ├── documents.ts
        ├── eligibility.test.ts
        ├── eligibility.ts
        ├── notifications.test.ts
        ├── notifications.ts
        ├── registration.test.ts
        └── registration.ts
```

`dist/` is generated by the production build and is not the application source.

## 16. Installation and Setup Instructions

### Requirements

- Node.js and npm.
- A Supabase project for account sign-in, student data, and document uploads.

### Install the project

From the directory where you want the repository:

```powershell
git clone https://github.com/menaka26bscit-droid/sample.git
Set-Location sample
npm.cmd ci
Copy-Item .env.example .env.local
```

Open `.env.local` and replace the placeholders with the Supabase project URL and publishable
(anon) key:

```dotenv
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-project-publishable-key
```

Do not place a Supabase service-role key in frontend environment variables.

### Configure Supabase

1. In the Supabase SQL Editor, run [`supabase/schema.sql`](./supabase/schema.sql). It creates
   `public.student_data`, enables row-level security with per-user policies, and creates the
   private `student-documents` bucket with a 10 MB limit and PDF/PNG/JPEG MIME restrictions.
2. Enable email authentication in Supabase Auth and set the local app URL in the Auth site and
   redirect URL settings.
3. Restart the development server after changing `.env.local`.

Without the Supabase variables and a configured Supabase project, Eduvia displays a setup
warning and sign-in/account-backed features cannot be used. The checked-in `.env.example` contains
placeholders, not working credentials.

## 17. How to Run the Application

Start the Vite development server from the repository root:

```powershell
npm.cmd run dev
```

Open the local URL printed by Vite. Sign in with a Supabase Auth account or create one through the
registration screen.

Create and preview the production web bundle:

```powershell
npm.cmd run build
npm.cmd run preview
```

The `npm.cmd` form works in PowerShell environments where script execution policy blocks the
`npm.ps1` shim. In other shells, the equivalent commands are `npm run dev`, `npm run build`, and
`npm run preview`.

## 18. APK Build and Installation Instructions

**Not supported by this repository.** EDUVIA is implemented as a React/Vite web app. No Flutter
source, Android project, Capacitor configuration, APK build script, signing configuration, or APK
artifact is present.

`npm.cmd run build` creates a website bundle in `dist/`; it does not create an APK. Do not use
`flutter build apk` for this codebase. Native packaging would require a separately selected and
configured Android wrapper, which is outside the current implementation.

## 19. Testing and Validation

The repository has six Vitest test files covering registration validation, sign-in guard rules,
document file validation, eligibility matching, notification generation, and student-data
creation/validation.

Validation run for this README:

| Command | Result |
|---|---|
| `npm.cmd test` | Passed: 6 test files, 17 tests |
| `npm.cmd run build` | Passed: TypeScript project build and Vite production bundle |

These checks do not exercise a live Supabase project, provider application submission, or
end-to-end browser flows.

## 20. Future Enhancements

- Connect the bundled program catalog to maintained, verifiable institution/provider data and
  expose source and last-updated dates.
- Integrate real provider submission and status updates instead of keeping packet states inside
  the student’s Eduvia record.
- Connect the advisor question form to an approved contact or ticketing service.
- Add end-to-end tests for sign-in, profile persistence, mobile navigation, and document flows.
- Add accessibility and cross-browser validation for key screens.
- If a native app is required, select and configure an Android packaging solution, release signing,
  and an APK distribution process.

## 21. Project Benefits

The implemented workflows give students one place to explore support programs, estimate profile
matches, organize required documents, and track their own planning activity. These are
organizational benefits; Eduvia does not guarantee eligibility, verify catalog entries with
providers, or submit applications externally.

## 22. Conclusion

Eduvia is a responsive React/TypeScript student-benefits application backed by optional Supabase
services. Its current features include a static program catalog, profile-based eligibility
estimates, saved information, document preparation and private uploads, locally tracked
application packets, activity and learning progress, and in-app notifications.

The project builds and its current unit tests pass. It is a web app rather than a Flutter/Android
app, so an APK cannot be built from the repository as it stands. Program information and
application workflows should be connected to authoritative providers before being treated as
official or externally submitted.
