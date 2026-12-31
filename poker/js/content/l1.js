/* Step helpers. Each lesson: {id,title,min,goal,steps,cards,key}. [AsKd] draws cards, {term} links the glossary. */
(function (G) {
  const L = G.LEVELS = G.LEVELS || [];
  const T = (h, body, f) => ({ k: 't', h, body, f }), P = (q, o, a, x, f) => ({ k: 'p', q, o, a, x, f }), Q = (q, o, a, x, f) => ({ k: 'q', q, o, a, x, f });
  const N = (q, a, tol, u, x, lo, hi, f) => ({ k: 'n', q, a, tol, u, x, lo, hi, f }), W = (w, h, body, p) => ({ k: 'w', w, h, body, p }), D = (d, n, h) => ({ k: 'd', d, n, h }), B = (q, r) => ({ k: 'b', q, r });
  G.STEP = { T, P, Q, N, W, D, B };
  L.push({
    id: 'l1', name: 'Sit down', tag: 'Rules, rankings, position, and what the game really is', lessons: [
      {
        id: 'l1a', title: 'What you are actually playing', min: 6, goal: 'See poker as a string of bets with a price, not a card game with luck.',
        steps: [
          P('You go all-in with [AsAh]. Your opponent shows [7d2c] and wins. Was going all-in a mistake?', ['Yes, you lost the money', 'No, it was a great bet that lost', 'It depends how much you lost'], 1, 'Aces beat seven-deuce about 88% of the time. You were paid for being right 88 times in 100; this was one of the other 12. The first skill of a strong player is judging the **decision**, not the result.', { h: 'AsAh', v: '7d2c' }),
          T('Poker is a betting game', 'The cards are the raw material. The game is the betting. Every time you act you are buying or selling a chance at the pot, at some price.\n\nYour whole job: make bets where the price is better than the chance. Do it thousands of times and the luck washes out, leaving the skill.'),
          W('evsim', 'Watch luck wash out', 'You win a coin flip 55% of the time and bet 1 unit each time. That is a tiny edge. Run 20 flips a few times, then 2,000.'),
          T('Expected value', 'What a bet earns **on average** is its {expected value}, or EV. A 55/45 flip for 1 unit earns 0.55 − 0.45 = **+0.10 per flip**. You will never see +0.10 on any one flip. You see +1 or −1.\n\nPros say "+EV" for a bet that makes money on average and "−EV" for one that loses. That is the entire scoreboard.'),
          Q('You can call 10 to win a pot of 30. You will win 1 time in 3. What is the EV of calling?', ['About −3.3', 'About 0', 'About +3.3', '+10'], 2, 'One third of the time you win 30, two thirds you lose 10: 30 × ⅓ − 10 × ⅔ = 10 − 6.7 = **+3.3**. You lose this bet more often than you win it, and it is still a very good bet.'),
          T('Can you count cards?', 'Not like in blackjack. Blackjack deals many hands from one shoe, so past cards change future odds. Poker shuffles the full deck every hand, so there is nothing to carry over.\n\nPoker has something better, and it is legal everywhere: counting **which hands your opponent can still have**. You can see your two cards and the board, so you know which cards they cannot hold. That is called {combos|combinatorics} and {blocker|blockers}, and you will be doing it by Level 2.'),
          T('Where the money comes from', 'You do not need to be a genius. You need to be better than the people at your table by more than the house fee, the {rake}. In rough order, what matters most:\n\n1. **Who you play with.** Weak opponents are the income.\n2. **Betting big when you have it.**\n3. **Folding when they have it.**\n4. **Folding bad hands before the flop.**\n5. **Staying calm** so you keep doing 1 to 4.\n6. Fine solver detail.\n\nMost people study 6 first. We go in order.'),
          B('Explain to a friend why losing with aces all-in can still be a good play.', ['The decision is judged on the odds when the money went in', 'Aces were a big favourite (about 88% here)', 'Over many repeats that bet makes money, so EV is positive']),
        ],
        cards: [['What is EV?', 'Expected value: what a decision earns on average if you could repeat it forever. (chance of winning × amount won) − (chance of losing × amount lost).'], ['Why does blackjack-style card counting not work in poker?', 'The deck is reshuffled every hand. The poker version is counting the combinations your opponent can still hold.'], ['Good decision, bad result: what do pros grade?', 'The decision. Results over a few hands are mostly luck.']],
        key: ['Judge decisions, not results.', '+EV bets repeated many times are the only source of profit.', 'Weak opponents, discipline and big value bets matter more than fancy plays.']
      },
      {
        id: 'l1b', title: 'Which hand wins', min: 7, goal: 'Read any seven cards and name your best five in a couple of seconds.',
        steps: [
          P('Who wins?', ['You: two pair', 'Opponent: flush', 'It is a tie'], 1, 'Any five cards of one suit make a flush, and a flush beats two pair. You have [KsQd] with kings and queens; they have five hearts.', { h: 'KsQd', b: 'KhQh7h4c2s', v: 'Ah9h' }),
          W('ranks', 'The ladder', 'Rarer hands win. Tap each rung to see it and how often it arrives by the river.'),
          T('Best five of seven', 'You get two private {hole cards}. Five shared cards, the {board}, go face up. Your hand is the **best five cards from those seven**: both of yours, one, or even none.\n\nThe other two cards count for nothing. There is no sixth-card tiebreak.'),
          T('Kickers', 'When two players have the same pair, the next highest card decides. That side card is the {kicker}.\n\nHere both have a pair of aces, but your king plays against their nine. You win. Weak kickers quietly lose beginners a lot of money.', { h: 'AsKd', b: 'AhQc7d5s2c', v: 'Ad9h' }),
          Q('The board is a straight: 5-6-7-8-9. You hold [AsAh], opponent holds [KdKc]. Who wins?', ['You: aces', 'Split pot', 'Opponent: kings'], 1, 'The best five for both players is the board itself. Nobody can improve it with aces or kings, so you **chop**.', { h: 'AsAh', b: '5c6d7h8s9c', v: 'KdKc' }),
          Q('You hold [Ts9s]. What is your best hand?', ['Pair of tens', 'Straight', 'Flush', 'Two pair'], 1, 'J-T-9-8-7 is a straight. You have only four spades, so no flush.', { h: 'Ts9s', b: 'Js8s7dTc2h' }),
          Q('Three of a kind made with a pocket pair is called a set. Why do pros love sets more than trips made with one hole card?', ['They are ranked higher', 'They are well hidden', 'They split the pot less'], 1, 'Same rank, but with [8s8d] on K-8-3 only one eight shows on the board. Nobody sees it coming, so you get paid.', { h: '8s8d', b: 'Kh8c3d' }),
          D('winner', 6, 'Fast hands: who wins?'),
        ],
        cards: [['Order from high to low: flush, straight, full house, trips', 'Full house > flush > straight > three of a kind.'], ['What is a kicker?', 'The side card that breaks ties between equal pairs, trips or two pair.'], ['Set versus trips?', 'Set: pocket pair + one on board (hidden). Trips: one in hand + pair on board (visible).'], ['How many cards make your hand?', 'Exactly five: the best five of your two plus the five on the board.']],
        key: ['Best five of seven; sixth cards never count.', 'Kickers decide equal pairs.', 'Always check whether the board plays for everybody.']
      },
      {
        id: 'l1c', title: 'How a hand runs', min: 6, goal: 'Follow every step of a no-limit hand without help.',
        steps: [
          W('handwalk', 'One hand, step by step', 'Tap through a full hand. Watch the pot and who acts first.'),
          T('Blinds start the fight', 'Two players post forced bets before the cards are dealt: the {small blind} and the {big blind}. Without them, everybody could wait for aces.\n\nFrom here on we count money in **big blinds (bb)**. A $1/$2 table has a $2 big blind, so $200 is 100bb. Decisions depend on bb, never on dollars. Thinking in bb also keeps your emotions out of it.'),
          T('Your options', '**Check:** pass, if nobody has bet.\n**Bet:** put money in first.\n**Call:** match the bet.\n**Raise:** make it bigger. The minimum raise is the size of the last bet or raise.\n**Fold:** give up. Costs nothing more.\n\nNo-limit means you can bet everything in front of you at any time.'),
          Q('There are four betting rounds. In order?', ['Preflop, flop, turn, river', 'Flop, turn, river, showdown', 'Blinds, flop, river, turn'], 0, 'Preflop (your two cards), flop (three cards), turn (one), river (one). Then showdown if two or more players are left.'),
          Q('Blinds are 1 and 2. Someone raises to 6. What is the smallest legal re-raise?', ['To 8', 'To 10', 'To 12'], 1, 'The last raise was 4 more (from 2 to 6). You must raise by at least 4, so to 10.'),
          P('There are two ways to win a pot. One is the best hand at {showdown}. What is the other?', ['Bluffing the river', 'Everybody else folds', 'Having the most chips'], 1, 'If everybody folds you win without showing. Betting gives you **both** ways to win. Checking and calling gives you one. This is why aggressive players do better.'),
          Q('You have 40bb and your opponent has 200bb. What is the most you can lose or win from them in this hand?', ['40bb', '120bb', '200bb'], 0, 'The {effective stack} is the smaller one. You are playing a 40bb hand, whatever they have behind.'),
        ],
        cards: [['What is the effective stack?', 'The smaller of the two stacks in the pot. It is the most that can change hands.'], ['Minimum legal raise?', 'At least the size of the previous bet or raise, on top of it.'], ['Two ways to win a pot?', 'Best hand at showdown, or everybody else folds. Betting gives you both.'], ['Why count in big blinds?', 'Strategy depends on stack depth relative to the blinds, not on dollars.']],
        key: ['Preflop, flop, turn, river, showdown.', 'Think in big blinds.', 'Betting can win two ways; calling only one.']
      },
      {
        id: 'l1d', title: 'Position: the unfair advantage', min: 6, goal: 'Know the seats and why the last seat to act prints money.',
        steps: [
          P('Same cards, same opponents. Which seat makes the most money over a lifetime?', ['Big blind', 'First to act', 'The dealer button', 'All equal'], 2, 'The button acts last on the flop, turn and river. In tracked online games almost every winning player earns the most there, and nearly everybody loses money in the blinds.'),
          W('seats', 'Learn the seats', 'Tap a seat to see its name, how often a strong player opens there, and why.'),
          T('Acting last = seeing the answer first', 'When you act last ({in position}, IP) your opponent has to tell you something before you decide. If they check, you can take a free card or bet. If they bet, you choose with more information.\n\nOut of position (OOP) you guess. Every hand is worth less, so you should play fewer of them.'),
          Q('You have [KhTc]. Under the gun at a six-handed table?', ['Raise', 'Limp in', 'Fold'], 2, 'Five players are still to act, and any of them can wake up with a better king. On the button the same hand is an easy raise. Position changes the answer.'),
          Q('Before the flop, who acts last?', ['The button', 'The small blind', 'The big blind'], 2, 'The big blind acts last **before** the flop, then second (or first) on every later street. The button acts last on all three streets that matter most.'),
          Q('You are on the button and want an extra profitable habit. Which one?', ['Play almost any two cards', 'Open about 40% of hands when it folds to you', 'Only play strong hands, like every other seat'], 1, 'Around 40 to 45% is what solvers do with standard sizes. Wide, but not "any two".'),
          B('Teach it: why is being last to act worth money?', ['You see what the opponent does before you decide', 'You control the final pot size (check behind or bet)', 'You can bluff and value bet more accurately', 'So you can play more hands in late position']),
        ],
        cards: [['Six-max seats in order of action preflop', 'UTG, HJ, CO, BTN, SB, BB.'], ['Which seat is most profitable and why?', 'The button: it acts last on every street after the flop.'], ['IP / OOP', 'In position (acting last) / out of position (acting first).']],
        key: ['Button first, blinds last for profit.', 'Fold more early, play more late.', 'Information is worth real money.']
      },
      {
        id: 'l1e', title: 'Sound like you belong', min: 6, goal: 'Walk into a card room, follow the rules and follow the talk.',
        steps: [
          T('How to sit down', '1. Give your name at the desk for "one-two no-limit".\n2. Buy in for 100bb if you can afford to lose it. Short stacks are fine but cap your upside.\n3. Post the blind when asked, or wait for the big blind to reach you.\n4. Protect your cards with a chip.\n5. Watch a full lap before you get creative.'),
          T('The rules that catch beginners', '**String bet:** putting chips in with several motions. Say "raise" or push it all in one move.\n**One-chip rule:** one oversized chip without a word is a **call**.\n**Act in turn.** Acting early gives information away.\n**Verbal is binding.** If you say "call", you have called.\n**Do not talk about a live hand,** even if you folded.\n**Show one, show all.**'),
          Q('Bet is 10. You silently toss in one 100 chip. What have you done?', ['Raised to 100', 'Called 10', 'Nothing until you speak'], 1, 'A single oversized chip with no announcement is a call. Say "raise" first.'),
          T('First ten words', '{Limp}: just call the big blind.\n{Open}: first raise.\n{3-bet}: the re-raise. (The blind is the 1-bet, the open is the 2-bet.)\n{C-bet}: a flop bet by the preflop raiser.\n{Donk bet}: betting into the raiser from out of position.\n{Nuts}: the best possible hand.\n{Rainbow}: three different suits.\n{Wet} / {dry}: lots of draws / few draws.\n{Villain}: your opponent. {Hero}: you.\n{Fish} / {reg}: a losing casual player / a regular.'),
          Q('"I opened the cutoff, the big blind 3-bet, I flatted." What happened?', ['You limped, they raised, you folded', 'You raised first, they re-raised, you called', 'You raised three times'], 1, 'Opened = first raise. 3-bet = re-raise. Flatted = just called.'),
          Q('The best players at the table are usually...', ['Coaching others on their mistakes', 'Friendly and quiet about strategy', 'Slow-rolling to annoy people'], 1, 'Never tap the glass. A losing player having fun is why the game is profitable. Be good company, never lecture, never {slow roll}.'),
          D('lingo', 6, 'Quick-fire lingo'),
        ],
        cards: [['What is a 3-bet?', 'The first re-raise before the flop. The big blind counts as bet 1, the open as bet 2.'], ['One oversized chip with no words means...', 'A call.'], ['What is a string bet?', 'Betting in several motions without announcing. Not allowed.'], ['What is a c-bet?', 'Continuation bet: the preflop raiser bets the flop.'], ['Nuts', 'The best possible hand on the current board.']],
        key: ['Say "raise" before touching chips.', 'Never discuss a live hand.', 'Keep losing players happy.']
      },
    ]
  });
  L.push({
    id: 'l2', name: 'The math', tag: 'Outs, pot odds, combos and fold equity: your card counting', lessons: [
      {
        id: 'l2a', title: 'Outs and the rule of 2 and 4', min: 7, goal: 'Turn "I might hit" into a percentage in three seconds.',
        steps: [
          P('You have four hearts after the flop. How often do you have the flush by the river?', ['About 20%', 'About 35%', 'About 50%'], 1, 'About 35%. Most people guess too high for one card and too low for two.', { h: 'Ah6h', b: 'Kh9h3c' }),
          T('Count your outs', 'An {out} is an unseen card that gives you the hand you want. There are 13 hearts. You see 4, so **9** are left.\n\n**Rule of 2 and 4:**\nOne card to come: outs × 2.\nTwo cards to come: outs × 4.\n\n9 outs: 18% for one card (true 19%), 36% for two (true 35%).'),
          W('outsref', 'Know these by heart', 'Five draws cover nearly everything you will face. Tap to see the outs light up.'),
          W('outs', 'Find the outs', 'Tap every card that gives you a **straight or a flush**, then check.', { h: '9s8s', b: 'Ts7d2s' }),
          Q('Open-ended straight draw on the turn, one card to come. Chance to hit?', ['About 17%', 'About 32%', 'About 8%'], 0, '8 outs × 2 = 16%, true value 17.4%. The 32% figure is for two cards, from the flop.'),
          T('Two traps', '**Dirty outs.** An out that also helps them is not a full out. With [9c8c] on [Tc7d2d], the jack of diamonds makes your straight and may complete a flush. Count it as half.\n\n**× 4 needs both cards.** If you call the flop and expect to face another bet on the turn, you only bought one card. Use × 2.', { h: '9c8c', b: 'Tc7d2d' }),
          N('You hold [JhTh] on [Qh9h3c]. How many outs to a straight or flush?', 15, 0, ' outs', '9 hearts + 8 cards for the straight (four kings, four eights) − 2 counted twice (K♥ 8♥) = **15**. You are a favourite over one pair with two cards to come.', 4, 20, { h: 'JhTh', b: 'Qh9h3c' }),
          D('outs', 5, 'Count them fast'),
        ],
        cards: [['Rule of 2 and 4', 'Outs × 2 for one card to come; outs × 4 for two cards (only if you see both).'], ['Outs: flush draw, open-ender, gutshot', '9, 8, 4.'], ['Flush draw: flop to river / one card', '35% / about 19%.'], ['Open-ender: flop to river / one card', '32% / about 17%.'], ['Gutshot: flop to river / one card', '17% / about 9%.'], ['What is a dirty out?', 'A card that completes your hand but also gives the opponent a better one.']],
        key: ['9, 8, 4: flush draw, open-ender, gutshot.', '× 2 for one card, × 4 for two.', 'Discount dirty outs.']
      },
      {
        id: 'l2b', title: 'Pot odds: the price of a call', min: 7, goal: 'Compute the equity you need to call, in your head, every time.',
        steps: [
          P('Pot is 100. Opponent bets 50. How often must you win to break even on a call?', ['25%', '33%', '50%'], 0, 'You call 50 to share a final pot of 200. 50 / 200 = **25%**. You can be wrong three times out of four.'),
          T('One formula', '**Equity needed = call ÷ (pot after you call)**\n\nThe pot after you call = pot + their bet + your call.\n\nIf your chance to win ({equity}) is higher, calling makes money. If not, fold.'),
          W('potodds', 'Slide the bet size', 'See how the price changes. Notice how it flattens out: even a bet twice the pot only needs 40%.'),
          T('Memorise four numbers', 'Bet ⅓ pot → need **20%**\nBet ½ pot → need **25%**\nBet ¾ pot → need **30%**\nBet full pot → need **33%**\n\nThat covers almost all real bets. In between, estimate.'),
          Q('Flop. You have a bare flush draw. They bet the pot and there is lots of money behind. Pure pot odds say...', ['Call: 36% beats 33%', 'Fold: you only get one card for this price, about 19%', 'Always raise'], 1, 'You are buying **one** card at 19% and paying a price that needs 33%. On pot odds alone it is a fold. In practice you may win more later, which is the next lesson.', { h: 'Ah6h', b: 'Kh9h3c' }),
          N('Pot is 60, they bet 20. What equity do you need?', 20, 1.5, '%', '20 / (60 + 20 + 20) = 20 / 100 = **20%**.', 5, 50),
          Q('Opponent moves all-in on the turn for 40 into 60. You have an open-ender (17%). Call?', ['Call', 'Fold'], 1, 'Need 40 / 140 = 29%. You have about 17%. Clear fold.'),
          D('potodds', 6, 'Price it'),
          B('Teach pot odds using a half-pot bet.', ['You call 1 to win 3 (pot 2 + bet 1)', 'Equity needed = call ÷ total pot after calling = 1/4', 'If you win more than 25% of the time, call']),
        ],
        cards: [['Equity needed to call: formula', 'Call ÷ (pot + bet + call).'], ['Need for ⅓, ½, ¾, full pot bets', '20%, 25%, 30%, 33%.'], ['Need for a 2× pot bet', '40%.'], ['Why not use the × 4 rule against a flop bet?', 'You usually pay again on the turn. The flop call only buys one card.']],
        key: ['Call ÷ final pot = equity needed.', '⅓:20, ½:25, ¾:30, pot:33.', 'Compare with your real equity, then act.']
      },
      {
        id: 'l2c', title: 'Implied odds, good and bad', min: 6, goal: 'Know when a "bad price" is a good call, and when a good price is a trap.',
        steps: [
          P('You hold [5s5c]. Someone raises to 3bb with 100bb behind. You will flop a set about 12% of the time. Can you call?', ['No, 12% is far too low', 'Yes, because of what you win when you hit'], 1, 'You pay 3 and can win up to 97 more when you flop a set. The money still to come is the {implied odds}.'),
          T('Money still to come', 'Pot odds count what is in the middle now. **Implied odds** add what you expect to win later when you hit.\n\nQuick test: *how much more must I win on average when I hit?*\n\nExtra needed = call ÷ chance − (pot after your call).'),
          Q('Turn. Pot 50, they bet 50, you have a flush draw (about 20%). How much must you win on the river, on average, to break even?', ['50', '100', '150'], 1, '50 ÷ 0.20 = 250 total needed. Pot after your call is 150. You need another **100** on average when you hit, counting the times they fold. That is a lot.'),
          T('When implied odds are good', '• Stacks are deep.\n• Your draw is **hidden** (gutshots and sets, not four-flush boards).\n• The opponent has a strong hand and hates folding.\n• You draw to the nuts.\n• You act last.'),
          T('Reverse implied odds', 'Sometimes hitting costs you. You call a raise with [Kh9c], the flop comes [Kd8s4h], and you pay three bets to [AsKs]. You win small pots and lose big ones. That is {reverse implied odds}.\n\nWorst offenders: weak kickers, small flush draws, the low end of a straight.', { h: 'Kh9c', b: 'Kd8s4h', v: 'AsKs' }),
          Q('Which hand has the best implied odds against a tight player with aces, 150bb deep?', ['[AhTc]', '[6d6c]', '[KsQd]', '[Ac5d]'], 1, 'Small pairs hit rarely but hide perfectly, and the overpair will pay you. The other three make one-pair hands that lose to aces.'),
          Q('Rule of thumb for calling a raise just to flop a set: the stack behind should be at least...', ['5 × the call', '15 to 20 × the call', '50 × the call'], 1, 'You miss 7 times in 8 and do not always get paid when you hit. 15 to 20 times the call gives you room. With 30bb stacks, set-mining is a losing hobby.'),
        ],
        cards: [['Implied odds', 'Extra money you expect to win on later streets when you hit.'], ['Reverse implied odds', 'Extra money you lose later when you make your hand but it is second best.'], ['How often do you flop a set with a pair?', 'About 12%, or 1 in 8.5.'], ['Set-mining rule of thumb', 'Have 15 to 20 times the call behind in the effective stack.']],
        key: ['Deep, hidden, nutted draws can take a worse price.', 'Weak kickers and small flushes lose big pots.', 'Set mine only with 15 to 20× behind.']
      },
      {
        id: 'l2d', title: 'Combos and blockers: legal card counting', min: 8, goal: 'Count how many ways an opponent can hold each hand.',
        steps: [
          P('Before any cards are seen, which is dealt more often?', ['Pocket aces', 'Ace-king', 'The same'], 1, 'There are 6 ways to hold AA and 16 ways to hold AK. AK is nearly **three times** as likely.'),
          T('6, 16, 12, 4', 'Any pocket pair: **6** combos.\nAny two different ranks: **16** combos.\n  of which offsuit: **12**\n  of which suited: **4**\n\nTotal possible hands: 1,326. This is what strong players count instead of the deck.'),
          W('combos', 'Remove cards, count what is left', 'Tap cards you can see (yours or the board) and watch the combos disappear.'),
          T('Shortcuts', 'Unpaired hand: **multiply the cards left** of each rank. One king gone: AK = 4 × 3 = 12.\n\nPair: 4 cards left = 6 combos, 3 left = **3**, 2 left = **1**.\n\nSo when a king is on the board, KK drops from 6 to 3.'),
          Q('Board [Ks8d3c]. How many combos of a set (KK, 88, 33) are possible?', ['3', '9', '18'], 1, 'Each pair has three cards left, so 3 combos each: 3 + 3 + 3 = **9**.', { b: 'Ks8d3c' }),
          N('Same board. How many combos of AK can they have?', 12, 0, ' combos', '4 aces × 3 remaining kings = **12**. Top pair is more common than all sets combined.', 2, 20, { b: 'Ks8d3c' }),
          T('Blockers', 'Your own cards remove combos too. If you hold the [As] on a board with three spades, nobody else can have the nut flush. That ace is a {blocker}.\n\nBlockers make bluffs better (they are less likely to hold the nuts) and hero calls better (they are less likely to have it).', { h: 'AsQd', b: 'Ks8s3s' }),
          Q('River. Tight opponent shoves. You think they would do this only with AA, KK or AK. Board [Kd9c5s2h7d]. You hold [QhQs]. How many combos beat you?', ['3 + 6 + 12 = 21', '6 + 6 + 16 = 28', '1 + 3 + 9 = 13'], 0, 'KK: 3 left kings → 3. AA: 6. AK: 4 × 3 = 12. All 21 beat you. There is nothing to beat in this range, so fold.', { h: 'QhQs', b: 'Kd9c5s2h7d' }),
          D('combos', 5, 'Count combos'),
        ],
        cards: [['Combos: pair, unpaired, suited, offsuit', '6, 16, 4, 12.'], ['One card of the rank is visible. How many combos of that pocket pair remain?', '3.'], ['How do you count AK with one king visible?', '4 aces × 3 kings = 12.'], ['What is a blocker?', 'A card you hold that makes certain opponent hands less likely or impossible.'], ['Total starting hands (combos)', '1,326 (169 distinct types).']],
        key: ['6 / 16 / 12 / 4.', 'Multiply remaining cards for unpaired hands.', 'Your cards change what they can have.']
      },
      {
        id: 'l2e', title: 'Fold equity and semi-bluffs', min: 7, goal: 'Work out when betting without the best hand makes money.',
        steps: [
          P('You bluff half the pot with a hand that can never win. How often must they fold for it to break even?', ['33%', '50%', '67%'], 0, 'You risk 50 to win 100. 50 / 150 = **33%**. Bluffs do not need to work most of the time.'),
          T('Break-even bluff', '**Folds needed = bet ÷ (pot + bet)**\n\n⅓ pot → 25%\n½ pot → 33%\n¾ pot → 43%\nFull pot → 50%\n2 × pot → 67%\n\nBigger bluffs need more folds. They also get more folds.'),
          T('Semi-bluff: two chances', 'A {semi-bluff} is a bet with a hand that is probably behind but can improve: a flush draw, a straight draw. You win when they fold, and sometimes when they call.\n\nThis is the bread and butter of aggressive poker.'),
          W('foldeq', 'Try the levers', 'Move pot, bet, folds and equity. Find how much a draw reduces the folds you need.'),
          Q('Pot 100. You bet 75 with a flush draw on the turn (20% when called). They fold 35%. Compared with a pure bluff, your bet is...', ['Losing', 'Winning'], 1, '0.35 × 100 = +35. When called (65%): 0.20 × 175 − 0.80 × 75 = 35 − 60 = −25, times 0.65 = −16. Total **+19**. A pure bluff would lose 0.35 × 100 − 0.65 × 75 = −14.'),
          Q('Who should you **not** bluff?', ['A player who folds too much', 'A player who calls everything', 'A thoughtful regular'], 1, 'No {fold equity} against someone who never folds. Bet your good hands bigger instead. "Do not bluff a {calling station}" is worth more than any solver chart.'),
          N('Pot is 80. You bluff 80. What fold percentage do you need?', 50, 2, '%', '80 / (80 + 80) = **50%**.', 10, 90),
          D('alpha', 5, 'Break-even reflexes'),
          B('Explain why a flush draw is a better bluff than a hand with nothing.', ['It wins when they fold (fold equity)', 'It can still win when called (about 20% per card)', 'So it needs fewer folds to make money']),
        ],
        cards: [['Break-even fold % for a pure bluff', 'Bet ÷ (pot + bet).'], ['Fold % needed: ½ pot, pot, 2× pot', '33%, 50%, 67%.'], ['Semi-bluff', 'A bet with a hand that is likely behind now but has outs to become best.'], ['Fold equity', 'The value you gain from the chance that your opponent folds.']],
        key: ['Bet ÷ (pot + bet) = folds needed.', 'Draws need fewer folds than air.', 'Never bluff someone who will not fold.']
      },
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
