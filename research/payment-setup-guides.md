# Payment Setup Guides — Certified Mail Providers

Researched: Fri 2026-12-04. Companion to `certified-mail-providers.md` (Lane 1:
prices + API status) and `deadlines-and-tracking.md` (Lane 4).

## The rule for this whole system

**The USER connects their own payment method, in the provider's own dashboard
or hosted checkout, with their own hands.** The agent explains the steps, opens
the right page, and waits. The agent never asks for, receives, types, or stores
a card number, bank account, or CVV. Every provider below takes payment through
its own PCI-compliant flow (usually Stripe) — card details never touch our
systems. If a provider's setup asks for a card, the human types it.

Recommended first-time path for a single user sending dispute letters:
**PostGrid Starter ($0/mo) + a card** — no monthly fee, live mode unlocks the
moment a payment method is attached, test key first. Or, if you want the
cheapest per-letter cost and no API: **LetterStream pay-as-you-go** (card at
checkout, no pre-funding required for the first letter).

## Universal setup pattern (every provider)

1. Create a free account (email + password; verify the email).
2. Complete any identity/address verification the provider requires.
3. Attach a payment method (see per-provider sections below).
4. Use **test/sandbox mode first** (where offered) to validate the letter
   without spending money or mailing anything.
5. Switch to live mode and send. Watch the first letter's tracking to confirm
   the whole loop works before sending the rest.

---

## 1. PostalForm — agent-native (Lane 1 top pick)

**How payment works:** three rails — pick the one the user can do.
- **Machine payments (no account, no card typing by the agent):** the API
  returns a 402 challenge; the agent pays with x402 (USDC on Base) or Stripe
  Machine Payments Protocol (MPP, via a Stripe Shared Payment Token). The user
  funds their agent wallet / approves the SPT once; per-letter charges settle
  automatically. Minimums: $0.50 per card payment, $0.01 USDC for stablecoin
  (Stripe docs).
- **Hosted checkout (human pays per order):** every machine order also returns
  a signed `checkout_url`. The agent shows it to the user; the user opens it
  and pays in **Stripe-hosted Checkout** (cards, wallets, ACH — availability
  depends on payer/currency/device). Opening the link charges nothing; paying
  authorizes fulfilment. No PostalForm sign-in is required for the payer.
- **Browser form (no API at all):** single-page mailing form — upload PDF,
  enter addresses, review price, then "Pay with Stripe" or "Get checkout link
  for another payer."
- **Projects credits / org approvals** are a separate, account-based flow for
  teams (credits + approval rules).

**Agent walkthrough (what to tell the user):**
1. "I have your letter ready at $10.20 certified. How do you want to pay —
   your agent wallet (x402/MPP, automatic from now on) or a one-time card
   checkout link I can open for you?"
2. Wallet route: confirm the wallet is funded in USDC (Base) or has an approved
   Stripe SPT, then the agent answers the 402 challenge.
3. Checkout route: agent creates the unpaid order, hands the user the
   `checkout_url`, user pays in Stripe. Agent polls `status_url` for fulfilment.

Sources: https://postalform.com/agents ;
https://blog.postalform.com/posts/postalform-and-stripe-machine-payments-protocol/ ;
https://browse.sh/skills/postalform.com/send-mail-vfizjl ;
https://docs.stripe.com/payments/machine ; https://docs.stripe.com/payments/machine/x402

## 2. PostGrid — best $0/mo API lane

**How payment works:** card or US bank account; no prepaid balance required —
usage is billed against the attached payment method.
- **Where:** Dashboard → Settings → Billing (or the "add a payment method"
  prompt when switching to live mode). **Billing Admin** role can manage
  payment info; Developer/Sender roles cannot see Billing.
- **Card:** add a card as the payment method. **US bank account** also accepted.
  **ACH:** tell customer success (customersuccess@postgrid.com) and they enable
  live mode for ACH payers.
