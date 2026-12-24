/* =====================================================================
   YOUR PORTFOLIO CONTENT: THE ONLY FILE YOU NEED TO EDIT
   =====================================================================

   How to change something:
   - Change any text between quotes '...' and click "Commit changes".
   - To ADD a piece: copy one whole block from {  to  }, (include the comma
     after the closing } ), paste it below the last block, change the words.
   - To REMOVE a piece: delete its whole block from {  to  },
   - Cover images go in the "images" folder. Write the file name here as
     'images/your-file-name.jpg'. Leave cover: '' if there is no image.

   Three rules that keep the site working:
   1. Every piece of text sits inside single quotes:  'like this'
   2. If your text contains an apostrophe, put a backslash before it:
      'Liverpool\'s new signing'
   3. Every block ends with  },  (a closing brace and a comma)

   After you commit, the live site updates in 1 to 10 minutes.
   ===================================================================== */


/* ---------------------------------------------------------------------
   ABOUT YOU (used on every page)
   --------------------------------------------------------------------- */
const SITE = {
  name: 'Parth Jhaveri',
  role: 'Sports journalist · NCTJ Gold Standard',
  intro: 'Multi-sport journalist covering football, cricket, Formula 1 and more. Reported fast, written sharp, cut for social.',
  email: 'parthjhaveri10@hotmail.com',
  linkedin: 'https://www.linkedin.com/in/parthjhaverijournalism/',
  instagram: 'https://www.instagram.com/jhaveri_parth/',
  instagramHandle: '@jhaveri_parth',
  location: 'Liverpool, UK',
  availability: 'Open to football, cricket and Formula 1 roles, staff or freelance, in the UK and India. Available weekends, evenings and matchdays.',

  // Your CV. Upload your PDF to the main folder and name it cv.pdf,
  // then change '' below to 'cv.pdf'. Until then the button says "CV on request".
  cvFile: '',

  // The three big numbers on the home page
  stats: [
    { number: '30k → 200k+', label: 'monthly readers: played a major role in growing Everton site Prince Rupert\'s Tower' },
    { number: '330k+', label: 'views on reactive F1 content during a GPFans placement' },
    { number: '2 World Cups', label: 'football and cricket, 2022: freelance for Outlook India' },
  ],

  // The "Latest" card on the home page. Point it at your newest strong piece.
  latest: {
    kicker: 'Independent · Aug 2026 · Long read',
    title: 'Lionel Messi: The Man His Father Built',
    summary: 'The Rosario factory worker who shaped Messi and taught him to endure.',
    link: 'football.html',
    linkLabel: 'Read it in the Starting XI',
  },

  // The career live blog on the home page. Newest first.
  liveBlog: [
    { when: 'Aug 2024', tags: 'F1', headline: 'GPFans work placement.', text: '23 F1 articles in one week, reaching 330k+ views.' },
    { when: 'May 2024', tags: 'Football', headline: 'Liverpool Echo placement.', text: 'Transfer stories on Everton and Liverpool for a regional daily.' },
    { when: 'Sep 2023 – Sep 2024', tags: '', headline: 'MA Sports Journalism, LJMU · NCTJ Gold Standard.', text: 'Trained across print, broadcast and digital.' },
    { when: '2023–2024', tags: 'Football · Cricket · Rugby league', headline: 'Mersey Sport Live.', text: 'Match reports, interviews, audio and video packages, including the Liverpool Senior Cup final covered three ways.' },
    { when: 'Nov–Dec 2022 · Goal', tags: 'Football · Cricket', headline: 'Two World Cups for Outlook India.', text: 'Freelance coverage of the FIFA World Cup and the T20 World Cup.' },
    { when: '2020–2023', tags: 'Football', headline: 'Prince Rupert\'s Tower: 30k → 200k+.', text: 'As website and social editor, wrote 1,500+ articles and played a major role in growing the Everton site\'s monthly readership six-fold.' },
    { when: 'Jul 2018 · Kick-off', tags: 'Football', headline: 'First byline.', text: 'A long-form tribute to Andres Iniesta for The Football Faithful.' },
  ],
};


/* ---------------------------------------------------------------------
   FOOTBALL: THE STARTING XI
   position must be one of: GK, RB, CB1, CB2, LB, DM, CM, AM, RW, ST, LW
   number is the shirt number shown on the pitch.
   links: one or more buttons, each { label: '...', url: '...' }
   --------------------------------------------------------------------- */
