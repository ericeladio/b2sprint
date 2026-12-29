import type { Day, Month, ResourceGroup, ResourceLink, Task, Week, WritingPrompt } from '../types'

const BC = 'https://learnenglish.britishcouncil.org'
const BBC = 'https://www.bbc.co.uk/learningenglish/english/course/upper-intermediate'
const TEENS = 'https://learnenglishteens.britishcouncil.org'

const category = (label: string, url: string): ResourceLink => ({ label, url })

const engooRolePlay: ResourceLink = category(
  'Engoo · Role-play (choose any scenario)',
  'https://engoo.com/app/role-play',
)

function addDailyPractice(weeks: Week[]): Week[] {
  return weeks.map((week) => ({
    ...week,
    days: week.days.map((day) => {
      if (day.week < 3) return day
      return {
        ...day,
        tasks: [
          ...day.tasks,
          {
            id: `${day.id}-roleplay`,
            title: 'Engoo Role-play: choose one scenario',
            minutes: 10,
            description:
              'Open Engoo Role-play, choose one scenario yourself and act out both roles out loud. Note two useful phrases.',
            links: [engooRolePlay],
          },
          {
            id: `${day.id}-anki`,
            title: 'Anki: review previous topics',
            minutes: 10,
            description:
              'Review your Anki cards from earlier weeks for 10 minutes: grammar, vocabulary and notes from previous lessons.',
            links: [],
          },
          {
            id: `${day.id}-reading`,
            title: 'Daily reading: 20 minutes',
            minutes: 20,
            optional: true,
            description:
              'Optional extra: read any English text for 20 minutes (a book, article or news story). Write the title and two new words in your notes.',
            links: [],
          },
        ],
      }
    }),
  }))
}

interface GrammarDayInput {
  id: string
  week: number
  topics: [ResourceLink, ResourceLink]
  recap: string
}

function grammarDay({ id, week, topics, recap }: GrammarDayInput): Day {
  const tasks: Task[] = [
    {
      id: `${id}-t1`,
      title: 'Grammar topic 1: explain + 2 tests',
      minutes: 20,
      description:
        'Read the explanation, then take Grammar test 1 and Grammar test 2 on the same page. Write down the rule you missed in your notebook.',
      links: [topics[0]],
    },
    {
      id: `${id}-t2`,
      title: 'Grammar topic 2: explain + 2 tests',
      minutes: 20,
      description:
        'Read the explanation, then take Grammar test 1 and Grammar test 2 on the same page. If two answers are wrong, re-read the explanation before moving on.',
      links: [topics[1]],
    },
    {
      id: `${id}-t3`,
      title: 'Recap: 5-minute rule card',
      minutes: 5,
      description: recap,
      links: [],
      tip: 'Keep this card open on Friday while you write.',
    },
  ]
  return {
    id,
    week,
    weekday: 'Monday',
    skill: 'grammar',
    title: 'Grammar foundations',
    summary: `${topics[0].label} + ${topics[1].label}`,
    tasks,
  }
}

interface BbcDayInput {
  id: string
  week: number
  units: number[]
  focus: string
}

function bbcDay({ id, week, units, focus }: BbcDayInput): Day {
  const perUnit = units.length === 3 ? 12 : 15
  const recapMinutes = 45 - perUnit * units.length
  const tasks: Task[] = units.map((unit, index) => ({
    id: `${id}-t${index + 1}`,
    title: `BBC Unit ${unit}: Session 1 + reference + vocabulary`,
    minutes: perUnit,
    description:
      'Watch the Session 1 grammar video, read the grammar reference and study the vocabulary. Do not do all five sessions — only Session 1, the reference and the words.',
    links: [
      category(`BBC Learning English · Upper-Intermediate Unit ${unit}`, `${BBC}/unit-${unit}`),
    ],
  }))
  tasks.push({
    id: `${id}-t${units.length + 1}`,
    title: 'Consolidate: 5 new words + 1 example each',
    minutes: recapMinutes,
    description: `Re-read the grammar reference for Units ${units.join(', ')} and copy five new words with one example sentence each. Focus: ${focus}.`,
    links: [],
  })
  return {
    id,
    week,
    weekday: 'Tuesday',
    skill: 'bbc',
    title: 'BBC Upper-Intermediate',
    summary: `Units ${units.join(', ')} · ${focus}`,
    tasks,
  }
}

interface ListeningDayInput {
  id: string
  week: number
  first: { title: string; link: ResourceLink }
  second: { title: string; link: ResourceLink }
}

function listeningDay({ id, week, first, second }: ListeningDayInput): Day {
  return {
    id,
    week,
    weekday: 'Wednesday',
    skill: 'listening',
    title: 'Listening B2',
    summary: `${first.title} + ${second.title}`,
    tasks: [
      {
        id: `${id}-t1`,
        title: `British Council · “${first.title}”`,
        minutes: 20,
        description: `Listen once without pausing, do the preparation task, listen again and complete both comprehension exercises. Note two phrases you want to reuse. Find the lesson “${first.title}” on the B2 listening page.`,
        links: [first.link],
      },
      {
        id: `${id}-t2`,
        title: `Long audio · “${second.title}”`,
        minutes: 20,
        description: `Listen to the audio or read along, then retell the main idea in 5–6 English sentences out loud. “${second.title}” is on the linked page.`,
        links: [second.link],
      },
      {
        id: `${id}-t3`,
        title: 'Shadowing: 3 sentences aloud',
        minutes: 5,
        description: 'Choose three sentences from either recording and repeat them aloud, copying the rhythm and stress.',
        links: [],
      },
    ],
  }
}

interface ReadingDayInput {
  id: string
  week: number
  bcTitle: string
  bcLink: ResourceLink
  engooTitle: string
  engooLevel: string
  engooUrl: string
  speakingPrompts: string[]
}

function readingDay({
  id,
  week,
  bcTitle,
  bcLink,
  engooTitle,
  engooLevel,
  engooUrl,
  speakingPrompts,
}: ReadingDayInput): Day {
  return {
    id,
    week,
    weekday: 'Thursday',
    skill: 'reading',
    title: 'Reading B2 + speaking',
    summary: `${bcTitle} + Engoo ${engooLevel}: ${engooTitle}`,
    speakingPrompts,
    tasks: [
      {
        id: `${id}-t1`,
        title: `British Council · “${bcTitle}”`,
        minutes: 15,
        description: `Read the text once for gist, then do the comprehension exercises. Find “${bcTitle}” on the B2 reading page.`,
        links: [bcLink],
      },
      {
        id: `${id}-t2`,
        title: `Engoo ${engooLevel} · “${engooTitle}”`,
        minutes: 15,
        description:
          'Read the article aloud, look up vocabulary in the Engoo vocabulary section and summarise each paragraph in one sentence.',
        links: [category('Engoo Daily News · article', engooUrl), category('Engoo · article library', 'https://engoo.com/app/materials')],
        tip: 'Engoo articles are free to read; no tutor booking is needed.',
      },
      {
        id: `${id}-t3`,
        title: 'Speaking aloud: 10–15 minutes',
        minutes: 15,
        description:
          'Answer the speaking prompts out loud in English. Record yourself if you can, then listen once and note one thing to improve.',
        links: [],
      },
    ],
  }
}

