# MultiBank QA Automation Framework

## Tech Stack
* **Framework:** Playwright
* **Language:** TypeScript
* **Design Pattern:** Data-driven assertions and modular file structure (`navigation.spec.ts`, `trading.spec.ts`, `edge-cases.spec.ts`, `content.spec.ts`)

## Tech Stack
* **Framework:** Playwright
* **Language:** TypeScript
* **Design Pattern:** Data-driven assertions and modular file structure (`navigation.spec.ts`, `content.spec.ts`, `trading.spec.ts`, `edge-cases.spec.ts`)


## Setup & Execution
1. Install dependencies: `npm install`
2. Run tests headlessly: `npx playwright test`
3. View HTML Report: `npx playwright show-report`

## Framework Decisions & Assumptions
* **Bypassing Login:** The requirements specified scenarios were completable without login. As the direct URL forces a login redirect, the `beforeEach` hook is engineered to click the main logo to access the public-facing platform, simulating a guest user.
* **Timeout Handling:** Due to heavy frontend load times and external assets, timeouts were increased and `domcontentloaded` was utilized to prevent flaky test execution on standard networks.
* **Trading Functionality:** "Trading Functionality" for unauthenticated users was interpreted as the public Spot Market asset lists (prices, 24h changes, categories) on the Explore page, rather than order execution which requires an authenticated session.

---

## Task 2: QA Strategy & Thinking

**1. Where do you start?**
-It starts when the requirements are clear. Prioritize getting any available BRD (Business Requirements Document), FRD (Functional Requirements Document), and SRS (Software Requirements Specification) related to the mobile trading app is basis to get information and background for outlining project goals, features, and technical specifications and mapping the critical paths needed for testing as this factors may impact revenue and reputation of the company.  In parallel with the activity of reviewing the requirements, working on getting the access to the test environment is key for the tester to start exploring the application and report early signs of potential defects and issues.

**2. How would you approach testing this app?**
-Given the time frame of two weeks from the public release, the most efficient test plan for test case creation and test execution is identifying the most critical tasks and high-priority workflows such as the user being able to login to the account, view trading options and perform successful transactions. The first version of the application serves also as the baseline for continuous release and updates to the application. More Importantly, this release dictates the public's first impression of both the application and  protecting the company’s reputation. 

**3. What does QA look like inside a sprint, from ticket creation through to regression?**
-As a QA, we focus on making things as easy as possible to test such as reviewing requirements or user stories for testability and flagging and clarifying any ambiguous acceptance criteria developers proceed with coding the wrong requirement. It is a continuous gatekeeping responsibility in all phases of the sprint that parallels development activities with test case creation and conducting exploratory testing as soon as possible. Testing does not end after the application release is signoff, it is a process improvement plan to review defect trends and identify coverage gaps ensuring quality is always served.

**4. What does your ideal regression suite look like?**
Defining high-risk core features requiring regression testing and that are most likely to be affected by changes in future release and updates of the application.

**5. What would keep you up at night about this app specifically and releasing to the public?**
Given this is a mobile trading application, Critical paths like transaction confirmation, registration, or data sync breaking under real-world conditions as this will make or break the reputation especially of a fintech startup company.