// Daily reflections: dates before CUTOVER (2026-12-18) use the original generator below, unchanged, so every old shared link shows what it always did.
// From CUTOVER on, src/lib/engine.js picks from the hand-written libraries in src/data/library.js (see that file to add or pin content).
import { seasonFor } from '../lib/season.js'; import { pick } from '../lib/engine.js'
const S = (...a) => a
const SETS = {
  christmas: [S('Kindness', 'the one gift that never needs wrapping', 'Notice who could use a gentle word today and be the one to offer it.'), S('Gratitude', 'the feast that turns an ordinary table into a celebration', 'Name three things you are thankful for, then tell one person.'),
    S('Family', 'not only who we come from, but who we choose to show up for', 'Make time this week for someone who quietly showed up for you.'), S('Forgiveness', 'the lightest thing you can carry into a new season', 'Set down one grudge today. You don’t have to win it to release it.'),
    S('Generosity', 'what begins where counting stops', 'Give time, attention or a meal today without keeping score.'), S('Togetherness', 'the real decoration of Christmas', 'Put the phones away for one meal and be fully present.'),
    S('Hope', 'a small light that grows when it is shared', 'Tell someone who is struggling that you are with them.')],
  newyear: [S('A fresh start', 'a blank page you are allowed to write slowly', 'Choose one gentle intention instead of a long list of resolutions.'), S('Gratitude', 'how the old year becomes a gift to the new one', 'Recall one thing you survived or celebrated this year.'),
    S('Growth', 'quiet work that often looks like patience', 'Thank yourself for one small way you grew this year.'), S('Hope', 'not a demand that the year be perfect, only that it begins', 'Take one small step today toward something you want more of.'),
    S('Kindness', 'the best resolution, because it can be repeated daily', 'Pick one kind habit and do it again tomorrow.'), S('Courage', 'looking back with thanks and forward with open hands', 'Write down one thing you would try if you weren’t afraid.'),
    S('Time', 'the one gift every year gives us equally', 'Decide who deserves more of yours this year.')],
  valentine: [S('Love', 'a verb before it is a feeling', 'Do one small thing today that shows love instead of saying it.'), S('Care', 'the quiet language of people who love well', 'Ask someone how they really are, and listen to the whole answer.'),
    S('Appreciation', 'affection put into words', 'Send a message that begins “I appreciate you because…”.'), S('Self-love', 'where every other love learns how to behave', 'Speak to yourself today the way you would to someone you cherish.'),
    S('Friendship', 'love without the pressure to be anything else', 'Tell a friend what they mean to you.'), S('Patience', 'the softest way to say “I choose you”', 'Choose understanding over being right, once, today.'),
    S('Honesty', 'the foundation every lasting love is built on', 'Share one true, kind thing you have been holding back.')],
  ramadan: [S('Patience', 'strength practised one day at a time', 'Pause before reacting today and choose the gentler response.'), S('Gratitude', 'the sweetest part of a simple meal shared at sunset', 'Thank someone who prepared, gave or helped this week.'),
    S('Charity', 'a light that returns to the one who gives it', 'Give quietly to someone in need today.'), S('Reflection', 'the stillness in which we hear ourselves again', 'Spend five quiet minutes with your thoughts.'),
    S('Forgiveness', 'a mercy we give so that we may receive it', 'Reach out with kind words to someone after a rift.'), S('Community', 'a table made bigger by every guest', 'Check on someone who might be alone today.'),
    S('Discipline', 'the freedom of choosing what matters', 'Pick one habit to improve and begin today.')],
  halloween: [S('Curiosity', 'the lantern that makes dark corners fun instead of frightening', 'Explore something new that you have been hesitant about.'), S('Courage', 'not the absence of fear, but showing up in costume anyway', 'Do one small thing today that makes your heart race.'),
    S('Imagination', 'the one costume that never goes out of style', 'Dream up something silly, just for the joy of it.'), S('Laughter', 'the best protection against anything that goes bump in the night', 'Share a joke with someone who needs it.'),
    S('Community', 'knocking on a door and finding sweetness waiting', 'Greet a neighbour you usually pass by.'), S('Play', 'permission to be someone else for one evening', 'Be playful today without explaining why.'),
    S('Change', 'the oldest magic of autumn', 'Let go of one thing that has outlived its season.')],
  after: [S('Gratitude', 'a habit that makes ordinary days feel full', 'Name three good things from today.'), S('Presence', 'the rarest present we can give', 'Give someone five minutes of undivided attention.'),
    S('Courage', 'taking the next small step without seeing the whole path', 'Spend two minutes on the thing you have been putting off.'), S('Rest', 'part of the work, not a break from it', 'Allow yourself one real pause today.'),
    S('Connection', 'what makes every day a little brighter', 'Message someone you haven’t spoken to in a while.'), S('Hope', 'a quiet decision to keep going', 'Remind yourself of one thing that went well lately.'),
    S('Joy', 'small, frequent and best when shared', 'Do something today just because it makes you smile.')] }
const FRAMES = [(t, m) => `${t} is ${m}.`, (t, m) => `Give ${t.toLowerCase()} freely: it is ${m}.`, (t, m) => `Remember this season that ${t.toLowerCase()} is ${m}.`]
const mod = (i, n) => ((i % n) + n) % n, di = iso => Math.floor(Date.parse(iso) / 864e5)
const legacyReflectionFor = iso => { const i = di(iso), md = iso.slice(5); let k = seasonFor(md).key
  if (k === 'newyear' && md >= '12-26' && md <= '12-31' && i % 2) k = 'christmas' // late Dec: wishes for both
  const L = SETS[k] || SETS.after, [t, m, a] = L[mod(i, L.length)]; return { q: FRAMES[mod(Math.floor(i / L.length), 3)](t, m), r: a, c: t } }
export const reflectionFor = iso => pick(iso, legacyReflectionFor)
const CH = [['Send a thoughtful message', "Message someone you haven't spoken to in a while and tell them you're thinking of them.", 'Connection'], ['Appreciate a helper', 'Thank someone who has helped you, and be specific about how.', 'Gratitude'],
  ['Call a loved one', 'Give someone five minutes of undivided attention on a call.', 'Family'], ['Give without expecting', 'Help someone today in a way they cannot repay.', 'Generosity'],
  ['Three gratitudes', 'Write down three things you are grateful for.', 'Gratitude'], ['Compliment sincerely', 'Give a genuine compliment to someone who rarely hears one.', 'Kindness']].map(([t, d, c]) => ({ t, d, c }))
export const challengeFor = iso => CH[mod(di(iso), CH.length)]
export const archiveDates = today => { const o = []; for (let t = Date.parse(today); o.length < 14; t -= 864e5) o.push(new Date(t).toISOString().slice(0, 10)); return o }
export const prettyDate = iso => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })
