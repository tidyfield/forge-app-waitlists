# I1 waitlist pages (not launched)

Three email-only waitlist pages for Forge apps that replace stranded Atlassian apps. They share one stylesheet (`shared/site.css`), self-hosted fonts and one small form script (`shared/join.js`).

- `user-macros/`: Confluence Data Center user macros on Cloud, with migration repair.
- `google-chat/`: Jira notifications for Google Chat (replaces an abandoned Connect app).
- `zoom-chat/`: Jira and Confluence notifications for Zoom Team Chat (replaces abandoned Connect apps).

## How signups work

Each form posts straight to its own Kit form (`https://app.kit.com/forms/<ID>/subscriptions`, field `email_address`). Kit stores the address, sends the confirmation email (double opt-in) and puts an unsubscribe link in every email. Nothing is stored in this repository, and the pages set no cookies.

While a form's action still contains `KIT_FORM_ID_...`, the page is a preview: the script stops the submit and says nothing was sent.

## Before launch (approval 11)

1. Replace `KIT_FORM_ID_USER_MACROS`, `KIT_FORM_ID_GOOGLE_CHAT` and `KIT_FORM_ID_ZOOM_CHAT` with the form IDs from the shared Kit account. The IDs are public, not secrets.
2. Studio name (Tidyfield) and contact address are in place (approval 10, approved 2026-12-02).
3. Push this folder to `https://github.com/tidyfield/forge-app-waitlists` (remote `origin`, branch `main`) once HQ says the repo exists, and turn on Pages (branch `main`, folder `/`). The pages will be at `https://tidyfield.github.io/forge-app-waitlists/`. Commit author: `Tidyfield <tidyfield.apps@gmail.com>`.
4. Sign up once with a test address the user gives, confirm it, and unsubscribe, to check the whole path.

## Counting signups

Count confirmed subscribers per Kit form: User macros waitlist 10278206, Google Chat notifications waitlist 10278210, Zoom Team Chat notifications waitlist 10278212. Kit tags need a paid plan or a Rule, so they are not used. Record each reading in the ledger with `metric` and `exp evidence`, naming "Kit dashboard, form <ID>, <date>" as the source. Leave out the test addresses `tidyfield.apps+i1-*-test@gmail.com`.
