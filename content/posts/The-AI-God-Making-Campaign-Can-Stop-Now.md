---
title: "The AI God-Making Campaign Can Stop Now"
date: "2026-12-07T17:04:00+08:00"
author: "Nick Yam"
toc: true
categories:
  - "Crypto"
tags:
  - "AI"
  - "Cryptography"
  - "Bitcoin"
  - "Thermodynamics"
url: "/Crypto/The-AI-God-Making-Campaign-Can-Stop-Now"
---

**TL;DR**

- BTC bounced back above $48k overnight, closing a week in which fear about AI and cryptography ran through the market.
- The panic was started by the labs that benefit from it. Their product is not a god; it is a machine that still has to pay for its own computation.
- Bitcoin's security rests on a thermodynamic bill, not on a mathematics puzzle alone, and no model can talk its way out of a bill.

BTC bounced back above $48k overnight. The past few days have felt like three autumns. A handful of American AI labs lit this cryptography panic in the first place, and their reason — making gods out of their own models — was plain enough to see. Yet plenty of people were frightened. Many of them went to their knees. It seems worth writing this down: what the god-makers want, and where the myth breaks. In one sentence, the AI god-making campaign can stop now.

## I. Attention

Of everything this wave has produced, the thing I keep coming back to was written by a stranger online:

> An AI model solving the RSA factoring problem doesn't need to compute anything. Its attention is so strong that it simply notices what the two prime factors are.

There is one fact and two jokes folded into that line.

The fact: RSA rests on an asymmetry. Multiply two enormous primes a and b, and you get c easily. Hand someone only c, and recovering a and b is so hard it is for practical purposes impossible.

The first joke turns on the word attention, which happens to be a technical term — the core mechanism of every large model in use. In 2017 a few people published a paper called "Attention Is All You Need." The title was so good it became scripture for the field.

In the joke, attention means what it means in ordinary speech. The superintelligence really does pay attention, and it attends to whatever it likes the way God would. It sees c, notices a and b, and RSA falls over without a struggle.

The second joke is an old one about mathematicians. A mathematician dies, meets God, and asks whether the Riemann hypothesis is true. Of course it is, God says. Delighted, the mathematician asks how the proof goes. There is no proof, God replies. I see every prime. They are all exactly where Riemann said they would be, and not one is missing.

Human mathematicians and large models both need algorithms and machines to attack RSA. They pay for electricity, they spend energy, they burn time. God does not.

Which is the joke's real point. A model can break anything — as long as its computation is free the way God's is. It is not.

Call it artificial superintelligence if you like. It computes faster than we do and works faster than we do. It will never be the thing that acts without cost, outside time, space and energy, knowing everything and bound by nothing. Any claim otherwise is a lie. And the reason people fall for the lie, and bow to the god someone built for them, is that worshipping what we cannot explain is one of the oldest habits our species has.

Something in us is frightened of whatever exceeds our understanding. That fear has bent knees over and over again.

Whoever works that fear on purpose, to turn a profit, is doing something wicked.

## II. The High Priest

Our ancestors worshipped the sun, the moon, fertility, anything they could not explain and could not live without. It looks foolish from here. But what they bowed to were forces larger than their understanding: the sun gave light and heat and made the grain grow, and it deserved respect.

The trouble starts once people kneel. A priest appears. With a priest comes a rank order of who may speak to god and who may not. Later comes the divine right of kings, the monarch taking over the priest's job, his legitimacy resting on being the only one who carries heaven's mandate.

Now swap the sun for a model, and the logic holds. A company builds a machine that does arithmetic, writes code, settles hard problems, beats the human champion at a board game. More unsettling, it keeps getting better fast.

People ask: what is left that AI cannot replace, cannot conquer?

The company answers: this thing is too complicated for you to follow. Whether it might harm us, we cannot say for certain. So it needs care, and it needs to be handled by us, and we will judge when it is safe to let you have it. The subtext is a claim on the only seat from which the god's intentions can be read.

The high priest's seat. Below the AI, above everyone else.

Priests do not grow grain. They interpret heaven's will, and their power comes entirely from other people being unable to address god directly. What a priest fears is not god's anger. It is universal literacy. What today's AI priesthood fears is everyone holding the best model. That is what open weights are for. They break a monopoly on the conversation between people and machines. The frontier labs at the front of that line least want the strongest model walking out of their server rooms.

So their models are never open and always a black box. The black box is not a necessity. It is what the business model produces. A model anyone can hold, test and find fault with needs no priesthood. A model that lives on a few companies' servers, with its internals and its chain of thought fenced off, is the kind of model you can charge rent on. Unexplainability is the moat. What it protects is not a technical secret but the position of being the only supplier of the best model.

That is the business. And to defend it — to break your legs so that you kneel, obey and pay — they need an atmosphere of mystery and dread, rolled out every few months. It is the same craft as the miracles in old scriptures that left people sitting on the floor.

God, priest and congregation, rebuilt in the twenty-first century. God is the omnipotent model. The congregation is the user. The handful of American frontier labs stand at the altar and explain that you do not understand what god means, but they do.