const FOOTBALL = {
  opensWith: 9,   // the shirt number shown first when the page opens

  startingXI: [
    { number: 9, position: 'ST', outlet: 'Independent · Substack', date: 'Aug 2026', format: 'Long read',
      title: 'Lionel Messi: The Man His Father Built',
      summary: 'Behind the trophies, the shadow of Maradona and a nation\'s scrutiny: the Rosario factory worker who shaped Messi and taught him to endure.',
      links: [{ label: 'Read the piece', url: 'https://parthjhaveri10.substack.com/p/lionel-messi-the-man-his-father-built' }], cover: '' },

    { number: 10, position: 'AM', outlet: 'Outlook India', date: 'Dec 2022', format: 'Feature',
      title: 'Scout, Agent, Goal: How Clubs Form A Connect With Africa And Extract The Best Talent',
      summary: 'How European clubs use scouting and agent networks to recruit young African players, and whether the model exploits or empowers them.',
      links: [{ label: 'Read the piece', url: 'https://www.outlookindia.com/sports/scout-agent-goal-how-clubs-form-a-connect-with-africa-and-extract-the-best-talent-news-245046' }], cover: '' },

    { number: 7, position: 'RW', outlet: 'Independent · Substack', date: 'Jun 2026', format: 'Opinion',
      title: 'FIFA World Cup, USA and Capitalism: Perfect recipe to price out the soul of the game',
      summary: 'How soaring transport and hotel prices at the 2026 World Cup risk pricing out the travelling fans who give the tournament its romance.',
      links: [{ label: 'Read the piece', url: 'https://parthjhaveri10.substack.com/p/fifa-world-cup-usa-and-capitalism' }], cover: '' },

    { number: 11, position: 'LW', outlet: 'Instagram', date: '2026', format: 'Reel',
      title: 'Badge Files, Ep. 1: Why do Real Madrid and other Spanish clubs have a crown?',
      summary: 'An explainer series on the stories behind club badges. Episode 1: King Alfonso XIII handing out royal titles, the crowns removed in 1931, and Real Madrid bringing theirs back in 1941.',
      links: [{ label: 'Watch the Reel', url: 'https://www.instagram.com/reel/De3V1q2BLiA/' }], cover: 'images/badge-files-ep1.jpg' },

    { number: 8, position: 'CM', outlet: 'Liverpool Echo', date: '29 May 2024', format: 'News',
      title: 'Liverpool £16m wage hit as cost of injury crisis clear',
      summary: 'Liverpool spent nearly £16m in wages on injured players across the 2023-24 campaign.',
      links: [{ label: 'Read the piece', url: 'https://www.liverpoolecho.co.uk/sport/football/football-news/liverpool-16m-wage-hit-cost-29258459' }], cover: '' },

    { number: 6, position: 'DM', outlet: 'Liverpool Echo', date: 'May 2024', format: 'Analysis',
      title: 'How John Textor\'s other clubs have performed amid Everton takeover interest',
      summary: 'How Crystal Palace, Olympique Lyon, Botafogo and RWD Molenbeek fared under the ownership of John Textor, then interested in taking over at Everton.',
      links: [{ label: 'Read the piece', url: 'https://www.liverpoolecho.co.uk/sport/football/football-news/how-john-textors-clubs-performed-29264531' }], cover: '' },

    { number: 3, position: 'LB', outlet: 'Mersey Sport Live', date: '24 Apr 2024', format: 'Multimedia',
      title: 'Marine 2-0 City of Liverpool: Mariners retain their Liverpool Senior Cup trophy',
      summary: 'The Liverpool Senior Cup final covered three ways: a match report, a video package and live updates on X.',
      links: [
        { label: 'Watch the video', url: 'https://www.youtube.com/watch?v=obA0asqIl20' },
        { label: 'Read the match report', url: 'https://merseysportlive.co.uk/2024/04/24/marine-2-0-city-of-liverpool-mariners-retain-their-liverpool-senior-cup-trophy/' },
      ], cover: '' },

    { number: 5, position: 'CB1', outlet: 'Mersey Sport Live', date: '26 Oct 2023', format: 'Match report',
      title: 'Liverpool blitz Toulouse 5-1 in Europa League',
      summary: 'On-the-whistle match report from Anfield, built on stats and key moments.',
      links: [{ label: 'Read the piece', url: 'https://merseysportlive.co.uk/2023/10/26/liverpool-blitz-toulouse-5-1-in-europa-league/' }], cover: '' },

    { number: 4, position: 'CB2', outlet: 'Mersey Sport Live · Newsdays', date: 'Apr 2024', format: 'Audio',
      title: 'FA Cup replays scrapped',
      summary: 'Radio package on how League Two and non-league clubs on Merseyside reacted to FA Cup replays being scrapped.',
      links: [{ label: 'Listen', url: 'https://soundcloud.com/parth-jhaveri-534717912/fa-cup-replays-scrapped' }], cover: '' },

    { number: 2, position: 'RB', outlet: 'Mersey Sport Live', date: '13 Mar 2024', format: 'Interview',
      title: 'Liverpool ace Dominik Szoboszlai aims to "be even better" after injury lay-off',
      summary: 'Szoboszlai spoke to Mersey Sport Live about returning from injury and Liverpool\'s rebuilt midfield.',
      links: [{ label: 'Read the piece', url: 'https://merseysportlive.co.uk/2024/03/13/liverpool-ace-dominik-szoboszlai-aims-to-be-even-better-after-injury-lay-off/' }], cover: '' },

    { number: 1, position: 'GK', outlet: 'Prince Rupert\'s Tower', date: 'Jun 2020 – Sep 2023', format: 'Archive',
      title: 'Everton news, transfers and matchday coverage: 1,500+ articles',
      summary: 'The foundation: as website and social editor, wrote 1,500+ and edited 200+ Everton articles, playing a major role in growing monthly readership from 30k to 200k+.',
      links: [{ label: 'See the archive', url: 'https://princerupertstower.com/author/pjhaveri/' }], cover: '' },
  ],

  substitutes: [
    { number: 12, outlet: 'Independent · Substack', date: 'Jul 2026', format: 'Match feature', title: 'The Night Messi Refused to Say Farewell', url: 'https://parthjhaveri10.substack.com/p/the-night-messi-refused-to-say-farewell' },
    { number: 13, outlet: 'Outlook India', date: 'Nov 2022', format: 'Preview', title: 'FIFA World Cup 2022: Who Will Prove To Be Dark Horses Of The Tournament?', url: 'https://www.outlookindia.com/sports/fifa-world-cup-2022-who-will-prove-to-be-dark-horses-of-the-tournament--news-237950' },
    { number: 14, outlet: 'Outlook India', date: 'Nov 2022', format: 'Preview', title: 'FIFA World Cup 2022: The Young Guns To Watch Out For In Qatar', url: 'https://www.outlookindia.com/sports/fifa-world-cup-2022-the-young-guns-to-watch-out-for-in-qatar-news-237968' },
    { number: 15, outlet: 'The Football Faithful', date: 'Jul 2018', format: 'Tribute', title: 'Andres Iniesta – Barcelona legend', url: 'https://thefootballfaithful.com/andres-iniesta-barcelona-legend/' },
    { number: 16, outlet: 'Mersey Sport Live · Newsdays', date: '2024', format: 'Video', title: 'Mo Salah\'s fitness: from the Liverpool pre-match press conference', url: 'https://www.youtube.com/watch?v=5AutUqYRjwQ' },
  ],

  reels: [
    { title: 'Badge Files, Ep. 9: Why do Man City and Man United both have a sailing ship on their badge?', url: 'https://www.instagram.com/share/IxUGSO4cw', cover: 'images/badge-files-ep9.jpg' },
    { title: 'Mbappé chooses On: one of the biggest deals in sports branding', url: 'https://www.instagram.com/share/D1Hwaq9zg', cover: 'images/mbappe-on.jpg' },
    { title: 'Sabah FK: the wildest story of the 2026-27 Champions League', url: 'https://www.instagram.com/share/Bs45u_9BdS', cover: 'images/sabah-fk.jpg' },
  ],
};