- **Key rule:** you are **not charged when setting up the payment method** —
  attaching it only unlocks live mode. Test mode needs no payment method at all.
- **Keys:** every user gets a test key and a live key (Settings page). Test
  mode completes the order flow but never mails anything.
- **Minimums:** none stated — Starter plan is $0/mo, pay per piece.
- **Sub-organizations (teams):** Centralized billing (parent pays for all) or
  Individualized billing via Stripe Connect (each sub-org adds its own payment
  method through the dashboard).

**Agent walkthrough:**
1. "Create a free PostGrid account and pick 'Print & Mail API', then verify
   your email."
2. "In Settings, copy your **test** key for me — never the live key yet."
3. "When you're ready to go live, go to Billing and add your card (or US bank
   account). You won't be charged for adding it. Tell me when live mode is on
   and I'll switch the key."

Sources: https://postgrid.readme.io/docs/account-set-up ;
https://guides.postgrid.com/print-and-mail/dashboard/account-set-up/ ;
https://docs.postgrid.com/ ; https://postgrid.readme.io/docs/collecting-payment-details-from-sub-orgs-using-the-api

## 3. Lob — credits model

**How payment works:** Lob Credits (1 credit = $1), bought with a card or ACH.
- **Where:** Dashboard → **Settings** → **API Keys** (test/live keys).
  Live environment is locked until a payment method exists.
- **Card:** **Billing → Payments** — add a credit card.
- **Bank (ACH):** **Settings → Payment** — verify the bank account and
  authorize Lob to pull payments by ACH. ACH only turns on after every step
  is finished.
- **Then buy credits:** **Billing → Lob Credits → Add Credits** — choose a
  one-time, recurring, or threshold top-up. Card-funded credits are usually
  available right away and carry a **3% processing charge**; other methods are
  available once they settle.
- **Plans:** Developer plan is free (6,000 mailings/yr cap); Startup is
  $260/mo for certified mail at scale. The subscription does not include
  printing/postage — those draw down credits.
- **Teams:** each customer can have their own Lob account with their own
  payment method and credits, or one account with billing groups per customer
  (ask the account manager to enable billing groups).

**Agent walkthrough:**
1. "Make a Lob account, verify your email, and go to Settings → API Keys."
2. "Before live: Billing → Payments, add your card — or Settings → Payment
   for ACH. Then Billing → Lob Credits → Add Credits, and buy about $50 of
   credits (roughly 5 certified letters with return receipt)."
3. "Give me the **test** key first. I'll validate the letter, then you flip to
   live."

Sources: https://help.lob.com/ (Lob Help Center — platform setup guide, Billing
/ Lob Credits sections)

## 4. LetterStream — cheapest manual lane

**How payment works:** payment in advance, per job or prepaid balance.
- **Accepted:** credit/debit cards (Visa, Mastercard, AMEX, Discover, virtual
  cards, prepaid cards). Also check, cashier's check, money order, bank wire,
  company check, ACH (slower to clear).
- **NOT accepted:** gift cards, PayPal, cryptocurrency. **No payment terms.**
  **You must use your own card** — using a client's card to send their mail
  violates the user agreement.
- **Where:** **My Account → Billing Information** page.
- **Pay as you go (first letter):** pay for each job in the cart at checkout —
  no pre-funding needed.
- **Prepaid account balance (after your first mailing):** the top-up option
  appears on the Billing Information page **only after at least one mailing
  shows as "Mailed."** Minimum top-up **$20**; set a **Low Balance Alert** so
  you are emailed when the balance drops below your threshold. Limit: 3
  successful payments / 5 attempts in 24 hours.
- **Instant Bank Payment:** pay from a bank account at checkout, max **$7,500
  per transaction**.
- **Card saving:** LetterStream does **not** save card details — you re-enter
  the card per job unless you use the prepaid balance.
- **API access:** requested by email after signup; turned on once LetterStream
  approves it.