The point was never to sell a few subscriptions. It is to be humanity's high priest and hold the cognitive channel. You do not need to understand AI, only to reach it through them. You do not need to judge whether an answer is right, only to trust the answer they hand you. Whoever owns the single door between people and AI owns the era's right of interpretation, and with it the power to set prices and write the rules.

## III. Deicide

I do not think we should kneel to a god we built ourselves.

Civilisation's record is a history of making gods and then killing them. Each killing broke an older ignorance and moved us up a step.

Heliocentrism took us out of the centre of the universe. Evolution took us out of god's hand. Each time, someone announced that we were finished. Each time, we found we had been the ones drawing the walls. Science replacing religion as the main source of knowledge was itself a deicide, and a large one. AI is a step on that staircase, not the top of it.

What gives me ground to stand on is physics.

People assume silicon intelligence can grow without limit. Ten times the compute, a hundred, a thousand, and everything follows — cryptography included. That mistakes a curve in software for a law of nature.

Information is never free. In 1961 Landauer argued that erasing one bit of information costs at least kT·ln2 of energy[1], where k is Boltzmann's constant and T the absolute temperature. Not an engineering difficulty. A thermodynamic bill that nobody can dodge. The bound has since been measured, bit by bit, in nanomagnetic storage[2].

So do the arithmetic. At room temperature, erasing one bit costs roughly 3×10⁻²¹ joules. A symmetric key space is 2²⁵⁶ wide. Brute force means erasing at least that many bits, which comes to something like 10⁵⁶ joules. The sun, burning for ten billion years, puts out about 10⁴⁴ joules in total. The first number is a trillion times the second. Compute does not close a gap like that.

This is physics. The floor of the universe. AI or quantum computer, the bill is the same. Unless someone finds a shortcut that skips the erasures altogether — but a shortcut has to remove the whole cost, not merely compute faster.

Physicists will point out that reversible computing, Toffoli gates and the like, can dodge the erasure bill in principle. Correct: no erasure, no energy. It cannot dodge the other bill, which is time, and space. Reversible computation keeps every intermediate step, so the longer it runs the more state it must hold, in principle without bound. Light speed sets the minimum delay between operations, and the age of the universe sets the maximum runtime. Lay out 2²⁵⁶ operations at one Planck time each — about 5×10⁻⁴⁴ seconds — and the total is on the order of 10²⁶ years, a hundred million billion times the age of the universe.

Worse, the hardware real models run on, GPUs and HBM, is not reversible anywhere. Every CMOS gate flip erases something, and one operation costs tens of thousands of times the Landauer limit. HBM refreshes every few tens of milliseconds, reading the data out and writing it back. Space is the harder wall: registers, cache and VRAM cannot hold every intermediate state, so later results overwrite earlier ones, and overwriting is erasing. Real AI computation does not escape the bill. It pays interest on it, several orders of magnitude over.

Which is why the foundation of cryptography was never a pure mathematics game. It is a real physical cost. It stands on this: the price is larger than anyone can pay. A model can be clever, but it needs someone to settle the account, and it is not a god who never has to. That is the whole difference between a god and a machine.

## IV. The Rat in the Maze

The day AlphaGo beat Lee Sedol, plenty of people said the human mind had lost its last advantage and would now be replaced outright.

Go is a perfect closed game. Fixed rules, complete information, one objective, a decidable result. In a space like that, a better search wins, and there is no mystery in it.

But the rules of Go were written by people. The board was drawn by people. The win condition is judged by people. Even what counts as a good move was set down by people first. Everything the model does on that board is hunt for the exit of a maze a human drew. It searches faster than any of us. It did not design the maze.

The model is the rat in the maze. A cleverer, quicker rat.

Someone will ask: and if the rat finds shortcuts better than we do? Possibly. Probably. But finding a shortcut only finishes that one problem. The problem was set by a human, and so is the next one.

However clever the rat, one thing does not change: who drew the maze.

Hard mathematics is the same case. Breaking cryptography is the same case. Humans set the axioms, define the problem, mark out the search space, and then the model goes in and searches. However fast it goes, it is a rat looking for the exit, not the one who drew the walls.

Riemann is a maze humans built and have not escaped themselves, not yet.

A cryptographic algorithm is a maze humans built on purpose, with every shortcut sanded off, so that any rat inside must pay the maximum price to map it. Cleverness buys nothing. It is brute labour, all the way down.

The human position is outside. We can decide a maze is boring and design another. When the old problem is solved, we pose a new one. When the old algorithm falls, we write a new one. What we have always done is design the game, not merely play it.

A model can play better than any human alive. It cannot beat the species that sets the game.

---

*This is an English translation of an essay first published in Chinese on WeChat by Jiao Lian on 7 December 2026, republished here with credit to the author.*

## References

- **[1]** Rolf Landauer, "Irreversibility and Heat Generation in the Computing Process," *IBM Journal of Research and Development*, 1961 — the argument that erasing one bit of information dissipates at least kT·ln2 of energy, setting a physical floor on computation.
- **[2]** Single-bit experiments in nanomagnetic storage that measured the Landauer bound against real hardware, including Bérut et al., "Experimental verification of Landauer's principle linking information and thermodynamics," *Nature*, 2012.
