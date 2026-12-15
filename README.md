# MinuteMint

Pay a human expert by the minute on Stellar. Deposit once, meter off chain, settle once.

MinuteMint lets a buyer hire a tutor, consultant, or specialist for exactly the minutes they use. The buyer deposits a capped amount into a one-way payment channel contract on Stellar testnet. While the session runs, a meter signs cumulative off-chain commitments, one per minute, with no on-chain transaction per tick. When either side ends the session, one closing transaction pays the expert for the minutes used and automatically refunds the unused remainder to the buyer.

## Why this exists

Expert time is sold in rigid 30 or 60 minute blocks, but real questions often need seven minutes. Buyers refuse subscriptions and card holds for a short consult. Experts refuse to start without a payment guarantee. MinuteMint removes both blockers: the deposit is the guarantee, the cap is the buyer's protection, and the unused part comes back without asking anyone.

The same rail serves AI agents. An agent that gets stuck can escalate to a human expert and pay per minute through the same channel, instead of failing or guessing.

## Who it is for

- Buyers: learners, founders, and operators who need a short, focused consult with a hard spending cap.
- Experts: tutors, consultants, and specialists who want to sell small slices of time with guaranteed payment and no invoicing.
- Agents: software that buys human judgment by the minute when it hits its limit.

## The demo moment

Deposit 5 units. The meter runs. The session stops at 3.2 units. One closing transaction lands on Stellar testnet: the expert receives exactly 3.2 and the buyer receives 1.8 back, automatically, with an explorer link as proof. That split is the whole product in ten seconds.

## How it works

1. The buyer funds a one-way channel contract (the official Stellar one-way-channel contract) with a capped deposit, an ed25519 commitment key, the expert as recipient, and a refund waiting period.
2. Each minute, the buyer's client signs a cumulative commitment through the Machine Payments Protocol (MPP) session intent, using the official `@stellar/mpp` SDK. Commitments are off chain and free.
3. The expert's server verifies each signature against the on-chain commitment key and keeps the highest commitment.
4. On close, the server submits the highest commitment. The contract pays the expert the used amount and refunds the remainder to the buyer in the same transaction.
5. If the expert never closes, the buyer can start closing and reclaim the remainder after the refund waiting period. Funds are never locked forever.

Without Stellar, this product needs card holds and platform custody. The channel contract holds the deposit, enforces the cap, and splits settle and refund atomically. Remove Stellar and the guarantee disappears.

## Scope

In scope for this hackathon build:

- Testnet session flow end to end: deposit, per-minute meter, close, settle and refund proof.
- Buyer and expert surfaces: start a session, watch the meter, end the session, see the receipt with explorer links.
- A text session room with a real payment meter.
- Agent escalation mode: an agent client buys expert minutes through the same channel.
- One-command demo script and a README a judge can follow from a clean clone.
- Receipts that record minutes used, amount settled, amount refunded, channel contract ID, and transaction hashes.

Out of scope:

- Mainnet and real money. Testnet only.
- Video or voice calls. The session room is text; the payment meter is the product.
- Expert discovery, ratings, scheduling, and marketplace ranking.
- Custody, fiat on-ramps, and tax handling.
- Dispute arbitration beyond the channel contract refund waiting period.

## Status

Build started 15 Dec 2026 for Stellar Hacks Full Orbit. Kill gate: the channel spike must work end to end on testnet by 17 Dec 2026, 12:00 WITA. Fallback if the channel fails but per-tick charge payments work: the same per-minute session paid with MPP charge per tick. Internal freeze target: 28 Dec 2026 WITA.

See BUKTI.md for on-chain proof from the spike, and setup.sh for repeatable environment setup.

## Setup

Requirements: Node 22 or newer, git. For building the channel contract WASM: Rust stable with the wasm32v1-none target and Stellar CLI. setup.sh installs what it can and prints what is missing.

```bash
./setup.sh
npm run spike
```

## Credits

- One-way channel contract: stellar-experimental/one-way-channel (Apache-2.0), used as deployed, not forked.
- Machine Payments Protocol SDK: @stellar/mpp and mppx.
- Stellar SDK: @stellar/stellar-sdk.

## License

MIT
