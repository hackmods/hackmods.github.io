/*
 * COMEDY.EXE — site content. This is the one file to edit when something changes.
 *
 *   New set uploaded?   Add it to the TOP of `clips`. The set counter, latest-set
 *                       player, marquee, boot screen and clip library all follow.
 *   New gig booked?     Add it to `shows` (see the example there). Past dates
 *                       drop off the calendar on their own.
 *   Weekly show off?    Add that date to its `skip` list.
 *   Produced a show?    Add it to the TOP of `produced`. The show count, the
 *                       biggest bill and the show log follow.
 *   New short?          Add it to `shorts` (best ones first — the first plays on the home page).
 *   New podcast ep?     Add it to the top of `podcast.episodes`.
 *
 *   New character?      Swap a `clip` id in `frontRow`. Drawings live in CAST in site.js.
 *   New heckle comeback? Add it to `heckles`. Keep the last one last: it offers a show.
 *
 * Then run `node tools/publish.js` before you commit. It gives visitors the new version
 * straight away instead of up to four hours later, and updates the lists search engines read.
 *
 * Video ids are the part after `watch?v=` (or `/shorts/`) in the YouTube URL.
 */
window.SITE = {
  name: 'Ryan Morris',
  brand: 'COMEDY.EXE',
  tagline: 'I don’t repeat jokes, I repeat mistakes.',
  timezone: 'America/Toronto',

  socials: {
    youtube: 'https://www.youtube.com/@RyanMorrisComedy',
    subscribe: 'https://www.youtube.com/@RyanMorrisComedy?sub_confirmation=1',
    shorts: 'https://www.youtube.com/@RyanMorrisComedy/shorts',
    instagram: 'https://www.instagram.com/ryanmorriscomedy/',
    x: 'https://x.com/RyanMorrisComedy',
    github: 'https://github.com/hackmods',
    linkedin: 'https://www.linkedin.com/in/ryanjamesmorris'
  },

  /*
   * Shown in the "For bookers" window. Leave a line empty ('') and it stays hidden.
   *   lengths: e.g. '5, 10 or 20 minutes'
   *   hosting: e.g. 'Available to host or MC'
   *   tech:    e.g. 'One mic and a stand. Puppets travel with me.'
   *   travel:  e.g. 'Anywhere within two hours of Niagara Falls'
   *   credits: e.g. 'Finalist, Garden City Grass Roots Comedy Contest'
   */
  booking: {
    lengths: '5 to 15 minutes',
    hosting: 'Available to host / MC a show',
    tech: '',
    travel: 'Travels across the area as needed',
    credits: 'Best Physical Act, Niagara Comedy Awards 2026'
  },

  // What the clip library can filter by.
  tags: {
    crowd: 'Crowd work',
    characters: 'Characters',
    puppets: 'Puppets',
    props: 'Props',
    dad: 'Dad life',
    clean: 'Clean',
    roast: 'Roasts'
  },

  rooms: {
    bomb: 'Bomb Comedy Tour / Laugh Lab',
    taps: 'Taps Apps & Laughs',
    spotlight: 'Spotlight Comedy Club',
    local: 'Local Laughs',
    yuks: 'Yuk Yuk’s Niagara Falls',
    vr: 'Failed To Render VR'
  },

  /*
   * Newest first. `set` is the set number, or a label for things outside the
   * count ('VR-14', 'Roast 1', 'Swap 2') — those don't move the set counter.
   * Optional: length, room (a key from `rooms`), venue (overrides the room's
   * name), tags, notes.
   */
  clips: [
    { set: 154, id: 'oiBIpJ5s0O4', title: 'I Cut My Jeans Into Capris on Stage', length: '8:59', room: 'taps', tags: ['props', 'crowd'], notes: 'First up at Taps Apps & Laughs. Scissors in the pocket, no shorts in comedy.' },
    { set: 153, id: 'zZ1jK_N1kEc', title: 'I Wore the Reindeer Onesie to a Christmas Show', length: '7:54', venue: 'Henry’s, Hamilton', tags: ['props', 'characters'], notes: 'A reindeer onesie at a Hamilton Christmas show, hosted by Ryan Sim.' },
    { set: 152, id: 'h257XEcOfKQ', title: 'I’m Actually Famous', length: '14:10', room: 'bomb', venue: 'Bomb Comedy Underground Showcase, The Vault', tags: ['crowd'], notes: 'Friday-night feature set at The Vault. Fourteen minutes and one very patient Tyler.' },
    { set: 151, id: 'WTU1rf--HIE', title: 'You’re Only Supposed to Use Two Peas of Toothpaste', length: '12:12', room: 'bomb', venue: 'The Laugh Lab, Camp Cataract', tags: ['crowd', 'props'], notes: 'A toothpaste poll nobody asked for, then a street-joke contest.' },
    { set: 149, id: '4yPPk2nFdAo', title: 'The Host Used AI to Introduce Me', length: '7:32', room: 'local' },
    { set: 148, id: 'GpUry8lha54', title: 'Such a Good Friend, I Gave Away My Set', length: '1:15', notes: 'Wrong name, dead mic, gives his time to a friend.' },
    { set: 147, id: 'MR2pLLYs2Tk', title: 'Straight From the Hospital to the Stage', length: '8:36', room: 'local' },
    { set: 145, id: 'D5RXSq85j7c', title: 'What the Tooth Fairy Found Under Tommy’s Pillow', length: '7:09', room: 'taps', tags: ['characters', 'props'], notes: 'The Tooth Fairy King at the Halloween costume edition.' },
    { set: 144, id: 'iHSIV34j0qI', title: 'The Assassination Fairy Does Halloween', length: '10:40', room: 'bomb', tags: ['characters', 'props'], notes: 'The Tooth Fairy does the Halloween show, then the panel has notes.' },
    { set: 143, id: 'tG4Xd46NtO0', title: 'The Tooth Fairy King Does Prop Comedy', length: '10:01', room: 'local', tags: ['characters', 'props'] },
    { set: 142, id: '7uxuXqvj1KI', title: 'Can a Tooth Fairy Do Stand-Up Comedy?', length: '7:38', room: 'spotlight', tags: ['characters', 'props'], notes: 'Sparkly skirt, blue gloves, full dental agenda.' },
    { set: 141, id: 'OytJOzhgRhs', title: 'Dentist Does Stand-Up, Then Gets Roasted By a Panel', length: '11:33', room: 'bomb', tags: ['characters', 'props'], notes: 'A dental hygienist does stand-up. Then the panel gets a turn.' },
    { set: 139, id: 'Q7fhoz4e-TA', title: 'Can This Couple Survive Ryan Morris’s Brutal Onstage Marriage Test?', length: '13:42', room: 'bomb', tags: ['crowd'], notes: 'An improvised marriage test on a couple from the crowd, then the panel reads his hate comments out loud.' },
    { set: 133, id: 'zdaHZs4fyZk', title: 'Why Vintage Shirt Sizes Changed After 9/11', length: '8:12', room: 'bomb' },
    { set: 132, id: 'XvD7GW7vZWo', title: 'I Accidentally Crashed A Catholic School Meeting', length: '5:55', room: 'spotlight', tags: ['dad'] },
    { set: 131, id: 'YdDSdbrCmnQ', title: 'Fast-Talking Comedian Roasts French Immersion & Cat Cafes', length: '10:01', room: 'taps', tags: ['dad'] },
    { set: 130, id: 'WCV0oTDywaQ', title: 'He Asked Why Nobody Uses Milk Crates Anymore...', length: '7:57', room: 'bomb' },
    { set: 129, id: 's4UynjjvCRE', title: 'What Happens When A Fast-Talker Hits Steel City', length: '5:30', room: 'taps' },
    { set: 128, id: 'AXxxkOG7leI', title: 'He Asked Siri For Help (And It Got Incredibly Dark)', length: '6:40' },
    { set: 127, id: 'wr8w57q8g-w', title: 'Why He Brought A Ketchup Packet On Stage...', length: '8:37', room: 'local', tags: ['props'] },
    { set: 126, id: 'ntDTUaTYyA8', title: 'Why Divorced Dads Secretly Love Christmas In July', length: '10:57', tags: ['dad'] },
    { set: 125, id: 'upYiwuCMF9M', title: 'His "Christmas In July" Bit Went Completely Off The Rails', length: '9:24', room: 'bomb', tags: ['crowd'], notes: 'Holiday bit goes off the rails. Crowd work. High risk, high reward.' },
    { set: 124, id: 'Fk7gRNqkeKs', title: 'The Real Reason Divorced Dads Love "Half Christmas"', length: '6:05', tags: ['dad'], notes: 'Divorced-dad observational bit.' },
    { set: 123, id: '2BsmOzu8JFA', title: 'Comedian Brings A Keyboard And Instant Chaos', length: '8:02', room: 'bomb', tags: ['props'], notes: 'Prop comedy. Instant chaos.' },
    { set: 122, id: '8a6c1inMrxQ', title: 'He Brought Puppets To A Comedy Show (It Got Weird)', length: '7:55', room: 'bomb', tags: ['puppets'], notes: 'Puppet set. It got weird.' },
    { set: 121, id: 'b3p9mBinPog', title: 'He Brought An Owl Puppet To A Comedy Club... The Host Lost It', length: '8:54', room: 'bomb', tags: ['puppets'], notes: 'Owl puppet. Host lost it.' },
    { set: 120, id: 'ftc4sssVTc4', title: 'He Brought A Paper Bag To A Comedy Club... And Roasted The Front Row', length: '6:04', tags: ['props', 'crowd'], notes: 'Paper bag prop. Front-row roast.' },
    { set: 119, id: 'UevZFqrmsFo', title: 'Why I Brought A Ghost Puppet To An Open Mic', length: '9:48', room: 'bomb', tags: ['puppets', 'clean'], notes: 'Ghost puppet open mic.' },
    { set: 118, id: 'L-nSzHmYS5M', title: 'Unhinged Puppet Comedy & Bizarre Turtle Facts', length: '11:41', room: 'local', tags: ['puppets'], notes: 'Puppets + bizarre turtle facts.' },
    { set: 117, id: 'ZuJPG0gCcRA', title: 'I Handed Out Expired Condoms To The Front Row...', length: '9:01', room: 'bomb', tags: ['props', 'crowd'], notes: 'High-risk crowd interaction.' },
    { set: 116, id: '7nIkuRAhTSs', title: 'Treating A Comedy Open Mic Like An Unhinged Therapy Session', length: '9:41', room: 'local', notes: 'Therapy-session energy.' },
    { set: 115, id: 'As2tbjjNaDk', title: 'The Panel Roasted Me For Doing This Joke In Front Of My Kid', length: '7:16', room: 'bomb', tags: ['dad'] },
    { set: 114, id: 'TNUIY0RF4Zo', title: 'The Most Awkward Birthday Roast At A Comedy Club', length: '8:50', room: 'bomb', tags: ['crowd'] },
    { set: 113, id: '3URKnqZqOYY', title: 'He Forgot to Tell the Punchline', length: '13:12', room: 'local' },
    { set: 112, id: 'Cit-hien0v4', title: 'Ryan makes balloon artwork jokes and art', length: '7:09', room: 'bomb', tags: ['props'] },
    { set: 111, id: 'C2qNHbPDIn8', title: 'Hans Solo appears for May 4th', length: '6:09', room: 'bomb', tags: ['characters'] },
    { set: 110, id: 'JMHZkgxQjwQ', title: 'Ryan goes bullet in the Garden City Grass Roots Comedy Contest', length: '6:21', venue: 'Garden City Grass Roots' },
    { set: 109, id: 'oKZFvGS9BDo', title: 'Ryan gives a shout out to Gen Z', length: '7:22', room: 'bomb' },
    { set: 108, id: '_NTDyznk0O8', title: 'He Explained Condoms With a Fruit Roll-Up', length: '5:42', room: 'local' },
    { set: 107, id: 'WA18AJ52f1U', title: 'Ryan talks about 4/20 on the holiday', length: '9:26', room: 'bomb' },
    { set: 106, id: '-yWNLapXT2E', title: 'He Stole Another Comic’s Set', length: '12:25', room: 'local' },
    { set: 105, id: 'SNdY7oTdxa8', title: 'Ryan Gets His Funny Back', length: '7:52', room: 'taps' },
    { set: 104, id: 'vODzoID6u5A', title: 'Ryan explains how to be a hack comic', length: '9:17', room: 'bomb' },
    { set: 103, id: '2jGodB1yPY0', title: 'Ryan learns the art of cool', length: '9:22', room: 'bomb' },
    { set: 102, id: 'lKSn625cQUQ', title: 'He Built a Dating Resume', length: '5:43', room: 'local' },
    { set: 101, id: 'cvrqKpjlhmA', title: 'True Love And Eating Out', length: '14:13', venue: 'Richy & Dave Show' },
    { set: 100, id: '_RuJmx2mGv8', title: 'Ryan headlines for his 100th set at Bomb Comedy Tour', length: '16:28', room: 'bomb', notes: 'The 100th set — a headline spot at Bomb Comedy Tour.' },
    { set: 99, id: 'e-C7lCNQ8zY', title: 'Ryan Morris does a set like Ryan Morris', length: '9:05', room: 'bomb' },
    { set: 97, id: 'uqnxHnU9r7A', title: 'Trump Visits Canada', length: '8:41', room: 'bomb' },
    { set: 96, id: 'k9wLLNoky-k', title: 'Comedy Carnival – Cat Pee Lasagna Twin Towers Oh My!', length: '5:48', room: 'spotlight' },
    { set: 95, id: 'GALdvMUOaKc', title: 'Ryan’s Monday Madness', length: '9:03', room: 'bomb' },
    { set: 94, id: 'x81jApzxG2U', title: 'Trading 9/11 Jokes', length: '7:16', room: 'spotlight' },
    { set: 93, id: 'm0yggswbygE', title: 'Not the Fentanyl Ryan', length: '10:36', room: 'taps' },
    { set: 92, id: 'z1s-HMUeUdI', title: 'Ryan Tries Keiran’s Set While Planking', length: '8:21', room: 'bomb' },
    { set: 91, id: 'W1Z_uX6P-W0', title: 'Ben Affleck advocates for fellow comics', length: '7:31', room: 'bomb' },
    { set: 90, id: 'bDY4YzPuguQ', title: 'His Daughter Is the Next Alanis Morissette', length: '9:57', room: 'local', tags: ['dad'] },
    { set: 89, id: 'vPKszIekIm4', title: 'He Became Lasagnia', length: '4:01', room: 'yuks' },
    { set: 88, id: '9zD9y1BYP6Y', title: 'A Heckler Wouldn’t Let Him Talk About Lasagna', length: '8:24', room: 'spotlight', tags: ['crowd'], notes: 'One heckler, one lasagna.' },
    { set: 87, id: 'LNWensoYRig', title: 'A set about nothing', length: '11:39', room: 'bomb' },
    { set: 86, id: '138SZsTlz6o', title: 'It’s Raining Ryan', length: '6:16', room: 'bomb' },
    { set: 85, id: 'ZwaJYKxTi70', title: 'The Siri Five-Dollar Challenge', length: '8:11', room: 'local', tags: ['crowd'] },
    { set: 83, id: 'maE6nEsSeHM', title: 'Confidence', length: '5:43', room: 'bomb' },
    { set: 82, id: 'xnnXWmTXG9Y', title: 'Cat Like Confidence', length: '10:08', room: 'bomb' },
    { set: 81, id: '15hlW-ZKoDY', title: 'The Laugh Lab Winning Set Of The Night!', length: '8:35', room: 'bomb' },
    { set: 80, id: 'itki0RfbX_w', title: 'Comedy Carnival Showcase (longest set yet)', length: '12:53', room: 'spotlight' },
    { set: 79, id: 'mTthdsmQJDk', title: 'Niagara legend Poopie makes an appearance un français', length: '10:39', room: 'bomb', tags: ['characters'] },
    { set: 78, id: 'SXMp7WTexQ0', title: 'A Family-Friendly Christmas Party Set', length: '6:21', room: 'taps', tags: ['clean'], notes: 'Family-friendly Christmas party set.' },
    { set: 75, id: 'cUo0d9LixLo', title: 'The Aggressive Pescatarian Kitty', length: '5:21', room: 'local' },
    { set: 74, id: 'DFztFHYkESA', title: 'Fresh Baked Comedy – Cats (family friendly)', length: '5:41', venue: 'Fresh Baked Comedy', tags: ['clean'] },
    { set: 73, id: '2qdeVWAi2iI', title: 'The Laugh Lab', length: '9:52', room: 'bomb' },
    { set: 73, id: 'LbiM2JhsdP8', title: 'The Laugh Lab + Set Of The Night Judging', length: '14:24', room: 'bomb' },
    { set: 72, id: 'sjnb1aLzZWQ', title: 'Fight Or Flight', length: '9:48', room: 'bomb', tags: ['crowd'] },
    { set: 71, id: 'x5KhWE39SBE', title: 'Ten Minutes of Cat Jokes', length: '11:06', room: 'local', notes: 'Eleven minutes of nothing but cats.' },
    { set: 70, id: 'ecK90xBvoOk', title: 'Bullet Set', length: '7:10', room: 'bomb' },
    { set: 69, id: 'gbxmY5tZObs', title: 'Mental Health Break', length: '10:34', room: 'bomb', tags: ['props'] },
    { set: 68, id: 'X-3FHgqoWoc', title: 'The Epstein Email Saga', length: '6:59', room: 'local' },
    { set: 67, id: 'bWS0EXFjuQ4', title: 'Ryan Tries Robert Stevens’ Set', length: '9:21', room: 'bomb' },
    { set: 66, id: 'V-DcIs_8KWg', title: 'Ryan Reads Classic Literature', room: 'bomb', notes: 'Reading classic monster jokes at Laugh Lab. Act outs. Crowd work.' },
    { set: 65, id: 'SnP5GUFy8ig', title: 'Mammoth (Buffalo) Fan Bill', length: '7:54', room: 'bomb', tags: ['characters'] },
    { set: 64, id: '7a8UEhIugc8', title: 'The Jim Kelly Economy', length: '8:07', room: 'taps' },
    { set: 62, id: '7ta69NNzVUk', title: 'Foe’s Show at Aquanova Brewing', length: '9:14', venue: 'Aquanova Brewing Co., Hamilton' },
    { set: 60, id: '4xRPUY-17Pw', title: 'Disqualified From Karaoke For His Dance Moves', length: '5:48', room: 'yuks' },
    { set: 59, id: 'eLnQ4LRqHLY', title: 'He Became Buffalo Fan Bill', length: '5:30', room: 'bomb', tags: ['characters'] },
    { set: 58, id: 'N5_f9b8uPU8', title: 'Buffalo Fan Bill Live at Laugh Lab', length: '7:43', room: 'bomb', tags: ['characters'] },
    { set: 56, id: 'XFbzNvTvuLU', title: 'Buffalo Fan Bill Crashes Cluster Yuk', length: '4:20', room: 'yuks', tags: ['characters'] },
    { set: 55, id: 'yDACyzzeZvw', title: 'The Girth Measuring Bit', length: '6:25', room: 'bomb' },
    { set: 54, id: 'AmX_DF7qzRo', title: 'His Ex Was a Platypus', length: '5:25', room: 'bomb' },
    { set: 53, id: 'BOqZgfEGWjg', title: 'First Date Uno', length: '9:42', room: 'local' },
    { set: 52, id: '5-ahRBQFuAw', title: 'Buffalo Fan Bill’s Laugh Lab Set', length: '5:30', room: 'bomb', tags: ['characters'] },
    { set: 51, id: 'IsYaxgB86BY', title: 'Doug Ford Does The Laugh Lab', length: '6:23', room: 'bomb', tags: ['characters'], notes: 'Cottage country greetings, highway tunnels, weaponized bees.' },
    { set: 50, id: 'jZhCSY3aN84', title: 'The Splash Blanket Bit', length: '7:12', venue: 'Hendry’s Barbershop' },
    { set: 49, id: '5_u5fGJ7q1A', title: 'Local Legend Poopie Does The Laugh Lab', length: '9:53', room: 'bomb', tags: ['characters'] },
    { set: 48, id: 'b1pcvoDfeMg', title: 'The Squeegee Towel Story', length: '8:41', room: 'bomb' },
    { set: 44, id: 'UjQXhNzxLqU', title: 'Half Your Age Plus Seven: The Dating Formula', length: '8:14', room: 'taps' },
    { set: 43, id: 'qVOv9CxFpG0', title: 'OnlyFans Money Math', length: '9:44', room: 'bomb' },
    { set: 42, id: 'PzRJnJpQcuc', title: 'Split My Pants Practicing', length: '6:55', room: 'bomb' },
    { set: 41, id: 'Tqg8aaXYTzg', title: 'My Most Unhinged Open Mic So Far', length: '6:20', room: 'spotlight' },
    { set: 40, id: 'vUj-0RemEn0', title: 'Not Levi’s Chubby Clone', length: '8:51', room: 'taps' },
    { set: 39, id: 'RDCDIV-YKO0', title: 'Pivoted to 45-Plus', length: '7:16', room: 'bomb' },
    { set: 38, id: '2lAOCJO67ks', title: 'The Shamwow Story', length: '3:58', room: 'yuks' },
    { set: 37, id: 'sNrpr5eKMOM', title: 'The Karaoke Tequila Disaster', length: '5:45', room: 'spotlight' },
    { set: 36, id: 'NJ6lejRW7D8', title: 'He Dates by Politics', length: '9:47', room: 'bomb' },
    { set: 35, id: 'QRzBDSCSDXk', title: 'Garden City Comedy Festival – Grassroots Showcase', length: '5:34', venue: 'Garden City Comedy Festival' },
    { set: 34, id: 'j5sF-b_qqVM', title: 'The Cougar With the Squeegee', length: '5:14', room: 'yuks' },
    { set: 32, id: 'Pb1dlCfgMEE', title: 'Unhinged Crowd Work: Making The Front Row Extremely Uncomfortable', length: '7:36', room: 'bomb', tags: ['crowd'] },
    { set: 31, id: 'dobDhdPQPzs', title: 'Identifying as a Single Mother', length: '4:41', room: 'yuks' },
    { set: 30, id: '1BqcyLdpNyM', title: 'He Went Bullet', length: '8:41', room: 'taps' },
    { set: 29, id: '4Wnz3_qZ7_8', title: 'I’m a Single Mother', length: '3:43', venue: 'Rose City Comedy Collective' },
    { set: 28, id: 'nBCmHc-tRkY', title: 'The Single Mother Bit', length: '5:17', room: 'yuks' },
    { set: 27, id: '9Hz1A27YZDE', title: 'Single Mom Classification', length: '5:48', room: 'local' },
    { set: 26, id: '3jqyC0a7R1A', title: 'Laugh Lab Bucket Pull, Round 2', length: '7:20', room: 'bomb' },
    { set: 25, id: 'kSDLFUMs5gA', title: 'My Ex-Partner Was a Bakery', length: '3:13', room: 'yuks' },
    { set: 24, id: 'bQuvrZcy8rk', title: 'Laugh Lab Bucket Pull', length: '5:48', room: 'bomb' },
    { set: 23, id: 'WeMI3SQQBvc', title: 'No Shapewear for Men', length: '4:42', room: 'yuks' },
    { set: 22, id: 'F8nTiA6U5fU', title: 'Did I Form a Cult?', length: '7:54', room: 'local' },
    { set: 21, id: '9SwLuA8pl-c', title: 'His Darth Maul Lightsaber Rant', length: '3:50', room: 'yuks' },
    { set: 19, id: 'Rg2TEMRxkJo', title: 'What a Blood Panel Taught Him About Dating', length: '5:43', room: 'spotlight' },
    { set: 18, id: '1KqU3fnsDig', title: 'The Weight Curse', length: '6:22', venue: 'Spirit Comedy Night' },
    { set: 17, id: '3k1zG02BSQU', title: 'He Lost Half His Body Weight When His Ex Moved Out', length: '5:40', room: 'yuks' },
    { set: 16, id: 'PFSiMUwf0ls', title: 'Crowd Work in a Barbershop Got Weird', length: '8:02', venue: 'Hendry’s Barbershop', tags: ['crowd'], notes: 'Crowd work in a working barbershop.' },
    { set: 15, id: 'XPZb2Ahuquo', title: 'The Local – Marc Birthday Roast', length: '4:56', room: 'local', tags: ['roast'] },
    { set: 14, id: 'F3_EvRdSr6c', title: 'The Poopa Area Theory', length: '4:49', room: 'local' },
    { set: 13, id: 'jPF2Ji_UHEs', title: 'The Ugly Christmas Sweater Bit', length: '8:58', venue: 'Mahtay Cafe' },
    { set: 12, id: 'GloJfFzEZ9Q', title: 'Straight Man Downloads Grindr For the First Time', length: '6:18', room: 'yuks' },
    { set: 11, id: '2ILSiagjrA4', title: 'He Found Grindr “By Accident”', length: '5:15', room: 'yuks' },
    { set: 10, id: '5COfv2cqFE0', title: 'The FUPA Bit', length: '7:33', room: 'local' },
    { set: 9, id: 'RnC9nIPA6QA', title: 'The Open Carry Bit', length: '7:02', room: 'yuks' },
    { set: 8, id: '1P5uLvmFlDs', title: 'Delete, Reinstall, Repeat', length: '4:12', room: 'local' },
    { set: 7, id: 'PU-xvICSm8Y', title: 'MC’ing My Ex’s Wedding', length: '7:41', room: 'taps' },
    { set: 6, id: 'm-Ni3g6eA5w', title: 'Mic Mayhem Set', length: '4:18', room: 'yuks' },
    { set: 5, id: 'o5YOL87OC_E', title: 'His Wrestling Nickname Was “BG”', length: '4:57', room: 'yuks' },
    { set: 4, id: 'GfZs_nS9aEw', title: 'Big Gay Ryan', length: '8:01', room: 'local' },
    { set: 3, id: 'iFtvzuAm8NY', title: 'Dropping 235 Pounds', length: '5:09', room: 'yuks' },
    { set: 1, id: 'w4so4iddUoM', title: 'Ryan Morris Performs His First Comedy Set Ever', length: '6:36', room: 'taps', notes: 'Set #1. Everybody starts somewhere.' },

    { set: 'Bonus', id: 'ZqImdPzczTc', title: 'I Won Best Physical Act at the Niagara Comedy Awards 2026', length: '3:27', room: 'spotlight', tags: ['props'], notes: 'The walk up, the hug, and an acceptance speech that turned into toothpaste.' },
    { set: 'Roast 2', id: 'YToZ2n1Lipg', title: 'Roast Battle: Ryan Morris vs Diane Hamilton', length: '9:46', venue: 'Rose City Comedy Collective', tags: ['roast'] },
    { set: 'Roast 1', id: 'dwxXFkquxFU', title: 'Roast Battle: Ryan Morris vs Anthony Van Dyke', length: '10:00', room: 'spotlight', tags: ['roast'] },
    { set: 'Swap 3', id: 'LYTE6BoJhq4', title: 'Trader Jokes #3 – Ryan Morris and Dickie Lakeshore', length: '7:01', room: 'spotlight' },
    { set: 'Swap 2', id: 'ZIM8QmYCdlY', title: 'Trader Jokes #2 – Ryan Morris / Gary McCormick / Robby Learn', length: '22:04', room: 'spotlight' },
    { set: 'Swap 1', id: 'Kg65mWFqyXk', title: 'Trader Jokes #1 – Ryan Morris and Amanda Bobbitt', length: '9:53', room: 'spotlight' },

    { set: 'VR-18', id: 'bdgf5qV6b3I', title: 'Gary’s Dad Got Arrested Selling Drugs', length: '2:23', room: 'vr', venue: 'Bomb Voyage (VR)', tags: ['puppets'] },
    { set: 'VR-17', id: '9nP2y0S_Bqw', title: 'He Wore A High-Vis Vest To A PTA Meeting... It Worked', length: '5:55', room: 'vr', tags: ['dad'] },
    { set: 'VR-16', id: 'SJIc6WuVdpk', title: 'Gary Gets Four Minutes and Six Kitties', length: '4:52', room: 'vr', tags: ['puppets'] },
    { set: 'VR-15', id: 'DVAQcGpmGqs', title: 'Garry Bombs Winning Over America', length: '8:46', room: 'vr', tags: ['puppets'] },
    { set: 'VR-14', id: 'SEiQ6Gmhgs0', title: 'Why Mobile Users Ruin Virtual Reality Comedy Shows', length: '6:32', room: 'vr' },
    { set: 'VR-14', id: 'BqQSTg4WFRQ', title: 'Thomas and Friends Lore', length: '2:17', room: 'vr' },
    { set: 'VR-14', id: 'HoO8SGCV7S0', title: 'Gary Talks Safe Lubricant Use', length: '1:37', room: 'vr', venue: 'Bomb Voyage (VR)', tags: ['puppets'] },
    { set: 'VR-13', id: 'hNcVNdeFHBs', title: 'Gary Does the Same Set Twice', length: '4:41', room: 'vr', tags: ['puppets'] },
    { set: 'VR-12', id: 'v_qscF35JRs', title: 'Gary Does a Gay Voice', length: '4:40', room: 'vr', tags: ['puppets'] },
    { set: 'VR-11', id: '3IrDYdAgXzs', title: 'Gary Swings a RuneScape Sword', length: '4:38', room: 'vr', tags: ['puppets'] },
    { set: 'VR-10', id: '20f4R9GRU3s', title: 'Gary The Puppet – Anchor Show', length: '7:16', room: 'vr', tags: ['puppets'] },
    { set: 'VR-9', id: 'A6ZwGbZiCMY', title: 'Gary Wins Set of the Night', length: '6:36', room: 'vr', venue: 'Bomb Voyage (VR)', tags: ['puppets'] },
    { set: 'VR-8', id: 'SXeC8PqPQEA', title: 'Gary Entered Witness Protection', length: '4:45', room: 'vr', tags: ['puppets'] },
    { set: 'VR-7', id: 'pu1H9NV7PRg', title: 'Gary Puts Maple Syrup in Lasagna', length: '9:30', room: 'vr' },
    { set: 'VR-6', id: 'd5jOA4y7ExM', title: 'Why Canada Is the Move', length: '4:51', room: 'vr' },
    { set: 'VR-5', id: '6go0CwkTa6M', title: 'Cats, Chaos, and a House Hippo', length: '3:59', room: 'vr' },
    { set: 'VR-4', id: 'ihs07OG7_Q4', title: 'Gary’s Thanksgiving Festival Takeover', length: '1:08:59', room: 'vr' },
    { set: 'VR-3', id: 'ZDDPnTV1VQE', title: 'Why Is Six Afraid of Seven?', length: '4:56', room: 'vr', tags: ['puppets'] },
    { set: 'VR-2', id: 'dQSJ1HblxhQ', title: 'Evil Gary’s Dating Pool Problems', length: '7:02', room: 'vr', tags: ['puppets'] },
    { set: 'VR-1', id: 'A8qybLQThxo', title: 'Gary’s First Day in VR', length: '4:39', room: 'vr' }
  ],

  // Video ids for the home-page players.
  featured: 'ZqImdPzczTc',
  featuredVr: '9nP2y0S_Bqw',

  // Most-watched first.
  shorts: [
    { id: 'EMcXjCKcvkw', title: 'I can play any character EXCEPT...' },
    { id: 'z5UuAs72eCg', title: 'The most brutal tight jeans roast ever' },
    { id: 'IdTQsJlNrgc', title: 'The ultimate 2-second reaction test' },
    { id: '3xp0AsJNjxc', title: 'The most depressing comedy show affirmation' },
    { id: 'rhiqKxFvoBk', title: 'My political jokes went horribly wrong' },
    { id: '-VPMTFQ1lu8', title: 'Dating as an Emotionally Stable Middle-Aged Man' },
    { id: 'CcZs2H10etI', title: 'Africa Is Bigger Than You Think' },
    { id: 'HnnaC8blF98', title: 'I Lost Weight and Became a Toothpaste Tube' },
    { id: 'STY1b2ykIqA', title: 'I Only Ate Bananas for a Week in College' },
    { id: '6hxLHIyy6Yw', title: 'What Do You Call A Clean, Well-Behaved Monster?' },
    { id: 'rIeWUVKfaR0', title: 'They Read My Hate Comments Back to Me on Stage' },
    { id: 'jxOBS25RpaU', title: 'Essential life skills: cleaning up your mess' },
    { id: '6yUjAjU07bM', title: 'Doug Ford Has a Plan for the Bees' },
    { id: 'tj_jVxFe00A', title: 'Are You a Ricotta or Not a Ricotta?' },
    { id: 'TEraMwwAowc', title: 'You’re Only Supposed to Use Two Peas of Toothpaste' },
    { id: 'xBqvdhGUuig', title: 'The ultimate dry-mouth life hack' },
    { id: 'YEXhkOmfHQE', title: 'Regretted talking back the moment I stole his girl on stage...' },
    { id: 'BEyHhtyitNs', title: 'How to get your homie a green card' }
  ],

  podcast: {
    name: 'The Green Room',
    playlist: 'https://www.youtube.com/playlist?list=PLY2zp5JNUtbT4aR6XqgmBgNhrljPZGn2L',
    // Newest first; the home page lists the first six.
    episodes: [
      { id: 'Had9Z_dneMo', title: 'Ep 18', length: '1:44:35' },
      { id: 'rUkHPgsq9iw', title: 'Ep 17 – K’s Gay Restaurant', length: '1:41:50' },
      { id: 'sZlJdOKskfo', title: 'Ep 16 – Geneviève Helps Robby Find Love', length: '2:10:51' },
      { id: 'kxHFJwUJgT8', title: 'Ep 15 – Jesse Returns, Robby Dies', length: '1:56:01' },
      { id: 'eItObFpeZdw', title: 'Ep 14 – Nut Sales, Rub & Tugs', length: '2:02:45' },
      { id: 'eEsoAq0Hhl4', title: 'Ep 13 – Gay Stuff, Tier List Pt 2', length: '1:56:57' },
      { id: '8usfNu4FHRw', title: 'Ep 12 – The Tier List Pt 1', length: '1:46:17' },
      { id: 'ozDHXNMEom0', title: 'Ep 11 – Ryan Stole Your Girl', length: '1:29:15' },
      { id: '8cLCKh1qqG8', title: 'Episode 10!', length: '1:35:40' },
      { id: 'ke1aOjZgxAE', title: 'Ep 9 – O Ryan, Where Art Thou?', length: '1:43:06' },
      { id: 'B8C2TJhmZak', title: 'Ep 8 – The Plank Competition', length: '1:17:58' },
      { id: 'L8PSdxuVxlA', title: 'Ep 7 – Ryan Starts an Onlyfans', length: '1:11:39' },
      { id: '4hhNHyBZZKo', title: 'Ep 6 – The Dr Pepper Incident', length: '1:03:52' },
      { id: 'BDD1ofJnS3k', title: 'Ep 5 – Ryan Pops a Zyn', length: '1:17:15' },
      { id: 'zh2ysHoHpm8', title: 'Ep 4 – PLAY THEOTOWN NOW', length: '1:10:39' }
    ]
  },

  /*
   * One-off dates:
   *   { date: '2026-11-14', time: '8:00 PM', title: 'Showcase night',
   *     venue: 'Spotlight Comedy Club', city: 'St. Catharines, ON',
   *     tickets: 'https://…' }
   * `link` + `linkLabel` add a second button (the show's own site, say);
   * `map` adds a Map button. `organizer` (if it isn’t you) and `free: true` go to search engines.
   *
   * Standing gigs use `weekday` (0 = Sunday … 6 = Saturday) instead of `date`;
   * the calendar works out the next one. `skip` lists weeks that are off.
   */
  shows: [
    {
      weekday: 1,
      skip: ['2027-01-04'],
      time: '8:00 PM',
      title: 'The Laugh Lab',
      organizer: 'Bomb Comedy Tour',
      free: true,
      venue: 'Camp Cataract, 4317 Queen St',
      city: 'Niagara Falls, ON',
      note: 'The Bomb Comedy Tour’s Monday show. Free, 19+. Judges pick a top three and the crowd crowns a winner. Ryan is a regular, not a guarantee: lineups go up on Instagram.',
      map: 'https://www.google.com/maps/search/?api=1&query=Camp+Cataract+4317+Queen+St+Niagara+Falls+ON',
      link: 'https://linktr.ee/bombcomedytour?utm_source=RyanMorris',
      linkLabel: 'Free tickets'
    }
  ],

  /*
   * Shows Ryan has put on. Newest first; the highest `number` is the show count.
   * `comics`, `recap` and `blurb` are optional. Posters live in made/posters (480px wide).
   */
  produced: [
    { number: 8, date: '2026-11-28', title: 'An Evening of Secret Laughs', host: 'Hannah Banana', comics: 13,
      poster: 'made/posters/secret-show-8.webp', recap: 'https://morrissecretshow.com/recap/2026-11-28',
      blurb: 'Thirteen comics and four hours of show. Christmas came early.' },
    { number: 7, date: '2026-10-30', title: 'The Purr-suit of Laughter', host: 'BJ Donnelly', comics: 16,
      poster: 'made/posters/secret-show-7.webp', recap: 'https://morrissecretshow.com/recap/2026-10-30',
      blurb: 'Sixteen comics, 66 crowd photos on the TV and 424 reactions from the room.' },
    { number: 6, date: '2026-09-11', title: 'An Evening of Secret Laughs', host: 'Dickie Lakeshore',
      poster: 'made/posters/secret-show-6.webp',
      blurb: 'Comics in from the States, Hamilton, Brantford and Toronto. Sam Massengale closed and took the roof with him.' },
    { number: 5, date: '2026-05-23', title: 'Johnny Renton’s Birthday Bash', host: 'Ryan Morris',
      poster: 'made/posters/secret-show-5.webp',
      blurb: 'Packed room, cake, Sean Creighton headlining, and a jam session that ran late.' },
    { number: 4, date: '2026-04-25', title: 'Round Four', host: 'Ryan Morris', comics: 19,
      poster: 'made/posters/secret-show-4.webp',
      blurb: 'Nineteen comics on the bill, one first-ever set, and six pounds of meatballs gone.' }
  ],

  marquee: [
    'RYAN MORRIS COMEDY',
    'SET COUNT: {sets}',
    'BEST PHYSICAL ACT 2026',
    'NIAGARA FALLS',
    'MONDAYS @ THE LAUGH LAB',
    'SHOWS PRODUCED: {produced}',
    'I’LL PUT ON A SHOW AT YOUR VENUE',
    'CROWD WORK DISASTERS',
    'DAD LIFE RANTS',
    'BAD ADVICE',
    'THE GREEN ROOM PODCAST',
    'STAND-UP IN VR',
    'GITHUB.COM/HACKMODS',
    'NO CLICKBAIT',
    'STILL GETTING IT',
    'CAN I GET A HOYA',
    'SUPPORT LOCAL COMEDY'
  ],

  /*
   * Who is sitting in the front row on the home page. `clip` is the video each
   * one opens and has to be in `clips` above. Phones show the first six or seven.
   */
  frontRow: [
    { name: 'Buffalo Fan Bill', art: 'bill', clip: 'eLnQ4LRqHLY' },
    { name: 'The ghost', art: 'ghost', clip: 'UevZFqrmsFo' },
    { name: 'The Tooth Fairy King', art: 'fairy', clip: 'tG4Xd46NtO0' },
    { name: 'Gary the puppet', art: 'gary', clip: '20f4R9GRU3s' },
    { name: '“Doug Ford”', art: 'ford', clip: 'IsYaxgB86BY' },
    { name: 'The owl', art: 'owl', clip: 'b3p9mBinPog' },
    { name: 'The reindeer', art: 'reindeer', clip: 'zZ1jK_N1kEc' },
    { name: 'A paper bag', art: 'bag', clip: 'ftc4sssVTc4' }
  ],

  /*
   * What the Heckle button says back, in order. {next} is the next set number.
   * icon: 'error', 'warn' or 'info'. The last line gets the "Get my own show" button.
   */
  heckles: [
    { title: 'Heckle failed', icon: 'error', text: 'Ryan has a microphone. You have a mouse.' },
    { title: 'Heckle received', icon: 'info', text: 'Thank you. This has been filed as material for set #{next}.' },
    { title: 'HECKLER.EXE', icon: 'error', text: 'This heckler has performed an illegal operation and will be roasted.' },
    { title: 'Low memory', icon: 'warn', text: 'There is not enough memory to finish your sentence. Close some drinks and try again.' },
    { title: 'Forwarding heckle', icon: 'info', text: 'Your heckle has been passed to Gary the puppet. Gary is not as nice.' },
    { title: 'Heckle limit reached', icon: 'warn', text: 'You clearly have a lot to say. Would you like your own show?' }
  ]
};
