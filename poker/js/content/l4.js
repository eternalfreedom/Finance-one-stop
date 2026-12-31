(function (G) {
  const L = G.LEVELS, { T, P, Q, N, W, D, B } = G.STEP;
  L.push({
    id: 'l4', name: 'After the flop', tag: 'Texture, c-bets, value, sizing and planning three streets', lessons: [
      {
        id: 'l4a', title: 'Reading the board', min: 7, goal: 'Judge any flop in three seconds: who likes it and how fast it changes.',
        steps: [
          P('Which flop is more dangerous for your pocket aces?', ['[Kh8d3s]', '[Jh Th 9s]', '[7c7d2s]'], 1, 'J-T-9 with two hearts gives an opponent made straights, two pairs, and huge draws. On K-8-3 with three suits almost nothing can improve.'),
          T('Three questions', '**1. How connected?** Can one card complete straights?\n**2. How suited?** Three suits ({rainbow}), {two-tone}, or {monotone}.\n**3. How high?** High cards help the raiser. Low and middle cards help the caller.\n\nDry boards change little. Wet boards change with nearly every card.'),
          Q('Rank from driest to wettest.', ['[Ks7d2c] → [Qh7h4c] → [9h8h6c]', '[Qh7h4c] → [Ks7d2c] → [9h8h6c]', '[9h8h6c] → [Qh7h4c] → [Ks7d2c]'], 0, 'K-7-2 rainbow has no draws. Q-7-4 has a flush draw. 9-8-6 two-tone has straights already made and draws everywhere.'),
          T('Always find the nuts', 'Every time a card lands, name the best possible hand. Is there a pair on board (full houses)? Three of a suit (flush)? Three cards within five ranks (straight)?\n\nIt takes a second and saves you from paying off with the second best hand.'),
          D('nuts', 6, 'Name the nuts'),
          Q('Why slow down on wet boards with one pair?', ['One pair is never good', 'More hands beat you, and many turn cards make things worse', 'You should never slow down'], 1, 'You should often still bet, and bet big, to charge draws. But one pair rarely wants to play for 100bb there.'),
        ],
        cards: [['Dry vs wet board', 'Dry: few draws, changes little (K-7-2 rainbow). Wet: many draws (9-8-6 two-tone).'], ['Rainbow, two-tone, monotone', 'Three suits, two of one suit, all one suit.'], ['Who do high-card flops favour?', 'The preflop raiser. Low connected flops favour the big blind caller.'], ['What do you do every time a card lands?', 'Name the nuts.']],
        key: ['Connected? Suited? High?', 'Name the nuts on every street.', 'High boards: raiser. Low connected boards: caller.']
      },
      {
        id: 'l4b', title: 'The continuation bet', min: 9, goal: 'C-bet the right boards, at the right size, for a reason.',
        steps: [
          P('You raised the button, the big blind called. Flop [KcKh5d]. You have [Jd9d], nothing. Bet?', ['Never, you have nothing', 'Yes, a small bet', 'Only a huge bet'], 1, 'You raised, so your range has far more strong kings and big pairs than theirs, and they usually missed too. A small bet takes this pot down very often.', { h: 'Jd9d', b: 'KcKh5d' }),
          T('Two advantages', '{Range advantage}: your whole range has more equity than theirs.\n{Nut advantage}: you hold more of the very best hands.\n\nThe raiser has AA, KK, QQ and AK. The big blind would have re-raised those, so it does not have them. On high boards you own both advantages.\n\nRange advantage says **bet often**. Nut advantage says **bet big**.'),
          W('flopgrid', 'Ask the solver', 'I ran a full solver on these flops: button opens, big blind calls, 100bb deep. Pick a board and see how often the button bets, and with what. Compare K-K-5 with 9-8-6.'),
          D('texture', 6, 'Beat the solver: how often is it a bet?'),
          T('A simple c-bet plan', '**High and dry** (K-7-2, A-7-2, K-K-5): bet small (⅓ pot) with a lot of hands.\n**High and wet** (K-Q-6 two-tone): bet bigger, with strong hands and draws. Check the middle.\n**Low and tightly connected** (9-8-6, 7-6-4): check about half the time. The caller has the straights.\n**Low with gaps** (8-5-3): keep betting. You hold all the big pairs.\n**Several opponents:** bet far less. Someone has something.'),
          Q('Three players called your raise. Flop [Th8h7c]. You have [AsKd]. C-bet?', ['Yes, always c-bet', 'No, check and fold to action'], 1, 'Three opponents on a board that hits callers. Your fold equity is tiny. Giving up is a skill.', { h: 'AsKd', b: 'Th8h7c' }),
          Q('What makes a good hand to **check back** in position?', ['The nuts', 'A medium hand that wins at showdown but hates a raise', 'A flush draw with no pair'], 1, 'Hands such as second pair have {showdown value}. Betting folds out worse and gets action from better. Bet the strong hands and the draws; check the middle.'),
          B('Teach: what is a range advantage, using a K-high flop?', ['The raiser has more AK, KQ, AA, KK than the caller', 'The caller would have 3-bet the best hands', 'So the raiser can bet often, even with misses']),
        ],
        cards: [['Range advantage', 'Your range as a whole has more equity than theirs. It lets you bet often.'], ['Nut advantage', 'You hold more of the best possible hands. It lets you bet big.'], ['C-bet plan on high dry boards', 'Small, about ⅓ pot, with many hands.'], ['C-bet plan on low connected boards vs the big blind', 'Check a lot. The caller has the straights, two pairs and sets.'], ['What to do with medium-strength hands?', 'Mostly check: they have showdown value and dislike raises.'], ['C-betting into 3 opponents', 'Much less often, mostly with real hands and strong draws.']],
        key: ['Range edge: bet often. Nut edge: bet big.', 'Bet strong and drawing hands, check the middle.', 'Multiway, tell the truth.']
      },
      {
        id: 'l4c', title: 'Value betting: where the money is', min: 8, goal: 'Get three streets of value and never miss a thin one.',
        steps: [
          P('River. You have top pair with a good kicker. They check to you after calling two bets. Most beginners check. Best play against a player who calls too much?', ['Check, avoid getting raised', 'Bet about ½ to ⅔ pot', 'All-in'], 1, 'If worse hands call more often than better ones, checking burns money. Missed river value is the quietest leak in poker.'),
          T('The only question', 'Before you bet a made hand ask: **"Which worse hands call?"** Name three.\n\nIf you can, bet. If only better hands call, check. A bet that folds out worse and gets called by better is a bluff in disguise.'),
          Q('River, in position. When you bet and get called, you win 60% of the time. Bet for value?', ['No, 40% of callers beat you', 'Yes'], 1, 'Above 50% when called, the bet makes money (in position, if you are rarely bluff-raised). Being beaten 40% of the time and still betting is what {thin value} means.'),
          T('Plan three streets', 'With a big hand you want all the money in by the river. Bets grow the pot geometrically.\n\nPot 6, stacks 97. Bet ⅔ pot on each street:\nFlop 4 → pot 14\nTurn 9 → pot 32\nRiver 21 → pot 74\n\nYou got in 34. Check one street and you lose the **biggest** bet, not the smallest.'),
          Q('You flop a set on [Qh9h6c] and check to "trap". What is wrong?', ['Nothing, sneaky is good', 'Draws see a free card and the pot stays small', 'It is against the rules'], 1, 'On a wet board there are many hands ready to pay now that will not pay later. {Slow-playing} is for dry boards where nobody has anything.', { h: '6s6d', b: 'Qh9h6c' }),
          Q('Against a player who calls with any pair, your strong hands should bet...', ['The standard ½ pot', 'Bigger than normal', 'Smaller, to keep them in'], 1, 'If the call does not depend on size, use the biggest size they will still pay. This single change makes many small-stakes players profitable.'),
          T('Protection is a bonus', 'A bet with [Tc9c] on [Th7d2s] also denies the six live cards of hands like KQ. It is called {equity denial}. Good, but it is the side dish. Value is the meal.', { h: 'Tc9c', b: 'Th7d2s' }),
          W('solver', 'Play one against the solver', 'A real hand: full equilibrium opponent. Your decisions are priced in big blinds.', { role: 1 }),
        ],
        cards: [['The question before every value bet', 'Which worse hands call? Name three.'], ['Minimum win rate when called for a river value bet in position', 'More than 50%.'], ['When is slow-playing right?', 'Dry boards where the opponent has little, or against someone who will bluff for you.'], ['Which street costs most when you skip a bet?', 'The river: bets grow with the pot.'], ['Equity denial', 'Making live hands fold so they cannot draw out.']],
        key: ['Name three worse hands that call.', 'Big hands build the pot now.', 'Bet bigger against callers.']
      },
      {
        id: 'l4d', title: 'Bet sizing with a purpose', min: 7, goal: 'Pick a size for a reason, not by habit.',
        steps: [
          P('You always bet big with strong hands and small with weak ones. What happens against a good player?', ['Nothing, they cannot see your cards', 'They read you perfectly', 'They call more'], 1, 'Size is information. Choose it by **board and range**, not by how your hand feels.'),
          T('What sizes do', '**Small (¼ to ⅓):** cheap pressure. Keeps their range wide. Good on dry boards when you are ahead overall.\n**Medium (½ to ¾):** builds the pot and charges draws.\n**Large (pot):** strong hands and bluffs only.\n**{Overbet} (1.25×+):** when you can have the nuts and they cannot.\n\nBigger bet = more {polarized} range.'),
          W('geo', 'Getting stacks in', 'Pick pot and stack. The tool finds the one fraction which, used on every street, puts the last chip in on the river: {geometric sizing}.'),
          Q('Board [Ks7d2c], you raised preflop. Best size with your whole betting range?', ['Pot', 'About ⅓ pot', 'Overbet'], 1, 'There are few draws to charge and they miss often. A small bet earns the same folds at a third of the price.'),
          Q('Board [Js9s6h], you have [JdJc]. Size?', ['¼ pot, do not scare them', '¾ pot or more'], 1, 'Draws, pairs and pair-plus-draw all call. Charge them now, before a scary card kills your action.', { h: 'JdJc', b: 'Js9s6h' }),
          Q('A recreational player bets tiny on a four-flush board, after big bets earlier. It usually means...', ['The nuts', 'A blocking bet: a medium hand hoping for a cheap showdown', 'A pure bluff'], 1, 'A {blocking bet} tries to set the price low. Raise it with strong hands, and sometimes as a bluff.'),
          D('alpha', 5, 'Sizes and break-evens'),
        ],
        cards: [['When to use ⅓ pot?', 'Dry boards where your range is ahead: cheap and frequent.'], ['When to overbet?', 'When you can hold the nuts and the opponent cannot (nut advantage).'], ['Geometric sizing', 'The same pot fraction on every street so that stacks go in on the river.'], ['Blocking bet', 'A small out-of-position bet by a medium hand to avoid facing a big one.']],
        key: ['Size by board and range, not hand strength.', 'Big bets mean polarized ranges.', 'Wet and strong: charge.']
      },
      {
        id: 'l4e', title: 'When they bet at you', min: 8, goal: 'Fold, call or raise with a method.',
        steps: [
          T('A four-step check', '1. **Price.** What equity do I need?\n2. **Range.** What would they bet this way with? How many value combos, how many bluffs?\n3. **Equity.** How do I do against that, not against their best hand?\n4. **Future.** What happens on the next card? Will I face another bet?\n\nThen pick the action with the best EV.'),
          Q('Flop [Kd8c3h]. Button bets ⅓ pot. You are in the big blind with [8h7h]. What now?', ['Fold: any king beats me', 'Continue', 'Move all-in'], 1, 'You need 20%, and middle pair is far ahead of that against a wide betting range. Folding here is the classic {overfold}. Calling is the simple play. In this app\'s solver the hand never folds and mixes calls with small raises.', { h: '8h7h', b: 'Kd8c3h' }),
          T('Floating and backdoors', 'Against small bets you continue with a lot: any pair, any draw, even ace-high with a backdoor flush draw. A backdoor needs two more cards, about 4% for a flush, but it gives you good cards to bluff later.'),
          T('The check-raise', 'Out of position, the {check-raise} is your best weapon. Use it with:\n\n**Value:** two pair, sets, strong top pairs on wet boards.\n**Draws:** flush draws, open-enders, pair + draw.\n\nMedium pairs mostly call. The solver does raise some of them against a tiny bet, to push out live overcards, but calling is simpler and costs little.'),
          Q('Flop [8s5d3h]. Button bets ⅓. You have [7c6c] in the big blind. Best use?', ['Fold', 'Only ever call', 'Raise often'], 2, 'An open-ended straight draw (4 or 9) on a board that favours your range. Raising wins now, and hits 8 outs when called.', { h: '7c6c', b: '8s5d3h' }),
          Q('A quiet, tight, recreational player raises you on the turn. Your top pair, top kicker is...', ['A call down', 'Usually beaten: fold unless you have a strong draw', 'A re-raise'], 1, 'At small stakes a turn or river **raise** from a passive player is two pair or better almost every time. "Turn raise = big hand" is one of the most reliable reads in live poker.'),
          W('solver', 'Defend against the solver', 'You are in the big blind now. Find the calls, raises and folds.', { role: 0 }),
        ],
        cards: [['Four-step check facing a bet', 'Price, range, equity, future.'], ['Which hands check-raise?', 'Strong made hands and good draws. Medium pairs mostly call.'], ['Passive player raises turn or river', 'Two pair or better almost always. Fold one pair.'], ['Backdoor flush draw: chance to get there', 'About 4%.'], ['Facing a ⅓-pot bet with middle pair', 'Call. You need only 20%.']],
        key: ['Price, range, equity, future.', 'Raise strong and drawing hands, call the middle.', 'Believe raises from passive players.']
      },
      {
        id: 'l4f', title: 'Barrelling turn and river', min: 8, goal: 'Know which cards to keep firing on, and when to stop.',
        steps: [
          P('You bet [Kh8d3s] on the flop with [QcJc] and got called. Which turn is best for a second bluff?', ['[8c]', '[Jh]', '[As]'], 2, 'The ace gives you a gutshot (any ten) and scares a weak king. This app\'s solver fires this hand on an ace about 95% of the time, on the eight 3%, and on the jack never: a pair of jacks would rather get to showdown.', { h: 'QcJc', b: 'Kh8d3s' }),
          W('barrel', 'Solver heat map', 'The button bet small on the flop and was called. Every possible turn card, shaded by how often the solver bets again.'),
          T('Good barrel cards', 'Across the solver flops here, compared with an average turn:\n\n**A second top card** (K on K-8-3): bet more. They now have fewer top pairs.\n**King or queen as an overcard:** bet more. Your range has more of them.\n**An ace as an overcard:** bet **less** overall. The big blind called with plenty of ace-high.\n\nThen look at your own hand. A card that gives **you** a draw is worth firing on, even that ace.'),
          T('Tell a story', 'A bluff works if the line makes sense for a real hand. Ask: *would I play my strong hands this way?* If you would never bet a set like this, a good player will not believe you.\n\nPlan it on the flop: "I bet now with [QcJc]. I always fire on a ten or an ace, which give me a straight draw. If I pair my jack, I check."'),
          Q('River. All draws missed. You bet flop and turn with [9c8c] on [Kc7c2h5d3s]. Opponent is a calling station.', ['Bluff big', 'Give up'], 1, 'Against someone who cannot fold, giving up **is** the winning play. Save that money for your value hands.', { h: '9c8c', b: 'Kc7c2h5d3s' }),
          Q('Same river, but the opponent is thoughtful, called two bets, and most likely holds one pair.', ['A big bluff is reasonable: you have 9-high and a credible story', 'Never bluff rivers'], 0, 'You cannot win a showdown, one pair hates a big bet, and you would bet AK, sets and two pairs the same way. Holding clubs is slightly bad, though: you block the missed draws you want them to have.'),
          B('Teach: how do you choose whether to barrel the turn?', ['Does the card help my range more than theirs?', 'Did my own hand gain equity?', 'Does this opponent fold?', 'Is my story consistent with strong hands?']),
        ],
        cards: [['Best turn cards to barrel', 'A second top card, a king or queen overcard, and any card that gives your hand a draw. An ace is worse than most people think.'], ['Bluffing test', 'Would I play my strong hands the same way? If not, the story fails.'], ['Bluff the river against a calling station?', 'No. Give up and value bet instead.'], ['When do you plan the turn?', 'On the flop, before you bet.']],
        key: ['Barrel cards that hit your range.', 'Plan next cards before betting.', 'Giving up is allowed.']
      },
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
