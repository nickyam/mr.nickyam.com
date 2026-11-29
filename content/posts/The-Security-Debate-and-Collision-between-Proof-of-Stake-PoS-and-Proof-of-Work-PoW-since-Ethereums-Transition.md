---
title: "The Security Debate and Collision between Proof of Stake (PoS) and Proof of Work (PoW) since Ethereum's Transition"
date: "2023-06-08T16:16:32+08:00"
toc: true
categories:
  - "Crypto"
tags:
  - "Bitcoin"
  - "Ethereum"
url: "/Crypto/The-Security-Debate-and-Collision-between-Proof-of-Stake-PoS-and-Proof-of-Work-PoW-since-Ethereums-Transition"
aliases:
  - "/Crypto/The-Security-Debate-and-Collision-between-Proof-of-Stake-(PoS)-and-Proof-of-Work-(PoW)-since-Ethereum's-Transition.html"
---

Ever since Ethereum moved from PoW to PoS, the argument over which of the two is more secure has not stopped. On November 6, 2020, Vitalik Buterin published a post called "Why Proof of Stake" with some arithmetic in it. On his numbers, at equal security cost, PoS comes out safer than PoW.

<!--more-->

## What the calculation assumes

The arithmetic assumes the attacker plays by the rules: he spends money on mining rigs, or stakes coins, joins the competition to produce blocks, and tries to win inside the game.

That is an attacker who is polite. History says the opposite. Whoever means to overturn the game does not play it — violent revolution or disruptive innovation, either way the table gets flipped. Kang Youwei wanted to keep the monarchy, Sun Yat-sen wanted a revolution, and Mao Zedong — Mao Runzhi, as he was then known — had been an anarchist. All of them ended up facing the same reality: armed revolution was the only road left.

![](https://yun.nickyam.com/file/3b97d5f2b70bfab540ab8.jpg)

## Where PoS loses time

Take a pure PoS chain, genesis block onward, built the way Ethereum builds blocks. Validators are picked pseudo-randomly (no computer generates truly random numbers), they finalise a set of blocks called an epoch at fixed intervals, and the clock has to come from outside, because a PoS chain has no time of its own.

The data in a chain splits into two kinds. There are the transactions users write, and there is the extra data that secures them — block headers, mostly. Users produce the first. The system produces the second. In PoW, the number that matters in that second category is the output of the mining calculation, essentially an inverted hash. In PoS, the second category is metadata from voting and finalisation: a set of private-key signatures.

Cryptographically, that is the whole shift. Hashing becomes signing; SHA-256 becomes ECDSA.

Signing costs almost nothing. So: start at genesis, strip both categories of data, reassign every validator, rebuild every header, drop the cleaned transactions back in, regenerate the epochs by the rules. What comes out is a PoS chain rebuilt from scratch that looks completely genuine.

And because a PoS chain has no internal clock, every timestamp in that rebuild can be set to anything. The genesis time can be pushed to before 2008 or after 2009, and no one can tell real from fake.

Call it a chain reconstruction attack.

Lose time, and PoS loses everything.

## The chain reconstruction attack

In the extreme case, suppose the major powers — the P5 above all — decide to enforce together. Rebuilding any PoS chain is then trivial for them. A harmless chain never faces that test. A chain that means to challenge the fiat order, the way Bitcoin does, is a different matter.

Put another way: if Bitcoin were a PoS chain, it would eventually be erased by the major powers acting together. They quarrel most of the time. Faced with a common threat, they move fast.