/* ---------------------------------------------------------------------
   CRICKET: THE FIELDING XI
   position must be one of: Bowler, Wicketkeeper, Slip, Point, Cover,
   Third man, Long off, Long on, Deep midwicket, Square leg, Fine leg
   reel: true makes the fielder's dot black (Reel); false makes it white.
   To leave a position empty, delete its block. It shows as an open spot.
   --------------------------------------------------------------------- */
const CRICKET = {
  opensWith: 2,

  fieldingXI: [
    { number: 1, position: 'Bowler', reel: false, outlet: 'Mersey Sport Live', date: 'May 2024', format: 'Video',
      title: 'Women\'s cricket flourishes in Lancashire and surrounding areas',
      summary: 'Thunder captain Ellie Threlkeld on the rise of the women\'s game in Lancashire, and what the ECB restructure, which gave Lancashire tier-1 status, means for girls and women hoping to turn professional.',
      links: [{ label: 'Watch the video', url: 'https://www.youtube.com/watch?v=FWFCcoCY2k8' }], cover: 'images/womens-cricket-video.jpg', wideCover: true },

    { number: 2, position: 'Wicketkeeper', reel: false, outlet: 'Mersey Sport Live', date: '12 Apr 2024', format: 'Feature',
      title: 'Nathan Lyon and Tom Hartley: Master and the apprentice at Lancashire',
      summary: 'How Lancashire\'s 2024 season could shape England spinner Tom Hartley, with Nathan Lyon as his mentor. Includes interviews with Hartley and Lancashire coach Dale Benkenstein.',
      links: [{ label: 'Read the piece', url: 'https://merseysportlive.co.uk/2024/04/12/nathan-lyon-and-tom-hartley-master-and-the-apprentice-at-lancashire/' }], cover: '' },

    { number: 3, position: 'Slip', reel: false, outlet: 'Outlook India', date: '26 Oct 2022', format: 'Analysis',
      title: 'ICC T20 World Cup 2022: When Down Under, Look For Virat Kohli',
      summary: 'Why Kohli\'s record in Australia made him India\'s key player for the T20 World Cup. Part one of a three-piece tournament run.',
      links: [{ label: 'Read the piece', url: 'https://www.outlookindia.com/sports/icc-t20-world-cup-2022-when-down-under-look-for-virat-kohli-news-232748' }], cover: '' },

    { number: 4, position: 'Point', reel: false, outlet: 'Outlook India', date: '2 Nov 2022', format: 'Analysis',
      title: 'KL Rahul Shuts Down Noise, But Needs Consistency',
      summary: 'Rahul\'s fifty against Bangladesh was a welcome return to form, but his inconsistency against pace still needed fixing.',
      links: [{ label: 'Read the piece', url: 'https://www.outlookindia.com/sports/kl-rahul-shuts-down-noise-but-needs-consistency-news-234342' }], cover: '' },

    { number: 5, position: 'Cover', reel: false, outlet: 'Outlook India', date: '9 Nov 2022', format: 'Feature',
      title: 'Limitless Suryakumar Yadav (SKY), The No. 4 Who Is Challenging To Be No. 1',
      summary: 'How Suryakumar Yadav became one of India\'s most important players of the tournament, ahead of the semi-final against England.',
      links: [{ label: 'Read the piece', url: 'https://www.outlookindia.com/sports/limitless-sky-the-no-4-who-is-challenging-to-be-no-1-news-236088' }], cover: '' },

    { number: 6, position: 'Third man', reel: true, outlet: 'Instagram', date: '2026', format: 'Reel',
      title: 'RCB IPL 2027 squad analysed: three-peat loading?',
      summary: 'Squad breakdown and strongest XII after the IPL 2027 mini auction. Part of a series on every IPL team.',
      links: [{ label: 'Watch the Reel', url: 'https://www.instagram.com/reel/DhKJ913hrL5/' }], cover: 'images/ipl-rcb.jpg' },

    { number: 7, position: 'Long off', reel: true, outlet: 'Instagram', date: '2026', format: 'Reel',
      title: 'MI IPL 2027 squad analysed: an insane bowling attack',
      summary: 'Mumbai Indians\' squad after the IPL 2027 mini auction, and their strongest XI.',
      links: [{ label: 'Watch the Reel', url: 'https://www.instagram.com/reel/DhMkfEKBjRt/' }], cover: 'images/ipl-mi.jpg' },

    { number: 8, position: 'Long on', reel: true, outlet: 'Instagram', date: '2026', format: 'Reel',
      title: 'LSG IPL 2027 squad analysed: big confidence in young blood',
      summary: 'Lucknow Super Giants\' squad after the IPL 2027 mini auction, and their strongest XI.',
      links: [{ label: 'Watch the Reel', url: 'https://www.instagram.com/reel/DhQAQxwBx31/' }], cover: 'images/ipl-lsg.jpg' },

    { number: 9, position: 'Deep midwicket', reel: true, outlet: 'Instagram', date: '2026', format: 'Reel',
      title: 'MI and CSK hit the mega reset button ahead of IPL 2027',
      summary: 'How two of the IPL\'s biggest franchises reshaped their squads ahead of the 2027 season.',
      links: [{ label: 'Watch the Reel', url: 'https://www.instagram.com/reel/DfW8bMPs9kc/' }], cover: 'images/ipl-mi-csk-reset.jpg' },

    { number: 10, position: 'Square leg', reel: true, outlet: 'Instagram', date: '2026', format: 'Reel',
      title: 'India finds Pujara\'s successor? Devdutt Padikkal\'s claim for No. 3',
      summary: 'After an excellent Sri Lanka series, the case for Padikkal as India\'s Test No. 3: composure, technique and back-foot play against spin.',
      links: [{ label: 'Watch the Reel', url: 'https://www.instagram.com/reel/Dci7ib4sF1O/' }], cover: 'images/padikkal.jpg' },

    { number: 11, position: 'Fine leg', reel: true, outlet: 'Instagram', date: '2026', format: 'Reel',
      title: 'We can\'t do this to Vaibhav Sooryavanshi!',
      summary: 'Short-form on teenage batter Vaibhav Sooryavanshi.',
      links: [{ label: 'Watch the Reel', url: 'https://www.instagram.com/reel/Df6R8dVB-D_/' }], cover: 'images/sooryavanshi.jpg' },
  ],
};


