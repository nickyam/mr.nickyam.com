---
title: "Ethereum's Real Ceiling Is Its Own Business Model"
date: "2023-05-30T22:11:32+08:00"
toc: true
categories:
  - "Crypto"
tags:
  - "Ethereum"
url: "/Crypto/On-the-Self-Limitation-of-Ethereum"
---

There has been some discussion lately of how Bitcoin and Ethereum differ on the question of self-limitation — a ceiling on how valuable the system can become. A few further thoughts below, for readers to pick apart.

![](https://yun.nickyam.com/file/3b97d5f2b70bfab540ab8.jpg)
<!--more-->
The question is subtler than it looks. Ethereum borrows Bitcoin's approach to fee adjustment. On Bitcoin, miner fee = vBytes × fee/vBytes, where vBytes is transaction size in bytes and fee/vBytes is the rate denominated in BTC. On Ethereum, gas fee = gas × gas price, with gas counting the computation an instruction consumes and gas price denominated in ETH. On the surface it makes no difference whether the rate or the gas price is denominated in BTC, ETH or USD. Run it through supply and demand: if the pricing currency is fiat, and the fee income a miner expects, converted to fiat, just covers fiat costs plus a reasonable margin, the miner can lower the rate — fee/vBytes, or gas price — and hold vBytes × fee/vBytes, or gas × gas price, steady in fiat terms.

The difficulty is that the two systems get their value from different places.

Bitcoin is a value transmission system. Its value — market cap times some multiplier — comes from the total value it can carry securely. Security here means hash power, and the total value transmissible = sum(vBytes) × BTC price. Raise the price with byte throughput unchanged and the system carries more value, at a higher multiple to its price, and this transmission system is worth more.

Ethereum is a runtime for an application ecosystem. Its value comes from how busy that ecosystem is, which shows up directly as N, the number of transactions. Assume no security problem — hash power is beside the point, [PoS](/Crypto/The-Security-Debate-and-Collision-between-Proof-of-Stake-PoS-and-Proof-of-Work-PoW-since-Ethereums-Transition) and PoW are equivalent, either can hold the same security level. Total gas fee = N × (average gas × gas price) = (N × average gas) × gas price. With the system's throughput fixed, (N × average gas) is fixed, average gas is a constant, so N is fixed. To make the system worth more — to raise the price of ETH — N would have to go past the system's capacity, to some N' > N. Capacity stays at N. What free-market bidding produces is a higher gas price, which keeps N where it is and raises total gas fee, the system's revenue. The higher gas price prices out the users who pay least, which caps activity, which caps the value of the system.

Cleverer still, and less savoury: after EIP-1559 the gas fee no longer reaches miners at all. It is burned, and the system issues a fixed amount of new ETH to pay them. Once burning exceeds issuance — the "deflation" phase — the system's revenue is a large A while miners get a small a. A > a, so there is a surplus, delta = A − a. And free-market competition holds miner income at cost plus a reasonable margin. Move miners from PoW to PoS and costs fall sharply, so a falls sharply. A is set by competition on the demand side and does not fall. Delta reaches its maximum.

This is the same manoeuvre as squeezing wages to maximize surplus in capitalist production, and it runs into the same wall. Competition and product improvement break monopoly positions, industry profitability declines, and the business turns into a sunset industry on a low multiple — back down to the cost of PoS hardware and software.

Do not over-read that. An industry can take a hundred years to go from emerging to sunset, and a long-run trend is not a basis for a short-term trade. It brings to mind the most successful financial capitalist alive, [Warren Buffett](/Crypto/Buffett_Outperforms_Bitcoin), whose Berkshire Hathaway bought a textile mill in 1962. Textiles were already in decline. He worked the position, repositioned, and eventually had to give it up, which is how Berkshire became something else.
