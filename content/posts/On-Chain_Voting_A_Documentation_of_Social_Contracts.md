---
title: "< On-Chain Voting > A Documentation of Social Contracts"
date: "2023-05-27T18:12:41+08:00"
author: "Nick Yam"
toc: true
categories:
  - "Crypto"
tags:
  - "Governance"
url: "/Crypto/On-Chain_Voting_A_Documentation_of_Social_Contracts"
---

![](https://yun.nickyam.com/file/5f50b3ff760d1243ef0c0.jpg)

The subject here is not the blockchain as a voting machine for the outside world — a state governorship decided on a chain, or a prediction market on whether the US defaults on its debt or reaches a deal at the last minute to avoid it. Those put a vote about something else into a ledger. The subject is a decentralised organisation voting on its own affairs: a DAO deciding a governance proposal, or a chain governing itself.

<!--more-->

What separates the two cases is reflexivity.

In the second, voting on collective governance feeds back into the thing being governed.

The Bitcoin whitepaper has Satoshi on [Proof of Work](/Crypto/The-Security-Debate-and-Collision-between-Proof-of-Stake-PoS-and-Proof-of-Work-PoW-since-Ethereums-Transition) as "one CPU, one vote", where CPU means a unit of computational power, so more power means more votes.

That is implicit voting, and it is automatic. What it decides is the system itself, above all the consensus the system needs in order to survive, and it is therefore reflexive — the system voting on its own continuation.

Which raises the governance attack. In Bitcoin, the longest chain decides. Malicious hash power past a certain share is a large block of votes, and a large block of votes can reverse the majority.

The numbers are specific. With just over 10% of total hash power, the chance of reversing consensus inside six confirmations is close to 0.1%. At the three confirmations people usually wait for, it is 5%. Above 30%, six confirmations still leave a 17.7% chance of reversal. Reversing the proof-of-work longest chain is a successful governance attack, and what it buys is double spending.

So a vote on-chain only works with majority consensus. What matters more is that no coordinated off-chain interest group can assemble enough hash power to overturn that majority.

Is off-chain coordination always an attack? Suppose a serious bug turns up in Bitcoin and every miner has to upgrade together to fix it. Is that coordination an attack on Bitcoin? Technically, yes. Any coordination breaks the longest-chain rule, and by that rule anything breaking it is a governance attack. But if the attack expresses a strong off-chain consensus across the whole community, it is moral, and therefore permitted.

A line from law fits: law is the basis for condemnation, ethics is the basis for exoneration. An act that breaks the law, if the prevailing morality of the society allows it, is not a crime.

Anyone thinking about how future organisations will be governed should read the exploration of Bitcoin closely. The lessons are there.

Voting inside an organisation need not happen on-chain. Voting inside a DAO does, because identities, assets and above all the organisation's capital live on the chain. On-chain governance lets those things execute themselves, which is why DAO voting is reflexive. A DAO that votes to divide its own treasury and go separate ways, the way Pigsy in *Journey to the West* keeps proposing, has voted itself out of existence.

Which makes [on-chain data](/Crypto/Bitcoin-Unrealized-Profit-Pullback-Warning) a physicalisation of off-chain life and human nature. On-chain voting is not finally about programs, logic and rules. It is the record, on the chain, of a social contract among people who are still alive to argue about it.
