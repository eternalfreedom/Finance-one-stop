(function (G) {
  const L = G.LEVELS, { T, P, Q, N, W, D, B } = G.STEP;
  L.push({
    id: 'l5', name: 'Think like a pro', tag: 'Ranges, balance, bluff-catching and real game theory', lessons: [
      {
        id: 'l5a', title: 'Ranges, not hands', min: 8, goal: 'Put opponents on a range and shrink it street by street.',
        steps: [
          P('An opponent raises, bets the flop, bets the turn. A beginner asks "do they have it?" What does a pro ask?', ['"Do I feel lucky?"', '"Of all hands they play this way, how many beat me?"', '"What exact hand do they have?"'], 1, 'Nobody can guess the exact hand. You can estimate the **mix**, and the mix is all you need to compare with your price.'),
          T('Levels of thinking', '**0:** What do I have?\n**1:** What do they have?\n**2:** What do they think I have?\n**3:** What do they think I think they have?\n\nBe **one** level above your opponent, not three. A clever bluff aimed at someone on level 0 just loses money: they are only looking at their own pair.'),
          W('funnel', 'The funnel', 'Watch 1,326 hands shrink to a handful. Each action removes hands. Guess the river mix before revealing it.'),
          T('Every action removes hands', 'They **called** preflop → take away AA, KK, AK (would re-raise).\nThey **called** a big flop bet on a wet board → take away sets and two pair (many would raise) and all air.\nThey **check** the turn after calling → mostly medium hands.\n\nRanges only shrink. A hand that was not there on the flop cannot appear on the river.'),
          Q('Tight player calls preflop from the big blind, calls flop [Qh8h4c], calls turn [2s], then bets big when the river is [5h]. The likeliest group?', ['A set of queens', 'A flush', 'A pure bluff'], 1, 'Call, call, then lead when the third heart arrives. That is a draw that got there. Queens would have raised earlier (or 3-bet preflop).', { b: 'Qh8h4c2s5h' }),
          T('Capped and uncapped', 'A range is {capped} when it cannot hold the best hands, because those would have been played differently. When someone just calls on a wet board, they are often capped.\n\nCapped ranges are where big bets and overbets do the most damage.'),
          Q('You just call on a very wet flop and just call again on the turn. A strong player overbets the river. Why?', ['They are tilting', 'You showed you do not have the nuts, and they still can', 'They want a fold with a weak hand only'], 1, 'Your range is capped, theirs is not. To defend, sometimes just call with strong hands too.'),
          B('Teach range narrowing with one example.', ['Start with their preflop range', 'For each action, remove hands that would act differently', 'Count what is left: beats me vs loses to me', 'Compare to my price']),
        ],
        cards: [['Hand reading in one sentence', 'Start with the preflop range and remove hands that do not fit each action.'], ['Capped range', 'A range that cannot contain the best hands because they would have been played faster.'], ['Which level should you think on?', 'One above your opponent.'], ['Can a hand re-enter a range later?', 'No. Ranges only shrink.']],
        key: ['Ask how many combos beat you, not what they have.', 'Ranges only shrink.', 'Attack capped ranges.']
      },
      {
        id: 'l5b', title: 'Value, bluffs and the right mix', min: 8, goal: 'Know how many bluffs belong with your value bets.',
        steps: [
          P('You bet the pot on the river. If your opponent plays perfectly, what share of your bets should be bluffs?', ['0%', 'About 33%', '50%'], 1, 'A pot-size bet offers them 2 to 1. If you bluff exactly one time in three, their call earns nothing. That is the balance point.'),
          T('The bluff share', '**Bluffs ÷ all bets = bet ÷ (pot + 2 × bet)**\n\nIt is the same number as their pot odds. That is no accident: you bluff just enough to make them indifferent.\n\n½ pot → 25% bluffs (3 value : 1 bluff)\nPot → 33% (2 : 1)\n2 × pot → 40% (3 : 2)\n\nBigger bets allow **more** bluffs.'),
          W('river', 'River lab', 'You hold either the nuts or nothing. Pick bet size and bluff share. The opponent answers perfectly. Try to find the point where they cannot hurt you.'),
          T('Polarized and merged', 'A {polarized} range is strong hands plus bluffs, no middle. It fits big bets.\n\nA {merged|merged range} (linear) range is strong and medium hands together. It fits small bets, and opponents who call too much.\n\nThis is the reason medium hands check when you bet big.'),
          Q('You have 12 combos of value on the river and bet the pot. How many bluff combos make it balanced?', ['3', '6', '12'], 1, '2 value : 1 bluff → **6**. In real hands you may have 40 missed draws, so you must pick the best 6.'),
          Q('Your opponent folds rivers far too often. You should bluff...', ['The balanced amount', 'More than the balanced amount', 'Less'], 1, 'Balance protects you from good players. Against a mistake, {exploit|exploitative play} it. Knowing the balance point tells you which direction a mistake is in.'),
          Q('Early streets: should the flop bluff share be higher or lower than on the river?', ['Higher', 'Lower', 'Same'], 0, 'Flop bluffs still have outs and more bets to come, so you can start with more bluffs than value and drop some on each street.'),
          D('alpha', 6, 'Ratios under pressure'),
        ],
        cards: [['Balanced bluff share of a river bet', 'Bet ÷ (pot + 2 × bet).'], ['Value : bluff for ½ pot, pot, 2× pot', '3:1, 2:1, 3:2.'], ['Polarized range', 'Very strong hands and bluffs, no medium hands. Used with big bets.'], ['Merged range', 'Strong and medium hands together. Used with small bets or against callers.'], ['Why do bigger bets allow more bluffs?', 'The opponent gets a worse price, so they need you to bluff more before calling is right.']],
        key: ['Bluff share = their pot odds.', 'Pot bet = 2 value : 1 bluff.', 'Balance is the reference point, exploiting is the profit.']
      },
      {
        id: 'l5c', title: 'Bluff-catching and MDF', min: 8, goal: 'Make good hero calls and better folds.',
        steps: [
          P('They bet pot on the river. If you fold more than some percentage of your range, any two cards profit as a bluff. What is it?', ['33%', '50%', '67%'], 1, 'A pot bluff needs 50% folds to break even. Fold more than half and they can bet everything.'),
          T('Minimum defence frequency', '{MDF} = pot ÷ (pot + bet)\n\n⅓ pot bet → defend 75%\n½ pot → 67%\nPot → 50%\n2 × pot → 33%\n\nIt describes your **whole range**, not one hand. Your best hands continue first.'),
          W('mdf', 'Two sides of one bet', 'Slide the size. See their break-even point, your defence and your price.'),
          T('When MDF is wrong', 'MDF assumes they bluff correctly. Most people at small stakes **do not bluff enough on the river**, above all with big bets and raises. Against them, defending "enough" means paying off value hands.\n\nUse MDF as an alarm against aggressive, thinking players. Ignore it against passive ones.'),
          Q('River, pot-size bet. You need 33%. You count 12 value combos and 4 believable bluffs. Call with a bluff-catcher?', ['Call', 'Fold'], 1, '4 / 16 = 25%, below 33%. Fold. You would need 6 bluffs.'),
          T('Choosing the best bluff-catcher', 'A {bluff-catcher} beats all bluffs and loses to all value, so its rank hardly matters. What matters is **what you block**.\n\nGood: you block their value (you hold one of the set or straight cards).\nBad: you block their bluffs (you hold the missed flush draw suit).'),
          Q('Board [Kh9h4c7s2d]. They bet flop, turn and river. Which hand is the better call?', ['[Kd Qh]', '[Kd Qs]'], 1, 'KQ with the queen of **hearts** removes missed heart draws, the very bluffs you want them to have. Same strength, worse call.', { b: 'Kh9h4c7s2d' }),
          Q('A passive player who has not shown a bluff in four hours bets pot on the river. You have top pair.', ['Call: I must defend 50%', 'Fold'], 1, 'Nobody is attacking your folds. This is an exploitative fold and it is worth more than any theory.'),
        ],
        cards: [['MDF formula', 'Pot ÷ (pot + bet).'], ['MDF vs ⅓, ½, pot', '75%, 67%, 50%.'], ['When should you ignore MDF?', 'When the opponent under-bluffs, which is most small-stakes players on the river.'], ['What makes a good bluff-catcher?', 'It blocks value hands and does not block the missed draws.'], ['Counting a river call', 'Bluff combos ÷ (bluff + value combos) must be at least your pot odds.']],
        key: ['MDF is an alarm, not a law.', 'Count value and bluff combos.', 'Block value, unblock bluffs.']
      },
      {
        id: 'l5d', title: 'Picking the right bluffs', min: 7, goal: 'Choose bluffs by what they block and what they give up.',
        steps: [
          P('River. You must pick one hand to bluff on [KsJs7d4c2h]. Which?', ['[AdJd]', '[QhTh]', '[As5s]'], 1, 'Q-T wins no showdown and blocks strong hands like KQ, QJ and QQ. A-J can win by checking. A-5 of spades has some showdown value with its ace **and** holds the missed spades you want them to have.', { b: 'KsJs7d4c2h' }),
          T('The bluff checklist', '1. **No showdown value.** Do not turn a winner into a bluff.\n2. **Blocks calls.** You hold cards from their strong hands.\n3. **Unblocks folds.** You do not hold the missed draws that would have folded.\n4. **Believable.** Your strong hands take this line.\n5. **They can fold.**'),
          Q('Four hearts on the board, no pair. You hold only the [Ah]... on [Kh9h4h2c7h], which is better for you?', ['Bluff: I have the ace', 'You have the nut flush. Bet for value!'], 1, 'Four hearts on board plus your ace is the **nut flush**. Always read your hand again before a big bet.', { h: 'AhQd', b: 'Kh9h4h2c7h' }),
          Q('**Three** hearts on the river and you hold the bare [Ah]. Why is this a premium bluff?', ['It looks scary', 'They cannot have the nut flush, so even a small flush hates a big bet', 'You may still win a showdown'], 1, 'The nut blocker bluff. You **know** the nuts are impossible for them. They cannot know they are safe.', { h: 'AhQd', b: 'Kh9h4c2h7s' }),
          T('Do not overdo it', 'Blockers move your odds by a few percent. The opponent\'s tendencies move them by twenty or thirty. Order of importance:\n\n1. Does this player fold?\n2. Does my story work?\n3. Then blockers.\n\nBlockers break ties. They do not create bluffs out of nothing.'),
          D('solverhand', 2, 'Two full hands against the solver'),
        ],
        cards: [['Bluff checklist', 'No showdown value, blocks calls, unblocks folds, believable, opponent can fold.'], ['Nut blocker bluff', 'Holding the key card of the nuts (the bare ace of the flush suit) and betting big.'], ['Why not bluff with a missed flush draw every time?', 'You block the missed draws that would have folded.'], ['Blockers or player tendencies?', 'Tendencies first. Blockers only break ties.']],
        key: ['Bluff hands that cannot win otherwise.', 'Block their calls, not their folds.', 'Player first, blockers last.']
      },
      {
        id: 'l5e', title: 'GTO without the mystique', min: 8, goal: 'Explain equilibrium, mixed strategies, and when to leave them.',
        steps: [
          P('What does playing "GTO" actually promise?', ['You win the most money possible', 'Nobody can profit from you over time, heads-up', 'You win every session'], 1, 'An equilibrium strategy cannot be beaten in the long run in a two-player pot (before rake). It does **not** win the maximum from weak players.'),
          T('Equilibrium', '{GTO} is a pair of strategies where neither side can gain by changing alone. Rock-paper-scissors at ⅓ each is one. You cannot lose, but you do not beat someone who always throws rock either.\n\nTo beat them, throw paper every time. That is {exploitative play}, and it opens you up if they adjust.'),
          W('rps', 'Feel the difference', 'Play an opponent who throws too much rock. Compare the equilibrium with the exploit.'),
          T('Why solvers mix', 'Solver charts show one hand betting 60% and checking 40%. This is {indifference}: both actions earn the same. If the EVs are equal, **it does not matter which you choose** in that hand.\n\nSo do not memorise mixes. Learn which hands are clear and which are close.'),
          T('What solvers taught pros', '• Small bets with a wide range on dry boards.\n• Defend the big blind much wider.\n• Overbet when they are capped.\n• Raise more from the big blind on low and paired flops.\n• Bluffs are chosen by blockers and backdoors.\n\nMilestones: Cepheus essentially solved heads-up limit (2015), Libratus beat top heads-up no-limit pros (2017), Pluribus beat pros six-handed (2019).'),
          Q('You know the table under-bluffs rivers. Solver says call 40% with your hand. You...', ['Call 40% at random', 'Fold every time', 'Call every time'], 1, 'The 40% assumes a balanced opponent. A small change in bluffing frequency moves a close call to a clear fold.'),
          Q('When is staying close to GTO most useful?', ['Against unknown strong players', 'Against obvious calling stations', 'Against drunk maniacs'], 0, 'With no reads and a good opponent, solid theory is your shield. As soon as you see a real leak, attack it.'),
          B('Explain GTO versus exploitative play with rock-paper-scissors.', ['GTO = ⅓ each, cannot be beaten', 'But it does not punish someone who throws too much rock', 'Exploit = more paper, wins more, but can be countered']),
        ],
        cards: [['What does GTO guarantee?', 'That no opponent can beat you over time in a two-player pot (before rake). Not the maximum win.'], ['Indifference', 'Two actions with equal EV. The reason solvers mix.'], ['When to play near GTO?', 'Unknown or strong opponents. Exploit clear leaks.'], ['Solver mixes 60/40. What should you learn?', 'That it is close. Learn the clear spots first.']],
        key: ['GTO is a shield, exploiting is the sword.', 'Mixed = equal EV.', 'Small population leaks turn close spots into clear ones.']
      },
      {
        id: 'l5f', title: 'Overbets and advanced lines', min: 8, goal: 'Add the weapons that separate strong regulars from the rest.',
        steps: [
          T('The overbet', 'You bet more than the pot when **you can have the nuts and they cannot**. Example: you bet the flop on [Kh8d3s], they call, the turn is [2c]. They would have raised sets and two pair on earlier streets. You still have AA, AK, and sets.\n\nYour range: very strong hands and draws without showdown value.', { b: 'Kh8d3s2c' }),
          P('What does an overbet do to a player holding one pair?', ['Makes the call easy', 'Turns top pair into a bluff-catcher', 'Nothing special'], 1, 'Facing 1.25× pot they need 36%, and nothing you bet for value loses to one pair. Top pair becomes a guess.'),
          T('Delayed c-bet and probe', '{Delayed c-bet}: you check the flop and bet the turn when they check again. They have shown weakness twice.\n\n{Probe}: you are out of position, the raiser checked back the flop, and you bet the turn. Their range is capped, so attack often.'),
          Q('You defend the big blind. The button checks back [Jh7d3c]. The turn is [5s]. A reasonable plan with [9s6s]?', ['Check-fold', 'Bet about ⅔ pot'], 1, 'Their strong hands usually bet the flop. You have a hidden gutshot (any 8) and a capped opponent. Fire.', { h: '9s6s', b: 'Jh7d3c5s' }),
          T('The squeeze', 'Someone opens, someone calls, and you re-raise big: a {squeeze}. The caller has a capped range (would have 3-bet strong hands) and the opener is stuck in the middle. Size: about 4× plus one extra open size per caller.'),
          Q('Tight player opens, station calls. You have [7h6h] in the big blind. Squeeze?', ['Yes, great bluff', 'No'], 1, 'The station will not fold and the tight player has a hand. A squeeze needs people who fold.'),
          W('solver', 'Triple-barrel test', 'Big pots, polarized ranges. Take your time.', { role: 1, pot: 't' }),
        ],
        cards: [['When to overbet?', 'You can have the nuts, they are capped.'], ['Probe bet', 'Betting into the preflop raiser on the turn after they checked back the flop.'], ['Delayed c-bet', 'The raiser checks the flop and bets the turn.'], ['Squeeze', 'A re-raise after an open and one or more callers.'], ['Equity needed vs a 1.25× pot bet', 'About 36%.']],
        key: ['Overbet capped ranges.', 'Attack after they show weakness.', 'Weapons need opponents who fold.']
      },
      {
        id: 'l5g', title: 'Studying with solvers', min: 6, goal: 'Turn solver output into rules you can use at the table.',
        steps: [
          T('What a solver is', 'You give it both ranges, the board, stacks and allowed bet sizes. It plays itself millions of times and reduces its regrets until neither side can improve. Give it wrong ranges and you get a perfect answer to the wrong question.\n\nThe postflop hands in this app come from a solver I wrote and ran for it, with simplified sizes and no rake.'),
          T('The five-step loop', '1. **Predict** first. Write down your play and why.\n2. **Look** at the whole range frequency, not just your hand.\n3. **Ask why.** Which advantage or blocker drives it?\n4. **Change one thing** (a card, the stack, the size) and predict again.\n5. **Write one rule** in plain words.'),
          Q('You look at one river combo: call 55%, fold 45%. The most useful lesson?', ['Memorise 55%', 'It is close: opponent tendencies decide', 'Always call'], 1, 'Equal EV. The useful knowledge is that any read tips it.'),
          Q('Better use of one study hour?', ['20 rare river spots', 'One common spot, such as button vs big blind flops, across 15 boards'], 1, 'Frequency × cost. Common spots repeat in every session.'),
          T('A hard rule', 'Solvers are for **study**. Using one while playing (real-time assistance) is cheating on every serious site and gets accounts banned and money seized. In a casino, phones with charts at the table are usually banned too.'),
          D('solverhand', 2, 'Predict, then check'),
        ],
        cards: [['Solver study loop', 'Predict, look at the range, ask why, change one thing, write one rule.'], ['Garbage in, garbage out means...', 'Wrong input ranges give a perfect answer to the wrong question.'], ['What spots should you study first?', 'Common ones: frequency × cost of the mistake.'], ['RTA', 'Real-time assistance: using a solver while playing. Cheating.']],
        key: ['Predict before you look.', 'Extract rules, not percentages.', 'Study common spots.']
      },
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
