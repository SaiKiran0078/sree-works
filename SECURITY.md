# Security Policy

## Scope

Sree Works is a static portfolio/demo project. It does not currently include a backend, user accounts, server-side order processing, or payment handling.

## Reporting a concern

Please do not publish secrets, personal information, or exploit details in a public issue. Contact the repository maintainer privately through the contact method listed on the GitHub profile.

## Important limitations

- `localStorage` is browser-side storage and must not be used for secrets.
- Any user-provided content must be validated and safely rendered.
- A real store would require server-side validation, secure payment integration, privacy controls, and a security review before launch.
