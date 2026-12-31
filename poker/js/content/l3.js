(function (G) {
  const L = G.LEVELS, { T, P, Q, N, W, D, B } = G.STEP;
  L.push({
    id: 'l3', name: 'Before the flop', tag: 'The decision you make every hand, done right', lessons: [
      {
        id: 'l3a', title: 'Raise first, or fold', min: 7, goal: 'Know what to open from each seat, and why limping loses.',
        steps: [
          P('Folded to you on the cutoff with [AdTc]. Best play?', ['Limp and see a flop', 'Raise to 2.5bb', 'Fold'], 1, 'If a hand is worth playing first, it is worth raising. A raise can win the blinds now, thins the field, and gives you the lead after the flop. A limp does none of that.'),
          T('Tight is right, early', 'With five players behind you, the chance somebody has a premium hand is high, and you will often be out of position. So under the gun you open about **one hand in six**. On the button you open about **four in ten**.\n\nBad starting hands create hard decisions later. Most losing players could halve their losses by folding more here.'),
          W('range', 'Opening charts', 'Slide through the seats. Watch which hands join, and in what order.', { mode: 'rfi' }),
          T('Read the grid', 'Pairs run down the diagonal. **Suited** hands are above it, **offsuit** below. Top left is strong, bottom right is weak.\n\nNotice what joins early: suited aces, suited broadways, pairs. What joins last: offsuit junk. Suited adds only about 3% raw equity, but it flops far more draws you can bet.'),
          W('paint', 'Draw it from memory', 'Paint the **under-the-gun** opening range, then compare. You will forget some. That effort is what makes it stick.', { key: 'UTG' }),
          Q('Which is the better open from the hijack?', ['[KdTd]', '[KdTc]', '[Ah8c]', 'Q9 offsuit'], 0, 'KTs flops strong draws and good pairs. K-T offsuit is at the very edge there, and A8o and Q9o are folds.'),
          T('Sizing', '**Online or tough game:** 2 to 2.5bb. Small blind: 3bb.\n**Live low stakes:** 4 to 6bb is often right, because people call anyway. Use the largest size that still gets called by worse.\nAdd **1bb per limper**.\n\nUse the same size with every hand so you give nothing away.'),
          D('preflop', 8, 'Open or fold?'),
        ],
        cards: [['Opening frequencies: UTG, HJ, CO, BTN (6-max)', 'About 16%, 20%, 27%, 42%.'], ['Why raise rather than limp when first in?', 'You can win the blinds at once, isolate, and take the initiative.'], ['Where are suited hands on a range grid?', 'Above the diagonal. Offsuit are below. Pairs are the diagonal.'], ['Open size with two limpers in front (base 3bb)', 'Add 1bb per limper: about 5bb, more live.']],
        key: ['First in: raise or fold.', '16 / 20 / 27 / 42% by seat.', 'Same size with every hand.']
      },
      {
        id: 'l3b', title: 'Someone already raised', min: 8, goal: 'Choose between 3-bet, call and fold, and dodge domination.',
        steps: [
          P('A solid player raises under the gun. You are on the button with [AhJc]. What now?', ['3-bet for value', 'Call', 'Fold'], 2, 'Their range is full of AQ, AK, JJ and better. AJo is {dominated} by most of it. What was an easy open is now a fold.'),
          T('Domination', 'Sharing a card with a better kicker is the most expensive spot in poker. [AsJd] against [AhKc] wins only about **26%**. When you hit your ace, you lose more.\n\nAsk: *when I make a pair, will I be happy?*', { h: 'AsJd', v: 'AhKc' }),
          T('The 3-bet', 'Re-raise for two reasons:\n\n**Value:** hands that beat their calling range (QQ+, AK, sometimes more).\n**Bluff:** hands just too weak to call that still play well, above all [As5s]. The ace blocks AA and AK, and the hand makes straights and nut flushes.\n\nSize: **3×** the raise in position, **4×** out of position.'),
          Q('Why is A5s a better 3-bet bluff than KJo?', ['It wins more showdowns', 'It blocks aces and flops nut draws, while KJo gets dominated', 'It is more disguised'], 1, 'Holding an ace cuts AA from 6 combos to 3 and AK from 16 to 12. When called, A5s has straight and nut-flush chances. KJo runs into AK, AJ, KQ, KK, JJ.'),
          W('range', 'Facing a raise', 'Compare BTN vs UTG with BTN vs CO. The later they opened, the wider you fight back.', { mode: 'vsopen', key: 'BTN vs UTG' }),
          T('Calling', 'Call when the hand is good but re-raising would fold out everything you beat: middle pairs, suited broadways, strong suited connectors. Best **in position**.\n\nFrom the small blind, mostly **3-bet or fold**. You will be out of position all hand, and the big blind can still squeeze you.'),
          Q('Cutoff opens to 2.5bb. You have [KsKd] on the button. Size?', ['Call to trap', '3-bet to about 7.5 to 8bb', '3-bet to 20bb'], 1, '3× in position. Trapping with kings wins small pots and lets the blinds in cheaply. Build the pot.'),
          D('preflopvs', 8, 'Facing a raise'),
        ],
        cards: [['Domination', 'Sharing a rank with a better kicker, such as AJ against AK. You win about a quarter of the time.'], ['Why is A5s the classic 3-bet bluff?', 'It blocks AA and AK and makes nut flushes and straights when called.'], ['3-bet sizing', 'About 3× in position, 4× out of position.'], ['Small blind facing an open: default?', '3-bet or fold.'], ['AJo on the button against a UTG raise', 'Fold.']],
        key: ['Early raise = respect it.', '3-bet: top value plus blockers like A5s.', '3× in position, 4× out.']
      },
      {
        id: 'l3c', title: 'Defending the big blind', min: 7, goal: 'Lose less in the seat that loses the most.',
        steps: [
          P('Button raises to 2.5bb. You are in the big blind with [Ts6s]. What do you do?', ['Fold, it is trash', 'Call', '3-bet'], 1, 'You already have 1bb in. You pay 1.5 more to win a pot of 4, so you need only 27%. Suited and connected enough: call.'),
          T('A discount changes everything', 'Call 1.5 into a final pot of 5.5 → **27%** needed. Almost any suited hand has more raw equity than that against a wide button range.\n\nBut you will be out of position, so you do not realise all of it. Weak offsuit hands still go in the muck.'),
          W('range', 'Big blind defence', 'Compare the defence against UTG and against BTN. Same seat, very different width.', { mode: 'vsopen', key: 'BB vs BTN' }),
          Q('Under-the-gun raises 2.5bb. You hold [Kd7c] in the big blind.', ['Call, good price', 'Fold', '3-bet'], 1, 'The price is the same but their range is far stronger. K7o is dominated by every king they hold.'),
          Q('Live game: button raises to **6bb** instead of 2.5bb. Your calling range should be...', ['The same', 'Much tighter', 'Wider, the pot is bigger'], 1, 'Now you call 5 into a final pot of 12.5: 40% needed. Big raises should cut your calls sharply. Many live players ignore this and bleed.'),
          T('Fight the small raise', 'Against a wide button, also re-raise about 9% of hands: strong value (TT+, AJs+, AQo+) plus suited bluffs such as A5s and 86s. If you only call, the button steals for free.'),
          Q('What matters most when you flat out of position with a weak hand?', ['Floating every flop', 'Being ready to fold when you miss', 'Leading into the raiser'], 1, 'The call was cheap. The big mistake is paying again on the flop with nothing.'),
          D('preflopbb', 8, 'Defend the blind'),
        ],
        cards: [['BB equity needed against a 2.5bb raise (SB folded)', '27%: call 1.5 to win a 5.5 pot.'], ['How much of its range does BB continue with against BTN 2.5bb?', 'About 40%: roughly 32% call and 9% 3-bet.'], ['How does a bigger raise size change your blind defence?', 'It worsens the price, so you defend far fewer hands.']],
        key: ['The discount lets you call wide against late raises.', 'Tighten sharply against early raises and big sizes.', 'Suited beats offsuit.']
      },
      {
        id: 'l3d', title: '3-bet pots, limpers and stack depth', min: 8, goal: 'Handle being re-raised, punish limpers, and plan by stack depth.',
        steps: [
          P('You open [AdQc] on the button. The big blind 3-bets to 11bb. 100bb deep.', ['Fold', 'Call', '4-bet all-in'], 1, 'AQo is strong enough to continue, not strong enough to 4-bet for value. In position, call.'),
          T('Facing a 3-bet', '**4-bet:** QQ+ and AK, plus a few A5s-type bluffs. Size about 2.2 to 2.5× their raise.\n**Call:** in position with pairs, suited broadways and AQ.\n**Fold:** the rest, without regret. Folding half your opens to a 3-bet is normal.\n\nAgainst a tight live player whose 3-bet means QQ+ and AK, fold even AQ and JJ out of position.'),
          W('range', 'Against a 3-bet', 'How much of the opening range survives?', { mode: 'vs3bet', key: 'BTN vs BB 3-bet' }),
          T('Limpers', 'A limp says "I have something, but not something great". Raise to **3bb + 1 per limper** (more live) with hands that beat theirs, and play the pot heads-up in position. This is an {isolation raise|iso-raise}, and at small stakes it is one of the most profitable plays there is.'),
          Q('Two players limp. You are on the button with [AsJd]. Blinds 1/2. Raise to about...', ['$5', '$12 to $15', '$40'], 1, 'Base of 3bb ($6) + 1bb per limper ($4) = $10, and a little more live since they love to call.'),
          T('Stack-to-pot ratio', '{SPR} = effective stack ÷ pot on the flop. It tells you how committed you are.\n\n**Under 3:** top pair is happy to get all-in.\n**4 to 10:** two pair or a strong draw to stack off, one pair is careful.\n**Over 10:** you want sets, straights, flushes. One pair is a small-pot hand.\n\nA single-raised pot at 100bb has SPR about 17. A 3-bet pot about 4.'),
          N('Pot is 20bb on the flop. You have 90bb, they have 60bb. SPR?', 3, 0.2, '', 'Effective stack is 60. 60 / 20 = **3**. Top pair is close to committed.', 1, 10),
          Q('Which hand gains most from **deep** stacks?', ['[AhKd]', '[7s6s]', '[KcQd]'], 1, 'Deep stacks reward hidden straights and flushes. Short stacks reward high cards and big pairs.'),
          D('preflop3b', 6, 'You got 3-bet'),
        ],
        cards: [['SPR formula', 'Effective stack ÷ pot at the start of the flop.'], ['SPR under 3 with top pair', 'Generally happy to get all-in.'], ['SPR over 10', 'One pair wants a small pot. Look for two pair or better before playing for stacks.'], ['Iso-raise size', '3bb + 1bb per limper; bigger live.'], ['4-bet value range at 100bb', 'QQ+ and AK, with some A5s-type bluffs.'], ['A tight live player 3-bets. What does it mean?', 'Usually QQ+ and AK. Fold hands like AJ, KQ and often AQ.']],
        key: ['Continue tight against tight 3-bettors.', 'Attack limpers in position.', 'Check SPR before the flop decision.']
      },
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
