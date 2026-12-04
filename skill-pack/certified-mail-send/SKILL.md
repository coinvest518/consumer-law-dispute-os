# Certified Mail Send (skill)

Status: IN BUILD — research in `../research/certified-mail-providers.md`.

Flow: send the drafted letter as USPS Certified Mail through an online
provider with an API (ranked pick in the research note). The provider
returns a USPS tracking number — hand it to `deadline-tracker` the same
moment it exists.

Rules: the USER connects their own payment to the provider themselves (see
`../research/payment-setup-guides.md`). Agents never collect or handle
payment, and never send mail until the user's payment is connected. Keep the
mailing receipt + tracking number as the proof of mailing.