interface WritingDayInput {
  id: string
  week: number
  guide: { title: string; link: ResourceLink }
  prompt: WritingPrompt
}

function writingDay({ id, week, guide, prompt }: WritingDayInput): Day {
  return {
    id,
    week,
    weekday: 'Friday',
    skill: 'writing',
    title: `Writing: ${prompt.title}`,
    summary: `${guide.title} + own text of ${prompt.minWords}–${prompt.maxWords} words`,
    writing: prompt,
    tasks: [
      {
        id: `${id}-t1`,
        title: `British Council guide · “${guide.title}”`,
        minutes: 15,
        description:
          'Study the model text and the structure tips. Copy two useful expressions into your notebook.',
        links: [guide.link],
      },
      {
        id: `${id}-t2`,
        title: 'Write your own text (use the editor below)',
        minutes: 25,
        description: `Write ${prompt.minWords}–${prompt.maxWords} words in the editor in the “Your writing” section. ${prompt.brief}`,
        links: [],
        tip: 'Write first, polish later. Save is automatic.',
      },
      {
        id: `${id}-t3`,
        title: 'Self-check with the writing checklist',
        minutes: 5,
        description: 'Tick the checklist items in the writing panel and fix any gap in your text.',
        links: [],
      },
    ],
  }
}

const engooLibrary: ResourceLink = category('Engoo · article library', 'https://engoo.com/app/materials')

const bcListeningB2: ResourceLink = category(
  'British Council · B2 listening',
  `${BC}/free-resources/listening/b2`,
)
const bcReadingB2: ResourceLink = category('British Council · B2 reading', `${BC}/free-resources/reading/b2`)
const bcAudioZone: ResourceLink = category(
  'British Council · Audio Zone',
  `${BC}/free-resources/general/audio-zone`,
)
const teensListeningB2: ResourceLink = category(
  'LearnEnglish Teens · B2 listening',
  `${TEENS}/skills/listening/b2-listening`,
)
const teensWritingB2: ResourceLink = category(
  'LearnEnglish Teens · B2 writing',
  `${TEENS}/skills/writing/b2-writing`,
)

