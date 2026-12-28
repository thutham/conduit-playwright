# Test Plan: Conduit

## 1. Overview

Conduit is a blogging platform (RealWorld spec). Users can sign up, write articles, comment, favorite articles and follow other authors.

- UI: https://conduit.bondaracademy.com
- API: https://conduit-api.bondaracademy.com/api

This plan covers automated end-to-end and API tests written with Playwright + TypeScript.

## 2. Scope

### In scope

| Area           | Features                                                |
| -------------- | ------------------------------------------------------- |
| Auth           | Sign in, sign up validation, sign out, protected pages  |
| Articles       | Create, read, edit, delete, validation                  |
| Comments       | Add, delete                                             |
| Social         | Favorite / unfavorite article, follow / unfollow author |
| Feed & Tags    | Global feed, filter by tag, pagination                  |
| Error handling | API errors and empty states (mocked)                    |

### Out of scope

- Performance and load testing
- Mobile layouts and cross-device testing
- Visual (pixel) comparison
- Email flows (the app sends no email)
- Security testing beyond basic auth checks

## 3. Approach

- **API tests** for business rules and data (status codes, response body, validation). They are fast and stable.
- **UI tests** only for what a user must see or do on screen (forms, navigation, rendered content).
- **API for test data:** articles needed by a UI test are created through the API before the test and deleted after it (fixture teardown). UI is never used just to prepare data.
- **Login once:** authentication is done through the API and saved with `storageState`, so most UI tests start already signed in.
- **Unique data:** every created article has a unique title (timestamp or random), so tests do not collide with each other or with other users of the shared app.
- **Mocking:** hard-to-reproduce states (server error, empty list) are tested with `page.route`.
- **Page Object Model** for UI, a small API client for API calls, fixtures to inject both.
- **CI:** GitHub Actions runs type check and all tests on every pull request. Credentials come from GitHub Secrets.

## 4. Test environment & data

- Browser: Chromium (Firefox planned in CD-110)
- One dedicated test account, credentials in `.env` locally and in GitHub Secrets on CI
- Test data created by the tests themselves and cleaned up afterwards

## 5. Test cases

| ID    | Feature  | Title                                                            | Priority | Layer     | Ticket |
| ----- | -------- | ---------------------------------------------------------------- | -------- | --------- | ------ |
| TC-01 | Auth     | Sign in with valid credentials shows username in navbar          | High     | UI        | CD-101 |
| TC-02 | Auth     | Sign in with wrong password shows "email or password is invalid" | High     | UI        | CD-101 |
| TC-03 | Auth     | Sign in with empty email is not allowed                          | Medium   | UI        | CD-101 |
| TC-04 | Auth     | POST /users/login returns a token for valid credentials          | High     | API       | CD-102 |
| TC-05 | Auth     | POST /users/login returns 403 for wrong password                 | High     | API       | CD-102 |
| TC-06 | Auth     | Signed-in user can sign out and navbar shows Sign in             | Medium   | UI        | CD-102 |
| TC-07 | Articles | Create article via API returns 201 and the same data             | High     | API       | CD-103 |
| TC-08 | Articles | Create article without title returns 422                         | Medium   | API       | CD-103 |
| TC-09 | Articles | Get, update and delete an article via API                        | High     | API       | CD-103 |
| TC-10 | Articles | Delete article without token returns 401                         | High     | API       | CD-103 |
| TC-11 | Articles | Create article from the editor page shows the article page       | High     | UI        | CD-104 |
| TC-12 | Articles | Edit article from UI updates title and body                      | High     | UI        | CD-105 |
| TC-13 | Articles | Delete article from UI removes it from the user's profile        | High     | UI        | CD-105 |
| TC-14 | Comments | Add a comment shows it under the article                         | Medium   | UI        | CD-106 |
| TC-15 | Comments | Delete own comment removes it                                    | Medium   | UI        | CD-106 |
| TC-16 | Social   | Favorite an article increases the count by 1 (UI + API check)    | Medium   | UI+API    | CD-107 |
| TC-17 | Social   | Follow an author changes button to "Unfollow"                    | Low      | UI        | CD-107 |
| TC-18 | Feed     | Filter by tag shows only articles with that tag                  | Medium   | UI        | CD-107 |
| TC-19 | Errors   | Articles API returns 500 → page shows no crash / error state     | Medium   | UI (mock) | CD-108 |
| TC-20 | Errors   | Empty article list shows "No articles are here... yet."          | Low      | UI (mock) | CD-108 |
| TC-21 | Data     | Articles created with random data via a factory                  | Low      | API       | CD-109 |

## 6. Entry and exit criteria

- **Entry:** app and API reachable, test account works.
- **Exit (per PR):** type check passes, all tests pass on CI, no test is skipped without a ticket/bug link.

## 7. Risks

| Risk                                                    | Impact                                               | Mitigation                                                       |
| ------------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------------------- |
| Shared public app: other users add, edit or delete data | Flaky tests that depend on "first article" or counts | Each test creates and finds its own data by unique title         |
| Test account blocked or password changed                | All tests fail                                       | Credentials in one place (`.env` / Secrets), easy to replace     |
| Slow demo server                                        | Timeouts on CI                                       | Web-first assertions, no fixed waits, trace on failure           |
| Leftover data when a test fails midway                  | Account fills with junk articles                     | Cleanup in fixture teardown, which runs even on failure          |
| App/API changes without notice                          | Broken selectors                                     | Role- and label-based locators, POM keeps selectors in one place |
