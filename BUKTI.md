# On-chain proof (BUKTI)

All proof below is real Stellar testnet activity from 15 Dec 2026. No mainnet, no real money.

## Channel spike: deposit, meter, close, settle, refund

Run it again with `npm run spike`. Each run creates fresh Friendbot accounts and a fresh channel, and writes `spike/proof-channel.json`.

Proven run, 15 Dec 2026 about 10:32 WITA:

- Token: native XLM Stellar Asset Contract on testnet, `CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC`. Reason: Friendbot funds XLM automatically. The product target is USDC, whose Circle testnet faucet needs a human step. Channel mechanics are identical for any SEP-41 token, only the token contract address and decimals change.
- Buyer: `GCKCSRNFC4EYL52TICVMMLSH7V2X636WERFP33TRDABEZPBEJIGO4J56`
- Expert: `GACPZFJHMO2YZCKH52K2U4AEMIRHHVCH4AWSFNIXNN3GK6SNHFCSQGH4`
- Commitment key: `GDI3HU7IMDTFTWY2MP4SUB6PEW47SGMNKDAAM26UEFVRAKDRMXYPQQK3`
- Channel WASM hash: `aec4018844380c755946487a0b8d25b9665d17373f75a2e5731f1e0d8f7a3565`
- Upload WASM tx: `e4fa3d260854ff160704f5f75d87b67d000d9be23561d005cb5668d136369cef`
- Deploy channel tx, with the 5 XLM capped deposit: `b5e8ca619bdf137b0f6acd2e7f8f8487f8cc392833ab92fbdb9c23583b51de0f`
- Channel contract: `CDO2CGWIHVTBS5G54KYJGADKDOFHPZO7SMXSDZJGLUQNEBCLXZDGF72L`
- Explorer: https://stellar.expert/explorer/testnet/contract/CDO2CGWIHVTBS5G54KYJGADKDOFHPZO7SMXSDZJGLUQNEBCLXZDGF72L
- Meter: 4 minute ticks at 0.8 XLM each through the MPP session intent, cumulative commitments 8,000,000 then 16,000,000 then 24,000,000 then 32,000,000 stroops, each verified by the expert server, no on-chain transaction per tick.
- Close tx: `8ed199c3c5415e3f26b9bdaac2cedb16512b7d6d942379bc1c629340290656ad`, ledger 6256386, successful.
- Explorer: https://stellar.expert/explorer/testnet/tx/8ed199c3c5415e3f26b9bdaac2cedb16512b7d6d942379bc1c629340290656ad
- Result: channel balance 0 after close. Expert balance 10,000 to 10,003.1953215 XLM, meaning plus 3.2 XLM settled minus the close fee. Buyer balance 10,000 to 9,996.7507614 XLM, meaning minus 5 XLM deposit plus 1.8 XLM automatic refund minus deploy fees.

## Fallback spike A-lite: charge per tick

Run it again with `npm run spike:charge`. Proven run, 15 Dec 2026 about 10:33 WITA, two minute ticks at 0.8 XLM each through the MPP charge intent, each settled on chain:

- Tick 1 tx: `bba4bcd9c0079da4ce9ea942635a22d68d8c772b470eefa330d950561b859468`, ledger 6256393, successful.
- Tick 2 tx: `e1cd459a21ba882133016dec9592943a4c5bfae8187f339954a6344e42771755`, ledger 6256394, successful.

The fallback works, but the channel is the main path: one deposit, free off-chain ticks, one close with automatic refund.

## Kill gate status

Kill gate was 17 Dec 2026, 12:00 WITA: channel stable means continue, channel failed but charge works means move to A-lite, both failed means stop. The channel spike passed end to end on 15 Dec 2026, two days early, so the build continues on the channel path.

## Environment notes found during the spike

- Testnet runs protocol 30. `@stellar/stellar-sdk` 15.1.0, the peer version `@stellar/mpp` 0.7.1 asks for, cannot parse current testnet XDR. SDK 17.5.0 parses the network but breaks mpp internal ScVal parsing. SDK 16.4.1 works with both, so it is pinned with legacy peer resolution. See setup.sh.
- The channel contract WASM is built from the official stellar-experimental/one-way-channel source with Rust and Stellar CLI, because no prebuilt WASM or testnet factory address is published. setup.sh does this.
- Behind an egress proxy, the SDK axios client needs the fetch adapter and global fetch needs an env proxy agent that respects NO_PROXY. lib/proxy.mjs handles both and is a no-op without a proxy.