const month1Weeks: Week[] = [
  {
    number: 1,
    theme: 'Environment & reporting',
    grammarFocus: 'Third and mixed conditionals · Reported speech: statements',
    objectives: [
      'Talk about hypothetical past situations with the third conditional.',
      'Report what other people said without repeating their exact words.',
      'Write a 140–190 word opinion essay about single-use plastics.',
    ],
    days: [
      grammarDay({
        id: 'm1-w1-d1',
        week: 1,
        topics: [
          {
            label: 'Conditionals: third and mixed',
            url: `${BC}/free-resources/grammar/b1-b2/conditionals-third-mixed`,
          },
          {
            label: 'Reported speech: statements',
            url: `${BC}/free-resources/grammar/b1-b2/reported-speech-statements`,
          },
        ],
        recap: 'Write one third conditional and one reported statement about the week’s listening topic (a business interview).',
      }),
      bbcDay({
        id: 'm1-w1-d2',
        week: 1,
        units: [1, 2, 3],
        focus: 'Conditionals and reporting verbs in context',
      }),
      listeningDay({
        id: 'm1-w1-d3',
        week: 1,
        first: {
          title: 'A business interview',
          link: category('British Council · B2 listening', `${BC}/free-resources/listening/b2/business-interview`),
        },
        second: {
          title: 'A special restaurant',
          link: bcAudioZone,
        },
      }),
      readingDay({
        id: 'm1-w1-d4',
        week: 1,
        bcTitle: 'A Plastic Ocean: a film review',
        bcLink: category(
          'British Council · B2 reading',
          `${BC}/free-resources/reading/b2/plastic-ocean-film-review`,
        ),
        engooTitle: 'Do Plastic Bag Bans Actually Work? Researchers Say Yes',
        engooLevel: 'Level 7',
        engooUrl: 'https://engoo.com/app/daily-news/article/do-plastic-bag-bans-actually-work-researchers-say-yes/xEvYEMH1Ee6lVS8za-Zqdg',
        speakingPrompts: [
          'Should single-use plastic bags be banned in your country? Why or why not?',
          'Describe a time when a plastic ban affected your daily life.',
          'If you had been in charge of the ban, what would you have done differently?',
        ],
      }),
      writingDay({
        id: 'm1-w1-d5',
        week: 1,
        guide: {
          title: 'An opinion essay',
          link: category('British Council · B2 writing', `${BC}/free-resources/writing/b2/opinion-essay`),
        },
        prompt: {
          title: 'An opinion essay: single-use plastics',
          brief:
            'Question: “Should single-use plastics be banned?” State your opinion, give two arguments with examples and finish with a conclusion.',
          minWords: 140,
          maxWords: 190,
          checklist: [
            'A clear opinion in the introduction and the conclusion.',
            'At least two arguments, each supported by an example.',
            'At least one third conditional (e.g. “If governments had acted earlier, …”).',
            'At least one reported statement (e.g. “Researchers said that …”).',
            'Linking words: furthermore, however, in addition, as a result.',
          ],
          mustUse: ['one third conditional', 'one reported statement', '2 arguments with examples'],
        },
      }),
    ],
  },
  {
    number: 2,
    theme: 'Work & careers',
    grammarFocus: 'Future forms · Passives',
    objectives: [
      'Choose between will, be going to and the present continuous for future plans.',
      'Use the passive voice to sound formal in professional writing.',
      'Write a 140–190 word covering email for a summer internship.',
    ],
    days: [
      grammarDay({
        id: 'm1-w2-d1',
        week: 2,
        topics: [
          {
            label: 'Future forms: ‘will’, ‘be going to’ and present continuous',
            url: `${BC}/free-resources/grammar/b1-b2/future-forms-will-be-going-present-continuous`,
          },
          {
            label: 'Passives',
            url: `${BC}/free-resources/grammar/b1-b2/passives`,
          },
        ],
        recap: 'Write three sentences about your next month: one with will, one with going to and one passive sentence.',
      }),
      bbcDay({
        id: 'm1-w2-d2',
        week: 2,
        units: [4, 5, 6],
        focus: 'Future plans and professional vocabulary',
      }),
      listeningDay({
        id: 'm1-w2-d3',
        week: 2,
        first: {
          title: 'A design presentation',
          link: category('British Council · B2 listening', `${BC}/free-resources/listening/b2/design-presentation`),
        },
        second: {
          title: 'The best job in the world',
          link: teensListeningB2,
        },
      }),
      readingDay({
        id: 'm1-w2-d4',
        week: 2,
        bcTitle: 'Cultural expectations and leadership',
        bcLink: bcReadingB2,
        engooTitle: 'Remote Work, Not AI, May Be Driving Unemployment',
        engooLevel: 'Level 8',
        engooUrl: 'https://engoo.com/app/daily-news/article/remote-work-not-ai-may-be-driving-unemployment/VbWX8F5DEfGT7kORA5Y_aQ',
        speakingPrompts: [
          'Would you rather work remotely or in an office? Why?',
          'Which skills will be most important in your industry in ten years?',
          'Describe a manager you would like to work for.',
        ],
      }),
      writingDay({
        id: 'm1-w2-d5',
        week: 2,
        guide: {
          title: 'A covering email',
          link: category('British Council · B2 writing', `${BC}/free-resources/writing/b2/covering-email`),
        },
        prompt: {
          title: 'A covering email: summer internship',
          brief:
            'Apply for a summer internship at an international company. Explain why you are interested, what you can offer and when you are available.',
          minWords: 140,
          maxWords: 190,
          checklist: [
            'A formal greeting and a clear subject line.',
            'A paragraph about your motivation and a paragraph about your skills.',
            'At least two future forms (will / going to / present continuous).',
            'At least two passive structures (e.g. “I was selected…”, “the role is designed…”).',
            'A polite closing request for an interview.',
          ],
          mustUse: ['2 future forms', '2 passive structures', 'formal closing'],
        },
      }),
    ],
  },
  {
    number: 3,
    theme: 'Stories, stress & culture',
    grammarFocus: 'Unless in conditionals · Past habits with ‘used to’ and ‘would’',
    objectives: [
      'Use unless, if and when correctly in real and hypothetical conditions.',
      'Describe past habits and background with used to, would and the past simple.',
      'Write a 140–190 word story called “The day everything went wrong”.',
    ],
    days: [
      grammarDay({
        id: 'm1-w3-d1',
        week: 3,
        topics: [
          {
            label: 'Conditionals: zero, first and second',
            url: `${BC}/free-resources/grammar/b1-b2/conditionals-zero-first-second`,
          },
          {
            label: 'Past habits: ‘used to’, ‘would’ and the past simple',
            url: `${BC}/free-resources/grammar/b1-b2-grammar/past-habits-used-to-would-past-simple`,
          },
        ],
        recap: 'Write one sentence with “unless” and two sentences about childhood habits using “used to” and “would”.',
      }),
      bbcDay({
        id: 'm1-w3-d2',
        week: 3,
        units: [7, 8],
        focus: 'Narrative tenses and stories',
      }),
      listeningDay({
        id: 'm1-w3-d3',
        week: 3,
        first: {
          title: 'A digital detox podcast',
          link: bcListeningB2,
        },
        second: {
          title: 'Beating stress',
          link: bcAudioZone,
        },
      }),
      readingDay({
        id: 'm1-w3-d4',
        week: 3,
        bcTitle: 'A short story extract',
        bcLink: bcReadingB2,
        engooTitle: 'The Legend of Atlantis: A Lost City Beneath the Sea',
        engooLevel: 'Level 7',
        engooUrl: 'https://engoo.com/app/daily-news/article/the-legend-of-atlantis-a-lost-city-beneath-the-sea/VmKa5iopEe6Cl5Oc49gEJg',
        speakingPrompts: [
          'Tell the story of a day you will never forget in 1–2 minutes.',
          'Do you believe there is some truth behind legends like Atlantis? Why?',
          'What would you do if you had one completely free day with no phone?',
        ],
      }),
      writingDay({
        id: 'm1-w3-d5',
        week: 3,
        guide: {
          title: 'A story',
          link: teensWritingB2,
        },
        prompt: {
          title: 'A story: the day everything went wrong',
          brief:
            'Write a short story that starts “Everything started to go wrong at 7 a.m.” Use past tenses, one situation with unless and at least two past habits with used to or would.',
          minWords: 140,
          maxWords: 190,
          checklist: [
            'A clear beginning, complication and ending.',
            'A mix of past simple, past continuous and past perfect.',
            'At least one sentence with unless.',
            'At least two sentences with used to or would for past habits.',
            'Time linkers: at first, meanwhile, by the time, eventually.',
          ],
          mustUse: ['one “unless” sentence', 'two past-habit sentences', 'past tenses'],
        },
      }),
    ],
  },
  {
    number: 4,
    theme: 'Science, space & working abroad',
    grammarFocus: 'Articles: a/an/the and zero article',
    objectives: [
      'Choose between a, an, the and no article accurately.',
      'Follow a lecture and take structured notes.',
      'Write a 140–190 word report on working abroad.',
    ],
    days: [
      grammarDay({
        id: 'm1-w4-d1',
        week: 4,
        topics: [
          {
            label: 'Articles: ‘a’, ‘an’, ‘the’',
            url: `${BC}/free-resources/grammar/a1-a2-grammar/articles-a-an-the`,
          },
          {
            label: 'Articles: ‘the’ or no article',
            url: `${BC}/free-resources/grammar/a1-a2-grammar/articles-the-or-no-article`,
          },
        ],
        recap: 'Scan a short article and underline five articles; say why each one is used (or why there is none).',
      }),
      bbcDay({
        id: 'm1-w4-d2',
        week: 4,
        units: [9, 10],
        focus: 'Articles and abstract nouns',
      }),
      listeningDay({
        id: 'm1-w4-d3',
        week: 4,
        first: {
          title: 'A lecture about an experiment',
          link: bcListeningB2,
        },
        second: {
          title: 'How to improve your memory',
          link: teensListeningB2,
        },
      }),
      readingDay({
        id: 'm1-w4-d4',
        week: 4,
        bcTitle: 'Asteroids',
        bcLink: bcReadingB2,
        engooTitle: 'Ancient Egyptian Pyramid Built to Resist Quakes',
        engooLevel: 'Level 8',
        engooUrl: 'https://engoo.com/app/daily-news/article/ancient-egyptian-pyramid-built-to-resist-quakes/c7LKHlrVEfGPa4sklEEPJg',
        speakingPrompts: [
          'Would you live abroad for work? What would attract or worry you?',
          'How have you used the articles a/an/the this week? Explain the rules in your own words.',
          'Describe an invention or discovery you find fascinating.',
        ],
      }),
      writingDay({
        id: 'm1-w4-d5',
        week: 4,
        guide: {
          title: 'A report on working abroad',
          link: category('British Council · B2 writing', `${BC}/free-resources/writing/b2/report-working-abroad`),
        },
        prompt: {
          title: 'A report: working abroad',
          brief:
            'Write a report for an international careers website on the benefits and drawbacks of working abroad. Use headings and give one recommendation.',
          minWords: 140,
          maxWords: 190,
          checklist: [
            'A clear title and short introduction.',
            'Different paragraphs (or headings) for benefits and drawbacks.',
            'Accurate use of a, an, the and zero article.',
            'At least two passive structures recycled from Week 2.',
            'A final recommendation for readers.',
          ],
          mustUse: ['accurate articles', '2 passive structures', 'a recommendation'],
        },
      }),
    ],
  },
]

