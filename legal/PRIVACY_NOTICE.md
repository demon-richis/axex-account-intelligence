# Axex Account Intelligence Privacy Notice

Effective date: 2026-12-12
Last updated: 2026-12-12
Version: 2.0

## Summary

Axex Account Intelligence is a back-end service that analyzes Discord accounts and networks to help Discord servers using Axex spot bots, alternate accounts, and raids. Because it builds risk records about accounts, this notice explains in detail what it keeps, where the data comes from, how risk is worked out, how long records are kept, and how you can ask about or challenge them. You do not use this service directly, and you cannot sign up for it; it runs in the background when you join or verify in a server that uses Axex. We do not sell personal information and we do not use it for advertising.

This notice covers the account-intelligence service only. The Axex Bot, the verification portal, and AxexOrbit have their own privacy documents, listed in the Axex Legal Documents overview.

## 1. Who we are and our role

The service is operated by Demon, from India ("we", "us", "Axex"). Contact: axex.support@gmail.com. A server owner decides to use Axex in their server; we run the analysis service that supports it, and we also use the data for our own security and abuse prevention.

## 2. What the service keeps

The service stores records in a PostgreSQL database. The main records are:

| Record | What it can contain | Why |
| --- | --- | --- |
| Account profile | Discord user ID, username, avatar hash, account creation date, the IP address last seen for the account, risk score, risk level, confidence, sub-scores (profile, username, behavior, network), a flag and its reason if the account is flagged, counts of total and failed verifications, the servers where the account was seen, and first and last seen times | Keep a profile of an account so its risk can be assessed consistently |
| Network (IP) records | IP address, whether it looks like a VPN, proxy, Tor, datacenter, or shared network, country, region, network (ASN), provider, a risk score, the user IDs seen with it, whether it is flagged, and last seen time | Network risk assessment and linking accounts that share a network |
| Possible alternate accounts | Pairs of user IDs, a confidence value, and the reasons the accounts look linked | Detect people running multiple accounts to abuse a server |
| Behavior events | User ID, server ID, a type of verification event (for example started, passed, failed), the time taken to click, and a small metadata field | Judge how an account behaves during verification |
| Join patterns | Server ID, user ID, join time, account age at join, risk score at join, and whether it was part of a raid | Detect coordinated joins |
| Risk history | Old and new score and the reason for a change | Understand and audit score changes |
| Flagged accounts | User ID, reason, who flagged it, severity, and whether the flag is active | Track accounts known to be abusive |
| Outcomes | User ID, server ID, and whether a decision was confirmed good, confirmed bad, a false positive, or a false negative, and who decided | Check the accuracy of the scoring |
| Server baselines | Summary counts for a server, such as joins, new-account joins, raids, verification successes and failures, and average account age | Tell normal server activity from unusual activity |
| Reference lists | Username patterns used by the scoring, and lists of network ranges (CIDR blocks) known for VPN, proxy, Tor, datacenter, or abuse use | Scoring and network classification |

If the database is not available, the service can keep a limited amount of this data in memory so that it can keep working.

## 3. Where the data comes from

- From the Axex Bot: the Discord user ID, username, avatar, account creation time, server ID, simple profile signals (whether the account has an avatar decoration, a banner, a bio, or Nitro), and join context. When available, an IP address.
- From the Axex verification portal: verification step events, timing, honeypot and challenge results, and the IP address seen on the portal.
- From Discord's public API, to fill in public account details.
- From an IP lookup provider (by default ipwho.is, and it can be configured), which receives an IP address and returns location and network details, and from the network-range lists above.
- From moderator and system decisions, which are recorded as outcomes.

## 4. How risk is worked out

The service combines several signals into a risk score and level. These include how new the account is, how complete its profile looks, whether the username or avatar looks like those of abusive accounts, whether the network looks like a VPN, proxy, hosting network, or Tor exit, whether the account appears linked to others through shared networks, similar avatars or usernames, or creation patterns, whether it joined as part of a wave, and its past verification behavior, which counts for less as it gets older. The service returns a score, a level, a recommendation, a confidence value, and the reasons.

The result is an estimate. It can be wrong. It is one input into a server's decision and is not a finding that a person did anything wrong.

## 5. How we use the data

We use it to:

- Give the Axex Bot and the verification portal a risk assessment for a member or a network.
- Choose the right verification level for a member.
- Detect alternate accounts, raids, and abusive networks.
- Measure and improve the accuracy of the scoring.
- Keep Axex and the servers that use it secure.
- Respond to your requests and meet legal requirements.

We do not use it for advertising and we do not sell it.

## 6. Who receives the data

- The Axex Bot and the Axex verification portal receive the analysis results. Moderators in a server can see a summary of these results through case information in their server's channels, and the server controls who can read them.
- Our hosting and database providers process the data to run the service for us.
- The IP lookup provider receives IP addresses that we ask it about.
- Authorities, where we are required by law or to protect rights, safety, or security.

Risk records are not published, and they are not shared with third parties for their own use. The service is not available to the public.

## 7. How long we keep data

| Record | Retention |
| --- | --- |
| Behavior events | 180 days by default |
| Network (IP) records that are not flagged | 90 days by default |
| Outcomes | 365 days by default |
| Network checks that reuse a recent result | Use records from the last 24 hours |
| Alternate-account matching by network | Looks at network history from the last 7 days |
| Account profiles, alternate-account pairs, risk history, join patterns, flagged accounts, and server baselines | No automatic deletion date. We keep them while they are useful for security and accuracy, and delete them when a valid request applies. |

These are default values and can be changed in our configuration. Flagged network records are kept until the flag is reviewed. We aim to review and remove records that are no longer needed, and we aim to respond to deletion requests within 30 days of a verified request.

## 8. Security

The service is not open to the public. It requires a secret key on every request, limits request size, rate-limits requests per key, validates the IDs it receives, uses versioned database migrations, and does not return internal error details to callers. No system is completely secure, and we cannot promise that every attack will be prevented.

## 9. Automated decisions and how to challenge them

The service makes automated assessments that influence what happens to your account in a server, such as which challenge you face or whether you are quarantined. These can be wrong. You can:

- Contact the server's moderators with your case ID and ask for a review.
- Contact us at axex.support@gmail.com to ask what record Axex holds about your account, to ask us to correct a wrong record, or to ask us to review a flag or a risk result.
- Ask us to delete records about you, as described below.

## 10. Your choices and rights

You can ask for access to, correction of, or deletion of the records the service holds about you, and you can ask about an automated decision. Follow the Axex Data Requests and Deletion process or write to axex.support@gmail.com. Please include your Discord user ID, because the service identifies accounts by that ID. Some records may need to be kept for security, fraud prevention, legal reasons, or an active verification. For example, we may need to keep a flag on an account that is confirmed abusive. We will tell you when that applies.

## 11. Children

This service is not directed at children. It analyzes accounts of Discord users, who must meet Discord's minimum age. If you believe a child's information was handled inappropriately, contact us and we will look into it.

## 12. International processing

The service and its providers may process information in countries other than the one where you live. By using Axex you understand that information can be processed outside your country.

## 13. Changes

We may update this notice when the service, our providers, or the law change. The current version always shows its effective date and version. For significant changes we will make a reasonable effort to announce them, for example in the Support Discord server.

## 14. Contact

Privacy questions and requests: axex.support@gmail.com

Support: [Support Discord server](https://discord.gg/Z7egNYmTYv)

Operator: Demon, India

## Changelog

- 2026-12-12 (v2.0): New separate privacy notice for the Account Intelligence service.
