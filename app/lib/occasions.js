/**
 * Occasion landing pages — the content behind /occasions and /occasions/<slug>.
 *
 * WHY THESE EXIST: the home page's #occasions grid listed eight occasions as
 * one-line cards that all opened the checkout. Each one is a real search query
 * with buying intent ("name a star for a birthday", "memorial star naming
 * Australia"), and none of them had a page to rank.
 *
 * WRITING RULES — these are what keep the set out of doorway-page territory and
 * out of trouble:
 *  - Every page must say something the others do not. Spun boilerplate across
 *    near-identical keyword variants is exactly what Google demotes, and it is
 *    also just worse for the reader. Timing advice, message suggestions and the
 *    package recommendation are genuinely different per occasion.
 *  - No promo copy. PROMO.endsAt is duplicated exactly once, in
 *    public/index.html (see lib/catalog.js); a discount mentioned here would
 *    become a false price claim the moment the window closes.
 *  - No invented social proof. No ratings, no customer counts, no
 *    "most popular with..." figures we cannot trace to a real order.
 *  - Prices and inclusions must match lib/catalog.js PACKAGES exactly.
 *  - Australian dates are stated as rules ("the first Sunday in September"),
 *    never as a specific year's date, so they cannot go stale.
 *  - The symbolic / not-IAU-recognised note is rendered by the shared shell on
 *    every page, so it can never be left off one.
 *
 * TWO FIELDS THAT ARE NOT COPY:
 *  - `related` is this page's contextual cross-links: [slug, why] pairs, where
 *    "why" is a real reason a reader of THIS occasion would want THAT one. The
 *    shell also renders the full list of the other seven, but that grid is a
 *    navigation element with no anchor text worth anything; these are the links
 *    that actually tie the cluster together, and the reason they differ per page
 *    is the same reason the bodies do. Two or three is plenty.
 *  - `updated` is the date this page's content last materially changed, as
 *    YYYY-MM-DD. app/sitemap.js publishes it as <lastmod>. It must be edited
 *    when the copy is, and left alone when it is not: every page previously
 *    reported the build timestamp, so all sixteen URLs claimed to have changed
 *    on every deploy and the signal was worth nothing to a crawler.
 *
 * `body` is trusted, first-party HTML authored here. It is rendered with
 * dangerouslySetInnerHTML and must never interpolate user input.
 */

/** Order used by the hub, the sitemap and the prev/next links. */
export const OCCASION_SLUGS = [
  'birthday',
  'anniversary',
  'wedding',
  'valentines-day',
  'mothers-day',
  'fathers-day',
  'new-baby',
  'memorial',
];

