// GREETING CARD MESSAGES: written by hand, organised Occasion -> Tone -> Messages. No AI service is involved.
// These are for the card maker only. The Wishes pages (src/seo/data.js) and the Daily Reflections (src/data/library.js) have their own, different writing.
// Add a message: append a string to the right list (APPEND ONLY: a shared link remembers a message by its position, so never reorder or delete).
// Each message appears under the occasion heading on the card, so it should read well after "Dear <name>," and before "With love, <sender>".
// Keep each message under ~165 characters so it fits every card design. src/lib/validate-cards.js (npm run test:cards) checks length, occasion fit and duplicates.
export const MESSAGES = {
  "christmas": {
    "heartfelt": [
      "You may not notice the difference you make, but I do. This Christmas, you deserve to be looked after as well as you look after others.",
      "Christmas makes me stop and count what is good, and you came to mind quickly. Thank you for your kindness. It has mattered more than you know.",
      "If this year has been a lot, set it down for a while. Nobody needs you to hold everything together on Christmas.",
      "I hope there is someone beside you this Christmas who asks how you really are, and has time to hear the whole answer.",
      "I could have just said Merry Christmas, but I also want you to know this: my life is better for having you in it.",
      "I hope Christmas gives you a chance to feel cared for, not just be the person making everything happen for everyone else.",
      "Some of my favourite things about this year have your name somewhere in them. Thank you for being part of it. Merry Christmas.",
      "If Christmas feels different this year, that is okay. I hope you find a little comfort in the people and memories that matter.",
      "You have been there in ways you may not even remember. I hope today reminds you that people show up for you too.",
      "Wishing you a Christmas with good food, familiar voices and at least one moment you wish you could keep a little longer."
    ],
    "friendly": [
      "Merry Christmas! Go and claim one whole afternoon where nobody needs anything from you. You have definitely earned it.",
      "Big Christmas hug coming your way. You are easy to talk to and fun to be around, and that is a rarer mix than you think.",
      "How is your Christmas going? I want the highlights, the small disasters and the best thing you ate. Call me when it calms down.",
      "Sending you Christmas cheer and zero pressure to reply quickly. Enjoy your people, and we can swap stories later.",
      "You are officially invited to stop being sensible until Christmas is over. Have the extra slice and sing the wrong words.",
      "I hope you get the seat you want, the food you were hoping for and absolutely no one asking you to run an errand. Merry Christmas!",
      "Christmas would be better with you around, but I will settle for a proper catch-up and all the pictures you take today.",
      "Save me a story from today. I want to hear what went well, what went wrong and who fell asleep first. Merry Christmas!",
      "Hope your day has more laughter than chores and more good food than you can reasonably finish. Enjoy every bit of it.",
      "Sending love your way. If the family gathering gets loud, remember you can always take a short break and call me."
    ],
    "romantic": [
      "I love the lights and the music, but the part of Christmas I keep looking forward to is a quiet minute with you.",
      "Everyone else can have the big surprises. Give me your laugh, your hand in mine and nowhere we need to rush to. Merry Christmas.",
      "This Christmas, I want you to feel as chosen as you make me feel. Not just today, but on all the plain days after it.",
      "I still catch myself looking for you across a crowded room. Merry Christmas to the one I always hope to end up beside.",
      "If you are wondering what I want for Christmas, it is time with you: unhurried, a little silly and completely ours.",
      "I do not need Christmas to be perfect. If I get to spend part of it with you, that is already more than enough.",
      "You make ordinary days feel worth looking forward to. I cannot wait for another Christmas and all the ordinary days with you.",
      "My favourite part of this season is having someone I can share the quiet moments with. I am glad that person is you.",
      "I hope you feel loved in all the little ways today. I will keep finding new ways to remind you, long after Christmas.",
      "If I could keep one thing from this Christmas, it would be the feeling of being right beside you."
    ],
    "funny": [
      "Merry Christmas! May you have a brilliant answer ready for every relative who asks what you are doing with your life.",
      "I did think about getting you a very expensive Christmas present. Please enjoy the thought. It was one of my best.",
      "May all your Christmas lights work on the first try. If they do not, I was never here and I know nothing about tangled wires.",
      "Santa checked the list twice and still has questions about you. I vouched for you, so please try to act normal.",
      "Congratulations on reaching the Christmas season, when eating dessert for breakfast is suddenly called being festive.",
      "Wishing you a Christmas full of good food and relatives who ask fewer questions. May your answers remain short and convincing.",
      "May your Christmas be merry, your phone battery survive the family photos and nobody ask you to fix the television.",
      "I hope Santa brings you everything on your list. If not, please remember that I also had a budget this year.",
      "Enjoy the food, take the pictures and pretend you did not hear anyone mention washing the dishes. Merry Christmas!",
      "May your leftovers last long enough to save you from cooking, and may nobody claim the last piece without asking."
    ],
    "professional": [
      "Merry Christmas. Thank you for the care you bring to your work; it makes things easier for the people around you.",
      "As Christmas approaches, here is to closing the laptop with a clear mind and giving your evenings back to the people who matter.",
      "Working with you is a real pleasure. Have a restful Christmas, and may the new year get off to an easy start.",
      "Everyone here appreciates your confidence in our team. Have a very happy Christmas with the people closest to you.",
      "Season’s greetings! May the Christmas period leave everyone on your side with time to recharge, and an inbox that can wait.",
      "Thank you for the thought and care you bring to our work together. Wishing you a peaceful Christmas and a good start to the new year.",
      "I hope the holiday gives you time away from deadlines and a chance to enjoy the people and things that matter outside work.",
      "It has been a pleasure working with you this year. Wishing you and your family a restful and happy Christmas.",
      "Warm Christmas wishes to you and your team. Thank you for the trust, cooperation and care you have shared throughout the year.",
      "May the break bring you proper rest and time to return with fresh energy. Season’s greetings to you and yours."
    ]
  },
  "newyear": {
    "heartfelt": [
      "Before the new year gets busy, one thing: I am glad you are here. Your presence makes more difference than you might realise.",
      "The whole year can stay a mystery for now. May you find courage for the next step, and people who cheer when you take it.",
      "If last year asked too much of you, may this one give something back: easier breathing, better sleep and real reasons to smile.",
      "This new year, please be proud of yourself, not only for what you finish but also for the way you keep trying.",
      "As the year turns, know that my wish for you is not perfection. It is that you feel supported whenever life gets hard.",
      "I hope this year is kinder to the parts of you that have been tired for a while. You deserve some easier days.",
      "You do not have to have everything figured out by January. Take the next step when you are ready; I will be cheering you on.",
      "Whatever this year brings, I hope you never mistake a difficult season for a failed life. There is still so much ahead of you.",
      "I am grateful our paths crossed. May this year bring you more moments when you feel understood, appreciated and at peace.",
      "Here is to a year with fewer things to carry alone and more people who make the load feel lighter."
    ],
    "friendly": [
      "Happy New Year! Let’s actually make those plans this time. You pick a date, I will act surprised that we both kept it.",
      "New year, same invitation: send me your good news, your odd questions and your very dramatic updates. I am ready for all of it.",
      "May this year surprise you in the best way, like finding money in a pocket, only much bigger. Happy New Year, friend!",
      "What is one thing you want to try this year? Tell me, and I will be your loudest and least qualified supporter.",
      "The calendar has reset, but you do not have to. You are already pretty great company. Happy New Year!",
      "Happy New Year! I hope we make more time for the plans we keep talking about. I am holding you to at least one of them.",
      "Wishing you a year of good surprises, useful lessons and stories we will laugh about when we catch up.",
      "May your year include money that stays in your account, plans that actually happen and people who bring out your best.",
      "New year, same friendship. I am still here for the celebrations, the rants and the random messages that start with “guess what”.",
      "I hope you try something new this year, even if it is just saying yes to a plan before asking for all the details."
    ],
    "romantic": [
      "The new year will bring things neither of us can predict. What I do know is that I want to keep choosing you through them.",
      "When the clock reaches midnight, the wish I will be making is simple: more chances to make you feel loved.",
      "I do not need a grand plan for us this year. I want to listen better, laugh with you often and never treat your love as a given.",
      "Happy New Year, love. I am curious about who you are becoming, and I would love a front-row seat while you get there.",
      "Some people start January with a list. Mine begins with calling you more, holding you longer and saying thank you out loud.",
      "I am not asking the new year to be easy. I just want us to keep being honest, patient and kind to each other through it.",
      "Another year with you to learn, laugh and make memories. I would choose that again without needing to think twice.",
      "I hope we make room for the big plans and the small things too: slow mornings, long talks and doing nothing together.",
      "The year ahead is unknown, but one thing is clear to me: I want to keep building a life that has you in it.",
      "Thank you for being part of my days. I hope I make you feel as loved and considered as you make me feel."
    ],
    "funny": [
      "Happy New Year! I have set realistic goals: drink some water, reply to one message on time and accept applause.",
      "May your New Year resolutions be gentle enough to survive the second week of January. Mine are already asking for a lawyer.",
      "I was going to become a whole new person at midnight, but the download failed. See you for another year of the original.",
      "Happy New Year! May you write the correct date on your first try and never again discover a meeting five minutes late.",
      "You bought that exercise mat for the person you planned to become. May this be the year that person finally shows up. Happy New Year!",
      "Happy New Year! May your alarm be easier to wake up to and your bank app show fewer reasons to practise deep breathing.",
      "Here is to keeping at least one resolution past January. I believe in us, although the evidence is not strong.",
      "May this year bring you good health, good news and the ability to remember why you walked into a room.",
      "Wishing you twelve months of fewer “quick questions” that turn into meetings. Happy New Year!",
      "May your plans be realistic, your weekends feel long and your delivery arrive before you start checking the tracking page."
    ],
    "professional": [
      "Happy New Year. I look forward to the ideas and progress ahead, and hope you also have room for a healthy pace.",
      "Thank you for making collaboration straightforward and worthwhile. I wish you a confident and rewarding start to the year.",
      "As January begins, may your priorities be clear, your efforts recognised and your next opportunity a good one.",
      "With appreciation for your continued trust, we wish you and your organisation a healthy and successful New Year.",
      "May the year ahead offer meaningful work, thoughtful teamwork and achievements you can be genuinely proud of. Happy New Year.",
      "Thank you for the opportunity to work together. I wish you a year of sound decisions, steady progress and work worth being proud of.",
      "May the year ahead bring your team clear priorities, good collaboration and the support needed to do its best work.",
      "I appreciate the trust you have placed in us. Wishing you and your colleagues a productive and rewarding year ahead.",
      "Here is to practical ideas, strong partnerships and progress that makes a real difference. Happy New Year.",
      "Wishing you a healthy start to the year and continued success in the work that matters most to you."
    ]
  },
  "valentine": {
    "heartfelt": [
      "You make people feel welcome without making a fuss about it. This Valentine’s Day, I hope that same warmth finds its way to you.",
      "Love can be as simple as someone noticing when you go quiet. Thank you for being a person who pays attention.",
      "However today looks, you are loved for who you are, not for how much you manage to do for everyone. Happy Valentine’s Day.",
      "Valentine’s Day felt like a good excuse to be honest: I care about you a lot, and I do not want you to have to guess.",
      "You have a gentle way of making things feel less heavy. I appreciate that about you, today and well beyond Valentine’s Day.",
      "You have a way of making people feel that they matter. I hope someone makes you feel that way today too.",
      "I do not say it often enough, but I am grateful for the place you have in my life. Happy Valentine’s Day.",
      "You do not need to be cheerful or have everything together to be loved. I hope you remember that today.",
      "Some people make life feel less lonely just by being themselves. You are one of those people to me.",
      "Whether today is full of plans or just another day, I hope you know how much you are appreciated."
    ],
    "friendly": [
      "Happy Valentine’s Day! No flowers required. Just accept my unfiltered opinions, questionable voice notes and very solid loyalty.",
      "Friendship deserves a slice of the Valentine’s attention too, so here is mine: you are brilliant, and I like having you around.",
      "This Valentine message is strictly platonic and completely sincere: time with you is one of my favourite ways to spend a day.",
      "Romance can have the roses. I am celebrating the friend who will tell me the truth and still help me choose what to eat.",
      "If anyone asks, you do have a Valentine: a friend who thinks the world of you and would happily share dessert.",
      "Happy Valentine’s Day to the friend who can make a simple outing turn into a story we keep telling. More of those, please.",
      "You are one of my favourite people to share good news, bad jokes and food recommendations with. That is a lot of important work.",
      "No romantic plot here, just a genuine reminder that I am lucky to have you as a friend. Happy Valentine’s Day!",
      "Some friendships deserve flowers too. Consider this your reminder that you are loved and very much appreciated.",
      "Thanks for being the kind of friend I can talk to without rehearsing what to say first. Hope your day is a good one."
    ],
    "romantic": [
      "I love how your face changes when something delights you. I would happily spend a long time finding more things that do it.",
      "Happy Valentine’s Day. Being close to you makes me softer, braver and far more likely to smile at my phone for no clear reason.",
      "Love is in the way you say my name and remember the tiny things. I notice, and it gets to me every single time.",
      "I do not want a perfect romance. I want this honest one with you, where we can be silly, make up and keep learning each other.",
      "Some days I love you loudly. Other days it is just a warm certainty underneath everything. Today I wanted you to hear it.",
      "I love that I can be completely myself with you. That kind of comfort is not something I take for granted.",
      "You are still the person I want to tell when something funny happens, when something goes wrong and when nothing much happens at all.",
      "I hope today feels like us: honest, warm and full of the little things that make being together so good.",
      "I notice the effort you make, even in the small things. Thank you for loving me in ways that feel like home.",
      "I would rather keep choosing you on ordinary Tuesdays than make one perfect Valentine’s Day and forget the rest."
    ],
    "funny": [
      "You are my Valentine because you are lovely, funny and know that asking for a taste does not mean taking half my food.",
      "I wanted to write something deeply romantic, but then I got distracted thinking about you. Also snacks. Happy Valentine’s Day!",
      "Be my Valentine. Benefits include compliments, bad dancing and someone who will listen patiently to your side of the story.",
      "My love for you is strong enough to watch you choose a film for forty minutes and only sigh twice. Happy Valentine’s Day.",
      "I looked for a gift as charming as you, but the shop had nothing that could also lose its keys while holding them.",
      "Happy Valentine’s Day! I like you enough to share my food, but let us not get carried away and test that promise.",
      "You had me at hello. The fact that you also know where to get good food has made this relationship even stronger.",
      "I love you more than I love sleeping in. Please understand the size of that statement.",
      "You are my favourite notification, even when you send “we need to talk” and make my heart stop for three seconds.",
      "Roses are nice, but have you considered bringing snacks and not asking me what I want to eat?"
    ],
    "professional": [
      "Happy Valentine’s Day. In the spirit of appreciation, thank you for treating colleagues with patience and genuine respect.",
      "A kind workplace is built from everyday actions, and yours count. Have a pleasant Valentine’s Day.",
      "On Valentine’s Day, we send friendly regards to you and your team, with sincere appreciation for the goodwill you show.",
      "Your considerate approach makes working together easier. I wanted to recognise it and wish you a lovely Valentine’s Day.",
      "Warm Valentine’s greetings. I appreciate your clear communication and the generosity you bring to shared work.",
      "A little appreciation goes a long way. Thank you for the respect and consideration you bring to our working relationship.",
      "Wishing you a pleasant Valentine’s Day and thanking you for the kindness you show the people you work with.",
      "Today is a good reminder to value the people who make work better. Thank you for being one of them.",
      "Warm wishes to you and your team. May the day bring a welcome reminder that good relationships matter.",
      "Thank you for your thoughtful collaboration. It is a pleasure working with people who treat others with care."
    ]
  },
  "ramadan": {
    "heartfelt": [
      "May Ramadan give you room to lay your worries before God and return to your day with a calmer heart. You are in my thoughts.",
      "During the long hours of your fast, may you have patience for yourself as well as for others. Ramadan Mubarak.",
      "May this month meet you where you are. Even small acts of prayer and kindness can carry great sincerity. Ramadan Mubarak.",
      "You have a generous nature. This Ramadan, may every bit of that giving be accepted, and may your own needs be cared for too.",
      "Some Ramadans stir up tender memories. If this is one, may comfort and good company find you before the fast is broken.",
      "May this Ramadan give you space to speak honestly in your prayers and find comfort in knowing you are heard.",
      "I pray the quiet efforts nobody sees are accepted, and that this month brings relief to the worries you rarely talk about.",
      "May you leave this Ramadan with a softer heart, stronger faith and more patience for yourself and the people around you.",
      "If the month feels difficult in any way, may you find support without feeling you have to explain everything. Ramadan Kareem.",
      "May your home have enough, your heart feel settled and your prayers bring you closer to the things that matter."
    ],
    "friendly": [
      "Ramadan Mubarak, friend! How are you holding up? Tell me the truth about suhoor: did you actually wake up in time?",
      "Thinking of you this month. No need to reply quickly; save your energy, and we can catch up whenever it suits you.",
      "Here is an open offer for Ramadan: if an errand is standing between you and a calm iftar, hand it to me.",
      "Checking in on my fasting friend. I hope today is kind, your suhoor keeps you going and your evening feels wonderfully unhurried.",
      "Would you like company after iftar one evening this month? I would love to hear how you are doing, whenever you are free.",
      "Ramadan Kareem! I hope your days go smoothly, your evenings are peaceful and you get to share iftar with good company.",
      "Wishing you a Ramadan with more calm than rush, more meaningful conversations and plenty of reasons to be grateful.",
      "May your favourite people remember to check on you, especially on the long days. Sending warm Ramadan wishes.",
      "I hope you find time for worship, rest and the people who make you laugh. You deserve all three this month.",
      "Ramadan Mubarak, friend. May the month bring good things to your home and make the hard things a little easier."
    ],
    "romantic": [
      "My love, may Ramadan strengthen your faith and give your heart rest. I am ready to support you with patience and care.",
      "As you wake for suhoor, know that someone is thinking tenderly of you. May your fast and your prayers bring you peace.",
      "This month, I want my love to make things easier: a thoughtful check-in, space for prayer and a listening ear after iftar.",
      "I admire the sincerity you bring to what matters. May Ramadan reward your efforts, and may we grow in kindness together.",
      "You are in my prayers before the fast begins and when it ends. I ask for your wellbeing, your faith and every good thing for us.",
      "Making du’a for you is one of the quiet ways I show my love. May Allah keep guiding and protecting you.",
      "I hope we keep encouraging each other toward what is good, not only this Ramadan but long after it ends.",
      "May our home be filled with patience, gentle words and the kind of peace that makes worship easier. Ramadan Kareem, my love.",
      "I am grateful to share this month with you. May Allah accept our efforts and help us become better to each other.",
      "Even in the busy moments of Ramadan, I hope we keep finding small chances to care for one another."
    ],
    "funny": [
      "Ramadan Mubarak! May your suhoor alarm succeed on the first ring, without needing its five equally determined friends.",
      "If you start discussing iftar recipes much too early, I will understand. Planning is a noble hobby. Have a lovely Ramadan.",
      "Enjoy your iftar without anyone commenting on how much you eat. You have waited all day; let the food speak for itself.",
      "To the person checking the sunset time again: it has not moved since the last check. You are doing great. Ramadan Kareem!",
      "May nobody ask you, “Not even water?” more than once this Ramadan. You deserve protection from that repeat episode.",
      "Ramadan Kareem! May your alarm wake you for suhoor before your dreams become too interesting to leave.",
      "Wishing you a peaceful Ramadan and an iftar plate that does not require three trips to the kitchen.",
      "May your favourite dates be ready, your water bottle be nearby after sunset and your family group chat stay helpful.",
      "Ramadan Mubarak! May the food be ready on time and nobody ask you to run an unexpected errand just before iftar.",
      "May your patience stay strong, your plans stay simple and your post-iftar sleep be deeply satisfying."
    ],
    "professional": [
      "Ramadan Mubarak. May it be a month of reflection and wellbeing, and know that we are glad to plan work around what matters.",
      "May Ramadan be peaceful and fulfilling for you. If moving a meeting would make your day easier, please just say.",
      "As Ramadan begins, we send our respect and our hope that the weeks ahead enrich your spirit.",
      "With warm Ramadan greetings, thank you for your collaboration. May this month bring you calm and strength.",
      "To colleagues observing Ramadan, may your fasting and acts of generosity be deeply rewarding. We extend our sincere respect.",
      "Ramadan Kareem to you and your family. Wishing you a month of reflection, good health and meaningful time with loved ones.",
      "To everyone observing Ramadan, may the month bring peace, strength and renewed purpose. Warm wishes from our team.",
      "Wishing you a blessed Ramadan. May your work and personal commitments find a comfortable balance throughout the month.",
      "May this month bring you and your colleagues patience, understanding and moments of rest. Ramadan Mubarak.",
      "With respect and warm wishes for Ramadan, may your prayers be accepted and your home be blessed with peace."
    ]
  },
  "eid": {
    "heartfelt": [
      "Eid Mubarak. May every quiet effort you made, including the ones nobody else saw, be accepted and answered with mercy.",
      "On this Eid, may gratitude come easily and may you be surrounded by people who make room for every part of who you are.",
      "Celebrations can stir both joy and longing. Whatever your heart holds today, may Eid offer it tenderness and company.",
      "Not every kindness gets noticed, but none is wasted. Eid Mubarak, and may goodness reach you in ways you did not expect.",
      "May this blessed day restore your energy and give you peace about the prayers you are still waiting to see answered.",
      "I hope today brings you the kind of happiness that stays with you after the visitors have gone and the house grows quiet.",
      "May Allah accept the prayers you made privately and grant you the good you have been asking for. Eid Mubarak.",
      "If someone is missing from your table today, I hope their memory is held with love and that you are surrounded by care.",
      "You have made room for others in so many ways. I pray this Eid brings people who make room for you too.",
      "May the joy of Eid reach every part of your home, including the things you have been quietly hoping will get better."
    ],
    "friendly": [
      "Eid Mubarak, friend! I expect at least one outfit photo, one food update and a full report on who took the longest to get ready.",
      "Happy Eid! Go and enjoy your people. When the celebrations calm down, let’s meet up and save the best stories for each other.",
      "You made it to Eid! I hope breakfast feels exciting again and your day is packed with the company you enjoy most.",
      "Sending an Eid hug from me to you. I hope you laugh a lot, eat well and get a chance to sit down between all the visits.",
      "Just popping in to say Eid Mubarak. You are a lovely friend to have, and I hope today is very good to you.",
      "Eid Mubarak! I hope you get to see the people you have missed, eat something lovely and take a proper break.",
      "Wishing you a day full of good company, familiar jokes and enough time to enjoy the celebration without rushing.",
      "May your Eid outfit come together easily, your pictures turn out well and your favourite people be close by.",
      "Eid Mubarak, my friend. I hope the day gives you a reason to smile and a few moments worth remembering.",
      "Sending you warm Eid wishes. If you are sharing food today, I hope there is plenty and everyone gets their favourite."
    ],
    "romantic": [
      "Eid Mubarak, love. Seeing joy settle on your face would make my celebration feel complete, whether we are near or far.",
      "I thanked God for many things today, and you were high on the list. May your Eid be blessed and beautifully calm.",
      "You look lovely when you dress for Eid, but it is your kindness that keeps drawing me closer. I hope you feel adored today.",
      "May our love be generous, patient and mindful of what we have been given. Eid Mubarak to the one I cherish.",
      "Amid the greetings and visits, I hope we find a small moment to celebrate each other. I love being able to call you mine.",
      "I am grateful for the life we are building, one ordinary day at a time. May Allah keep goodness between us. Eid Mubarak.",
      "My prayer today is that we keep growing in faith and in the way we care for each other. Eid Mubarak, my love.",
      "I hope this Eid gives us time to slow down, enjoy each other and thank Allah for the good we share.",
      "You make even a busy celebration feel calmer. I am thankful to have you beside me today and in the days ahead.",
      "May Allah bless our home with patience, laughter and a love that shows up in the small things. Eid Mubarak."
    ],
    "funny": [
      "Eid Mubarak! May your phone survive the group chat, where everyone appears determined to send the same greeting twelve times.",
      "Happy Eid! I hope you pace yourself heroically for exactly one plate, then make your next decisions with full confidence.",
      "May your Eid gifts arrive generously and stay in your hands a little longer. I realise the second part may require a separate miracle. Eid Mubarak!",
      "On Eid, one does not “just drop by.” One sits, accepts refreshments and leaves three farewells later. Enjoy your visits!",
      "May every celebration photo catch your good side, especially the one someone insists on taking while your mouth is full.",
      "Eid Mubarak! May your visitors arrive with good manners and leave with takeaway containers only after asking.",
      "Wishing you a beautiful Eid and the rare achievement of getting everyone ready for a family photo at the same time.",
      "May your plate be full, your outfit stay clean and nobody ask you to deliver food to five different houses.",
      "Eid Mubarak! I hope you enjoy every visit and still manage to save a little energy for the people you like most.",
      "May the only difficult decision today be which dish deserves a second helping. Have a lovely Eid!"
    ],
    "professional": [
      "Eid Mubarak. We extend sincere greetings to you and your loved ones and hope the celebration brings lasting contentment.",
      "Let the work questions wait; they will survive. Enjoy a happy Eid and come back refreshed. Kind regards to your family.",
      "Your professionalism is valued here. As you mark this blessed day, we send our sincere respect and warm Eid greetings.",
      "To everyone celebrating, may Eid offer restful time, meaningful connection and joy shared with family and community.",
      "With warm Eid greetings, we wish you good health and happiness. Thank you for the thoughtful way you work with us.",
      "Eid Mubarak to you and your family. Wishing you a peaceful celebration and continued wellbeing.",
      "Warm Eid greetings to you and your colleagues. May the occasion bring rest, joy and time with those who matter.",
      "We appreciate your partnership and send our best wishes to everyone celebrating Eid in your organisation.",
      "May this Eid be a welcome opportunity to reconnect with family and friends. Wishing you a joyful celebration.",
      "With sincere respect, we wish you a blessed Eid and a year ahead filled with good health and progress."
    ]
  },
  "easter": {
    "heartfelt": [
      "If hope has felt far away lately, I pray Easter brings it a little closer. Nobody has to be cheerful to deserve care.",
      "Easter makes me think of second chances. I hope you can offer yourself one, without punishing yourself for what did not work.",
      "I pray the joy of Easter reaches beyond the service and the meal, into the places where you have been quietly struggling.",
      "Thank you for the grace you show when people need it. This Easter, may you receive kindness without feeling you must earn it.",
      "May Easter give you a moment of real peace, the sort that lets your shoulders drop and reminds you that you are not alone.",
      "May the hope of Easter meet you where you are, not where you think you should be. Wishing you comfort and renewed faith.",
      "I pray the message of Easter gives you strength for the things you cannot change and courage for the things you can.",
      "May you feel the love of God in ordinary moments too: a kind word, a helping hand and the chance to begin again.",
      "If this season finds you carrying a quiet worry, I hope Easter brings someone who listens and reminds you that you are not alone.",
      "Wishing you a meaningful Easter and the reassurance that even after a difficult season, new beginnings are possible."
    ],
    "friendly": [
      "Happy Easter! I hope you get a slow start, excellent company and first pick of the chocolate. Tell me what you get up to.",
      "Sending you a cheerful Easter hello. Whether you are celebrating at church or relaxing at home, I hope it feels good.",
      "Easter catch-up pending! Gather your funny stories and any surplus treats, and we will sort both out when you are free.",
      "This Easter break, do one thing purely because you enjoy it. No improving yourself, no being useful. Just fun.",
      "Thinking of you this Easter, friend. Have a lovely time, and do not let anyone talk you into washing all the dishes.",
      "Happy Easter! I hope you get a good meal, a little rest and time with people who make you feel at home.",
      "Wishing you a lovely Easter, with enough chocolate to share and enough quiet time to enjoy the day.",
      "Hope the long weekend gives you a chance to slow down and do something you have been putting off for yourself.",
      "Happy Easter, friend. May the day bring good news, kind company and a reason to laugh until your cheeks hurt.",
      "Sending you a warm Easter greeting. I hope something small happens today that makes the whole day feel brighter."
    ],
    "romantic": [
      "Easter speaks to me of hope, and loving you gives me a tender reason to look forward. I pray your heart feels peaceful today.",
      "I want our love to have room for forgiveness, fresh starts and ordinary kindness. Happy Easter, my love.",
      "You do not have to hide the tired or uncertain parts from me. May Easter renew you, and may my love help you feel safe.",
      "If I could fill an Easter basket for you, I would add time together, a long hug and something chocolate for practical reasons.",
      "Happy Easter, sweetheart. I am grateful for the warmth between us and excited for all the ways we can still care for each other.",
      "I am thankful for the hope we share and the way we keep showing up for each other. Happy Easter, my love.",
      "May this Easter remind us to be patient with each other and never take the chance to begin again for granted.",
      "You make the good days sweeter and the difficult ones easier to face. I am grateful for you this Easter and always.",
      "I pray our love keeps growing in kindness, honesty and faith. Wishing you a peaceful Easter.",
      "Today reminds me that hope can return. I am glad I get to share that hope and so many ordinary days with you."
    ],
    "funny": [
      "Happy Easter! May you locate every hidden egg before one announces itself by smell several weeks from now.",
      "I planned to save you some Easter chocolate. Please focus on the planning, which was generous, and not on the evidence.",
      "May your egg hunt be fair, your competitors reasonably sized and nobody produce a suspiciously detailed map.",
      "Easter is here to prove that adults can be extremely competitive about a tiny foil egg behind a chair. Good luck!",
      "Hoppy Easter! I recommend biting the ears off your chocolate bunny first, so it cannot hear you return for the rest.",
      "Happy Easter! May you find the hidden eggs before the children do, or at least before anyone blames you for hiding them badly.",
      "Wishing you a peaceful Easter and a chocolate supply that lasts longer than your promise to save some for later.",
      "May your Easter be full of good food, comfortable clothes and no one asking you to explain where the last egg went.",
      "Hope the only thing hopping around your home today is a cheerful Easter bunny and not your unfinished to-do list.",
      "Happy Easter! Remember, sharing chocolate is a choice. A kind choice, but still a choice."
    ],
    "professional": [
      "Happy Easter. May the break bring rest, a fresh perspective and uninterrupted hours with the people important to you.",
      "With appreciation for your contribution, we wish you a peaceful Easter and a comfortable return when you are ready.",
      "To you and your colleagues, warm Easter greetings. May this season of renewal offer encouragement and well-earned rest.",
      "It is good to work with someone so considerate. Have a relaxing Easter, with plenty that restores your energy.",
      "We extend respectful Easter wishes to you and your household, with gratitude for the trust that supports our work together.",
      "Wishing you and your family a peaceful Easter and a refreshing break from the usual routine.",
      "To colleagues celebrating, may Easter bring renewed hope, meaningful time with loved ones and a restful holiday.",
      "Thank you for the care you bring to our work together. Wishing you a pleasant and meaningful Easter.",
      "May the Easter season bring your team encouragement, renewed energy and a little time to pause and reflect.",
      "Warm Easter wishes to you and yours. May the holiday be peaceful and the days ahead bring fresh perspective."
    ]
  },
  "halloween": {
    "heartfelt": [
      "Even without a mask, you have a talent for bringing people out of their shells. May Halloween give that joy back to you.",
      "Costumes and noise, or a cosy evening with someone you trust? Whichever you choose, may your Halloween feel welcoming.",
      "You make room for people to be a bit unusual, and that is a lovely gift. Have a happy Halloween being completely yourself.",
      "Spooky nights are better when you have someone looking out for you. I hope you feel that warmth this Halloween.",
      "May Halloween bring you a reason to play again, to make something strange and laugh without worrying how silly it looks.",
      "I hope tonight gives you a chance to be playful, laugh loudly and enjoy being around people who let you be yourself.",
      "You bring a good kind of energy wherever you go. I hope Halloween brings some of that fun right back to you.",
      "Whatever costume you choose, I hope you feel comfortable, confident and free to enjoy the evening.",
      "Wishing you a night of happy memories, safe journeys home and people who make even the ordinary bits fun.",
      "I hope you find a little magic in the simple things tonight: a good laugh, a kind face and a treat you did not have to share."
    ],
    "friendly": [
      "Happy Halloween! Send me your costume photo immediately. If there is no costume, send your most convincing haunted face.",
      "Your mission tonight: find good candy, hear one ridiculous story and report back before the ghosts change their versions.",
      "Boo, friend! Are you out causing harmless mischief or guarding the snacks in your pyjamas? Both are respectable Halloween careers.",
      "I saved you a very imaginary spot on my broom. Enjoy the Halloween fun, and tell me who had the cleverest costume.",
      "Hope your Halloween has just enough mystery to be exciting and absolutely no mystery about where the good sweets are.",
      "Hope your Halloween plans are more fun than complicated and your costume does not become uncomfortable halfway through the night.",
      "Save me a picture of the costume. I want to see how much effort went into looking like someone who has no bills.",
      "Have a brilliant Halloween! May you find the best treats and avoid the one house that gives out raisins.",
      "Wishing you a fun night with good company, easy laughs and no awkward explanation of your costume.",
      "If you need a partner for a last-minute costume idea, I am available, although my creative skills are mostly tape and confidence."
    ],
    "romantic": [
      "If the scary film gets too much, you can borrow my shoulder. I may scream too, but we will be very cute about it.",
      "There is some sort of enchantment in the way you smile at me. I have no plans to break it. Happy Halloween, love.",
      "I would follow you through a haunted house, holding your hand and pretending that was entirely for your benefit.",
      "You can be a vampire, a witch or a sheet with eyeholes. I will still want to steal a kiss before the Halloween night ends.",
      "Halloween is for disguises, but I love the person underneath yours: the one I get to flirt with when the mask comes off.",
      "You are the only person I would happily share my favourite sweets with. That is how you know this is serious.",
      "I would choose a quiet night with you over any haunted house. At least with you, I know what is making me scream.",
      "You look good in every costume, but I still like you best when you are just being yourself.",
      "Let us make a little Halloween tradition of our own: good food, a silly film and staying close when the scary part starts.",
      "You make even the spooky season feel warm. I am glad I get to spend it with you."
    ],
    "funny": [
      "Happy Halloween! If a ghost visits, ask it to contribute towards the bills before it starts opening your cupboards.",
      "This Halloween, I am dressing as someone who answers emails promptly. Nobody will recognise me, and frankly, neither will I.",
      "May your costume have pockets, your bathroom trips be simple and your witch hat fit through every doorway.",
      "You know the haunted house is modern when the ghost stops at the top of the stairs to complain about the weak internet.",
      "I checked under the bed for Halloween monsters. Found one old receipt and a missing sock, which was upsetting in a new way.",
      "Happy Halloween! May your costume survive the night and your shoes forgive you for the choices you made.",
      "I hope your candy bag is heavy and your walk home is short. These are the real signs of a successful Halloween.",
      "Tonight I am dressing as a responsible adult. It is a very scary costume and nobody believes it.",
      "May the ghosts be friendly, the snacks be plentiful and the group chat agree on where to meet for once.",
      "If your costume needs explaining, just say it is a limited-edition character. Confidence solves most things."
    ],
    "professional": [
      "Happy Halloween to you and your colleagues. I hope today brings a welcome bit of creativity and a comfortable place for everyone.",
      "Wishing the team an enjoyable Halloween, with inventive costumes if desired and no pressure on anyone to dress up.",
      "Have a pleasantly playful Halloween. Your thoughtfulness and collaborative spirit are much appreciated around here.",
      "May the only surprise in your inbox this Halloween be an encouraging one. It is a pleasure to work alongside you.",
      "Friendly Halloween greetings. May any celebrations be safe, inclusive and a refreshing change from the usual agenda.",
      "Wishing the team a fun and safe Halloween. Enjoy the chance to bring a little creativity into the day.",
      "Happy Halloween to you and your colleagues. May the day bring a few laughs and no genuinely frightening work surprises.",
      "Hope your team enjoys the festivities and gets home safely. Have a relaxed and enjoyable Halloween.",
      "A little fun can make a workday brighter. Wishing everyone celebrating a cheerful Halloween.",
      "Warm Halloween wishes to your team. May the costumes be creative and the rest of the week be pleasantly uneventful."
    ]
  },
  "everyday": {
    "heartfelt": [
      "You do not need to be going through something big for your feelings to matter. How are you, really? I have time to listen.",
      "I appreciate the way you care, especially in small moments that could easily go unnoticed. They mean something to me.",
      "If you have been doubting your progress, please count the times you kept going quietly. I believe those count too.",
      "Needing help does not make you a burden. If something is wrong, I would much rather know than have you struggle alone.",
      "Something made me think about your good heart today. Are you being as gentle with yourself as you are with everyone else?",
      "I was thinking about you and wanted you to know that your presence in my life means more than I probably say.",
      "You do not have to do something extraordinary to be important to people. You matter just as you are.",
      "I hope today gives you one good reason to pause and feel proud of how far you have come.",
      "Thank you for being someone I can count on. I hope you know you can count on me too.",
      "If things have been heavy lately, you do not have to pretend otherwise with me. I am here, and I mean that."
    ],
    "friendly": [
      "Random check-in! What has been making you laugh lately, and why have I not been informed? Catch me up when you can.",
      "Today’s to-do list had one vital item: tell you that you are great. Done. Now tell me one good thing about your week.",
      "Coffee, tea or a very long phone call? Choose your format. I am overdue for your stories and questionable theories.",
      "Just sending a little hello. No emergency, no favour, not even a clever reason. I wanted to see how you are doing.",
      "If today needs a boost, I offer encouragement, a ridiculous joke or ten minutes of complaining. Which service would you like?",
      "No special occasion. I just saw something that reminded me of you and thought I should say hello.",
      "Hope your week is treating you fairly. If not, I am available for a catch-up and a few complaints.",
      "We should stop saying “we must meet soon” and actually pick a day. I miss our conversations.",
      "Just checking in to say I hope you are doing well. Tell me what has been happening when you get a moment.",
      "You crossed my mind today. Hope something good has happened for you, even if it is something small."
    ],
    "romantic": [
      "I was in the middle of something ordinary when I wanted to kiss you. Consider this a very serious interruption.",
      "You have been in my thoughts all day, and I am not complaining. It is lovely how much warmth one person can stir up.",
      "I love learning what makes you feel cared for. Tell me what you need today: words, patience, a hug or a little distraction.",
      "There is no anniversary on the calendar. I simply love you, and it seemed a shame to keep such pleasant information to myself.",
      "The way you let me see the real you means a lot. I want to handle that trust gently, today and whenever life feels uncertain.",
      "I still like telling you the little things about my day. Somehow they feel more worth sharing when you know about them.",
      "You make being understood feel easy. I hope I give you that same comfort in return.",
      "I do not need a special date to remind you that I love you. I just wanted you to hear it today.",
      "Even when we are busy doing our own things, you are never far from my thoughts.",
      "Thank you for making room for me in your life. I never want to treat that as something ordinary."
    ],
    "funny": [
      "This is your official quality check. Are you hydrated, fed and avoiding a text you could answer in seven seconds? Thought so.",
      "I am thinking of you because something strange happened and you were the first person qualified to overanalyse it with me.",
      "You have been selected for a surprise compliment: your weirdness is excellent. No prizes, forms or refunds are available.",
      "Please accept this message as proof that I remember you exist, even though my own shopping list remains a complete mystery.",
      "How is your day? If it is going badly, blame a mysterious administrative error and demand a snack as compensation.",
      "I have no important news. I just wanted to interrupt your day with this reminder that you are stuck with me.",
      "Hope you are having a good day. If not, I can offer one bad joke and absolutely no professional advice.",
      "Just checking whether you are thriving, surviving or looking for snacks. I support all three options.",
      "You have been selected for a completely unnecessary message. Congratulations, your prize is my attention.",
      "I was going to send something wise, but I forgot it. Please accept this hello instead."
    ],
    "professional": [
      "I wanted to recognise your reliability. It gives others confidence, and that contribution deserves to be noticed.",
      "Your thoughtful approach makes a positive difference. Thank you for taking the time to do things with care.",
      "A quick check before the week runs away with us: do you have the support you need? I am glad to help where I can.",
      "Conversations with you are productive because you state your view clearly and leave room for other people’s. Thank you.",
      "Just a note of appreciation for your effort. May it bring you satisfaction as well as the results you are working towards.",
      "Just a note to say I appreciate how straightforward and thoughtful you are to work with. It makes a real difference.",
      "Thank you for following through and keeping communication clear. I value the way we work together.",
      "I hope your week is going well. Wishing you steady progress and a little breathing room between commitments.",
      "It is good working with people who take both the work and the people involved seriously. Thank you for that.",
      "A quick note of appreciation for your time and cooperation. I look forward to staying in touch."
    ]
  }
};