**Agent walkthrough:**
1. "Make a free LetterStream account (no monthly fee) and log in."
2. "For your first letter, just build the job and pay by card at checkout —
   no pre-funding needed."
3. "After that first letter shows 'Mailed', go to My Account → Billing
   Information and add $20+ to your balance so the next letters go out
   without re-typing the card. Set a low-balance alert while you're there."

Sources: https://help.letterstream.com/article/39-forms-of-payment ;
https://help.letterstream.com/article/853-frequently-asked-questions

## 5. Click2Mail — pay at checkout or prepaid credit

**How payment works:** no monthly subscription; pay per order or pre-buy credit.
- **Accepted:** debit/credit card, **PayPal**, Click2Mail Credit (prepaid),
  promotional vouchers.
- **Where:** pay at checkout when submitting a job (Proceed to Checkout →
  payment details → Place Order). Or pre-buy credit: **Credit History → Add
  Credit**.
- **Prepaid credit rule:** user credit can only pay an order if the balance
  covers the **entire** order — no partial-credit split.
- **Card rule:** card must come from a US bank, or an international bank
  participating in AVS, with a valid US billing address.
- **Support:** 866-665-2787, Mon–Fri 9am–8pm ET.

**Agent walkthrough:**
1. "Make a free Click2Mail account — no monthly fee, you only pay for what
   you mail."
2. "Either pay by card/PayPal at checkout for each letter, or pre-load credit
   (Credit History → Add Credit) so orders go through without a checkout
   each time. Keep the credit balance above ~$11 per letter."

Sources: https://click2mail.com/help?open=QuickClick%20Resources ;
https://easylettersender.click2mail.com/terms ;
https://www.couponswift.com/click2mail/coupons

## 6. PostalMethods — prepaid packages

**How payment works:** prepaid packages only — no pay-as-you-go card billing.
- **Packages (prepay tiers):** Startup **$10** · Bronze **$50** · Silver
  **$100** · Gold **$1,000** · Platinum **$5,000** · Diamond **$10,000**. The
  more you prepay, the bigger the discount. Credits roll over monthly and
  **never expire** (but an account inactive 24+ months may be deleted;
  remaining balance is refunded if they terminate without cause).
- **How to buy:** pay by credit card in the account. A free test system is
  available to every account — use it before buying a package.
- **Minimum to start:** $10 (Startup package) — enough for roughly one
  certified letter at list pricing.

**Agent walkthrough:**
1. "Make a free PostalMethods account and try the test system first — it costs
   nothing."
2. "When you're ready, buy the $10 Startup package by card. That covers your
   first certified letter; buy a bigger package later if you're sending
   regularly — the discount grows with the package."

Sources: https://www.postalmethods.com/services/legal-printing-and-mailing/ ;
https://www.postalmethods.com/terms-of-service/ ;
https://www.postalmethods.com/letter-mailing-api-for-developers-sending-pdf-letters/

## 7. Mailform — credit balance, Stripe + PayPal

**How payment works:** a single credit balance per account; every mailing
draws from it.
- **Where:** **Account → Billing** — balance and top-up controls.
- **Add funds:** click **Add funds**, choose an amount, pay with a **saved
  card, a new card (Stripe), or PayPal**. Funds are available immediately.
- **Auto-fund (recommended for recurring mail):** set a threshold (top up when
  balance falls below it) and a top-up amount, with a saved card or PayPal.
  Without it, the balance can run dry and mailings fail.
- **Receipts/history:** every top-up emails a receipt; full charge history at
  **Account → Billing → History** with downloadable PDFs.
- **Teams:** personal credit (Profile → Settings → Billing) vs team credit
  (Team → Settings) — team credit is usable by the whole team.
- **Monthly billing:** consolidated monthly billing is available on annual or
  volume plans — contact pay@mailform.io. Corporate billing (card or ACH)
  after a one-month evaluation — contact support@mailform.io.
- **Minimums:** none stated for top-ups; Standard plan is free, Pro is $50/mo.