/* ---------------------------------------------------------------------
   F1: THE GRID
   The order of the blocks is the grid order: first block = P1.
   --------------------------------------------------------------------- */
const F1 = {
  intro: 'Opinion on where the sport is heading, reactive news from my GPFans placement (330k+ views), and short-form on the 2026 Grands Prix. Tap a grid slot to see the piece.',

  grid: [
    { label: 'Opinion', outlet: 'Wheel2Wheel Reports', date: '22 Jul 2025', format: 'Opinion',
      title: 'F1\'s US obsession comes at an inevitable cost',
      summary: 'Liberty Media has grown F1\'s American audience through Netflix, social media and new US races. The cost: an expanding calendar that wears down drivers and crews and squeezes out traditional European circuits.',
      links: [{ label: 'Read the piece', url: 'https://wheel2wheelreports.com/2025/07/22/f1s-us-obsession-comes-at-an-inevitable-cost/' }], cover: '' },

    { label: 'Reel', outlet: 'Instagram', date: '2026', format: 'Reel',
      title: 'Mexican GP 2026: the Grand Prix where you don\'t want to start P1',
      summary: 'Why pole position can be a disadvantage in Mexico City.',
      links: [{ label: 'Watch the Reel', url: 'https://www.instagram.com/reel/DfENNPBh0Wy/' }], cover: 'images/f1-mexico.jpg' },

    { label: 'GPFans', outlet: 'GPFans', date: '11 Aug 2024', format: 'Transfer analysis',
      title: 'Mercedes wildcard could save Ricciardo\'s F1 career after Red Bull snub',
      summary: 'Weighing Daniel Ricciardo\'s options for 2025, from Red Bull and VCARB to Audi, and why a Mercedes seat could be the wildcard.',
      links: [{ label: 'Read the piece', url: 'https://www.gpfans.com/en/f1-news/1027406/daniel-ricciardo-f1-news-mercedes-red-bull-2025-options/' }], cover: '' },

    { label: 'Reel', outlet: 'Instagram', date: '2026', format: 'Reel',
      title: 'F1 returns to Africa under the banner of Visit Rwanda',
      summary: 'Africa\'s first Grand Prix since 1993, and the sponsorship strategy behind Rwanda\'s bid.',
      links: [{ label: 'Watch the Reel', url: 'https://www.instagram.com/reel/Deg3VkmByDs/' }], cover: 'images/f1-rwanda.jpg' },

    { label: 'GPFans', outlet: 'GPFans', date: '9 Aug 2024', format: 'News',
      title: 'FIA detail AMAZING driver return under extraordinary circumstances',
      summary: 'The story of Chris Yeates, a tetraplegic driver who returned to karting with an adapted kart, shared by the FIA.',
      links: [{ label: 'Read the piece', url: 'https://www.gpfans.com/en/f1-news/1027363/fia-chris-yeates-tetraplegic-driver/' }], cover: '' },

    { label: 'Reel', outlet: 'Instagram', date: '2026', format: 'Reel',
      title: 'Azerbaijan GP: one of the most entertaining races on the calendar',
      summary: 'What makes the Baku street circuit produce chaos year after year.',
      links: [{ label: 'Watch the Reel', url: 'https://www.instagram.com/reel/DdlzfrlMHRZ/' }], cover: 'images/f1-azerbaijan.jpg' },

    { label: 'Reel', outlet: 'Instagram', date: '2026', format: 'Reel',
      title: 'The last Dutch Grand Prix? The future of Zandvoort',
      summary: 'Is the Dutch GP about to drop off the F1 calendar?',
      links: [{ label: 'Watch the Reel', url: 'https://www.instagram.com/reel/DcTQd6Bsgy5/' }], cover: 'images/f1-dutch.jpg' },
  ],
};


