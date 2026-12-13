# Axex Account Intelligence Terms of Use

Effective date: 2026-12-12
Last updated: 2026-12-12
Version: 2.0

## Summary

Axex Account Intelligence is a back-end risk-analysis service. It helps the Axex Bot and the Axex verification portal judge how risky a Discord account or network looks, for example whether an account looks newly made, linked to other accounts, or part of a coordinated join wave. It is not a public service and it has no public sign-up or public API. These terms explain who may use it, what its results mean, and its limits.

These terms cover the account-intelligence service only. The Axex Bot, the verification portal, and AxexOrbit have their own terms.

## 1. Who we are

The service is operated by Demon, from India ("we", "us", "Axex"). Contact: axex.support@gmail.com. Support: [Support Discord server](https://discord.gg/Z7egNYmTYv).

## 2. What the service does

Account Intelligence receives signals about a Discord account and its context from the Axex Bot and the verification portal. It returns analysis results, which can include:

- A risk score and risk level, a recommendation, a confidence level, and the reasons behind the result.
- Signals about the account, such as its age, how complete its profile looks, and whether its username or avatar resembles patterns seen in abusive accounts.
- Network signals, such as whether an IP address looks like a VPN, proxy, hosting network, Tor exit, or shared network.
- Signals about links between accounts (possible alternate accounts), join waves, and how an account behaved during past verifications.
- Records of verification outcomes, so the analysis can be checked against real results.

The service is used by Axex itself. Servers that use Axex receive the results indirectly, through the verification level and the case information the bot and portal show to moderators.

## 3. Who may access it

Only the Axex Bot and the Axex verification portal, using secret credentials issued by us, may use the service. The service does not accept requests from the public. You must not:

- Try to access, call, probe, or scan the service, its endpoints, or its database without our written permission.
- Use, copy, or share the credentials, or try to obtain them.
- Try to extract, scrape, or collect risk results, scores, or account information from it.
- Interfere with, overload, or attempt to manipulate its analysis, for example by sending false events or outcomes.

Unauthorized access may be blocked and, where appropriate, reported.

## 4. What the results mean and how to use them

Results are estimates based on signals. They are not facts about a person, they are not an accusation, and they can be wrong. A high score can be caused by a new account, a shared or restricted network, a VPN, or an unusual but innocent pattern. A low score does not prove an account is safe.

Server owners and moderators who see results through Axex must:

- Treat risk levels as one input, not as proof of wrongdoing.
- Not use results to harass, discriminate against, or unlawfully target anyone.
- Review important cases themselves and correct mistakes.
- Keep any result or log they receive within the people who need it for moderation.

## 5. Automated decisions

Risk analysis is automated. The result can change which verification challenge a member sees, whether they are passed automatically, or whether they are sent straight to quarantine, depending on the server's settings. Where the server's flow supports review, a moderator can review a quarantined member. Members who think a result is wrong should contact the server's moderators with their case ID, or contact us.

## 6. Data and privacy

What the service collects and how long it keeps it is described in the Axex Account Intelligence Privacy Notice. That notice explains the profile, network, behavior, and account-link records the service keeps.

## 7. Availability and changes

The service can be changed, paused, or removed at any time, and its scoring rules and thresholds can change. It depends on other providers, so it can be unavailable or limited. When it is unavailable, the bot and portal may continue without its results, which can make decisions less accurate.

## 8. Intellectual property and license

The service's code, scoring methods, and data are protected by their applicable license. The Axex Account Intelligence repository is proprietary and All Rights Reserved unless we give written permission otherwise. These terms do not give you any right to copy, host, modify, reproduce, or redistribute the service, its scoring logic, or its data.

## 9. No guarantee and limitation of liability

The service is provided "as is" and "as available". To the fullest extent allowed by law, we do not promise that it will detect every alternate account, bot, raid, proxy, or other abuse, that its results will be correct, or that it will be available without interruption. To the extent allowed by law, we are not responsible for indirect, special, incidental, or consequential loss arising from a risk result, a missed detection, a mistaken flag, or an outage. Nothing here removes rights that cannot legally be removed.

## 10. Governing law and disputes

These terms are governed by the laws of India, except where mandatory law requires otherwise. Please contact us first at axex.support@gmail.com so we can try to resolve a complaint in good faith. If that does not work, the courts of competent jurisdiction in India will handle it.

## 11. Changes to these terms

We may update these terms when the service or the law changes. The current version always shows its effective date and version.

## 12. Contact

Questions: axex.support@gmail.com

Support: [Support Discord server](https://discord.gg/Z7egNYmTYv)

Operator: Demon, India

## Changelog

- 2026-12-12 (v2.0): New separate terms of use for the Account Intelligence service.
