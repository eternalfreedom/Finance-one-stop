(function (G) {
  const L = G.LEVELS, { T, P, Q, N, W, D, B } = G.STEP;
  L.push({
    id: 'l6', name: 'People', tag: 'Player types, tells, exploits, tilt and your own head', lessons: [
      {
        id: 'l6a', title: 'Know your enemy in 20 hands', min: 8, goal: 'Sort any opponent into a type from a few numbers.',
        steps: [
          P('A player enters 50% of pots and almost never raises. How do you make money from them?', ['Bluff them often', 'Bet your good hands big, and do not bluff', 'Avoid them'], 1, 'They call too much. Bluffing gives money away, and value betting prints it.'),
          T('Two numbers do most of the work', '{VPIP}: how often they put money in voluntarily before the flop.\n{PFR}: how often they raise before the flop.\n\nThe **gap** matters. 24/20 is an aggressive regular. 45/6 is a caller. 11/9 is a rock.\n\nIn live poker, count over 20 hands: how many did they play, how many did they raise?'),
          W('types', 'The map of players', 'Tap a player to see how they lose money and how you take it.'),
          T('Fast signs, live', '• **Limps** often: recreational.\n• Buys in short, or for an odd amount: usually recreational.\n• Stacks chips neatly and folds for an hour: tight.\n• Splashes chips, talks, straddles: action player.\n• Raises to the same size every time and watches when not in a hand: regular.\n\nStart with these guesses and drop them as soon as you see a showdown.'),
          Q('What is the most valuable information at a table?', ['Their clothes', 'Hands shown at showdown, linked to the betting', 'How they stack chips'], 1, 'A showdown tells you what the line meant. Replay it: "raised preflop, bet small, bet small, had top pair." Now you know what that means from them.'),
          Q('Someone shows 14/12 after 30 hands. Certain it is a nit?', ['Yes', 'No, 30 hands is a small sample'], 1, 'VPIP becomes useful around 50 to 100 hands. River tendencies need thousands. Adjust a little at first and more as evidence grows.'),
          D('reads', 6, 'Type and plan'),
        ],
        cards: [['VPIP', 'How often a player voluntarily puts money in before the flop.'], ['PFR', 'How often a player raises before the flop.'], ['Big gap between VPIP and PFR', 'A passive caller. Value bet big, do not bluff.'], ['Best source of reads', 'Showdowns linked to the betting line.'], ['Typical winning 6-max regular stats', 'Around 22 to 26 VPIP and 18 to 22 PFR.']],
        key: ['VPIP, PFR and the gap.', 'Watch showdowns when you are out of the hand.', 'Small samples: small adjustments.']
      },
      {
        id: 'l6b', title: 'The exploit map', min: 8, goal: 'For each leak, know the exact counter.',
        steps: [
          T('Leak and counter', '**Calls too much** → value bet bigger and thinner, stop bluffing.\n**Folds too much** → bluff more, bet small often, steal blinds.\n**Raises only with the nuts** → fold to raises.\n**Bluffs too much** → call down lighter, let them bet.\n**Never defends blinds** → steal wide.\n**C-bets always, then gives up** → call the flop, bet the turn.'),
          W('exploit', 'See what a leak is worth', 'Set how often they fold to a river bet and watch your best bluffing frequency jump. This is why reads are worth more than balance.'),
          Q('A maniac bets every street. You have second pair on a dry board. Best plan?', ['Raise to find out where you are', 'Call and let them keep bluffing', 'Fold, too risky'], 1, 'A raise folds out bluffs and keeps the hands that beat you. Give them rope.'),
          Q('A nit in the big blind folds 85% to steals. You are on the button with [8d4c]. Small blind has folded.', ['Fold, bad hand', 'Raise'], 1, 'Raising 2.5 to win 1.5 needs 2.5 / 4 = 63% folds. They fold 85%, so even 8-4 offsuit profits.'),
          T('What the population does', 'Coaches and database studies tend to describe small-stakes players, as a group, like this:\n\n• call **too much** before the flop\n• fold **too much** on flop and turn when they miss\n• bluff **too little** on the river, above all with raises\n\nDefault against unknowns: c-bet dry boards, bet value thick, and **fold one pair to big river bets and raises**.'),
          Q('If you exploit someone hard, what is the risk?', ['None', 'They notice and counter', 'The casino bans you'], 1, 'You opened yourself up. Against weak players it rarely happens. Against good ones, make small deviations and watch for the reaction.'),
          W('table', 'Table time: casual table', 'Play against a mixed low-stakes table. Coach is on. Aim: identify the station and the nit.', { mix: 'casual' }),
        ],
        cards: [['Opponent calls too much', 'Value bet bigger and thinner, stop bluffing.'], ['Opponent folds too much', 'Bluff more, steal more, use small bets.'], ['Best plan vs a maniac with a medium hand', 'Call and let them bluff. Do not raise.'], ['Population leak on rivers at small stakes', 'They under-bluff, so fold bluff-catchers to big bets and raises.'], ['Folds needed when opening 2.5bb to steal 1.5bb', '63%.']],
        key: ['Every leak has one counter. Learn the pairs.', 'Default: small stakes rivers are honest.', 'Exploits open you up. Watch for adjustments.']
      },
      {
        id: 'l6c', title: 'Tells: what is real', min: 7, goal: 'Use physical and timing tells without fooling yourself.',
        steps: [
          P('Most people can spot a lie from a face at what accuracy?', ['About 54%, barely above chance', 'About 75%', 'About 90%'], 0, 'A large review (Bond and DePaulo, 2006) put it near 54%. Do not trust a "feeling" from someone\'s eyes.'),
          T('Hands beat faces', 'In a 2013 study (Slepian and colleagues), viewers watching World Series clips could judge hand strength better than chance from **arm movements** while players bet, and not from faces.\n\nSmooth, confident chip motion hinted at strength. It is a small edge, so use it only to break ties.'),
          T('The more reliable ones', '**Weak means strong.** Sighs, shrugs, "I guess I call" before a raise: strength.\n**Strong means weak.** Staring you down, slamming chips: often weakness.\n**Shaking hands** when betting: usually adrenaline from a big hand, not fear.\n**Glancing at chips** right after the flop: wants to bet.\n**Sudden stillness** in a chatty player: often a bluff.\n\nCompare with that player\'s own normal behaviour, or it means nothing.'),
          T('Timing', '**Instant call:** medium hand or draw. Strong hands stop to consider a raise.\n**Long think, then big raise:** strong more often than not from recreational players.\n**Instant check:** gave up.\n**Quick bet on a scare card:** often a story, not a hand.\n\nYour defence: take the same few seconds for every decision.'),
          Q('A beginner\'s hands shake as they push a big river bet. Your top pair should...', ['Call, they are nervous about bluffing', 'Fold'], 1, 'Shaking is usually a release of tension with a monster.'),
          Q('How should tells and betting patterns rank?', ['Tells first', 'Betting patterns first, tells break ties'], 1, 'The bets are the loudest tell. A story told by four streets of betting outweighs a twitch.'),
          Q('Best way to hide your own tells?', ['Wear sunglasses', 'Have one routine: same pause, same motion, same silence every time', 'Act like the opposite of your hand'], 1, 'Acting is hard to balance. A routine gives nothing away for free.'),
        ],
        cards: [['How accurate are people at spotting lies from behaviour?', 'About 54%: barely above chance.'], ['Trembling hands with a big bet', 'Usually a very strong hand.'], ['"Weak means strong"', 'Acted reluctance before a raise usually means a big hand.'], ['Instant call usually means', 'A medium hand or a draw.'], ['How to hide tells', 'The same timing and motion every time.']],
        key: ['Betting patterns first.', 'Compare with their baseline.', 'Same routine every time.']
      },
      {
        id: 'l6d', title: 'Tilt: the silent killer', min: 8, goal: 'Know your trigger, catch it early and have a rule ready.',
        steps: [
          P('After a big loss, what do players tend to do in the next hands?', ['Play tighter', 'Play looser and more aggressively', 'Nothing changes'], 1, 'A study of online high-stakes players (Smith, Levere and Kurtzman, 2009) found they played looser after big losses. These were experienced players. It happens to everyone.'),
          T('Tilt is a leak with a number', '{Tilt} is any emotion that makes your decisions worse. Suppose your normal game earns 5bb/100 and tilt costs 40bb/100. **One hour in nine** on tilt erases everything.\n\nFixing it is worth more than any fancy play.'),
          T('Find your type', '**Injustice:** "I always get unlucky."\n**Revenge:** "This guy again."\n**Mistake:** anger at yourself.\n**Entitlement:** "I deserve to win against these idiots."\n**Desperation:** chasing to get even.\n**Winner\'s:** ahead, so careless.\n\nWhich two sound like you? Those are your warning signs.'),
          W('tilt', 'Pressure test', 'A bad run is coming. Your job is to keep making the right decision while the results are unfair.'),
          T('Your stop rules', 'Write them **before** you sit down:\n\n1. Stop-loss: 2 or 3 buy-ins, then leave. No exceptions.\n2. One beat that stings → sit out one lap.\n3. If you catch yourself thinking "get it back" → session over.\n4. Never move up in stakes to recover.\n5. Slow breath before every big decision: in for 4, out for 6.'),
          Q('You just lost with aces to 7-2. Most useful thought?', ['"Poker is rigged"', '"I got it in 88% good. I want that spot every day."', '"I will get that player"'], 1, 'Weak players must win sometimes or they would stop playing. The beats are the cost of having them at your table.'),
          B('Write your two warning signs and one rule you will follow.', ['Names a specific trigger, not "being angry"', 'Rule is concrete and has a number or an action', 'Rule is decided before playing']),
        ],
        cards: [['Tilt', 'Any emotion that lowers the quality of your decisions, including overconfidence when winning.'], ['Three pre-made stop rules', 'Stop-loss of 2 to 3 buy-ins; sit out a lap after a beat that stings; quit at the thought "get it back".'], ['What do players tend to do after a big loss?', 'Play looser and more aggressively.'], ['Reframe for a bad beat', 'I got the money in good. I want that spot every day.']],
        key: ['Tilt costs more than strategy leaks.', 'Decide the rules before you sit.', 'Bad beats mean the game is good.']
      },
      {
        id: 'l6e', title: 'Mind traps', min: 7, goal: 'Spot the biases that quietly wreck decisions.',
        steps: [
          D('process', 6, 'Good decision or bad decision?'),
          T('Resulting', 'Annie Duke\'s word for judging a decision by how it turned out is **resulting**. In poker it teaches you the wrong lessons: you stop making good bets that lost and repeat bad ones that won.\n\nBefore looking at the river card or the result, **say your reason**. Then judge the reason.'),
          T('The usual suspects', '**Sunk cost:** "I already put 60 in." That money belongs to the pot. Only the next call matters.\n**Loss aversion:** losses hurt about twice as much as equal wins please. It leads to scared river checks and quitting while ahead.\n**Gambler\'s fallacy:** "I am due." The deck has no memory.\n**Confirmation:** remembering only hands that prove your read.\n**Overconfidence:** rating yourself by your best days.'),
          Q('You put in 80 of your 100bb and now know you are beaten 90% of the time. Pot is 170, and you must call 20.', ['Fold, never call when beaten', 'It is close: compare with the price', 'Call because you already invested 80'], 1, 'You need 20 / 190 = 10.5% and have about 10%. A slight fold on the numbers, not because of what you put in and not because you feel beaten.'),
          Q('You ran three bluffs and all were called. The next good bluff spot comes up.', ['Skip it, you are running badly', 'Take it if the spot is good, and note that your image has changed', 'Bluff bigger to make up for it'], 1, 'Past results do not change the odds, **but** opponents remember. Your {image} is real information: they will call more now.'),
          T('Calibration', 'Strong players know how sure they are. If you say "80% sure", you should be right 8 times in 10.\n\nThe level tests in this app ask how certain you are, then show you the truth. Most people start out overconfident.'),
        ],
        cards: [['Resulting', 'Judging a decision by its outcome instead of its quality.'], ['Sunk cost in poker', 'Chips in the pot are not yours any more. Only the price of the next decision counts.'], ['Gambler\'s fallacy', 'Believing past results make a future random event more or less likely.'], ['What is calibration?', 'When you say 80%, you are right about 80% of the time.']],
        key: ['Say the reason before the result.', 'Money in the pot is gone.', 'Know how sure you are.']
      },
      {
        id: 'l6f', title: 'Image, deception and mind games', min: 7, goal: 'Use what they think of you.',
        steps: [
          T('Your image is an asset', 'If you have folded for an hour, your bluffs get respect. If you were caught bluffing, your value bets get paid.\n\n**Tight image → bluff a little more.**\n**Wild image → value bet thinner, bluff less.**\n\nThis works only against people who notice. Many do not look past their own cards.'),
          P('You just got caught in a huge bluff. The next hand you flop a set against the same player. Best line?', ['Slow-play so they do not suspect', 'Bet big right away', 'Check it down'], 1, 'They now believe you are a bluffer. It is the best moment of the night to bet a monster fast.'),
          T('Do not outsmart yourself', '{Fancy play syndrome}: making a clever play because it is clever. Against weak players the simple line wins more: bet when strong, fold when weak.\n\nAsk: "What mistake does this player make, and what is the **simplest** line that takes advantage of it?"'),
          Q('Two regulars of equal skill. You 3-bet them three times in a row with good hands. Now you hold a weak hand in the same spot.', ['3-bet: they must believe you', 'Be careful: they are ready to fight back', '4th time always works'], 1, 'They saw a pattern, not your cards. Expect lighter 4-bets, so choose hands with blockers and position, or wait.'),
          T('Talk', 'Speech is mostly for making the game pleasant. But notice: people volunteer the truth when relaxed, and act when tense. "Good hand" after you fold, spoken quickly, is often a relieved bluffer. When you are in a big pot, **say nothing**.'),
          W('table', 'Table time: mystery table', 'Types are hidden. Tap a player to tag them once you have a read. You will be scored.', { mix: 'mystery' }),
        ],
        cards: [['Tight image: what do you do?', 'Bluff a little more.'], ['Caught bluffing: what next?', 'Bet strong hands bigger and faster, and cut down on bluffs.'], ['Fancy play syndrome', 'Choosing a clever line when a simple one earns more.'], ['Should you talk in a big pot?', 'No. Stay silent and still.']],
        key: ['Play against their picture of you.', 'Simple beats clever against weak players.', 'Silence in big pots.']
      },
    ]
  });
  L.push({
    id: 'l7', name: 'Win for a living', tag: 'Game selection, bankroll, tournaments, study and teaching', lessons: [
      {
        id: 'l7a', title: 'What really moves the needle', min: 8, goal: 'Put your effort where the money is.',
        steps: [
          P('Which change raises a solid player\'s hourly rate the most?', ['Memorising river mixes', 'Moving to a table with two very weak players', 'A better poker face'], 1, 'Your win rate is the gap between you and **them**. You can widen it by study over months, or by changing seats in a minute.'),
          W('needle', 'Tested in this app\'s simulator', 'One solid strategy plays many thousands of hands. Then I change one thing at a time.'),
          T('What the test says', 'Table choice dwarfs everything. Next come two plain habits: **betting your good hands** and **not paying off** theirs. Each is worth more than all your bluffs. Against people who call too much, never bluffing cost almost nothing.\n\nOne warning: the loose version loses little here only because it still plays well after the flop. Beginners do not, so for them loose preflop play is what starts the trouble.'),
          T('Game selection', 'Look for: many players limping, big pots, laughter, big stacks in weak hands. Avoid: headphones, silent stares, equal stacks.\n\n**Seat selection:** money flows clockwise. Sit to the **left** of loose and wild players so that you act after them.'),
          T('Rake', 'The house takes a cut from most pots, often 5 to 10% up to a cap live. At small stakes it is your biggest opponent. Consequences: play fewer marginal hands, avoid small multiway pots with weak calls, and ask about rakeback.'),
          Q('You are the ninth-best player in the world, sitting with the top eight. Your expected result is...', ['Winning slightly', 'Losing', 'Break-even'], 1, 'Skill is relative. It is a famous bit of poker wisdom: ego is expensive.'),
          Q('What is a realistic strong win rate?', ['Online 6-max: 3 to 6 bb/100. Live low stakes: around 5 to 10bb per hour', 'Double your buy-in every day', '50bb/100 online'], 0, 'Live games run about 25 to 30 hands an hour and are much softer. Anyone who promises more is selling something.'),
          B('Teach a friend the three most valuable improvements for a losing small-stakes player.', ['Pick better tables and seats', 'Fold more before the flop, above all early and out of position', 'Value bet bigger; fold to big river bets and raises', 'Protect against tilt with stop rules']),
        ],
        cards: [['Biggest lever on win rate', 'Who you play against: table and seat selection.'], ['Where should you sit relative to a maniac?', 'To their left, so you act after them.'], ['Realistic strong win rates', 'About 3 to 6 bb/100 online 6-max; about 5 to 10 bb per hour live low stakes.'], ['Why does rake tighten your ranges?', 'Marginal hands that break even before the fee lose after it.']],
        key: ['Choose tables, then seats.', 'Respect the rake.', 'Fix frequent leaks first.']
      },
      {
        id: 'l7b', title: 'Variance and bankroll', min: 8, goal: 'Survive bad runs and know if you are actually winning.',
        steps: [
          P('A strong online winner (5bb/100) plays 10,000 hands. Chance they are losing after that?', ['Under 5%', 'About 30%', 'About 60%'], 1, 'With a standard deviation around 90bb/100 it is roughly 29%. Ten thousand hands is about a year of weekly live play.'),
          W('variance', 'Twenty lives', 'Same skill, same number of hands. Each line is one possible future.'),
          T('How long until you know?', 'Uncertainty shrinks with the square root of hands. At 90bb/100 standard deviation:\n\n10,000 hands: ± 18 bb/100\n100,000 hands: ± 5.7\n1,000,000 hands: ± 1.8\n\n(95% range.) So live players basically never get a reliable win rate. Judge **decisions** instead. That is why this app grades EV lost.'),
          T('Bankroll', 'A {bankroll} is money only for poker, that you can afford to lose. Common guidance:\n\nLive cash: 20 to 40 buy-ins\nOnline cash: 40 to 100\nTournaments: 100 to 300 or more\n\nMove down early without shame. Moving down is a skill.'),
          W('ror', 'Risk of ruin', 'How likely is it that you go broke with a real edge?'),
          Q('You have $2,000 in total for poker. Live $1/$2 with $200 buy-in?', ['Fine: 10 buy-ins is plenty', 'Short: treat it as a shot and stop at a set loss'], 1, '10 buy-ins is thin even for a good player. Take a planned shot, have a stopping point, and rebuild from income.'),
          Q('If you are a losing player, what bankroll keeps you safe?', ['50 buy-ins', '200 buy-ins', 'None does'], 2, 'A negative edge always ends at zero. Bankroll rules protect winners from bad luck and nothing more.'),
          T('A straight word', 'Most people who play poker lose money after rake. Play only with money you can lose, track every session, and if it stops being a choice, stop. In the US, 1-800-GAMBLER is free and confidential.'),
        ],
        cards: [['Typical standard deviation, 6-max no-limit', 'About 90 bb per 100 hands (sources range from 75 to 110).'], ['Chance a 5bb/100 winner is losing after 10,000 hands', 'About 29%.'], ['Bankroll guidance: live, online, tournaments', '20 to 40, 40 to 100, and 100 to 300+ buy-ins.'], ['What bankroll protects a losing player?', 'None.']],
        key: ['Results lie for a very long time.', 'Bankroll protects winners only.', 'Move down early.']
      },
      {
        id: 'l7c', title: 'Tournaments: short stacks', min: 8, goal: 'Play push-or-fold from 5 to 15bb close to perfectly.',
        steps: [
          P('10bb, folded to you in the small blind (big blind posts an ante). You hold [Kc4d]. Play?', ['Fold', 'Limp', 'All-in'], 2, 'You win 2.5bb at once when they fold, and still have a live hand when called. In equilibrium the small blind shoves about 70% of hands here.'),
          T('What changes in tournaments', '• Blinds rise, so stacks shrink in bb terms.\n• {Ante|antes} make the pot bigger before the cards are out, so steal more.\n• Chips you lose cannot be rebought.\n• Payouts are not proportional to chips (next lesson).\n\nThink in stages: 40bb+ play normally; 20 to 40 fewer flat calls; 12 to 20 re-shove over raises; under 12 mostly all-in or fold.'),
          W('pushfold', 'Shove charts', 'Computed for this app: equilibrium in chips with a 1bb big blind ante. Pick position and stack.'),
          T('Why shoving works', 'With 10bb a normal raise commits a quarter of your stack and lets them play back. All-in removes their skill, uses all your {fold equity}, and guarantees you see five cards.\n\nThe caller needs a much better hand than the shover: that is the {gap concept}.'),
          Q('8bb, under the gun, six-handed. Which hand is a fold?', ['[Ah7h]', '[5s5d]', '[Jd8c]'], 2, 'Suited aces and any pair are shoves with 8bb. J8 offsuit is far below the line with five players behind.'),
          Q('Calling a shove, compared to shoving yourself, needs...', ['A weaker hand', 'A stronger hand', 'The same'], 1, 'The shover can win by folds. You can only win at showdown.'),
          D('pushfold', 10, 'Shove or fold'),
        ],
        cards: [['When does push-or-fold take over?', 'At about 12bb or less when first in.'], ['Gap concept', 'You need a better hand to call than to raise or shove.'], ['Why does the ante widen steals?', 'More money in the pot for the same risk.'], ['Small blind vs big blind at 10bb with ante: shove about...', '70% of hands.']],
        key: ['Under 12bb: shove or fold.', 'Calling needs more than shoving.', 'Antes mean aggression.']
      },
      {
        id: 'l7d', title: 'ICM: when chips are not money', min: 8, goal: 'Adjust on bubbles and final tables.',
        steps: [
          P('Three players left, prizes 50/30/20. You have half the chips. What is your stack worth in prize money?', ['50%', 'Less than 50%', 'More than 50%'], 1, 'You can win at most 50% (first prize), so half the chips cannot be worth half the money. It is about 38 to 39%, depending on how the others are split.'),
          T('The idea', '{ICM} (independent chip model) converts stacks into prize money. Key fact: **chips you win are worth less than chips you lose.** Doubling your stack does not double its value.\n\nSo near pay jumps you need more than 50% to take a coin flip.'),
          W('icm', 'ICM calculator', 'Type stacks and payouts. Then see how much equity an all-in needs.'),
          T('Bubble play', '{Bubble}: one or two eliminations before the money.\n\n**Big stack:** attack medium stacks, who have the most to lose.\n**Medium stack:** avoid the big stack, pressure the short ones.\n**Short stack:** shove while you still have fold equity; do not call off light.'),
          Q('Bubble. The big stack shoves, you have a medium stack and [AhJd]. Two very short stacks remain. Best?', ['Call: probably ahead of a wide range', 'Fold'], 1, 'In chips it may be a call. In money, busting before two tiny stacks is a disaster. The extra equity you need is the {risk premium}.'),
          Q('Who should be shoving the widest on the bubble?', ['The big stack', 'The medium stack', 'Whoever has the best cards'], 0, 'Everybody else risks their tournament. The big stack does not.'),
          Q('Satellite with 5 equal tickets, 6 players left. You are second in chips with [AsAh], the chip leader shoves.', ['Call, aces!', 'Fold'], 1, 'All tickets are equal, so you gain nothing from more chips and could lose a near-certain seat. This is one of the few times folding aces preflop is right.'),
        ],
        cards: [['ICM in one sentence', 'It turns chip stacks into prize money. Chips won are worth less than chips lost.'], ['Who attacks on the bubble?', 'The big stack, mostly against medium stacks.'], ['Risk premium', 'The extra equity you need to call because busting costs prize money.'], ['When can folding aces preflop be right?', 'In a satellite where your seat is almost locked up.']],
        key: ['Survival has cash value near pay jumps.', 'Big stacks bully, medium stacks tread softly.', 'Call-offs need a premium.']
      },
      {
        id: 'l7e', title: 'Your training system', min: 7, goal: 'Keep improving for years, not weeks.',
        steps: [
          T('How skill is built', '**Play → mark → study → drill → play.**\n\nPlay with one focus. Mark 3 to 5 hands you were unsure about. Study them away from the table. Turn each into one rule. Drill it. Next session, focus on it.\n\nPlaying ten thousand hands without review mostly makes your habits stronger, including the bad ones.'),
          T('The weekly split', '**First 3 months:** half study, half play.\n**After that:** about one hour of study for each four of play.\n\nA good week: 5 short workouts here, 2 or 3 sessions, 1 review hour, and one hand discussed with somebody better than you.'),
          W('roadmap', 'From here to very good', 'What each stage takes, honestly.'),
          T('Hand review template', '1. Positions, stacks, reads.\n2. Their range at each street.\n3. My options and why I chose mine.\n4. What would change my mind?\n5. One-sentence rule.\n\nDo it **before** you learn what they held, or ignore the result.'),
          Q('Which hands should you review first?', ['The biggest pots you lost', 'The decisions you were unsure about', 'Your best bluffs'], 1, 'Big losses are often just coolers: set over set, nothing to learn. Doubt marks the edge of your knowledge.'),
          Q('Fastest way to find a leak you cannot see?', ['Play more', 'Explain hands aloud to a stronger player or a study group', 'Buy more courses'], 1, 'You cannot see your own blind spots. Someone else sees them within minutes.'),
          B('Plan your next two weeks: when, how long, and one focus.', ['Specific days and minutes', 'One focus only', 'Includes review, not only playing']),
        ],
        cards: [['The improvement loop', 'Play, mark, study, drill, play.'], ['Which hands to review?', 'Those you were unsure about, not the largest losses.'], ['Cooler', 'Two very strong hands clash and the money goes in whatever you do.'], ['Hand review steps', 'Setup, their range by street, my options, what would change my mind, one rule.']],
        key: ['One focus per session.', 'Review doubt, not pain.', 'Talk hands with better players.']
      },
      {
        id: 'l7f', title: 'Teach it', min: 7, goal: 'Explain the game so clearly that gaps in your own knowledge show up.',
        steps: [
          T('Why teach', 'Explaining is one of the strongest tests of understanding. If you cannot say it simply, you do not have it yet. Every teach-it box in this app was training for this.'),
          T('Teach in this order', '1. Betting rounds and rankings.\n2. Position and folding.\n3. Pot odds with two numbers: 25% and 33%.\n4. "Which worse hands call?"\n5. Player types.\n6. Tilt rules.\n\nLeave blockers and solvers for month three. Beginners drown in detail.'),
          B('A friend asks: "Is poker just luck?" Answer in under a minute.', ['One hand is mostly luck, thousands of hands are mostly skill', 'EV or an example like the 55% coin', 'You play against other people, not the house, so better decisions win', 'Honest about variance and that most players lose']),
          B('Explain why position matters to a total beginner, without jargon.', ['You see what others do first', 'So you make fewer mistakes', 'So you can play more hands from there']),
          B('Your student called a pot-size river bet with one pair "because they might be bluffing". Coach them.', ['Need 33%, so count the bluffs', 'Ask what missed draws exist', 'Ask what type of player bet', 'Praise the thinking, not the result']),
          T('Good coaching questions', '"What do you beat?"\n"What worse hands call?"\n"What would you do with aces here?"\n"What do they do with this hand on the turn?"\n\nAsk, wait, and let them find it. Telling is quick to forget.'),
          D('mixed', 10, 'Final warm-up: everything'),
        ],
        cards: [['Teaching order for a beginner', 'Rules, position and folding, pot odds, value betting, player types, tilt.'], ['Four coaching questions', 'What do you beat? What worse hands call? What would you do with aces? What will they do next street?'], ['Is poker luck?', 'One hand mostly, thousands of hands mostly skill.']],
        key: ['Simple first.', 'Ask, do not tell.', 'If you cannot explain it, study it again.']
      },
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
