# Security Policy

## Supported versions

Toqello is a hosted service. Only the version that is live at app.toqello.com is supported. There are no installable releases to patch.

| Version | Supported |
| --- | --- |
| Live (app.toqello.com) | Yes |
| Anything older | No |

## Reporting a vulnerability

Please report security issues privately through GitHub:
https://github.com/Toqello/toqello-app/security/advisories/new

Do not open a public issue, pull request or discussion for a security problem.

Helpful details:

1. What you found and where (URL, endpoint or file).
2. Steps to reproduce, or a proof of concept.
3. What an attacker could do with it.
4. Your name or handle if you want credit.

## What to expect

1. We confirm receipt within 3 working days.
2. We send an update at least every 7 days until the issue is resolved.
3. We aim to fix critical and high issues within 30 days.
4. We tell you when the fix is live, and credit you if you want that.

## Scope

This policy covers Toqello only. The full responsible disclosure policy is at https://app.toqello.com/legal/responsible-disclosure

In scope:

1. https://app.toqello.com (the app and its /api), also reachable at the old address my.yellowdolphins.io
2. The public signing and consent pages of app.toqello.com
3. The Customer Flows script served under /cf
4. The code in this repository

Out of scope:

1. Denial of service, load or volumetric testing
2. Social engineering, phishing or physical attacks
3. Our marketing website (toqello.com) and our clients' own websites
4. Vulnerabilities in third-party platforms we use; please report those to the vendor
5. Findings without a demonstrated impact, such as missing headers on static pages, banner disclosure or clickjacking on pages without sensitive actions
6. Automated scanner output that has not been verified

## Testing rules

1. Use only your own accounts and data.
2. Do not access, change or delete data of other users. If you reach it by accident, stop and tell us.
3. Do not degrade the service for others, and request only a few sign-in or signing codes (each one is a real email or text message).
4. Give us reasonable time to fix the issue before you disclose it publicly.

## Safe harbor

If you act in good faith and follow this policy, we will not take legal action against you and will treat your research as authorized.

## Bounty

We reward every valid report of a vulnerability we did not know about yet. The reward depends on the severity and the quality of the report, with a minimum of a EUR 50 gift voucher. Only the first report of an issue counts, and only when you followed this policy. We are grateful for every report and happy to credit you publicly.
