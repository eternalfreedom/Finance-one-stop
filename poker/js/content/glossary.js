/* term: definition. Aliases after | point to the same entry. */
(function (G) {
  const raw = `3-bet|three-bet::The first re-raise before the flop. The big blind counts as bet one, the open as bet two.
4-bet::The re-raise of a 3-bet. Usually a very strong hand or a planned bluff.
aggression factor|AF::Bets and raises divided by calls. High means aggressive, below 1 means passive.
all-in::Betting every chip you have.
ante|antes::A forced bet paid before the deal. In modern tournaments the big blind usually pays one for the table.
backdoor::A draw that needs both the turn and the river, such as three hearts on the flop.
bad beat::Losing when you were a big favourite as the money went in.
balance::Mixing strong hands and bluffs so that opponents cannot exploit you.
bankroll::Money set aside only for poker.
barrel::A follow-up bet on the next street. Two in a row is a double barrel, three a triple.
big blind|bb::The larger forced bet, and the unit used to count stacks and bets.
blank|brick::A card that changes nothing.
blocker|blockers::A card in your hand that makes certain opponent hands less likely.
blocking bet::A small bet, usually out of position, made to avoid facing a bigger one.
bluff::A bet with a hand that wants better hands to fold.
bluff-catcher|bluff-catchers::A hand that beats only bluffs and loses to every value bet.
board::The shared face-up cards.
broadway::A ten, jack, queen, king or ace. Also the ace-high straight.
bubble::The stage just before the prize money starts.
button|BTN::The dealer position. Acts last after the flop. The best seat.
buy-in::The amount you sit down with. Usually 100 big blinds in cash games.
c-bet|continuation bet::A flop bet by the player who raised before the flop.
call::Match the current bet.
calling station|station::A player who calls far too often and rarely raises.
capped::A range that cannot contain the strongest hands.
check::Pass without betting when nobody has bet.
check-raise::Checking, then raising after an opponent bets.
chop::Split the pot.
cold call::Calling a raise when you have no money in yet.
combinatorics|combos::Counting how many card combinations make up a hand. 6 for a pair, 16 for unpaired.
connectors::Two cards next to each other in rank, such as 8-7.
cooler::Two very strong hands meet and the money goes in whatever they do.
cutoff|CO::The seat to the right of the button.
dead money::Chips in the pot from players who have folded or are unlikely to win.
delayed c-bet::The preflop raiser checks the flop and bets the turn.
dominated|domination::Sharing a card with an opponent who has the better kicker, such as AJ against AK.
donk bet::Betting into the previous street's aggressor from out of position.
draw::A hand that needs another card to become strong.
drawing dead::No card can save you.
dry::A board with few possible draws, such as K-7-2 in three suits.
effective stack::The smaller stack in a pot. The most that can be won or lost.
equity::Your share of the pot on average if all the cards were dealt out now.
equity denial::Making live hands fold so that they cannot improve.
equity realisation::How much of your raw equity you actually collect. Better in position.
expected value|EV::What a decision earns on average over many repeats.
exploitative play|exploit::Deviating from balance to profit from a specific mistake.
fancy play syndrome::Making a clever play when a simple one earns more.
fish::A losing recreational player. Never say it at the table.
flat|flatted::To call rather than raise.
float::Calling a bet with a weak hand, planning to take the pot later.
flop::The first three shared cards.
fold::Give up the hand.
fold equity::The value that comes from the chance that opponents fold.
freeroll::A spot where you can win but not lose, such as the same straight with a flush draw on top.
gap concept::You need a stronger hand to call a raise than to make one.
geometric sizing::Betting the same fraction of the pot on every street so that stacks are in by the river.
GTO|game theory optimal::A strategy nobody can profit from. The equilibrium.
gutshot::A straight draw with one rank that completes it. Four outs.
hero::The player whose decision is being discussed. You.
hero call::Calling a big bet with a modest hand because you believe it is a bluff.
hijack|HJ::Two seats to the right of the button.
hole cards::Your two private cards.
HUD::Heads-up display: software that shows opponent statistics online.
ICM::Independent chip model. Converts tournament chips into prize money.
image::How opponents see your style right now.
implied odds::Money you expect to win on later streets when you hit.
in position|IP::Acting after your opponent.
indifference|indifferent::When two actions earn exactly the same.
isolation raise|iso-raise::Raising a limper to play against them alone.
kicker::The side card that decides between equal pairs.
LAG::Loose-aggressive: plays many hands and plays them hard.
limp::Just calling the big blind instead of raising.
maniac::A player who bets and raises almost everything.
MDF|minimum defence frequency::How much of your range must continue so that any-two-card bluffs do not profit. Pot ÷ (pot + bet).
merged|merged range::Betting strong and medium hands together. Suits small sizes.
mixed strategy::Taking different actions with the same hand some of the time.
monotone::A flop of a single suit.
muck::To fold, or the pile of folded cards.
multiway::Three or more players in the pot.
nit::A player who plays very few hands.
node lock::Forcing a solver to play a certain way, to find the best answer to a real leak.
nut advantage::Holding more of the best possible hands than your opponent.
nuts::The best possible hand on the board.
offsuit::Two cards of different suits.
open::The first raise before the flop.
open-ended|open-ender|OESD::Four cards in a row that can complete at either end. Eight outs.
out|outs::A card that improves you to the hand you need.
out of position|OOP::Acting before your opponent.
over-fold|overfold::Folding more often than the bet size justifies.
overbet::A bet larger than the pot.
overcard::A card higher than any on the board, or higher than your pair.
overpair::A pocket pair higher than every board card.
PFR::Preflop raise percentage.
pocket pair::Two hole cards of the same rank.
polarized::A range of very strong hands and bluffs with nothing between.
pot odds::The price of a call compared with the pot.
probe|probe bet::Betting into the preflop raiser on the turn after they checked back the flop.
range::All the hands a player can have in a spot.
range advantage::Your whole range has more equity than theirs.
rainbow::Three different suits on the flop.
rake::The fee the house takes from pots.
reg::A regular. Usually a competent player.
resulting::Judging a decision by how it turned out.
reverse implied odds::Money you lose later when you make a second-best hand.
risk premium::Extra equity needed to call in a tournament because busting costs prize money.
river::The fifth and last shared card.
RTA::Real-time assistance: using a solver while playing. Cheating.
runout::The turn and river cards.
satellite::A tournament whose prizes are tickets to a bigger one.
scare card::A card that could have improved your opponent.
semi-bluff::A bet with a hand that is probably behind but can improve.
set::Three of a kind made with a pocket pair.
showdown::Revealing hands after the last bet is called.
showdown value::Strong enough to win sometimes if nobody bets again, too weak to want a bet called.
slow roll::Delaying the reveal of a winning hand to tease an opponent. Terrible manners.
slow-playing|slow-play::Playing a strong hand passively to hide it.
small blind|SB::The smaller forced bet, one seat left of the button.
snap::To act instantly, as in snap-call.
solver::Software that computes equilibrium strategies.
SPR::Stack-to-pot ratio: effective stack divided by the pot on the flop.
squeeze::A big re-raise after someone opened and someone called.
stab::A bet at a pot nobody seems to want.
standard deviation::How widely results swing. About 90bb per 100 hands in 6-max no-limit.
steal::Raising from late position mainly to win the blinds.
straddle::A voluntary blind bet, usually double the big blind, before the cards.
string bet::Putting chips in with several motions without announcing. Not allowed.
suited::Two cards of the same suit.
TAG::Tight-aggressive: plays few hands and plays them hard.
tank::To think for a long time.
tell::Behaviour that gives away information.
thin value::A value bet that is only a small favourite when called.
tilt::Letting emotion make your decisions worse.
top pair::A pair made with the highest board card.
trips::Three of a kind with one hole card and a pair on the board.
turn::The fourth shared card.
two-tone::A flop with two cards of one suit.
UTG|under the gun::First to act before the flop.
value bet::A bet that wants worse hands to call.
variance::The natural swing of results around the average.
villain::Your opponent in a hand discussion.
VPIP::How often a player voluntarily puts money in before the flop.
wet::A board with many draws, such as 9-8-6 with two hearts.
whale::A very wealthy and very loose recreational player.
WTSD::Went to showdown percentage.`;
  const list = [], idx = {};
  raw.split('\n').forEach(l => { const [k, d] = l.split('::'), names = k.split('|'); const e = { t: names[0], d, al: names.slice(1) }; list.push(e); names.forEach(n => idx[n.toLowerCase()] = e); });
  G.GLOSS = { list, find: t => idx[t.toLowerCase()] };
})(typeof window !== 'undefined' ? window : globalThis);