export const month1: Month = {
  number: 1,
  title: 'Month 1 · Build your B2 base',
  subtitle: 'Weeks 1–4 · Weeks 1–2: 45 min/day · Weeks 3–4: 65 min/day',
  cefr: 'B1 → B2',
  locked: false,
  weeks: addDailyPractice(month1Weeks),
}

const month2Weeks: Week[] = [
  {
    number: 5,
    theme: 'Film, fame & culture',
    grammarFocus: 'Modals of deduction: present and past',
    objectives: [
      'Speculate about present situations with must, might and can’t.',
      'Make deductions about the past with must have, might have and can’t have.',
      'Write a 140–190 word informal email recommending a film to a friend.',
    ],
    days: [
      grammarDay({
        id: 'm2-w5-d1',
        week: 5,
        topics: [
          {
            label: 'Modals of deduction: present',
            url: `${BC}/free-resources/grammar/b1-b2/modals-deductions-about-present`,
          },
          {
            label: 'Modals of deduction: past',
            url: `${BC}/free-resources/grammar/b1-b2/modals-deductions-about-past`,
          },
        ],
        recap:
          'Write two deductions about a film you watched: one about the present (must / might / can’t) and one about the past (must have / might have / can’t have).',
      }),
      bbcDay({
        id: 'm2-w5-d2',
        week: 5,
        units: [11, 12, 13],
        focus: 'Speculation, reviews and descriptions',
      }),
      listeningDay({
        id: 'm2-w5-d3',
        week: 5,
        first: {
          title: 'Film reviews',
          link: category('British Council · B2 listening', `${BC}/free-resources/listening/b2/film-reviews`),
        },
        second: {
          title: 'High-achieving teenagers',
          link: teensListeningB2,
        },
      }),
      readingDay({
        id: 'm2-w5-d4',
        week: 5,
        bcTitle: 'Star Wars and the hero myth',
        bcLink: category(
          'British Council · B2 reading',
          `${BC}/free-resources/reading/b2/star-wars-hero-myth`,
        ),
        engooTitle: 'Reviews or Influencers — What Do Young People Trust?',
        engooLevel: 'Level 7',
        engooUrl:
          'https://engoo.com/app/daily-news/article/reviews-or-influencers-what-do-young-people-trust/HffnQioDEfGHAy-VIjiXsQ',
        speakingPrompts: [
          'Describe a film you loved or hated in 1–2 minutes. What made it work (or not)?',
          'How much do reviews and influencers affect what you buy or watch?',
          'Who is a famous person you would like to interview? What would you ask?',
        ],
      }),
      writingDay({
        id: 'm2-w5-d5',
        week: 5,
        guide: {
          title: 'An informal email to a friend',
          link: category(
            'British Council · B2 writing',
            `${BC}/free-resources/writing/b2/informal-email-friend`,
          ),
        },
        prompt: {
          title: 'An informal email: a film recommendation',
          brief:
            'Write to an English-speaking friend recommending a film or series you love. Say what it is about (no spoilers), why it is worth watching and who should watch it.',
          minWords: 140,
          maxWords: 190,
          checklist: [
            'An informal greeting and a friendly closing.',
            'At least one present deduction (e.g. “The ending must be a shock!”).',
            'At least one past deduction (e.g. “The director must have spent years on it”).',
            'At least one relative clause (defining or non-defining).',
            'Two useful film expressions: plot, cast, soundtrack, setting, plot twist.',
          ],
          mustUse: [
            '2 modals of deduction (present + past)',
            'a relative clause',
            'informal greeting and closing',
          ],
        },
      }),
    ],
  },
  {
    number: 6,
    theme: 'Travel, culture & study abroad',
    grammarFocus: 'Defining and non-defining relative clauses',
    objectives: [
      'Combine ideas with defining relative clauses.',
      'Add extra information with non-defining relative clauses and commas.',
      'Write a 140–190 word email to a professor about studying abroad.',
    ],
    days: [
      grammarDay({
        id: 'm2-w6-d1',
        week: 6,
        topics: [
          {
            label: 'Defining relative clauses',
            url: `${BC}/free-resources/grammar/b1-b2/relative-clauses-defining-relative-clauses`,
          },
          {
            label: 'Non-defining relative clauses',
            url: `${BC}/free-resources/grammar/b1-b2/relative-clauses-non-defining-relative-clauses`,
          },
        ],
        recap:
          'Combine three facts about your city using who, which, where or whose — one defining and one non-defining clause.',
      }),
      bbcDay({
        id: 'm2-w6-d2',
        week: 6,
        units: [14, 15, 16],
        focus: 'Travel, places and relative clauses',
      }),
      listeningDay({
        id: 'm2-w6-d3',
        week: 6,
        first: {
          title: 'Creating a study group',
          link: category(
            'British Council · B2 listening',
            `${BC}/free-resources/listening/b2/creating-study-group`,
          ),
        },
        second: {
          title: 'A study trip to the UK',
          link: category(
            'British Council · Audio Zone',
            `${BC}/free-resources/general/audio-zone/study-trip-uk`,
          ),
        },
      }),
      readingDay({
        id: 'm2-w6-d4',
        week: 6,
        bcTitle: 'An email from a friend',
        bcLink: category('British Council · B2 reading', `${BC}/free-resources/reading/b2/email-friend`),
        engooTitle: 'Travelers Are Taking Trips Just to Buy Souvenirs',
        engooLevel: 'Level 7',
        engooUrl:
          'https://engoo.com/app/daily-news/article/travelers-are-taking-trips-just-to-buy-souvenirs/-O2FiMikEfGtqG-sMtCZvg',
        speakingPrompts: [
          'Describe a trip that changed how you see a place. What happened?',
          'Would you study or work abroad? What would be the best and worst parts?',
          'A friend is visiting your city. What three places would you recommend, and why?',
        ],
      }),
      writingDay({
        id: 'm2-w6-d5',
        week: 6,
        guide: {
          title: 'An email to your professor',
          link: category(
            'British Council · B2 writing',
            `${BC}/free-resources/writing/b2/email-your-professor`,
          ),
        },
        prompt: {
          title: 'An email to your professor: a study-abroad question',
          brief:
            'You are interested in a course or exchange programme abroad. Write a polite email to your professor introducing yourself, explaining your interest and asking two specific questions about the course and deadlines.',
          minWords: 140,
          maxWords: 190,
          checklist: [
            'A formal greeting, clear subject line and polite closing.',
            'A short introduction saying who you are and why you are writing.',
            'Two specific questions (direct or indirect).',
            'At least two relative clauses, one defining and one non-defining.',
            'A thank-you for the professor’s time.',
          ],
          mustUse: ['2 relative clauses', '2 questions', 'formal greeting and closing'],
        },
      }),
    ],
  },
  {
    number: 7,
    theme: 'Money, shopping & complaints',
    grammarFocus: 'Wishes and regrets · Reported speech: questions',
    objectives: [
      'Express present wishes and past regrets with wish and if only.',
      'Report questions accurately.',
      'Write a 140–190 word formal letter of complaint.',
    ],
    days: [
      grammarDay({
        id: 'm2-w7-d1',
        week: 7,
        topics: [
          {
            label: 'Wishes and regrets: ‘wish’ and ‘if only’',
            url: `${BC}/free-resources/grammar/b1-b2/wishes-wish-if-only`,
          },
          {
            label: 'Reported speech: questions',
            url: `${BC}/free-resources/grammar/b1-b2/reported-speech-questions`,
          },
        ],
        recap:
          'Write one wish about the present, one regret with if only about the past and one reported question.',
      }),
      bbcDay({
        id: 'm2-w7-d2',
        week: 7,
        units: [17, 18],
        focus: 'Money, shopping and reported speech',
      }),
      listeningDay({
        id: 'm2-w7-d3',
        week: 7,
        first: {
          title: 'Business news',
          link: category('British Council · B2 listening', `${BC}/free-resources/listening/b2/business-news`),
        },
        second: {
          title: 'Living on my own',
          link: category(
            'British Council · Audio Zone',
            `${BC}/free-resources/general/audio-zone/living-my-own`,
          ),
        },
      }),
      readingDay({
        id: 'm2-w7-d4',
        week: 7,
        bcTitle: 'The Buy Nothing movement',
        bcLink: category(
          'British Council · B2 reading',
          `${BC}/free-resources/reading/b2/buy-nothing-movement`,
        ),
        engooTitle: 'Saving Money Is Easier with Goals — US Survey',
        engooLevel: 'Level 7',
        engooUrl:
          'https://engoo.com/app/daily-news/article/saving-money-is-easier-with-goals-us-survey/wnmPkG_cEfGqX6f0IzXWng',
        speakingPrompts: [
          'Do you regret a purchase you made? What would you do differently?',
          'Is it better to save money or spend it on experiences? Why?',
          'Describe a time you complained about a product or service. What happened?',
        ],
      }),
      writingDay({
        id: 'm2-w7-d5',
        week: 7,
        guide: {
          title: 'A letter of complaint',
          link: category(
            'British Council · B2 writing',
            `${BC}/free-resources/writing/b2/letter-complaint`,
          ),
        },
        prompt: {
          title: 'A letter of complaint: a faulty product',
          brief:
            'You bought headphones online and they arrived damaged. Write a formal letter to customer service describing the problem, explaining what you have already tried and asking for a refund or replacement.',
          minWords: 140,
          maxWords: 190,
          checklist: [
            'A formal letter layout: address, date, greeting and closing.',
            'A clear opening sentence stating the problem and order details.',
            'At least one wish or if only sentence about the situation.',
            'At least one reported question (e.g. “I asked whether the item could be replaced”).',
            'A specific request: refund, repair or replacement, with a deadline.',
          ],
          mustUse: [
            'one wish/if only sentence',
            'one reported question',
            'a clear request for a refund or replacement',
          ],
        },
      }),
    ],
  },
  {
    number: 8,
    theme: 'Work, wellbeing & future plans',
    grammarFocus: 'Future continuous and future perfect · Gradable and non-gradable adjectives',
    objectives: [
      'Talk about actions in progress and completed before a future time.',
      'Use gradable and non-gradable adjectives with the right intensifiers.',
      'Write a 140–190 word email requesting time off work.',
    ],
    days: [
      grammarDay({
        id: 'm2-w8-d1',
        week: 8,
        topics: [
          {
            label: 'Future continuous and future perfect',
            url: `${BC}/free-resources/grammar/b1-b2/future-continuous-future-perfect`,
          },
          {
            label: 'Gradable and non-gradable adjectives',
            url: `${BC}/free-resources/grammar/b1-b2/adjectives-gradable-non-gradable`,
          },
        ],
        recap:
          'Write two sentences about next year: one with the future continuous and one with the future perfect, then add two extreme adjectives.',
      }),
      bbcDay({
        id: 'm2-w8-d2',
        week: 8,
        units: [19, 20],
        focus: 'Future plans, work and describing extremes',
      }),
      listeningDay({
        id: 'm2-w8-d3',
        week: 8,
        first: {
          title: 'Getting advice',
          link: category('British Council · B2 listening', `${BC}/free-resources/listening/b2/getting-advice`),
        },
        second: {
          title: 'Learning languages',
          link: category(
            'British Council · Audio Zone',
            `${BC}/free-resources/general/audio-zone/learning-languages`,
          ),
        },
      }),
      readingDay({
        id: 'm2-w8-d4',
        week: 8,
        bcTitle: 'Millennials in the workplace',
        bcLink: category(
          'British Council · B2 reading',
          `${BC}/free-resources/reading/b2/millennials-workplace`,
        ),
        engooTitle: 'Fast Walking Helps Health, Even Below 10,000 Steps',
        engooLevel: 'Level 7',
        engooUrl:
          'https://engoo.com/app/daily-news/article/fast-walking-helps-health-even-below-10000-steps/ZWcUorhYEfGBnzs3ggwwJA',
        speakingPrompts: [
          'Where do you see yourself in five years? What will you have achieved by then?',
          'What do you do to protect your health on busy work days?',
          'Describe a skill you will be practising this year and why.',
        ],
      }),
      writingDay({
        id: 'm2-w8-d5',
        week: 8,
        guide: {
          title: 'An email to request time off',
          link: category(
            'British Council · B2 writing',
            `${BC}/free-resources/writing/b2/email-request-time`,
          ),
        },
        prompt: {
          title: 'An email to request time off: a long weekend',
          brief:
            'Write to your manager asking for three days of annual leave for a long weekend. Explain the reason, say how your tasks will be covered and suggest when you will be back.',
          minWords: 140,
          maxWords: 190,
          checklist: [
            'A clear subject line, formal greeting and polite closing.',
            'The exact dates you are requesting and the reason.',
            'At least one future continuous or future perfect structure.',
            'At least two gradable or non-gradable adjectives (e.g. absolutely exhausted, really busy).',
            'A plan for covering your work while you are away.',
          ],
          mustUse: [
            'future continuous or future perfect',
            '2 gradable/non-gradable adjectives',
            'clear dates and cover plan',
          ],
        },
      }),
    ],
  },
]

