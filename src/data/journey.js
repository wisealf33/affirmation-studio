export const levels = [
  { id: 'foundation', number: 1, name: 'Foundation', short: 'Begin with peace, words, and gratitude.', days: '1–7' },
  { id: 'trust', number: 2, name: 'Trust', short: 'Release strain and make room for right outcomes.', days: '8–14' },
  { id: 'guidance', number: 3, name: 'Guidance', short: 'Listen inwardly, then take the next sound step.', days: '15–21' },
  { id: 'expression', number: 4, name: 'Expression', short: 'Bring your gifts, service, and larger vision forward.', days: '22–28' },
]

const day = (level, title, intention, affirmations) => ({ level, title, intention, affirmations })
const a = (id, text, sources) => ({ id, text, sources })

export const journey = [
  day('foundation', 'Begin in peace', 'Move through the day with peace and clear guidance.', [
    a('d1a1', 'I begin in peace. I am ready to receive the good already before me.', ['gol-simple-rules', 'wyw-endless-good']),
    a('d1a2', 'Divine Wisdom guides my words, my choices, and my next right step.', ['gol-guidance']),
    a('d1a3', 'With gratitude, I bless what I have and welcome its right increase.', ['psw-bless']),
  ]),
  day('foundation', 'Choose your words', 'Let my words agree with the life I am ready to live.', [
    a('d2a1', 'My words carry peace, courage, and expectation into this day.', ['gol-thanksgiving']),
    a('d2a2', 'I speak of the good I desire, not the fear I am leaving behind.', ['gol-simple-rules']),
    a('d2a3', 'I give thanks now for every wise beginning and every useful step.', ['gol-thanksgiving']),
  ]),
  day('foundation', 'Notice the good', 'Stay awake to the quiet good already taking shape.', [
    a('d3a1', 'I am awake to the good that is here and the good now opening.', ['wyw-harvest']),
    a('d3a2', 'I look with wonder at what is before me and meet it with an open mind.', ['sds-wonder']),
    a('d3a3', 'I recognize each honest opportunity and respond with calm attention.', ['sds-awake']),
  ]),
  day('foundation', 'Practice gratitude', 'Let gratitude steady me before circumstances change.', [
    a('d4a1', 'I bless this day, this breath, and the good I can faithfully use.', ['psw-bless']),
    a('d4a2', 'My thanksgiving is stronger than my habit of worry.', ['gol-thanksgiving']),
    a('d4a3', 'I receive today with appreciation and give from what is mine to give.', ['wyw-endless-good']),
  ]),
  day('foundation', 'Meet the moment', 'Stand calmly in the day I actually have.', [
    a('d5a1', 'I am more than equal to this moment, and I meet it one step at a time.', ['wyw-equal']),
    a('d5a2', 'Peace leads my response; fear does not choose my words for me.', ['gol-simple-rules']),
    a('d5a3', 'I bring a clear mind, a willing heart, and useful action to what is mine to do.', ['gol-guidance']),
  ]),
  day('foundation', 'Receive many ways', 'Release the belief that good has only one doorway.', [
    a('d6a1', 'My good is not limited to one person, one plan, or one channel.', ['wyw-endless-good']),
    a('d6a2', 'I welcome right possibilities that I have not yet imagined.', ['sds-way']),
    a('d6a3', 'I stay present, grateful, and ready to recognize a wiser way.', ['sds-wonder']),
  ]),
  day('foundation', 'Renew the foundation', 'Carry the simplest truths forward: faith, peace, and love.', [
    a('d7a1', 'Fearless faith, nonresistance, and love shape the spirit of my day.', ['gol-simple-rules']),
    a('d7a2', 'I speak peace over my inner life and practice it in my next action.', ['gol-thanksgiving']),
    a('d7a3', 'I am awake, appreciative, and available to the good of this day.', ['sds-awake', 'psw-appreciation']),
  ]),
  day('trust', 'Release the burden', 'Put down the mental weight while keeping the next responsibility.', [
    a('d8a1', 'I release the burden of knowing every answer before I begin.', ['gol-burden']),
    a('d8a2', 'I let strain fall away and give my attention to the step I can take now.', ['psw-right-of-way']),
    a('d8a3', 'I am free to move with peace, wisdom, and responsible action.', ['gol-burden', 'gol-guidance']),
  ]),
  day('trust', 'Stop forcing', 'Allow a right result to arrive in a right form.', [
    a('d9a1', 'I hold my desire with faith and release the need to force its form.', ['psw-equivalent']),
    a('d9a2', 'What is truly right for me can arrive without taking what belongs to another.', ['psw-equivalent']),
    a('d9a3', 'I welcome this good or its wise equivalent, under grace and in a sound way.', ['psw-equivalent']),
  ]),
  day('trust', 'Open the channel', 'Make room for possibilities beyond today’s evidence.', [
    a('d10a1', 'A way can open beyond the limits of my present view.', ['sds-way']),
    a('d10a2', 'I do not confuse an unseen answer with no answer at all.', ['sds-way', 'psw-reveal']),
    a('d10a3', 'I remain receptive and I keep doing the honest work before me.', ['wyw-harvest']),
  ]),
  day('trust', 'Trust your capacity', 'Bring steadiness to a challenge without denying its reality.', [
    a('d11a1', 'I am more than equal to this situation, and I may ask for help when help is wise.', ['wyw-equal']),
    a('d11a2', 'My poise grows as I choose the next clear and grounded action.', ['gol-guidance']),
    a('d11a3', 'I meet facts without surrendering my faith in a constructive outcome.', ['gol-simple-rules']),
  ]),
  day('trust', 'Accept the equivalent', 'Let a wiser form be welcome, even when it is unexpected.', [
    a('d12a1', 'I release the narrow form and remain faithful to the deeper good.', ['psw-equivalent']),
    a('d12a2', 'A changed plan may still carry the answer I truly need.', ['psw-equivalent', 'sds-way']),
    a('d12a3', 'I receive the right outcome or its wise equivalent with gratitude.', ['psw-equivalent', 'gol-thanksgiving']),
  ]),
  day('trust', 'Practice self-appreciation', 'Treat yourself as someone worthy of care and honest regard.', [
    a('d13a1', 'I appreciate the life and intelligence within me.', ['psw-appreciation']),
    a('d13a2', 'I do not place my worth in the changing approval of other people.', ['psw-appreciation']),
    a('d13a3', 'From self-respect, I speak kindly, choose clearly, and keep good boundaries.', ['gol-simple-rules', 'psw-appreciation']),
  ]),
  day('trust', 'Give wisdom right-of-way', 'Release over-control and remain available to direction.', [
    a('d14a1', 'I give Divine Wisdom right-of-way in my thoughts and affairs.', ['psw-right-of-way']),
    a('d14a2', 'I release anxious control and stay ready for the next responsible lead.', ['psw-right-of-way', 'gol-guidance']),
    a('d14a3', 'Peace clears space for guidance, and guidance leads me into action.', ['gol-guidance']),
  ]),
  day('guidance', 'Ask for the way', 'Ask simply, listen calmly, and avoid manufacturing an answer.', [
    a('d15a1', 'Reveal to me the way that is wise, honest, and mine to follow.', ['psw-reveal']),
    a('d15a2', 'I become quiet enough to notice a clear inner lead.', ['gol-guidance']),
    a('d15a3', 'I test guidance with patience, facts, and care before I make a consequential choice.', ['psw-reveal', 'gol-guidance']),
  ]),
  day('guidance', 'Take the next step', 'Turn inward clarity into one practical movement.', [
    a('d16a1', 'The next right step becomes clear as I am willing to take it.', ['gol-guidance']),
    a('d16a2', 'I do not need the whole road in order to walk the part now shown.', ['psw-reveal']),
    a('d16a3', 'I pair faith with preparation, attention, and timely action.', ['wyw-harvest']),
  ]),
  day('guidance', 'Discern, then move', 'Let clarity grow before urgency speaks for you.', [
    a('d17a1', 'I recognize the difference between a calm lead and a fearful impulse.', ['gol-guidance']),
    a('d17a2', 'I allow time, evidence, and inner peace to clarify my direction.', ['psw-reveal']),
    a('d17a3', 'When the way is sound, I move without unnecessary delay.', ['gol-guidance']),
  ]),
  day('guidance', 'See more widely', 'Look beyond the first interpretation of today’s events.', [
    a('d18a1', 'I look with wonder and allow a larger meaning to become visible.', ['sds-wonder', 'psw-wonder']),
    a('d18a2', 'I am willing to see resources, allies, and options I once overlooked.', ['sds-awake']),
    a('d18a3', 'My attention serves possibility while my judgment stays grounded.', ['wyw-harvest']),
  ]),
  day('guidance', 'Choose the right channel', 'Let the answer come without fixation on one messenger.', [
    a('d19a1', 'I welcome guidance through any honest, safe, and fitting channel.', ['wyw-endless-good']),
    a('d19a2', 'No person must become my only doorway to good.', ['psw-equivalent']),
    a('d19a3', 'I recognize a right opportunity by the peace, clarity, and integrity it carries.', ['gol-guidance']),
  ]),
  day('guidance', 'Speak and listen', 'Use words to orient attention, then leave room to hear.', [
    a('d20a1', 'My spoken word names the good; my quiet mind listens for the way.', ['gol-thanksgiving', 'psw-reveal']),
    a('d20a2', 'I state my intention clearly and release needless repetition born of fear.', ['gol-thanksgiving']),
    a('d20a3', 'I give thanks, become still, and notice what wise action asks of me.', ['gol-guidance']),
  ]),
  day('guidance', 'Follow through', 'Honor a true lead with steady, ordinary action.', [
    a('d21a1', 'I honor clear guidance by following through with care.', ['gol-guidance']),
    a('d21a2', 'My faith is active: I prepare, respond, and complete what is mine to do.', ['wyw-harvest']),
    a('d21a3', 'Divine Wisdom and practical wisdom work together in my day.', ['psw-right-of-way', 'gol-guidance']),
  ]),
  day('expression', 'Release your gift', 'Give your natural gifts a clear place to move.', [
    a('d22a1', 'The genius within me is released through focused and useful expression.', ['sds-genius']),
    a('d22a2', 'I stop hiding the gift that can be practiced, refined, and shared.', ['sds-genius']),
    a('d22a3', 'My self-expression grows through courage, craft, and faithful use.', ['gol-work', 'sds-genius']),
  ]),
  day('expression', 'Right work, right service', 'Let service and fair exchange belong together.', [
    a('d23a1', 'I do work that fits my gifts and serves a real need.', ['gol-work']),
    a('d23a2', 'I give excellent service without abandoning fair and healthy exchange.', ['gol-work']),
    a('d23a3', 'Right work becomes clearer as I practice, contribute, and learn.', ['gol-work', 'gol-guidance']),
  ]),
  day('expression', 'Act on opportunity', 'Gather what is ready instead of waiting for a perfect mood.', [
    a('d24a1', 'I am awake to useful opportunities and ready to act on the right one.', ['wyw-harvest', 'sds-awake']),
    a('d24a2', 'I bring preparation to the opening and courage to the decision.', ['wyw-equal']),
    a('d24a3', 'I gather today’s harvest through attention, service, and follow-through.', ['wyw-harvest']),
  ]),
  day('expression', 'Expand expectancy', 'Think beyond inherited limits without promising a specific outcome.', [
    a('d25a1', 'I enlarge my expectancy and remain open to good in a wiser form.', ['wyw-endless-good', 'psw-equivalent']),
    a('d25a2', 'I refuse to make my past the ceiling of my future expression.', ['sds-genius']),
    a('d25a3', 'I welcome growth that is sound, sustainable, and aligned with what is right.', ['gol-simple-rules']),
  ]),
  day('expression', 'Bless and build', 'Let gratitude support consistent creation.', [
    a('d26a1', 'I bless what I have and build faithfully from it.', ['psw-bless']),
    a('d26a2', 'Gratitude steadies my work; enthusiasm gives it movement.', ['psw-bless', 'gol-work']),
    a('d26a3', 'I welcome right increase while tending well to what is already in my hands.', ['psw-bless']),
  ]),
  day('expression', 'Bring the principles together', 'Join faith, release, guidance, and action.', [
    a('d27a1', 'I name the good, release the forced form, and listen for the wise way.', ['gol-thanksgiving', 'psw-equivalent', 'psw-reveal']),
    a('d27a2', 'I trust unknown channels and take the clear step available to me.', ['sds-way', 'gol-guidance']),
    a('d27a3', 'Faith shapes my attitude; love shapes my conduct; wisdom shapes my action.', ['gol-simple-rules']),
  ]),
  day('expression', 'Walk forward', 'Carry the practice into ordinary life with a larger inner vocabulary.', [
    a('d28a1', 'I go forward awake to good, guided in action, and free from needless forcing.', ['sds-awake', 'gol-guidance', 'psw-equivalent']),
    a('d28a2', 'My words agree with peace, integrity, useful service, and right expectancy.', ['gol-simple-rules', 'gol-work']),
    a('d28a3', 'I meet what comes with wonder, wisdom, and the courage to express my best.', ['psw-wonder', 'sds-genius', 'wyw-equal']),
  ]),
]

export const levelForDay = (dayIndex) => levels.find((item) => item.id === journey[dayIndex]?.level) ?? levels[0]
export const dayWithinLevel = (dayIndex) => (dayIndex % 7) + 1