**Agent walkthrough:**
1. "Make a Mailform account — Standard is free, no monthly fee."
2. "Go to Account → Billing → Add funds, and put $25 on with your card or
   PayPal. Turn on auto-fund with a $10 threshold so a letter never fails
   for an empty balance."
3. "Your card is tokenized by Stripe — Mailform never stores the card number."

Sources: https://help.mailform.io/en/articles/4852864 ;
https://help.mailform.io/en/articles/526976 ;
https://help.mailform.io/en/articles/527552 ;
https://help.mailform.io/en/articles/3938944

## 8. Stamps.com — prepaid postage balance + subscription

**How payment works:** prepaid balance for postage; subscription for the account.
- **Plans:** Basic **$14.99/mo** (no Certified Mail) · Professional
  **$29.99/mo** (Certified Mail included). You need Professional for certified
  letters.
- **Where:** account balance / Add Funds screen in the Stamps.com dashboard
  (also "Manage Your Payment Methods").
- **Add funds:** manual top-up or **auto-funding** (set an amount to add
  whenever the balance falls below a threshold). **Minimum $10** per add.
- **Funding limits:** some accounts have a funding limit — if you hit it, you
  must verify your identity before adding more.
- **Payment methods:** card on file; multi-location accounts can use central
  card billing or per-location cards.

**Agent walkthrough:**
1. "Sign up for Stamps.com Professional ($29.99/mo) — Basic can't do
   certified mail."
2. "Add your card under payment methods, then add at least $10 to your
   postage balance and turn on auto-funding so a letter never bounces for
   funds."

Sources: https://help.stamps.com/hc/en-us/articles/20821910545819-Fund-Your-Account-Balance ;
https://help.stamps.com/hc/en-us/articles/36267842080027-Manage-Multi-Location-Account-Payment-Methods

## 9. EasyPost — wallet, card (3.75% fee) or ACH (free)

**How payment works:** the EasyPost Wallet funds all label/postage purchases.
- **Where:** Dashboard → **Account Settings → Billing**.
- **Card:** add a credit/debit card (valid card required; **prepaid cards are
  NOT supported**). One-time funding or auto-reload. **3.75% convenience fee**
  on all card-funded wallet transfers; funds available instantly.
- **ACH:** bank account funding, recommended for high volume — **no fee**,
  but transfers take a few days to settle.
- **Auto-reload:** set a minimum balance and a recharge amount; the wallet
  tops itself up when it drops below the minimum.
- **If the wallet is empty:** API calls fail with `PAYMENTREQUIRED:
  Insufficient funds` — check billing settings.

**Agent walkthrough:**
1. "Make an EasyPost account, go to Account Settings → Billing."
2. "Add your card (3.75% fee, instant) or your bank account by ACH (free,
   takes a few days). Put $25 in the wallet and set auto-reload at a $10
   minimum so sends never fail for funds."

Sources: https://support.easypost.com/hc/en-us/articles/20107316176013-Credit-Debit-Card-Payment-Methods ;
https://www.easypost.com/blog/2023-10-04-take-a-first-look-at-the-new-easypost-billing-and-wallet-experience/

## 10. CertifiedMailLabels — card, ACH, wire, check, auto-invoicing

**How payment works:** prepaid account balance, funded several ways.
- **Where:** **Management** tab → add a credit card (fastest way to fund).
- **Other options:** ACH, wire transfer, or check (ask them for payment
  details). **Auto Invoicing:** enroll via the Payment page form — invoices
  auto-replenish your balance and earn the lowest price.
- **Minimums:** none stated on the pages checked.

Sources: https://www.certifiedmaillabels.com/faqs/what-are-my-payment-options

## 11. SimpleCertifiedMail — prepay + ACH auto-replenish

**How payment works:** prepay at setup, auto-replenish by ACH.
- **Setup:** during account setup you prepay your anticipated Certified Mail
  expenses and set an auto-replenishment level, funded by **ACH from a
  business checking account**. Each ACH debit triggers an email naming the
  account and amount.