const month3Weeks: Week[] = [
  {
    number: 9,
    theme: 'Work, learning & ambition',
    grammarFocus: 'Present perfect simple and continuous · Past perfect',
    objectives: [
      'Contrast present perfect simple and continuous for results and activities.',
      'Order past events with the past perfect.',
      'Write a 140–190 word CV for a job or course application.',
    ],
    days: [
      grammarDay({
        id: 'm3-w9-d1',
        week: 9,
        topics: [
          {
            label: 'Present perfect simple and continuous',
            url: `${BC}/free-resources/grammar/b1-b2/present-perfect-simple-continuous`,
          },
          {
            label: 'Past perfect',
            url: `${BC}/free-resources/grammar/b1-b2/past-perfect`,
          },
        ],
        recap:
          'Write two sentences about your studies or work: one with the present perfect continuous and one with the past perfect.',
      }),
      bbcDay({
        id: 'm3-w9-d2',
        week: 9,
        units: [21, 22, 23],
        focus: 'Achievements, experience and the past perfect',
      }),
      listeningDay({
        id: 'm3-w9-d3',
        week: 9,
        first: {
          title: 'A talk about motivation',
          link: category(
            'British Council · B2 listening',
            `${BC}/free-resources/listening/b2/talk-about-motivation`,
          ),
        },
        second: {
          title: 'My hero',
          link: category(
            'LearnEnglish Teens · B2 listening',
            `${TEENS}/skills/listening/b2-listening/my-hero`,
          ),
        },
      }),
      readingDay({
        id: 'm3-w9-d4',
        week: 9,
        bcTitle: 'Leaving home',
        bcLink: category(
          'LearnEnglish Teens · B2 reading',
          `${TEENS}/skills/reading/b2-reading/leaving-home`,
        ),
        engooTitle: 'Students Get Higher Grades with AI, But Learn Less',
        engooLevel: 'Level 7',
        engooUrl:
          'https://engoo.com/app/daily-news/article/students-get-higher-grades-with-ai-but-learn-less/qTw6WlSOEfGKwbcq6rXx7w',
        speakingPrompts: [
          'What motivates you to keep learning English? Describe a person who inspires you.',
          'Did you leave home to study or work? How did the change feel?',
          'Do you think AI helps students learn, or does it make them learn less? Why?',
        ],
      }),
      writingDay({
        id: 'm3-w9-d5',
        week: 9,
        guide: {
          title: 'A CV',
          link: category('British Council · B2 writing', `${BC}/free-resources/writing/b2/cv`),
        },
        prompt: {
          title: 'A CV: applying for a summer job',
          brief:
            'Write a CV for a summer job or internship you would like. Include a short profile, education, work experience, skills and interests, and references.',
          minWords: 140,
          maxWords: 190,
          checklist: [
            'A clear personal profile of two or three sentences.',
            'Sections for education, experience, skills and interests.',
            'At least one present perfect simple or continuous sentence.',
            'At least one past perfect sentence.',
            'Bullet points for responsibilities and a consistent layout.',
          ],
          mustUse: [
            'present perfect simple or continuous',
            'one past perfect sentence',
            'profile, education, experience and skills',
          ],
        },
      }),
    ],
  },
  {
    number: 10,
    theme: 'Media, technology & communication',
    grammarFocus: 'Reported speech: reporting verbs · Phrasal verbs',
    objectives: [
      'Report requests, offers and denials with a range of reporting verbs.',
      'Use common phrasal verbs for communication and technology.',
      'Write a 140–190 word email giving clear instructions.',
    ],
    days: [
      grammarDay({
        id: 'm3-w10-d1',
        week: 10,
        topics: [
          {
            label: 'Reported speech: reporting verbs',
            url: `${BC}/free-resources/grammar/b1-b2/reported-speech-reporting-verbs`,
          },
          {
            label: 'Phrasal verbs',
            url: `${BC}/free-resources/grammar/b1-b2/phrasal-verbs`,
          },
        ],
        recap:
          'Report two messages with different reporting verbs (e.g. persuaded, denied, suggested), then add two phrasal verbs about technology.',
      }),
      bbcDay({
        id: 'm3-w10-d2',
        week: 10,
        units: [24, 25, 26],
        focus: 'Communication, technology and reporting',
      }),
      listeningDay({
        id: 'm3-w10-d3',
        week: 10,
        first: {
          title: 'Talking about rumours',
          link: category(
            'British Council · B2 listening',
            `${BC}/free-resources/listening/b2/talking-about-rumours`,
          ),
        },
        second: {
          title: 'The Filter Bubble – part one',
          link: category(
            'LearnEnglish Teens · B2 listening',
            `${TEENS}/skills/listening/b2-listening/filter-bubble-part-one`,
          ),
        },
      }),
      readingDay({
        id: 'm3-w10-d4',
        week: 10,
        bcTitle: 'Instant messages',
        bcLink: category(
          'British Council · B2 reading',
          `${BC}/free-resources/reading/b2/instant-messages`,
        ),
        engooTitle: 'KDDI Plans Drone Deliveries for Lawson Products',
        engooLevel: 'Level 7',
        engooUrl:
          'https://engoo.com/app/daily-news/article/kddi-plans-drone-deliveries-for-lawson-products/PvIcttSJEfG8wN80M_tu5Q',
        speakingPrompts: [
          'Do you prefer instant messages or phone calls? When is each one better?',
          'How do you check whether a piece of news or a rumour is true?',
          'What is one piece of technology you could not live without? Why?',
        ],
      }),
      writingDay({
        id: 'm3-w10-d5',
        week: 10,
        guide: {
          title: 'Giving instructions by email',
          link: category(
            'British Council · B2 writing',
            `${BC}/free-resources/writing/b2/giving-instructions-email`,
          ),
        },
        prompt: {
          title: 'Giving instructions by email: setting up a team workspace',
          brief:
            'Write an email to a new colleague explaining how to join and use an online team workspace. Give clear, numbered steps, mention one warning and offer to help if something goes wrong.',
          minWords: 140,
          maxWords: 190,
          checklist: [
            'A clear subject line and a polite opening.',
            'Instructions in a logical order with sequence words (first, then, after that, finally).',
            'At least two phrasal verbs (e.g. log in, set up, sign up, fill in).',
            'At least one reporting verb structure (e.g. “I was asked to…”, “She suggested…”).',
            'A warning about one common mistake and a friendly closing offer of help.',
          ],
          mustUse: ['numbered or sequenced instructions', '2 phrasal verbs', 'a reporting verb'],
        },
      }),
    ],
  },
  {
    number: 11,
    theme: 'Money, health & the sharing economy',
    grammarFocus: 'Modifying comparatives · Verbs and prepositions',
    objectives: [
      'Compare prices, services and lifestyles with modifying comparatives.',
      'Use the correct preposition after common verbs.',
      'Write a 140–190 word comparison of two charts.',
    ],
    days: [
      grammarDay({
        id: 'm3-w11-d1',
        week: 11,
        topics: [
          {
            label: 'Modifying comparatives',
            url: `${BC}/free-resources/grammar/b1-b2/modifying-comparatives`,
          },
          {
            label: 'Verbs and prepositions',
            url: `${BC}/free-resources/grammar/b1-b2/verbs-prepositions`,
          },
        ],
        recap:
          'Compare two real prices using much, far or slightly + comparative, and write three sentences with a verb + preposition (e.g. spend on, pay for, depend on).',
      }),
      bbcDay({
        id: 'm3-w11-d2',
        week: 11,
        units: [27, 28],
        focus: 'Money, comparisons and prepositions',
      }),
      listeningDay({
        id: 'm3-w11-d3',
        week: 11,
        first: {
          title: 'Joining a gym',
          link: category(
            'British Council · B2 listening',
            `${BC}/free-resources/listening/b2/joining-gym`,
          ),
        },
        second: {
          title: 'Coventry City F.C.',
          link: category(
            'British Council · Audio Zone',
            `${BC}/free-resources/general/audio-zone/coventry-city-fc`,
          ),
        },
      }),
      readingDay({
        id: 'm3-w11-d4',
        week: 11,
        bcTitle: 'The sharing economy',
        bcLink: category(
          'British Council · B2 reading',
          `${BC}/free-resources/reading/b2/sharing-economy`,
        ),
        engooTitle: 'Organic Food Prices Rising More than Other Food',
        engooLevel: 'Level 7',
        engooUrl:
          'https://engoo.com/app/daily-news/article/organic-food-prices-rising-more-than-other-food/IPJ_RLLdEfG8j09W0JCtsA',
        speakingPrompts: [
          'Have you used a sharing-economy service such as Airbnb or Uber? Was it a good experience?',
          'Why are organic products more expensive, and are they worth the price?',
          'Do you think gym memberships and sports clubs are worth the money? Why or why not?',
        ],
      }),
      writingDay({
        id: 'm3-w11-d5',
        week: 11,
        guide: {
          title: 'Comparing two charts',
          link: category(
            'British Council · B2 writing',
            `${BC}/free-resources/writing/b2/comparing-two-charts`,
          ),
        },
        prompt: {
          title: 'Comparing two charts: how people spend their money',
          brief:
            'Write a short report comparing two charts (for example, spending on food, transport and leisure in two different years or two countries). Describe the main similarities and differences and finish with one conclusion.',
          minWords: 140,
          maxWords: 190,
          checklist: [
            'An opening sentence saying what the two charts show.',
            'At least three modified comparatives (e.g. much higher, slightly lower, almost as high as).',
            'Linking words for similarity and contrast (similarly, in contrast, while, however).',
            'At least two verb + preposition structures (e.g. spend on, pay for, depend on).',
            'A short conclusion summarising the main difference.',
          ],
          mustUse: ['modified comparatives', '2 verb + preposition phrases', 'a conclusion'],
        },
      }),
    ],
  },
  {
    number: 12,
    theme: 'Culture, future & exam review',
    grammarFocus: 'The future: degrees of certainty · Past ability',
    objectives: [
      'Show how certain you are about future events.',
      'Talk about general past ability and specific achievements.',
      'Write a 140–190 word summary of a line graph.',
    ],
    days: [
      grammarDay({
        id: 'm3-w12-d1',
        week: 12,
        topics: [
          {
            label: 'The future: degrees of certainty',
            url: `${BC}/free-resources/grammar/b1-b2/future-degrees-certainty`,
          },
          {
            label: 'Past ability',
            url: `${BC}/free-resources/grammar/b1-b2/past-ability`,
          },
        ],
        recap:
          'Write two predictions with different degrees of certainty (will definitely, is likely to, might) and two sentences about past ability (could vs was able to / managed to).',
      }),
      bbcDay({
        id: 'm3-w12-d2',
        week: 12,
        units: [29, 30],
        focus: 'Review: future certainty, past ability and exam strategies',
      }),
      listeningDay({
        id: 'm3-w12-d3',
        week: 12,
        first: {
          title: 'Office party planning',
          link: category(
            'British Council · B2 listening',
            `${BC}/free-resources/listening/b2/office-party-planning`,
          ),
        },
        second: {
          title: 'Horror films',
          link: category(
            'British Council · Audio Zone',
            `${BC}/free-resources/general/audio-zone/horror-films`,
          ),
        },
      }),
      readingDay({
        id: 'm3-w12-d4',
        week: 12,
        bcTitle: 'Are zoos a good thing?',
        bcLink: category(
          'LearnEnglish Teens · B2 reading',
          `${TEENS}/skills/reading/b2-reading/are-zoos-good-thing`,
        ),
        engooTitle: "Humanity's Oldest Cave Art Found in Indonesia",
        engooLevel: 'Level 7',
        engooUrl:
          'https://engoo.com/app/daily-news/article/humanitys-oldest-cave-art-found-in-indonesia/w5WBWPdCEfCOi--T8toFEw',
        speakingPrompts: [
          'Are zoos a good thing? Give two reasons and one counter-argument.',
          'Why is ancient cave art important for understanding human history?',
          'Which period of history would you most like to visit, and why?',
        ],
      }),
      writingDay({
        id: 'm3-w12-d5',
        week: 12,
        guide: {
          title: 'A summary of a line graph',
          link: category(
            'British Council · B2 writing',
            `${BC}/free-resources/writing/b2/summary-line-graph`,
          ),
        },
        prompt: {
          title: 'A summary of a line graph: trends over five years',
          brief:
            'Summarise a line graph showing a trend over five years (for example, how people learn languages or use AI tools). Write an overview of the main trend, describe two key points with figures and make one prediction.',
          minWords: 140,
          maxWords: 190,
          checklist: [
            'An introduction saying what the graph shows and the period covered.',
            'An overview paragraph naming the main trend.',
            'At least two figures or dates to support the description.',
            'At least two phrases showing degrees of certainty about the future (e.g. is likely to, might, will definitely).',
            'One sentence about past ability or achievement from the data (e.g. “few people were able to access…”).',
          ],
          mustUse: [
            'an overview of the main trend',
            '2 degrees-of-certainty phrases',
            '2 figures or dates',
          ],
        },
      }),
    ],
  },
]

