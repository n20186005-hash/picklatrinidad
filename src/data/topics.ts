// Content for the long-tail guide pages. Each topic must answer one visitor question
// in more depth than the homepage, with sources and update dates, so the pages do not
// compete with the homepage for the same query.

export type TopicFaq = {
  question: string;
  answer: string;
};

export type TopicSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: {
    columns: string[];
    rows: string[][];
  };
  note?: string;
};

export type TopicContent = {
  slug: 'entrance-fee' | 'opening-hours' | 'strawberry-picking';
  path: string;
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  heroKicker: string;
  heroTitle: string;
  heroIntro: string;
  updated: string;
  quickFacts: { label: string; value: string }[];
  sections: TopicSection[];
  faqs: TopicFaq[];
};

const HOMEPAGE = '/';

export const TOPICS: TopicContent[] = [
  {
    slug: 'entrance-fee',
    path: '/entrance-fee/',
    navLabel: 'Entrance fee & prices',
    metaTitle: 'Strawberry Farm Entrance Fee & Picking Prices | La Trinidad, Benguet',
    metaDescription:
      'Is the La Trinidad Strawberry Farm free to enter? See what visitors commonly pay for strawberry picking by weight, parking, small local fees and pasalubong, with sources and update dates.',
    heroKicker: 'Money & tickets',
    heroTitle: 'Strawberry Farm entrance fee, picking prices & parking costs',
    heroIntro:
      'Walking into the wider Strawberry Farm area is commonly free — what costs money is picking by weight, food and pasalubong. Because the farm is a working valley of many growers rather than one gated park, no single operator publishes an official price list. This page separates what is stable from what you should confirm on the day.',
    updated: 'Last reviewed October 2026',
    quickFacts: [
      { label: 'Entering the farm area', value: 'Commonly free' },
      { label: 'Strawberry picking', value: 'Priced by weight' },
      { label: 'Indicative picking rate', value: '≈ ₱500–₱700/kg*' },
      { label: 'Parking', value: 'Paid lots may apply' }
    ],
    sections: [
      {
        heading: 'Is there an entrance fee?',
        paragraphs: [
          'Visitors generally walk into the public farm and market area without paying a gate fee. Third-party visitor listings — including the Baguio VISITA attraction listing for this farm — describe entry as free, with parking charged separately.',
          'The farm is not a single fenced attraction. Individual growers, cafés and activity operators run their own plots and stalls, so a small local, environmental or activity fee may be collected at some access points. Treat “free entry” as the norm for walking and browsing, not as a guarantee for every activity.'
        ],
        bullets: [
          'Walking the farm and market area: commonly free to enter.',
          'Strawberry picking: charged by the weight you pick, not as a fixed entrance ticket.',
          'Parking: paid parking may apply depending on the lot; a visitor listing cites around ₱50 as a typical charge.',
          'Some activities or access points may collect a small local fee — ask before joining.'
        ],
        note: '*Visitor-reported indicative range, not an official price. Always ask the grower for the day’s rate before you start picking.'
      },
      {
        heading: 'How strawberry picking is priced',
        paragraphs: [
          'Pick-your-own is sold by the kilogram. Recent visitor reports commonly mention roughly ₱500–₱700 per kilogram as an indicative range, but rates move with the season, the grower and the supply on the day. There is no single official farm rate card to cite.',
          'The practical routine: walk the rows first, ask which plots are open, agree the price per kilo with the grower, then pick. You are usually given a basket, and the berries are weighed at the end.'
        ],
        bullets: [
          'Ask the price per kilogram before picking — not after weighing.',
          'Peak-season mornings can be pricier than quieter weekday afternoons.',
          'Some growers sell pre-picked berries by the kilo or by tray at a lower rate.',
          'Bring small cash notes; card payment is not guaranteed at the rows.'
        ]
      },
      {
        heading: 'Parking and getting money out',
        paragraphs: [
          'Open lots and roadside spaces sit around the farm perimeter. The easiest bays fill first on weekends, holidays and busy picking mornings, so arrive early if driving. Paid parking may apply depending on the lot — one visitor listing cites ₱50 — and attendants will expect small cash.',
          'Most stalls prefer cash, especially for picking fees and small buys. Banks and ATMs are in La Trinidad town proper and in Baguio; withdraw before you reach the fields rather than relying on a machine at the farm.'
        ],
        bullets: [
          'Weekend and festival mornings: expect to circle for a space.',
          'Keep small notes (₱20–₱100) for parking, toilets and market stalls.',
          'Do not block farm access roads while waiting for a slot.',
          'Last-mile transport from a jeepney drop-off is a short walk or an agreed-fare tricycle.'
        ]
      },
      {
        heading: 'A realistic budget for the visit',
        table: {
          columns: ['Item', 'What to expect', 'Notes'],
          rows: [
            ['Entering the farm area', 'Commonly free', 'Small local fees may apply at some points'],
            ['Picking 1 kg of strawberries', '≈ ₱500–₱700*', 'Indicative; confirm the day’s rate with the grower'],
            ['Parking', 'Often around ₱50*', 'Paid lots vary; small cash needed'],
            ['Strawberry taho / snacks', 'Small per-cup prices', 'Compare a few stalls before buying'],
            ['Pasalubong (jam, wine, preserves)', 'Varies by stall', 'Prices rise in peak season']
          ]
        },
        note: 'Figures marked * are visitor-reported indicative values compiled for planning, reviewed October 2026. They are not official prices and can change without notice.'
      }
    ],
    faqs: [
      {
        question: 'Is the La Trinidad Strawberry Farm free to enter?',
        answer:
          'Walking into the wider farm and market area is commonly free, and third-party visitor listings describe entry as free with parking charged separately. A small local, environmental or activity fee may apply at some access points, and picking is charged separately by weight.'
      },
      {
        question: 'How much does strawberry picking cost?',
        answer:
          'Picking is priced by weight. Recent visitor reports commonly mention roughly ₱500–₱700 per kilogram as an indicative range, but rates vary by grower, season and supply. Confirm the day’s price with the grower before you start.'
      },
      {
        question: 'Is there a parking fee at the Strawberry Farm?',
        answer:
          'Paid parking may apply depending on the lot; a visitor listing cites around ₱50 as a typical charge. Spaces fill quickly on weekends, holidays and peak-season mornings, so arrive early and keep small cash ready.'
      },
      {
        question: 'Can I visit the farm without picking strawberries?',
        answer:
          'Yes. You can walk the farm area, shop for fresh berries and local products, try strawberry snacks and enjoy the valley scenery without joining a pick-your-own activity. Entry is commonly free for browsing.'
      },
      {
        question: 'Do stalls accept cards or GCash?',
        answer:
          'Most stalls prefer cash, especially for picking fees and small buys. ATMs are in La Trinidad and Baguio, so withdraw before you reach the fields rather than counting on payment at the rows.'
      },
      {
        question: 'Is the Giant Strawberry Cake included in the entrance fee?',
        answer:
          'The “Home of Giant Strawberry Cake” label belongs to the town’s Strawberry Festival tradition, when a giant cake is made as a festival centrepiece. It is not a daily on-site exhibit included with entry; cake and strawberry desserts are sold separately by cafés and stalls.'
      }
    ]
  },
  {
    slug: 'opening-hours',
    path: '/opening-hours/',
    navLabel: 'Opening hours',
    metaTitle: 'Strawberry Farm Opening Hours | La Trinidad, Benguet (2026)',
    metaDescription:
      'What time does the La Trinidad Strawberry Farm open? See the commonly listed daily hours, why sources differ (6 AM vs 8 AM), stall hours, and the best time of day to visit.',
    heroKicker: 'Timing your visit',
    heroTitle: 'Strawberry Farm opening hours and the best time to arrive',
    heroIntro:
      'Public listings commonly show the Strawberry Farm area open daily from 6:00 AM to 6:00 PM, while at least one third-party visitor listing gives 08:00–18:00 for the same attraction. The honest answer: there is no single gatekeeper setting one official time, so plan around the listings and confirm onsite for a very early or late visit.',
    updated: 'Last reviewed October 2026',
    quickFacts: [
      { label: 'Commonly listed hours', value: 'Daily 6:00 AM–6:00 PM' },
      { label: 'Third-party listing variant', value: '08:00–18:00' },
      { label: 'Best arrival', value: 'Early morning' },
      { label: 'Open on holidays?', value: 'Generally yes' }
    ],
    sections: [
      {
        heading: 'What the listings say — and why they differ',
        paragraphs: [
          'The Google Maps listing for the farm commonly shows daily hours of 6:00 AM–6:00 PM. The Baguio VISITA visitor listing for the same attraction shows 08:00–18:00 with free entry. Both are third-party listings, not an operator-published schedule.',
          'The difference makes sense once you picture the place: the farm is an open valley of many plots, stalls and cafés rather than one gated park. Some growers start before sunrise, while some stalls open later and close earlier. Treat the listed window as the safest planning range and confirm anything time-critical onsite.'
        ],
        bullets: [
          'Commonly listed: daily 06:00–18:00 (Google Maps listing).',
          'Baguio VISITA listing: 08:00–18:00, entry free, parking around ₱50.',
          'Individual stalls, cafés and picking plots keep their own hours.',
          'Very early or very late visits: confirm with a grower or your accommodation first.'
        ],
        note: 'This page does not pick a winner between the two listings. Where they disagree, plan inside the overlapping 08:00–18:00 window and verify anything earlier or later locally.'
      },
      {
        heading: 'Best time of day to visit',
        paragraphs: [
          'Early morning is the sweet spot: cooler air, softer light for photos, better odds of finding active picking rows, and easier parking. By late morning the road from Baguio and the market stalls are both busy.',
          'Weekends, holidays and peak strawberry-season mornings are the busiest periods. If you want a calmer visit, aim for a weekday and arrive within the first hour or two of the listed opening window.'
        ],
        bullets: [
          'Before ~9 AM: quietest rows, easiest parking, best photos.',
          'Midday: busiest market; picking plots may be resting from the sun.',
          'Late afternoon: still fine for browsing and snacks; some stalls close before 6 PM.',
          'Wet-season days: a clear morning window is worth more than a specific clock time.'
        ]
      },
      {
        heading: 'Seasonal hours and festival periods',
        paragraphs: [
          'The listed daily window holds through the year, but what happens inside it changes with the crop. The Philippine Department of Tourism’s Benguet materials describe October to May as the main strawberry-picking period, with November to February typically the strongest supply and March the Strawberry Festival month in La Trinidad.',
          'During festival weekends the whole valley is busier and parking tighter, but the farm area itself keeps its general daily rhythm. In the wetter months some plots rest and replant, so fewer rows are open for picking even during listed hours.'
        ],
        bullets: [
          'Oct–May: main picking period per Department of Tourism Benguet materials.',
          'Nov–Feb: peak supply, busiest mornings — arrive early.',
          'March: Strawberry Festival month; expect crowds and events.',
          'Jun–Sep: lighter supply, calmer visits; some rows resting.'
        ]
      },
      {
        heading: 'Quick planning table',
        table: {
          columns: ['When', 'Farm area', 'Picking rows', 'Tip'],
          rows: [
            ['Weekday, early morning', 'Open, quiet', 'Best odds active', 'Ideal for photos and picking'],
            ['Weekend, early morning', 'Open, busy', 'Usually active', 'Arrive before the Baguio rush'],
            ['Weekend / holiday, midday', 'Open, busiest', 'Varies by plot', 'Parking is the hard part'],
            ['Late afternoon', 'Open, quieter', 'Some plots done', 'Fine for market and snacks'],
            ['Wet-season morning', 'Open', 'Fewer rows', 'Check the forecast first']
          ]
        }
      }
    ],
    faqs: [
      {
        question: 'What time does the La Trinidad Strawberry Farm open?',
        answer:
          'Public listings commonly show the farm area open daily from 6:00 AM to 6:00 PM. A third-party visitor listing (Baguio VISITA) gives 08:00–18:00 for the same attraction. Plan inside the overlapping window and confirm onsite for a very early or late visit.'
      },
      {
        question: 'Is the Strawberry Farm open today?',
        answer:
          'The farm area is generally open daily, including weekends and most holidays, within the commonly listed 6:00 AM–6:00 PM window. Individual stalls and picking plots keep their own hours, so a very early or very late visit is worth confirming locally.'
      },
      {
        question: 'Why do different websites list different opening hours?',
        answer:
          'The farm is an open valley of many growers, stalls and cafés rather than one gated park, so listings capture different snapshots: the Google Maps listing shows 6:00 AM–6:00 PM while the Baguio VISITA listing shows 08:00–18:00. Neither is an operator-published schedule.'
      },
      {
        question: 'What is the best time to visit the Strawberry Farm?',
        answer:
          'Early morning on a weekday: cooler air, softer light, easier parking and the best odds of finding active picking rows. Weekends and festival dates are much busier, especially from late morning onward.'
      },
      {
        question: 'Are the shops and cafés open the same hours as the farm?',
        answer:
          'No. Individual stalls, cafés and picking plots set their own hours. The market is busiest mid-morning to afternoon, while some stalls close before the listed 6:00 PM end of the day.'
      },
      {
        question: 'Do opening hours change during the Strawberry Festival?',
        answer:
          'The general daily window holds through festival periods, but crowds and parking pressure rise sharply around festival dates in March. Events are announced by the municipality and Benguet State University, not by this guide.'
      }
    ]
  },
  {
    slug: 'strawberry-picking',
    path: '/strawberry-picking/',
    navLabel: 'Strawberry picking',
    metaTitle: 'Strawberry Picking in La Trinidad: Season, Prices & How It Works',
    metaDescription:
      'When is strawberry-picking season in La Trinidad, Benguet? See the October–May picking window, peak months, picking prices by weight and how a pick-your-own session works.',
    heroKicker: 'Pick your own',
    heroTitle: 'Strawberry picking in La Trinidad: season, prices and how it works',
    heroIntro:
      'Picking is the reason most people come to the farm. Season, price and which rows are open all move with the weather and the planting calendar — so the useful skill is knowing what to ask, not memorising one fixed answer. Here is how a picking session actually works and when the valley is most generous.',
    updated: 'Last reviewed October 2026',
    quickFacts: [
      { label: 'Main picking period', value: 'October – May' },
      { label: 'Peak supply', value: 'November – February' },
      { label: 'Festival month', value: 'March' },
      { label: 'Indicative price', value: '≈ ₱500–₱700/kg*' }
    ],
    sections: [
      {
        heading: 'Three different “seasons” — keep them apart',
        paragraphs: [
          'Confusion about picking season usually comes from mixing three separate ideas. The Philippine Department of Tourism’s Benguet materials describe October to May as the main strawberry-picking period. Within that, supply is typically strongest in the cool dry months of November to February. March is a different thing again: the Strawberry Festival month, when La Trinidad celebrates the harvest with events and the famous giant strawberry cake.',
          'None of these is a guarantee for a specific day. Growers rotate plots through the year, so even in peak season some rows are resting while others are ready.'
        ],
        bullets: [
          'General picking months: October to May, per Department of Tourism Benguet materials.',
          'Best supply and fruit quality: typically November to February (cool, dry).',
          'Festival month: March — events and crowds, with the harvest still going.',
          'June to September: wetter, lighter supply; some plots rest and replant.'
        ],
        note: 'A “good season” does not mean every row is open on a given day. Ask the grower what is ready before paying for a basket.'
      },
      {
        heading: 'How a pick-your-own session works',
        paragraphs: [
          'There is no ticket booth ritual. You walk the rows, find a grower with an open plot, agree the price per kilogram, and pick into a provided basket. The berries are weighed at the end and you pay for what you took.'
        ],
        bullets: [
          '1 · Walk first: see which plots are open and which fruit looks ready.',
          '2 · Ask the day’s price per kilogram before you start picking.',
          '3 · Take a basket from the grower and pick only in the assigned rows.',
          '4 · Choose fully red fruit; ripe berries do not sweeten further after picking.',
          '5 · Support the berry, twist gently, and leave the cap on the plant where possible.',
          '6 · Weigh, pay in cash, and keep the berries shaded and upright for the ride home.'
        ],
        note: 'Visitor-reported indicative picking rate: roughly ₱500–₱700 per kilogram. It is not an official price and changes by grower, season and supply.'
      },
      {
        heading: 'Tips from the field',
        bullets: [
          'Arrive early: rows are cooler, quieter and more likely to be open.',
          'Wear a hat and bring a light jacket — Cordillera mornings are cool, midday sun is strong.',
          'Bring small cash; card payment is not guaranteed at the rows.',
          'Supervise children closely; raised beds and wet paths are slippery after rain.',
          'Pick only where picking is allowed — not every plot welcomes visitors.',
          'Handle plants gently: snapped stems and trampled beds reduce the next harvest.'
        ]
      },
      {
        heading: 'What if picking is closed or resting?',
        paragraphs: [
          'Plots rotate through planting, harvest and rest, so a closed row is normal — especially in the wetter months. The visit still works: the market area sells fresh berries by the kilo or tray, strawberry taho, jams and preserves, and the valley scenery and landmark photos remain open to everyone.',
          'If picking is the main goal of your trip, target the November–February window and arrive on a weekday morning for the best odds.'
        ]
      }
    ],
    faqs: [
      {
        question: 'When is the best time to pick strawberries in La Trinidad?',
        answer:
          'The main picking period described by the Philippine Department of Tourism for Benguet runs from October to May, with supply typically strongest from November to February. March is the Strawberry Festival month. Plots rotate, so ask the grower what is ready on the day.'
      },
      {
        question: 'How much does strawberry picking cost?',
        answer:
          'Picking is priced by weight, with recent visitor reports commonly mentioning roughly ₱500–₱700 per kilogram as an indicative range. Rates vary by grower, season and supply — confirm the day’s price before you start.'
      },
      {
        question: 'Can you pick strawberries all year at the farm?',
        answer:
          'Not reliably. October to May is the main picking window; June to September is wetter with lighter supply and many plots resting. Even inside the season, individual rows open and close with the planting calendar.'
      },
      {
        question: 'How does strawberry picking work at the farm?',
        answer:
          'Walk the rows, find a grower with an open plot, agree the price per kilogram, and pick into a provided basket. The berries are weighed at the end and you pay in cash for what you picked.'
      },
      {
        question: 'What should I wear and bring for strawberry picking?',
        answer:
          'A hat, sunscreen and a light jacket cover the cool-morning-to-strong-sun pattern of the Cordillera valley. Bring small cash for the picking fee, and closed shoes with grip if recent rain has left the beds damp.'
      },
      {
        question: 'Is strawberry picking suitable for kids?',
        answer:
          'Yes, with supervision. Keep children on the paths between raised beds, show them how to twist ripe berries gently, and remember that wet beds and slopes get slippery after rain.'
      }
    ]
  }
];

export const getTopic = (slug: string): TopicContent | undefined =>
  TOPICS.find((topic) => topic.slug === slug);

export const topicHref = (topic: TopicContent) => topic.path;

export const HOME_HREF = HOMEPAGE;