- **Trust:** deposits are held in a separate Trust Account at BB&T (now
  Truist) and covered by a Fidelity Bond; balances are returned on request.
- **Banking details:** SimpleCertifiedMail does not retain bank info — account
  and routing numbers go straight to Forte Payment Systems, which returns an
  encrypted token. **Credit cards also accepted** — contact Customer Service.
- **Statements:** detailed monthly Statement of Services (debits, credits,
  per-piece ledger).

Sources: https://www.simplecertifiedmail.com/payment/

## 12. PitneyShip / Pitney Bowes — postage account (hardware-oriented)

**How payment works:** fund a postage account, then download postage to the
device/service.
- **Where:** log in to **PitneyShip** with the same credentials used to install
  the device/service; add funds to the postage account.
- **Card:** credit card funding carries a **3.5% fee**. **Reserve Account** or
  **Purchase Power** line of credit: no card fee.
- **Device cap:** Mailstation postage balance cannot exceed **$1,000**.
- **Note:** Pitney Bowes is meter/device-oriented; for a pure API dispute
  flow it is a poor fit versus PostGrid/Lob. Included for completeness.

Sources: https://www.pitneybowes.com/us/support/article/000045670/adding-postage-on-the-sendpro-mailstation.html ;
https://www.pitneybowes.com/us/support/article/000100527/refilling-funds-for-shipping-labels-on-the-sendpro-cx-series.html

## 13. Invoicing / monthly billing (volume users)

Several providers offer invoicing instead of card/prepay once you are a
regular sender — ask, don't assume:
- **Lob:** invoicing on Enterprise/custom plans (ask your account manager).
- **PostGrid:** ACH payers contact customer success; external payments can be
  arranged with support.
- **Mailform:** consolidated monthly billing on annual/volume plans
  (pay@mailform.io); corporate billing after a 1-month evaluation.
- **LetterStream:** no payment terms — prepay only.
- **PostalMethods:** prepaid only — no invoicing mentioned.
- **Quadient (meters):** Quadient Postage Funding = monthly billing, 28-day
  payment terms, pay via MyQuadient/check/ACH. (Hardware meters only.)

Source: https://www.quadient.com/en-us/faqs/postage

## 14. What the agent must NEVER do

- Never ask the user to paste a card number, bank account, or CVV in chat, a
  form the agent controls, or a file. Payment details go only into the
  provider's own checkout/billing pages, typed by the user.
- Never store a payment method, token, or API key in chat, memory, or a shared
  file. API keys live in the user's own secure storage.
- Never place a live order before the user has (a) approved the exact letter
  and recipient, and (b) confirmed payment is connected. Test mode first,
  always.
- If a provider's checkout fails, do not retry the charge — show the user the
  exact error and let them fix the payment method.

## 15. Quick comparison — payment setup at a glance

| Provider | Model | Where to connect | Methods | Minimum | Monthly fee |
|---|---|---|---|---|---|
| PostalForm | Per-order machine pay or Stripe checkout | No dashboard needed (checkout_url) | x402 USDC / MPP SPT / Stripe card, wallets, ACH | $0.01 USDC / $0.50 card | $0 |
| PostGrid | Pay per piece on attached method | Settings → Billing | Card, US bank acct, ACH (via CS) | None stated | $0 Starter |
| Lob | Credits (1 = $1) | Billing → Payments, then Billing → Lob Credits | Card (+3%), ACH | None stated | $0 Developer; $260 Startup |
| LetterStream | Pay per job or prepaid balance | My Account → Billing Information | Card, check, money order, wire, ACH; no PayPal/crypto | $20 prepay | $0 |
| Click2Mail | Pay at checkout or prepaid credit | Checkout / Credit History → Add Credit | Card, PayPal, prepaid credit | None stated | $0 |
| PostalMethods | Prepaid packages | Account (buy package) | Card | $10 Startup pkg | $0 |
| Mailform | Credit balance | Account → Billing | Card (Stripe), PayPal | None stated | $0 Standard; $50 Pro |
| Stamps.com | Prepaid balance + subscription | Dashboard → Add Funds | Card on file | $10 add | $29.99 Pro (Certified) |
| EasyPost | Wallet | Account Settings → Billing | Card (+3.75%), ACH (free) | None stated | $0 |
| CertifiedMailLabels | Prepaid balance | Management tab / Payment page | Card, ACH, wire, check, auto-invoice | None stated | $0 |
| SimpleCertifiedMail | Prepay + ACH auto-replenish | Account setup | ACH (business checking), card via CS | None stated | $0 |
| PitneyShip | Postage account | PitneyShip login | Card (+3.5%), Reserve, Purchase Power | None stated | Varies |