export const month2: Month = {
  number: 2,
  title: 'Month 2 · Speak with confidence',
  subtitle: 'Weeks 5–8 · 20 lessons · 65 minutes a day, Monday to Friday',
  cefr: 'B2',
  locked: false,
  weeks: addDailyPractice(month2Weeks),
}

export const month3: Month = {
  number: 3,
  title: 'Month 3 · Exam-ready B2',
  subtitle: 'Weeks 9–12 · 20 lessons · 65 minutes a day, Monday to Friday',
  cefr: 'B2',
  locked: false,
  weeks: addDailyPractice(month3Weeks),
}

export const months: Month[] = [month1, month2, month3]

export const lockedMonths: Month[] = [
  {
    number: 4,
    title: 'Week 13 · Final assessment',
    subtitle: 'British Council EnglishScore',
    cefr: 'B2 check',
    locked: true,
    weeks: [],
  },
]

export const allDays: Day[] = months.flatMap((month) => month.weeks.flatMap((week) => week.days))

export const allTasks: Task[] = allDays.flatMap((day) => day.tasks)

export const writingDays: Day[] = allDays.filter((day) => day.writing)

export const resourceGroups: ResourceGroup[] = [
  {
    id: 'grammar',
    title: 'Grammar',
    description:
      'Monday lessons: British Council B1–B2 grammar (Weeks 1–12), plus an A1–A2 articles review in Week 4.',
    items: [
      category('British Council · B1–B2 grammar', `${BC}/free-resources/grammar/b1-b2`),
      category('British Council · A1–A2 grammar (Week 4 articles review)', `${BC}/free-resources/grammar/a1-a2`),
      category('Conditionals: third and mixed', `${BC}/free-resources/grammar/b1-b2/conditionals-third-mixed`),
      category('Reported speech: statements', `${BC}/free-resources/grammar/b1-b2/reported-speech-statements`),
      category('Future forms', `${BC}/free-resources/grammar/b1-b2/future-forms-will-be-going-present-continuous`),
      category('Passives', `${BC}/free-resources/grammar/b1-b2/passives`),
      category('Conditionals: zero, first and second', `${BC}/free-resources/grammar/b1-b2/conditionals-zero-first-second`),
      category('Past habits: used to, would, past simple', `${BC}/free-resources/grammar/b1-b2-grammar/past-habits-used-to-would-past-simple`),
      category('Articles: a, an, the', `${BC}/free-resources/grammar/a1-a2-grammar/articles-a-an-the`),
      category('Articles: the or no article', `${BC}/free-resources/grammar/a1-a2-grammar/articles-the-or-no-article`),
      category('Modals of deduction: present', `${BC}/free-resources/grammar/b1-b2/modals-deductions-about-present`),
      category('Modals of deduction: past', `${BC}/free-resources/grammar/b1-b2/modals-deductions-about-past`),
      category('Defining relative clauses', `${BC}/free-resources/grammar/b1-b2/relative-clauses-defining-relative-clauses`),
      category('Non-defining relative clauses', `${BC}/free-resources/grammar/b1-b2/relative-clauses-non-defining-relative-clauses`),
      category('Wishes and regrets: wish, if only', `${BC}/free-resources/grammar/b1-b2/wishes-wish-if-only`),
      category('Reported speech: questions', `${BC}/free-resources/grammar/b1-b2/reported-speech-questions`),
      category('Future continuous and future perfect', `${BC}/free-resources/grammar/b1-b2/future-continuous-future-perfect`),
      category('Gradable and non-gradable adjectives', `${BC}/free-resources/grammar/b1-b2/adjectives-gradable-non-gradable`),
      category('Present perfect simple and continuous', `${BC}/free-resources/grammar/b1-b2/present-perfect-simple-continuous`),
      category('Past perfect', `${BC}/free-resources/grammar/b1-b2/past-perfect`),
      category('Reported speech: reporting verbs', `${BC}/free-resources/grammar/b1-b2/reported-speech-reporting-verbs`),
      category('Phrasal verbs', `${BC}/free-resources/grammar/b1-b2/phrasal-verbs`),
      category('Modifying comparatives', `${BC}/free-resources/grammar/b1-b2/modifying-comparatives`),
      category('Verbs and prepositions', `${BC}/free-resources/grammar/b1-b2/verbs-prepositions`),
      category('The future: degrees of certainty', `${BC}/free-resources/grammar/b1-b2/future-degrees-certainty`),
      category('Past ability', `${BC}/free-resources/grammar/b1-b2/past-ability`),
    ],
  },
  {
    id: 'bbc',
    title: 'BBC Learning English',
    description:
      'Tuesday lessons: Upper-Intermediate Units 1–30, Session 1 + grammar reference + vocabulary.',
    items: [
      category('BBC Upper-Intermediate course', BBC),
      ...Array.from({ length: 30 }, (_, index) => index + 1).map((unit) =>
        category(`Unit ${unit}`, `${BBC}/unit-${unit}`),
      ),
    ],
  },
  {
    id: 'listening',
    title: 'Listening',
    description: 'Wednesday lessons: a B2 British Council listening plus a longer audio.',
    items: [
      bcListeningB2,
      bcAudioZone,
      teensListeningB2,
    ],
  },
  {
    id: 'reading',
    title: 'Reading',
    description:
      'Thursday lessons: British Council B2 reading (or LearnEnglish Teens B2 reading in Weeks 9 and 12) + an Engoo Daily News article.',
    items: [bcReadingB2, engooLibrary],
  },
  {
    id: 'writing',
    title: 'Writing',
    description: 'Friday lessons: model text + your own 140–190 word piece.',
    items: [
      category('British Council · B2 writing', `${BC}/free-resources/writing/b2`),
      teensWritingB2,
      category('An opinion essay', `${BC}/free-resources/writing/b2/opinion-essay`),
      category('A covering email', `${BC}/free-resources/writing/b2/covering-email`),
      category('A report on working abroad', `${BC}/free-resources/writing/b2/report-working-abroad`),
      category('An informal email to a friend', `${BC}/free-resources/writing/b2/informal-email-friend`),
      category('An email to your professor', `${BC}/free-resources/writing/b2/email-your-professor`),
      category('A letter of complaint', `${BC}/free-resources/writing/b2/letter-complaint`),
      category('An email to request time off', `${BC}/free-resources/writing/b2/email-request-time`),
      category('A CV', `${BC}/free-resources/writing/b2/cv`),
      category('Giving instructions by email', `${BC}/free-resources/writing/b2/giving-instructions-email`),
      category('Comparing two charts', `${BC}/free-resources/writing/b2/comparing-two-charts`),
      category('A summary of a line graph', `${BC}/free-resources/writing/b2/summary-line-graph`),
    ],
  },
  {
    id: 'speaking',
    title: 'Speaking & review (from Week 3)',
    description:
      'Daily practice from Week 3: choose one Engoo Role-play scenario and review earlier topics in Anki for 10 minutes.',
    items: [engooRolePlay],
  },
  {
    id: 'assessment',
    title: 'Final assessment (Week 13) · British Council EnglishScore',
    description: 'Book and take the British Council EnglishScore test after Month 3 to confirm your B2 level.',
    items: [
      category(
        'British Council México · EnglishScore',
        'https://www.britishcouncil.org.mx/ingles/online/englishscore',
      ),
      category('EnglishScore · official site', 'https://www.englishscore.com/'),
    ],
  },
]

export interface FinalCheckStep {
  title: string
  items: string[]
}

export const finalCheckSteps: FinalCheckStep[] = [
  {
    title: 'Before you book',
    items: [
      'Open the British Council México EnglishScore page and confirm the current format, price, dates and registration steps.',
      'Check the technical requirements (device, microphone, headphones and internet connection) on the official page.',
      'Read the test format description (grammar, vocabulary, reading and listening) so there are no surprises.',
    ],
  },
  {
    title: 'Test day',
    items: [
      'Choose a quiet room with a stable internet connection and no interruptions.',
      'Keep your ID and login details ready, as described on the British Council page.',
      'Follow the instructions exactly and do not use dictionaries, notes or other people.',
    ],
  },
  {
    title: 'After the test',
    items: [
      'Save or download your EnglishScore result and keep the certificate in a safe place.',
      'Write your CEFR level and score in the notes of your last lesson in Week 12.',
      'If you are below B2, repeat the weakest skill for two weeks and take the test again.',
    ],
  },
]