/* ---------------------------------------------------------------------
   OTHER SPORTS: THE MULTI-SPORT MAN
   The order of the blocks is the order on the page.
   bigText is only used when there is no cover image: it is printed in
   large type in place of a picture (good for written pieces).
   --------------------------------------------------------------------- */
const OTHER = {
  intro: 'Rugby league reporting for Mersey Sport Live, and short-form on the Asian Games, tennis, squash and athletics.',

  pieces: [
    { sport: 'Rugby league', outlet: 'Mersey Sport Live', date: '20 Apr 2024', format: 'Match report',
      title: 'St Helens 58-0 Hull FC: Saints run riot over Humberside team',
      url: 'https://merseysportlive.co.uk/2024/04/20/st-helens-58-0-hull-fc-saints-run-riot-over-humberside-team/', cta: 'Read the report',
      cover: '', bigKicker: 'Super League · Round 8', bigText: 'St Helens 58‑0 Hull FC', bigSub: 'Ten tries and top of the table.' },

    { sport: 'Rugby league', outlet: 'Mersey Sport Live · Newsdays', date: 'Mar 2024', format: 'Video',
      title: 'St Helens Women to receive match payments starting from 2024 season',
      url: 'https://www.youtube.com/watch?v=to0BkYY3HU4', cta: 'Watch the video',
      cover: 'images/st-helens-women-video.jpg', wideCover: true, bigText: 'St Helens Women get paid' },

    { sport: 'Asian Games', outlet: 'Instagram', date: '2026', format: 'Reel',
      title: 'Did India actually underperform at the Asian Games?',
      url: 'https://www.instagram.com/reel/Dd1he_bMuVG/', cta: 'Watch the Reel', cover: 'images/asian-games-performance.jpg' },

    { sport: 'Squash', outlet: 'Instagram', date: '2026', format: 'Reel',
      title: 'Meet India\'s squash champ who is an absolute force of nature',
      url: 'https://www.instagram.com/reel/DdvcqF6MpPF/', cta: 'Watch the Reel', cover: 'images/squash-anahat.jpg' },

    { sport: 'Tennis', outlet: 'Instagram', date: '2026', format: 'Reel',
      title: 'Zverev\'s story is a reminder to never let anything limit your ceiling',
      url: 'https://www.instagram.com/reel/DdRXqWmsgbF/', cta: 'Watch the Reel', cover: 'images/zverev.jpg' },

    { sport: 'Athletics', outlet: 'Instagram', date: '2026', format: 'Reel',
      title: 'From doctor to one of India\'s finest marathon runners',
      url: 'https://www.instagram.com/reel/DeGXQjeByhx/', cta: 'Watch the Reel', cover: 'images/marathon-karkera.jpg' },

    { sport: 'Asian Games', outlet: 'Instagram', date: '2026', format: 'Reel',
      title: 'The economics behind Asian Games 2026',
      url: 'https://www.instagram.com/reel/DdbVRBOBBQj/', cta: 'Watch the Reel', cover: 'images/asian-games-economics.jpg' },
  ],
};