## 16. What could NOT be verified

- **DocuSend** payment/funding flow — no billing page found in this pass.
- **Inkit** — Enterprise-only, quote-based; no public payment setup found.
- **Shippo** — billing exists (wallet-style), but Certified Mail availability
  itself is conflicting (see Lane 1); payment setup not verified for certified.
- **Quadient Impress** — payment setup not verified (meters documented instead).
- **Exact dashboard click-paths** for Click2Mail's "Credit History → Add
  Credit" and CertifiedMailLabels' "Management" tab come from secondary
  summaries, not a direct dashboard read (sign-in required — out of scope).
- **Lob's 3% card fee and PostGrid's no-charge-at-setup** are from Lob's help
  center and PostGrid's docs respectively — re-check live before quoting to a
  user, as fees change.
- No accounts were created and no payments were made in this pass; everything
  above is as-published, not as-paid.

## Sources

- PostalForm agents guide — https://postalform.com/agents
- PostalForm + Stripe MPP — https://blog.postalform.com/posts/postalform-and-stripe-machine-payments-protocol/
- Stripe machine payments — https://docs.stripe.com/payments/machine
- Stripe x402 — https://docs.stripe.com/payments/machine/x402
- PostGrid account setup — https://postgrid.readme.io/docs/account-set-up
- PostGrid guides — https://guides.postgrid.com/print-and-mail/dashboard/account-set-up/
- PostGrid API docs — https://docs.postgrid.com/
- Lob Help Center (platform setup / Billing) — https://help.lob.com/
- LetterStream forms of payment — https://help.letterstream.com/article/39-forms-of-payment
- LetterStream FAQ — https://help.letterstream.com/article/853-frequently-asked-questions
- Click2Mail help — https://click2mail.com/help?open=QuickClick%20Resources
- Click2Mail terms — https://easylettersender.click2mail.com/terms
- PostalMethods terms — https://www.postalmethods.com/terms-of-service/
- PostalMethods legal mailing — https://www.postalmethods.com/services/legal-printing-and-mailing/
- Mailform payment settings — https://help.mailform.io/en/articles/4852864
- Mailform credits — https://help.mailform.io/en/articles/526976
- Mailform teams/billing — https://help.mailform.io/en/articles/527552
- Stamps.com fund balance — https://help.stamps.com/hc/en-us/articles/20821910545819-Fund-Your-Account-Balance
- EasyPost card payments — https://support.easypost.com/hc/en-us/articles/20107316176013-Credit-Debit-Card-Payment-Methods
- EasyPost billing/wallet — https://www.easypost.com/blog/2023-10-04-take-a-first-look-at-the-new-easypost-billing-and-wallet-experience/
- CertifiedMailLabels payment FAQ — https://www.certifiedmaillabels.com/faqs/what-are-my-payment-options
- SimpleCertifiedMail payment — https://www.simplecertifiedmail.com/payment/
- Pitney Bowes Mailstation refills — https://www.pitneybowes.com/us/support/article/000045670/adding-postage-on-the-sendpro-mailstation.html
- Quadient postage FAQs — https://www.quadient.com/en-us/faqs/postage