export const OCCASIONS = {
  'birthday': {
    icon: '🎂',
    cta: 'Name a star for their birthday',
    navLabel: 'Birthday',
    cardLine: 'A gift that outshines every other',
    updated: '2026-12-17',
    related: [
      ['new-baby', 'A first birthday is two occasions at once, and the arrival itself has its own page.'],
      ['anniversary', 'If the birthday belongs to a partner, the anniversary is the other date worth fixing in the sky.'],
    ],
    title: 'Name a Star for a Birthday',
    metaTitle: 'Name a Star for a Birthday · Astralis',
    lede: 'For the person who says they do not want anything, and means it. A star costs them nothing to keep and takes up no space at all.',
    description: 'Name a star as a birthday gift in Australia. Personalised certificate with celestial coordinates, delivered by email in minutes. From $29 AUD.',
    body: `
<p>There is a particular kind of person who is impossible to buy for. They already own the things they want, they do not need another candle or another bottle, and if you ask what they would like, they say "honestly, nothing." A named star is a good answer to that problem, because it is not an object competing for shelf space. It is a certificate, a set of coordinates, and the small pleasure of being able to point upward and say <em>that one is mine</em>.</p>

<h2>Why it works as a birthday gift</h2>
<p>Most birthday presents are either consumed or forgotten within the year. A star dedication is neither. It is specific — one star, one name, one set of coordinates recorded in the Astralis Registry — and it stays specific for as long as they keep the certificate. And unlike most things handed over on the same day, there is nothing stopping it going straight onto a wall.</p>
<p>It also travels well across ages. A star works for a twenty-first and a seventieth equally, which is unusual: most gifts that suit one will embarrass the other.</p>

<h2>Milestone birthdays</h2>
<p>For a milestone — an eighteenth, twenty-first, thirtieth, fiftieth, sixtieth — the occasion line on the certificate does a lot of work. "On your 50th birthday" dates the gift permanently, so years later the certificate still says exactly which birthday it marked. For a significant one, the framed <b>Ultimate Gift</b> package at $139 AUD suits the weight of the occasion better than a digital file; it is the version people put on a wall rather than in a drawer.</p>
<p>For a thoughtful gift that does not need to be an event in itself, the <b>Standard</b> package at $29 AUD covers it: the full personalised certificate and star map as high-resolution PDFs, with the registry entry and coordinates exactly the same as the printed versions.</p>

<h2>If you have left it late</h2>
<p>This is the practical reason people choose a star for a birthday. Digital certificates arrive by email within minutes of ordering, so a gift bought at nine in the evening is a real gift by ten past. There is nothing to ship and nothing to arrive late. You can order on the morning of the birthday and still hand over something personal and finished.</p>
<p>If you want the printed certificate, luxury folder and star map, the <b>Premium</b> package at $79 AUD is produced and dispatched within one to two business days with tracked shipping across Australia — so allow a little time, or send the digital certificate first and let the printed one follow.</p>

<h2>What to write on the certificate</h2>
<p>The message is the part they will actually read, and short tends to beat clever. A few that work:</p>
<ul>
<li>"For your 30th — the year everything started going right."</li>
<li>"Happy birthday. You have been the brightest thing in every room since 1994."</li>
<li>"Named on your birthday, for all the ones still coming."</li>
<li>"Because you said you did not want anything. This takes up no room at all."</li>
</ul>
<p>You can preview the certificate live as you type, in either the Midnight or Ivory finish, before you order anything.</p>

<h2>Choosing the star</h2>
<p>You do not have to accept whatever you are given. The Astralis explorer lets you fly through the galaxy and pick a star yourself — you can see its constellation, brightness and distance before claiming it. Some people choose a star in the constellation matching the recipient's birth month, which gives the gift a second layer to explain when they hand it over.</p>
`,
  },

  'anniversary': {
    icon: '💍',
    cta: 'Name a star for your anniversary',
    navLabel: 'Anniversary',
    cardLine: 'Mark another year, eternally',
    updated: '2026-12-17',
    related: [
      ['wedding', 'If the wedding has not happened yet, both the gift and the timing work differently.'],
      ['valentines-day', 'An anniversary falling near February tends to merge into one gift; this is the other half of it.'],
    ],
    title: 'Name a Star for an Anniversary',
    metaTitle: 'Name a Star for an Anniversary · Astralis',
    lede: 'Anniversaries reward specificity. A star fixes one date, one name and one point in the sky, and leaves them there.',
    description: 'Name a star for a wedding or relationship anniversary. Personalised certificate with the date and coordinates, digital from $29 AUD or framed from $139 AUD.',
    body: `
<p>The difficulty with anniversary gifts is that you have to keep finding new ones. The first few are easy and the tenth is a scramble. A star dedication works because it is not competing with what you gave last year — it marks a date rather than filling a category, and no one has ever received two.</p>

<h2>The traditional lists, and where a star fits</h2>
<p>Paper, cotton, leather, wood, tin. The traditional anniversary lists are charming and increasingly impractical — there is only so much one household needs. A certificate is, conveniently, paper, which makes a named star a legitimate answer for a first anniversary. For the later ones, where the traditional material becomes something like china or silver, the honest position is that a star ignores the list entirely and most people are relieved.</p>

<h2>Choose the date that actually matters</h2>
<p>The obvious choice is the wedding date. The quieter option is better: the night you met, the day one of you moved cities, the evening of a particular conversation. The occasion line takes whatever you give it, and a date only the two of you recognise is a more personal thing to hand over than the one already printed on the marriage certificate.</p>
<p>Both names can appear on the dedication. You can name the star for the pair of you rather than for one person — the registry entry then reads as a joint record rather than a gift from one to the other.</p>

<h2>Which package</h2>
<p>Anniversary gifts are usually handed over in person, which tilts the decision toward something physical. The <b>Premium</b> package at $79 AUD — printed certificate, luxury presentation folder and personalised star map — is the practical middle: substantial enough to give, without the ceremony of a frame. For a tenth, twenty-fifth or fiftieth, the <b>Ultimate Gift</b> package at $139 AUD arrives framed in a luxury gift box, ready to hang.</p>
<p>If you are separated by distance for the anniversary itself, the <b>Standard</b> digital package at $29 AUD arrives by email in minutes and can be opened together over a call.</p>

<h2>What to write</h2>
<p>Anniversary messages age well when they are concrete rather than romantic in the abstract:</p>
<ul>
<li>"Ten years. Still the best decision either of us has made."</li>
<li>"For the 3rd of March, and the twenty-two years since."</li>
<li>"You, me, and one small star in Lyra. Happy anniversary."</li>
<li>"Named for the night we met, which neither of us can agree on the details of."</li>
</ul>

<h2>A note on the star itself</h2>
<p>Couples often look for a pair — two stars close together in the same constellation, named for each of them. The explorer makes that straightforward: you can see what is near your first choice and claim a neighbour, and the two certificates will show coordinates that genuinely sit beside each other.</p>

<h2>If you have given one before</h2>
<p>The obvious objection to a star as a recurring anniversary gift is that you cannot give the same thing twice. True — but a second star is interesting precisely when it is connected to the first. Claim a neighbour of the star you named five years ago and the two certificates read as a pair rather than a repeat; the coordinates will show how close together they sit.</p>
<p>Some people name one on a particular anniversary — every tenth, say — and let the registry accumulate. If you have already given a star and a second one would just be the same gesture again, it probably would be. Give something else and keep the star as the one that was unrepeatable.</p>
`,
  },

  'wedding': {
    icon: '🕊️',
    cta: 'Name a star as a wedding gift',
    navLabel: 'Wedding',
    cardLine: 'Two names, one sky',
    updated: '2026-12-17',
    related: [
      ['anniversary', 'After the day, the same date becomes an anniversary, and that one comes round again.'],
      ['new-baby', 'The gift most often given to the same couple next.'],
    ],
    title: 'Name a Star as a Wedding Gift',
    metaTitle: 'Name a Star as a Wedding Gift · Astralis',
    lede: 'A wedding gift that is not on the registry, does not need storing, and cannot be received twice.',
    description: 'Name a star as a wedding gift in Australia, or for the couple to mark their own wedding date. Personalised certificate from $29 AUD, framed from $139 AUD.',
    body: `
<p>Wedding gifts have a coordination problem. The registry solves the duplication, but it also means most of what a couple receives is homewares they chose themselves. A named star sits outside that entirely: it cannot be bought twice, it does not need to be stored, and it does not have to match anything.</p>

<h2>From a guest</h2>
<p>If you are giving a star as a guest, name it for the couple rather than for one of them — both names on the dedication, with the wedding date as the occasion. The <b>Premium</b> package at $79 AUD gives you a printed certificate in a luxury presentation folder with a personalised star map, which presents well on a gift table alongside envelopes and boxes. Order a week or two out and it will be in your hands with time to spare; printed packages are dispatched within one to two business days with tracked shipping across Australia.</p>
<p>Group gifts work well here too. Several guests going in together on the framed <b>Ultimate Gift</b> package at $139 AUD produces something more memorable than the same money spread across three separate presents.</p>

<h2>From the couple, to each other</h2>
<p>Couples also name stars for themselves — one star for the marriage, dated to the wedding day, or two neighbouring stars named for each of them. If you are doing this before the day, the digital <b>Standard</b> package at $29 AUD means the certificate exists in time to be read aloud, printed for a table, or tucked into a speech.</p>

<h2>At the wedding itself</h2>
<p>A few practical uses people find for the certificate on the day:</p>
<ul>
<li>Framed on the gift or guest-book table, with the coordinates on a small card beside it.</li>
<li>Read out as part of a speech — the registry ID and coordinates give a toast an unexpectedly specific ending.</li>
<li>Named for the wedding date and given to parents on both sides, so the two families hold the same record.</li>
<li>As a wedding-party gift, with a separate star for each member of the bridal party.</li>
</ul>

<h2>What to write on the certificate</h2>
<p>Keep the dedication short; the names and the date carry most of the meaning already.</p>
<ul>
<li>"For Maya and Tomas, married beneath it, 14 October."</li>
<li>"Two names, one sky. With love from the Whitlam side."</li>
<li>"Named on your wedding day, to be found together on every clear night after."</li>
</ul>

<h2>Timing</h2>
<p>If the wedding is imminent, the digital package removes the risk entirely — it arrives by email within minutes and can be printed at home or at any print shop. For anything printed by us, order with at least a week in hand. If you have missed the day, the occasion line can simply read "on your wedding day" with the date; a star dedicated a fortnight late still marks the same date, and nobody can tell from the certificate.</p>

<h2>Engagements and elopements</h2>
<p>An engagement is often the better moment for this gift. It arrives before the registry exists and before the deluge of wedding presents, so it is not competing with forty other parcels, and the occasion line can mark the proposal date rather than the wedding.</p>
<p>Elopements are the other case worth mentioning. A couple who married privately, overseas or at a registry office with two witnesses often receives very little — there was no gathering and no gift table. A certificate naming both of them and dated to the day is a way of acknowledging a wedding that had no audience, which is a genuinely useful thing to be able to send.</p>
`,
  },

  'valentines-day': {
    icon: '❤️',
    cta: "Name a star for Valentine's Day",
    navLabel: "Valentine's Day",
    cardLine: 'Romance, written in light',
    updated: '2026-12-17',
    related: [
      ['anniversary', 'For couples who would rather mark their own date than the one the calendar picked.'],
      ['wedding', 'If the plan for the night is a proposal rather than a card.'],
    ],
    title: "Name a Star for Valentine's Day",
    metaTitle: "Name a Star for Valentine's Day · Astralis",
    lede: 'Flowers last a week. This is the same gesture with a longer shelf life, and it can be bought on the night.',
    description: "Name a star for Valentine's Day in Australia. Personalised certificate with coordinates, delivered by email in minutes from $29 AUD, or printed and framed.",
    body: `
<p>Valentine's Day has a structural problem: almost everything bought for it is perishable. Flowers are dead inside a week, chocolate inside a day, and the restaurant is a memory by the weekend. A named star is the same romantic gesture with none of that — a certificate, a set of coordinates, and something still there next February.</p>

<h2>The late-order rescue</h2>
<p>This is the honest reason to consider a star at all when it is already the 13th or the 14th of February. Digital certificates arrive by email within minutes of ordering, at any hour. There is no delivery window to miss, no florist to get to before closing, and no shipping cutoff to beat. A star bought at eleven at night on the thirteenth is a complete, personalised gift by five past.</p>
<p>If you want something to physically hand over, the <b>Premium</b> package at $79 AUD is printed, folded into a luxury presentation folder with a star map, and dispatched within one to two business days with tracked shipping across Australia — so for 14 February, order in the first week of the month. Leave it later than that and take the digital option; you can always order the printed version afterwards for the same star.</p>

<h2>For long distance</h2>
<p>A star is one of the few gifts that genuinely suits a long-distance relationship, because the thing itself is in the sky rather than in a parcel. Both of you can find the same coordinates from different hemispheres. The certificate arrives by email wherever they are, which sidesteps international shipping entirely — worth noting, since we ship printed packages within Australia only.</p>

<h2>Which package</h2>
<p>For Valentine's Day specifically, the <b>Standard</b> package at $29 AUD does most of what people want: the personalised certificate and star map as high-resolution PDFs, with the same registry entry and coordinates as every other package. The step up to <b>Premium</b> at $79 AUD is worth it if you want something to put in their hands over dinner rather than on a screen.</p>

<h2>What to write</h2>
<p>The message field is where this gift either lands or does not. Specific beats poetic:</p>
<ul>
<li>"Found this one on a Tuesday and thought of you, which is most Tuesdays."</li>
<li>"For Sam. Second star past the saucepan, apparently."</li>
<li>"You get the star. I get to keep pointing at it and telling people."</li>
<li>"Because you said flowers were a waste of money, and you were right."</li>
</ul>
<p>You can see exactly how it will look as you type, in the Midnight or Ivory finish, before paying anything.</p>

<h2>Choosing a star together</h2>
<p>One variation worth considering: do not choose the star in advance. Order the dedication, then open the explorer together and let them pick their own from the available stars. The naming is the gift; who points at the screen is up to you.</p>

<h2>Is it too much for a new relationship?</h2>
<p>A fair question, and the answer is mostly in the price tier rather than the gift itself. The digital certificate at $29 AUD sits in the same bracket as a decent bunch of flowers — it reads as thoughtful rather than heavy, which is usually the right note a few months in.</p>
<p>The framed $139 AUD version is a statement and will be received as one. If you are unsure, the wording matters more than the amount: a light, specific message on the $29 certificate lands better than a solemn one on the framed edition. You can read the whole thing back in the live preview before you commit to either.</p>
`,
  },

  'mothers-day': {
    icon: '🌷',
    cta: "Name a star for Mother's Day",
    navLabel: "Mother's Day",
    cardLine: 'For the centre of your universe',
    updated: '2026-12-17',
    related: [
      ['new-baby', "For a first Mother's Day, the arrival itself usually makes the better occasion line."],
      ['birthday', 'The same gift, dated to the day that is actually hers.'],
    ],
    title: "Name a Star for Mother's Day",
    metaTitle: "Name a Star for Mother's Day · Astralis",
    lede: 'For the mother who insists she does not want anything, and will still read the certificate twice.',
    description: "Name a star for Mother's Day in Australia — the second Sunday in May. Personalised certificate from $29 AUD digital, or printed and framed from $79 AUD.",
    body: `
<p>In Australia, Mother's Day falls on the second Sunday in May. It is also the gift occasion with the highest concentration of people saying "please do not make a fuss" and then quietly keeping whatever they are given. A named star suits that exactly: it is not extravagant, it does not need dusting, and the certificate tends to end up somewhere visible.</p>

<h2>Why it suits mothers specifically</h2>
<p>Most Mother's Day gifts are consumables or a variation on something she already owns — another candle, another scarf, another breakfast. A star dedication is none of those. It is a document with her name on it, recorded permanently in the Astralis Registry, and it is the sort of thing she will explain to visitors. That is the real test of a gift for someone who has everything: not whether she likes it, but whether she tells people about it.</p>

<h2>From several children at once</h2>
<p>This is where the gift is at its most practical. Siblings who would otherwise arrive with three separate presents can put the same money toward one <b>Ultimate Gift</b> package at $139 AUD — framed certificate, luxury gift box, exclusive star map — and sign the dedication from all of them. One star, one certificate, every name on it. It also solves the perennial problem of the sibling who forgot.</p>
<p>For a single gift, the <b>Premium</b> package at $79 AUD gives a printed certificate and luxury folder she can actually hold on the day, and the <b>Standard</b> digital package at $29 AUD is the full certificate and star map by email, which is the right choice if you are far away or ordering late.</p>

<h2>For grandmothers</h2>
<p>A star named by grandchildren works slightly differently: the dedication can carry all the grandchildren's names, and the occasion line can mark the year rather than a single event. It becomes a record of the family at a particular moment, which is a quieter and better gift than it sounds.</p>

<h2>Ordering in time</h2>
<p>Printed packages are produced and dispatched within one to two business days, with tracked shipping across Australia, so aim to order by the end of the first week of May. Early May is a heavy stretch for gift delivery generally, and Australia Post is not immune to it. If the second Sunday is close, take the digital certificate — it arrives within minutes, and it is the same certificate.</p>

<h2>What to write</h2>
<ul>
<li>"For Mum, who has been pointing things out to us our entire lives. Here is one back."</li>
<li>"From Ellie, Josh and Nina. We all chipped in, so we all get to claim credit."</li>
<li>"You said not to get you anything. We got you something that is 400 light years away, so technically we complied."</li>
<li>"For Nan, on Mother's Day, from all seven of us."</li>
</ul>

<h2>For a first Mother's Day</h2>
<p>A first Mother's Day is a different gift from the ones that follow, and it is worth treating differently. The star is named for <em>her</em> — not for the baby, which is a separate dedication — with the occasion line marking her first Mother's Day and the year.</p>
<p>These are usually arranged by a partner on the child's behalf, which has the convenient side effect that you get to write the message without consultation. Keep it plain: the first year is exhausting and the certificate will be read in a rare quiet minute.</p>
`,
  },

  'fathers-day': {
    icon: '🧭',
    cta: "Name a star for Father's Day",
    navLabel: "Father's Day",
    cardLine: 'For the one who guides you',
    updated: '2026-12-17',
    related: [
      ['birthday', 'For a father who is impossible to buy for in September and in every other month.'],
      ['new-baby', "A first Father's Day, and the date underneath it."],
    ],
    title: "Name a Star for Father's Day",
    metaTitle: "Name a Star for Father's Day · Astralis",
    lede: "Australian Father's Day is the first Sunday in September — not June. A star is a decent answer to the man who already has every tool he needs.",
    description: "Name a star for Father's Day in Australia — the first Sunday in September. Personalised certificate from $29 AUD, or printed and framed from $79 AUD.",
    body: `
<p>Worth stating plainly, because half the internet gets it wrong: <b>Father's Day in Australia is the first Sunday in September</b>, not the third Sunday in June. If you have been reading gift guides written for the northern hemisphere, you have the wrong date and roughly three extra months.</p>

<h2>The socks problem</h2>
<p>Fathers are the hardest demographic in gifting, for a well-documented reason: when they want something, they buy it. What is left is a narrow band of items he does not need, leading to the annual cycle of socks, barbecue tongs and a book about a war. A named star escapes the category entirely. It is not equipment and it is not a consumable — it is a certificate with his name on it and a set of coordinates he can go and find.</p>
<p>It also gives him something to do. Men who would not display a photo frame will absolutely take a torch outside and work out where Carina is.</p>

<h2>Which package</h2>
<p>For a gift being handed over on the day, the <b>Premium</b> package at $79 AUD — printed certificate, luxury presentation folder, personalised star map — is the one that feels like a real present. The star map is the part worth paying for here — it is the piece that suits a shed wall or the space above a desk.</p>
<p>The framed <b>Ultimate Gift</b> package at $139 AUD suits a milestone — a sixtieth, a retirement, a first Father's Day — and arrives ready to hang. The digital <b>Standard</b> package at $29 AUD is instant, which is the correct choice if it is already Saturday night.</p>

<h2>For a first Father's Day</h2>
<p>A star named for the child, dedicated to the father, with the baby's birth date as the occasion, is a neater gift than it first appears: it marks both of them on one certificate. These are often given by the other parent on behalf of a baby too young to have opinions, which is the only time you can choose the message entirely yourself.</p>

<h2>Ordering in time</h2>
<p>Printed packages are dispatched within one to two business days with tracked shipping across Australia, so order in the last week of August to be comfortable for the first Sunday in September. After that, the digital certificate arrives by email in minutes and contains the same registry entry, coordinates and star map.</p>

<h2>What to write</h2>
<p>Understatement generally lands better here than sentiment:</p>
<ul>
<li>"For Dad. You have given us directions our whole lives, so here are some coordinates."</li>
<li>"Named for the man who has never once admitted to being lost."</li>
<li>"Happy Father's Day. It is a star. You cannot fix it, mow it, or put it in the shed."</li>
<li>"For Grandad, from the three loudest people at every family dinner."</li>
</ul>

<h2>Step-dads, grandads and father figures</h2>
<p>Father's Day is awkward for anyone whose arrangements do not fit the word, and the standard gifting aisle is no help at all. The advantage of a blank dedication field is that it does not require the word "Dad" anywhere — the certificate says whatever you write on it.</p>
<p>Lines that work: "For Pete, who did the job without being asked to." "For Grandad, who stood in and never mentioned it." "For the man who taught me to drive, reverse park and apologise properly." The occasion line can read simply "Father's Day" with the year, or be left to say something else entirely.</p>
`,
  },

  'new-baby': {
    icon: '👶',
    cta: 'Name a star for a new baby',
    navLabel: 'New Baby',
    cardLine: 'A star born the same day',
    updated: '2026-12-17',
    related: [
      ['birthday', 'The same star, read back on every birthday afterwards.'],
      ['mothers-day', 'The other gift a new arrival tends to prompt.'],
    ],
    title: 'Name a Star for a New Baby',
    metaTitle: 'Name a Star for a New Baby · Astralis',
    lede: 'A newborn gift that is not clothing they will outgrow in eleven weeks, and that is actually for them rather than for the parents.',
    description: 'Name a star for a new baby, christening or naming day in Australia. Personalised certificate with the birth date and coordinates, from $29 AUD.',
    body: `
<p>New parents receive an enormous volume of things, most of which are either immediately useful and soon outgrown, or beautiful and quietly resented for taking up space. A named star is in neither pile. It is a certificate bearing the child's name and birth date, and it is one of the few newborn gifts that is genuinely for the child rather than for the parents managing the child.</p>

<h2>The date is the point</h2>
<p>For a new baby, the occasion line does the heavy lifting. A star dedicated with the exact birth date — and the full name, once it is settled — becomes a record of the day rather than a decoration. It belongs with the birth certificate and the hospital bracelet rather than with the presents, which is a better fate than most things given in the same fortnight manage.</p>
<p>Some people name a star in the constellation that was overhead at the time of birth, or simply pick one and let the coordinates speak for themselves. Either way, the certificate carries right ascension, declination, constellation, apparent magnitude and spectral class, so there is real information on it to grow into.</p>

<h2>A gift that waits</h2>
<p>The useful property of this gift is that it is worth more later than it is now. A newborn cannot appreciate it; a nine-year-old obsessed with space absolutely can, and a twenty-five-year-old moving into their first place has something to put on a wall. The framed <b>Ultimate Gift</b> package at $139 AUD is designed for exactly that — it goes up in the nursery and stays with them.</p>
<p>The <b>Premium</b> package at $79 AUD, with its printed certificate, luxury folder and personalised star map, is the version that suits a baby shower or a hospital visit. The digital <b>Standard</b> package at $29 AUD arrives by email within minutes, which matters when the baby has arrived earlier than anyone planned.</p>

<h2>Christenings, naming days and first birthdays</h2>
<p>The same gift works for a christening, baptism, naming day or first birthday — the occasion line simply changes. For a naming day in particular, a star named on the same date as the child makes a neat parallel, and the certificate can be displayed at the gathering.</p>

<h2>If the name is not decided yet</h2>
<p>This happens more than you would expect. Two options: dedicate the star to the family surname and record the birth date, or wait. There is no deadline on claiming a star, and a certificate with the right name is worth more than one that arrives a week earlier with a placeholder. If you do need a correction, contact us before production begins and we will fix the details free of charge.</p>

<h2>What to write</h2>
<ul>
<li>"For Ada June, who arrived at 4:12am and has not stopped since."</li>
<li>"Named the day you were born. It will still be there when you can read this."</li>
<li>"Welcome. Your aunt picked this one specifically, and will remind you of that forever."</li>
<li>"For Theo, born 2 March. Something to look at on the nights you cannot sleep — and for your parents too."</li>
</ul>
`,
  },

  'memorial': {
    icon: '🕯️',
    cta: 'Name a star in their memory',
    navLabel: 'Memorial Tribute',
    cardLine: 'A light that never goes out',
    updated: '2026-12-17',
    related: [
      ['birthday', 'Many families would rather dedicate the star on a birthday than on the anniversary of a death.'],
      ['mothers-day', "The first Mother's Day without her is its own occasion, and a hard one."],
      ['fathers-day', 'The same again, for a father.'],
    ],
    title: 'Name a Star in Memory of Someone',
    metaTitle: 'Name a Star in Memory of Someone · Astralis',
    lede: 'A quiet, permanent way to mark a person — and an honest account of what it is and is not, which matters more here than anywhere else on this site.',
    description: 'Name a star in memory of someone in Australia. A personalised memorial certificate with coordinates, from $29 AUD digital or $139 AUD framed.',
    body: `
<p>The appeal of a memorial dedication is straightforward: grief wants somewhere to go, and a star is somewhere to look. A named star gives a family a fixed point — a name, a set of coordinates, a certificate — and something to do on a clear night that is neither a graveside nor a photograph.</p>

<h2>What this is, honestly</h2>
<p>We want to be especially clear here, because this is the occasion where false promises would do the most harm. A star dedication through Astralis is <b>symbolic</b>. The name is recorded permanently in our own private registry; it is not recognised by the International Astronomical Union or by any scientific body, and it does not appear in any astronomical catalogue. Anyone who tells you otherwise — about their registry or ours — is not being straight with you.</p>
<p>What you are buying is a beautifully made keepsake and a permanent record in our registry, bearing the name of someone you loved. We think that is worth having. We would rather you decide that knowing exactly what it is.</p>

<h2>For a family, not one person</h2>
<p>A memorial is usually shared among a family, and that is worth planning for. The digital <b>Standard</b> package at $29 AUD can be forwarded to everyone — siblings, children, grandchildren — so the whole family holds the same certificate and the same coordinates. One approach is the digital package for everyone, plus a single framed <b>Ultimate Gift</b> package at $139 AUD for the person whose wall it will hang on.</p>
<p>The <b>Premium</b> package at $79 AUD, printed and presented in a luxury folder, is the one to choose for a surviving parent or partner.</p>

<h2>Choosing a date</h2>
<p>There is no single right date, and the occasion line will take whatever you give it. Families use a birthday, the date of death, an anniversary that mattered to them, or no date at all. A birthday is often the gentler choice: it marks the person rather than the loss, and it comes around every year as something other than a difficult anniversary.</p>
<p>A star dedicated on the first anniversary, or on what would have been a significant birthday, gives a hard day a small piece of structure.</p>

<h2>Choosing the star</h2>
<p>Take your time with this one. The explorer lets you look through the galaxy yourself rather than being allocated something, and for a memorial that matters — people choose a star in a constellation the person loved, or one visible from where they lived, or simply the one they stop on. There is no rush and nothing is claimed until you choose it.</p>

<h2>What to write</h2>
<p>Short, plain and specific almost always reads better than formal. Some families use a line the person actually said.</p>
<ul>
<li>"For Margaret Rose, 1941–2024. Still the first one we look for."</li>
<li>"Dad. You always said you would be around somewhere."</li>
<li>"In memory of Jack, who taught all four of us the names of the constellations and got two of them wrong."</li>
<li>"For our Nina. Second on the left, and always was."</li>
</ul>
<p>If you would like help with the wording, or need a detail corrected after ordering, write to us at <b>help.astralis@gmail.com</b>. We will sort it out.</p>
`,
  },
};

export const getOccasion = (slug) => OCCASIONS[slug] || null;

/**
 * When the /occasions hub's own copy last changed — its intro paragraphs, not
 * the pages it links to. Same contract as each occasion's `updated`.
 */
export const OCCASIONS_HUB_UPDATED = '2026-12-17';
