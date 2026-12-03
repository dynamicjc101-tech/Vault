/**
 * THE VAULT — daily puzzle data.
 *
 * 3 vaults × 3 prompts. Each prompt is one lock (stage) of that day's heist.
 * The game rotates through the vaults by day number (see src/lib/game.ts).
 *
 * Every answer line is:
 *
 *   Name | rarity % | aliases | tags
 *
 * - Name     the canonical answer shown to players.
 * - rarity % the share of players who give that answer (lower = rarer = more gold).
 * - aliases  optional, comma-separated extra spellings, shorthand and common
 *            misspellings that also count.
 * - tags     optional, comma-separated:
 *              obvious     what most people say first. Real player data can
 *                          never make it rarer than its estimate.
 *              fools-gold  sounds rare but lots of people say it. Shown as
 *                          "Fool's Gold" instead of its rarity tier.
 *
 * Blank lines and lines starting with # are ignored.
 */

export interface VaultPromptData {
  prompt: string;
  /** Short hint shown under the prompt. */
  hint: string;
  answers: string;
}

export interface VaultData {
  id: string;
  name: string;
  tagline: string;
  prompts: [VaultPromptData, VaultPromptData, VaultPromptData];
}

export const DAILY_VAULTS: VaultData[] = [
  {
    id: "diamond-district",
    name: "The Diamond District",
    tagline: "Three locks between you and a tray of flawless stones.",
    prompts: [
      {
        prompt: "Name a planet in our solar system",
        hint: "Dwarf planets count too.",
        answers: `
Mars | 24 | | obvious
Jupiter | 18 | | obvious
Earth | 14 | the earth, terra | obvious
Saturn | 13 |
Venus | 9 |
Mercury | 8 |
Neptune | 6 |
Uranus | 4.5 |
Pluto | 3.5 | | fools-gold
Ceres | 0.3 |
Eris | 0.15 |
Makemake | 0.03 |
Haumea | 0.02 |
`,
      },
      {
        prompt: "Name a US state",
        hint: "All 50 are on the board. Postal codes work.",
        answers: `
California | 14 | ca, cali | obvious
Texas | 11 | tx | obvious
Florida | 9 | fl | obvious
New York | 8 | ny, new york state | obvious
Alaska | 4.5 | ak | fools-gold
Hawaii | 4 | hi | fools-gold
Ohio | 3.5 | oh
Washington | 3 | wa, washington state
Colorado | 2.6 | co
Georgia | 2.4 | ga
Arizona | 2.2 | az
Nevada | 2 | nv
Michigan | 1.9 | mi
Oregon | 1.8 | or
Illinois | 1.7 | il
Montana | 1.5 | mt
Utah | 1.4 | ut
Kentucky | 1.3 | ky
Tennessee | 1.3 | tn
Louisiana | 1.2 | la
Virginia | 1.2 | va
Maine | 1.1 | me
North Carolina | 1 | nc
Pennsylvania | 1 | pa, penn
New Jersey | 0.9 | nj, jersey
Idaho | 0.9 | id
Kansas | 0.9 | ks
Alabama | 0.8 | al
Wyoming | 0.8 | wy
Massachusetts | 0.8 | ma, mass
Minnesota | 0.7 | mn
Wisconsin | 0.7 | wi
Oklahoma | 0.7 | ok
Iowa | 0.6 | ia
Mississippi | 0.6 | ms
Missouri | 0.6 | mo
Arkansas | 0.6 | ar
Nebraska | 0.5 | ne
Vermont | 0.5 | vt
Connecticut | 0.5 | ct, conn
South Carolina | 0.5 | sc
Indiana | 0.5 | in
Maryland | 0.4 | md
New Mexico | 0.4 | nm
West Virginia | 0.4 | wv
South Dakota | 0.3 | sd
North Dakota | 0.3 | nd
New Hampshire | 0.3 | nh
Rhode Island | 0.3 | ri
Delaware | 0.2 | de
`,
      },
      {
        prompt: "Name a sign of the zodiac",
        hint: "The twelve Western star signs.",
        answers: `
Leo | 14 | lion | obvious
Scorpio | 13 | scorpion | obvious
Aries | 11 | ram
Gemini | 10 | twins
Cancer | 9 | crab
Virgo | 8 | virgin, maiden
Sagittarius | 7 | archer, sag
Capricorn | 7 | goat, cap
Taurus | 6 | bull
Libra | 6 | scales
Pisces | 5 | fish
Aquarius | 4 | water bearer, waterbearer
`,
      },
    ],
  },
  {
    id: "midnight-museum",
    name: "The Midnight Museum",
    tagline: "The guards change shifts at midnight. You have three locks to beat.",
    prompts: [
      {
        prompt: "Name a fruit",
        hint: "Botanical technicalities welcome.",
        answers: `
Apple | 22 | apples | obvious
Banana | 16 | bananas | obvious
Orange | 10 | oranges | obvious
Strawberry | 7 | strawberries
Grape | 5 | grapes
Mango | 4.5 | mangos, mangoes
Watermelon | 4 |
Pineapple | 3.5 |
Cherry | 3 | cherries
Peach | 2.8 | peaches
Pear | 2.4 | pears
Blueberry | 2.2 | blueberries
Kiwi | 1.8 | kiwifruit, kiwi fruit
Lemon | 1.6 |
Raspberry | 1.2 | raspberries
Plum | 1.1 |
Coconut | 1 |
Papaya | 0.9 | pawpaw
Pomegranate | 0.8 |
Lime | 0.7 |
Avocado | 0.7 |
Grapefruit | 0.6 |
Apricot | 0.6 |
Cantaloupe | 0.5 | rockmelon, muskmelon
Blackberry | 0.5 | blackberries
Melon | 0.3 |
Fig | 0.4 | figs
Dragon fruit | 3 | dragonfruit, pitaya | fools-gold
Passion fruit | 0.3 | passionfruit
Guava | 0.3 |
Nectarine | 0.3 |
Tomato | 0.3 | tomatoes
Lychee | 0.25 | litchi, lichee
Cranberry | 0.2 | cranberries
Honeydew | 0.2 | honeydew melon
Tangerine | 0.2 | mandarin, mandarin orange, satsuma
Clementine | 0.15 |
Date | 0.15 | dates
Persimmon | 0.1 |
Durian | 1.5 | | fools-gold
Jackfruit | 0.1 |
Starfruit | 0.08 | star fruit, carambola
Kumquat | 0.05 |
Gooseberry | 0.05 | gooseberries
Mulberry | 0.05 | mulberries
Plantain | 0.05 |
Olive | 0.05 |
Quince | 0.04 |
Elderberry | 0.04 | elderberries
Rambutan | 0.03 |
Mangosteen | 0.03 |
Pomelo | 0.03 | pummelo
Tamarind | 0.03 |
Currant | 0.03 | currants, blackcurrant, redcurrant
Acai | 0.03 | acai berry
Boysenberry | 0.02 |
Loquat | 0.02 |
Soursop | 0.02 | guanabana
Yuzu | 0.02 |
Feijoa | 0.01 |
Cherimoya | 0.01 | custard apple
`,
      },
      {
        prompt: "Name a country in Europe",
        hint: "England, Scotland and Wales count on their own.",
        answers: `
France | 15 | | obvious
Germany | 13 | deutschland | obvious
Italy | 11 | italia | obvious
Spain | 9 | espana | obvious
United Kingdom | 7 | uk, britain, great britain, gb, united kingdom of great britain and northern ireland
England | 2 |
Portugal | 3 |
Greece | 3 |
Ireland | 2.5 | republic of ireland, eire
Russia | 2.5 | russian federation
Sweden | 2.2 |
Norway | 2 |
Switzerland | 2 | swiss, swiss confederation
Netherlands | 2 | holland, nederland
Poland | 1.8 |
Belgium | 1.5 |
Austria | 1.4 |
Denmark | 1.3 |
Finland | 1.1 |
Ukraine | 1.1 |
Iceland | 0.9 |
Scotland | 0.8 |
Czech Republic | 0.8 | czechia, czech
Hungary | 0.7 |
Croatia | 0.6 |
Romania | 0.6 |
Turkey | 0.5 | turkiye
Wales | 0.4 |
Serbia | 0.4 |
Bulgaria | 0.4 |
Monaco | 2 | | fools-gold
Luxembourg | 0.3 |
Slovakia | 0.3 |
Slovenia | 0.3 |
Albania | 0.3 |
Estonia | 0.3 |
Latvia | 0.25 |
Lithuania | 0.25 |
Belarus | 0.25 |
Bosnia and Herzegovina | 0.2 | bosnia, bosnia herzegovina
Montenegro | 0.2 |
Malta | 0.2 |
Cyprus | 0.2 |
Vatican City | 3 | vatican, holy see, vatican city state | fools-gold
Moldova | 0.15 |
North Macedonia | 0.15 | macedonia
Andorra | 0.15 |
Liechtenstein | 2 | | fools-gold
San Marino | 0.1 |
Kosovo | 0.1 |
Northern Ireland | 0.1 |
Georgia | 0.08 |
Armenia | 0.06 |
Azerbaijan | 0.05 |
Kazakhstan | 0.03 |
`,
      },
      {
        prompt: "Name a musical instrument",
        hint: "Orchestra, garage band or street corner.",
        answers: `
Guitar | 24 | electric guitar, acoustic guitar, classical guitar | obvious
Piano | 20 | grand piano, upright piano | obvious
Drums | 10 | drum, drum kit, drum set, snare drum, snare, bass drum | obvious
Violin | 9 | fiddle
Trumpet | 5 |
Flute | 4.5 |
Saxophone | 4 | sax
Bass | 2.5 | bass guitar, electric bass
Cello | 2.2 |
Clarinet | 2 |
Harp | 1.6 |
Ukulele | 1.4 | uke
Trombone | 1.2 |
Harmonica | 1 |
Tuba | 0.9 |
Keyboard | 0.8 | keys
Banjo | 0.8 |
Xylophone | 0.7 |
Accordion | 0.6 |
Oboe | 0.5 |
Recorder | 0.5 |
Tambourine | 0.5 |
French horn | 0.4 | horn
Bagpipes | 0.4 | bagpipe
Viola | 0.4 |
Organ | 0.4 | pipe organ
Triangle | 3 | | fools-gold
Mandolin | 0.3 |
Bassoon | 0.3 |
Double bass | 0.25 | upright bass, contrabass
Synthesizer | 0.25 | synth
Cymbals | 0.2 | cymbal
Sitar | 0.15 |
Didgeridoo | 2.5 | didjeridu | fools-gold
Bongos | 0.12 | bongo
Kazoo | 3 | | fools-gold
Glockenspiel | 0.1 |
Marimba | 0.1 |
Steel drum | 0.08 | steelpan, steel pan
Piccolo | 0.08 |
Harpsichord | 0.06 |
Cowbell | 0.06 |
Maracas | 0.06 | maraca
Theremin | 1.5 | | fools-gold
Lute | 0.05 |
Timpani | 0.05 | kettle drum, kettledrum
Ocarina | 0.05 |
Castanets | 0.04 |
Bugle | 0.04 |
Djembe | 0.04 |
Gong | 0.04 |
Kalimba | 0.03 | thumb piano
Cajon | 0.03 |
Sousaphone | 0.03 |
Euphonium | 0.03 |
Lyre | 0.03 |
Tabla | 0.03 |
Vibraphone | 0.03 | vibes
Hurdy-gurdy | 0.02 |
Zither | 0.02 |
Koto | 0.02 |
Dulcimer | 0.02 |
Melodica | 0.02 |
Shamisen | 0.01 |
Erhu | 0.01 |
Bodhran | 0.01 |
Cornet | 0.03 |
Flugelhorn | 0.02 |
Pan flute | 0.03 | pan pipes, panpipes, pan pipe
Tin whistle | 0.02 | penny whistle
Congas | 0.03 | conga, conga drum
Balalaika | 0.02 |
Bouzouki | 0.01 |
Oud | 0.01 |
Shakuhachi | 0.01 |
Celesta | 0.01 |
Washboard | 0.01 |
`,
      },
    ],
  },
  {
    id: "high-roller-casino",
    name: "The High Roller Casino",
    tagline: "The house always wins. Unless you crack the counting room.",
    prompts: [
      {
        prompt: "Name a dog breed",
        hint: "Purebreds only. Mutts can wait in the van.",
        answers: `
Labrador Retriever | 16 | labrador, lab, labs | obvious
Golden Retriever | 12 | golden, goldie | obvious
German Shepherd | 10 | alsatian, gsd, german shepard, german shepherd dog | obvious
Poodle | 7 |
Bulldog | 5 | english bulldog
Beagle | 5 |
Chihuahua | 4.5 | chi, chiwawa, chihuahwa
Husky | 4 | siberian husky, huskie
Pug | 3.5 |
Rottweiler | 3 | rottie, rotty
Dachshund | 3 | wiener dog, sausage dog, doxie, daschund, dachsund, weiner dog
Boxer | 2.2 |
Pit Bull | 2 | pitbull, american pit bull terrier, pittie, pitty
Corgi | 2 | welsh corgi, pembroke welsh corgi
Great Dane | 1.8 |
French Bulldog | 1.8 | frenchie
Border Collie | 1.5 |
Shih Tzu | 1.3 |
Yorkshire Terrier | 1.3 | yorkie
Doberman | 1.2 | doberman pinscher, dobermann, dobie, dobey
Dalmatian | 1.1 | dalmation
Pomeranian | 1 | pom
Australian Shepherd | 0.9 | aussie
Saint Bernard | 0.8 | st bernard
Collie | 0.6 | rough collie
Maltese | 0.5 |
Greyhound | 0.5 |
Shiba Inu | 2.5 | shiba | fools-gold
Bernese Mountain Dog | 0.4 | bernese, berner
Cocker Spaniel | 0.4 |
Boston Terrier | 0.4 |
Mastiff | 0.3 |
Bloodhound | 0.3 |
Akita | 0.3 |
Newfoundland | 0.25 |
Schnauzer | 0.25 | miniature schnauzer, mini schnauzer
Jack Russell Terrier | 0.25 | jack russell
Samoyed | 0.2 |
Basset Hound | 0.2 | basset
Weimaraner | 0.15 |
Whippet | 0.15 |
Bichon Frise | 0.15 | bichon
Cavalier King Charles Spaniel | 0.15 | cavalier, king charles spaniel
Chow Chow | 0.12 | chow
Shar Pei | 0.1 |
Great Pyrenees | 0.1 |
Alaskan Malamute | 0.1 | malamute
Cane Corso | 0.1 |
Vizsla | 0.08 |
Bull Terrier | 0.08 |
Basenji | 0.06 |
Afghan Hound | 0.06 |
Borzoi | 0.05 |
Papillon | 0.05 |
Irish Wolfhound | 0.05 |
Havanese | 0.05 |
Irish Setter | 0.05 |
Rhodesian Ridgeback | 0.04 |
Pekingese | 0.04 |
West Highland Terrier | 0.04 | westie, west highland white terrier
Springer Spaniel | 0.04 | english springer spaniel
Pointer | 0.04 |
Lhasa Apso | 0.03 |
Scottish Terrier | 0.03 | scottie
Airedale Terrier | 0.03 | airedale
Saluki | 0.02 |
Xoloitzcuintli | 1.5 | xolo, mexican hairless | fools-gold
Komondor | 1.5 | | fools-gold
Puli | 0.01 |
Belgian Malinois | 0.15 | malinois
Staffordshire Bull Terrier | 0.1 | staffy, staffie, staffordshire terrier
Australian Cattle Dog | 0.08 | blue heeler, heeler, red heeler
Shetland Sheepdog | 0.08 | sheltie
Old English Sheepdog | 0.06 | sheepdog
Bullmastiff | 0.05 | bull mastiff
Italian Greyhound | 0.03 | iggy
Coonhound | 0.03 | redbone coonhound, bluetick coonhound
Brittany | 0.02 | brittany spaniel
Chinese Crested | 0.02 |
Dogue de Bordeaux | 0.02 | french mastiff
Keeshond | 0.01 |
Leonberger | 0.01 |
Pharaoh Hound | 0.01 |
Norwegian Elkhound | 0.01 | elkhound
`,
      },
      {
        prompt: "Name an Olympic sport",
        hint: "Summer or Winter Games, past or present.",
        answers: `
Swimming | 15 | | obvious
Gymnastics | 12 | | obvious
Track and Field | 10 | athletics, track, running, sprinting, sprint, marathon, hurdles, high jump, long jump, triple jump, pole vault, javelin, shot put, discus, hammer throw, decathlon, heptathlon, relay | obvious
Basketball | 7 |
Soccer | 6 | football
Diving | 3 |
Boxing | 3 |
Tennis | 3 |
Volleyball | 3 |
Figure Skating | 3 | skating, ice skating, ice dancing, ice dance
Ice Hockey | 2.5 | hockey
Skiing | 2.5 | alpine skiing, downhill, downhill skiing, slalom, giant slalom, super g
Snowboarding | 2 |
Wrestling | 2 |
Fencing | 1.6 |
Cycling | 1.6 |
Rowing | 1.4 |
Archery | 1.4 |
Weightlifting | 1.2 |
Judo | 1 |
Beach Volleyball | 1 |
Bobsled | 1 | bobsleigh, bobsledding
Curling | 4 | | fools-gold
Table Tennis | 0.9 | ping pong
Golf | 0.8 |
Baseball | 0.8 |
Surfing | 0.7 |
Skateboarding | 0.7 |
Water Polo | 0.6 |
Badminton | 0.6 |
Field Hockey | 0.5 |
Equestrian | 0.5 | horse riding, dressage, show jumping
Taekwondo | 0.5 |
Sailing | 0.5 |
Canoeing | 0.4 | kayaking, canoe, kayak
Rugby | 0.4 | rugby sevens
Handball | 0.4 |
Triathlon | 0.4 |
Speed Skating | 0.4 |
Luge | 0.4 |
Shooting | 0.3 |
Sport Climbing | 0.3 | climbing, rock climbing
Ski Jumping | 0.3 |
Biathlon | 0.25 |
Breaking | 1.5 | breakdancing, breakdance, break dancing | fools-gold
Skeleton | 1.5 | | fools-gold
Softball | 0.2 |
Artistic Swimming | 0.2 | synchronized swimming, synchronised swimming, synchro, sync swimming
Karate | 0.15 |
BMX | 0.15 | bmx racing
Cross-Country Skiing | 0.15 |
Trampoline | 0.1 |
Modern Pentathlon | 0.1 | pentathlon
Short Track | 0.1 | short track speed skating
Freestyle Skiing | 0.1 | moguls
Mountain Biking | 0.1 | mtb, mountain bike
Rhythmic Gymnastics | 0.1 |
Nordic Combined | 0.05 |
Lacrosse | 0.05 |
Squash | 0.05 |
Cricket | 0.05 |
Flag Football | 0.05 |
Tug of War | 0.05 | tug-of-war
Polo | 0.03 |
Croquet | 0.01 |
`,
      },
      {
        prompt: "Name a chemical element",
        hint: "All 118 are on the board. Full names only.",
        answers: `
Oxygen | 18 | | obvious
Hydrogen | 14 | | obvious
Carbon | 10 | | obvious
Gold | 8 | | obvious
Iron | 6 |
Helium | 6 |
Nitrogen | 5 |
Silver | 4 |
Sodium | 3 |
Copper | 3 |
Calcium | 2.5 |
Uranium | 2 |
Neon | 1.8 |
Lead | 1.5 |
Aluminum | 1.5 | aluminium
Chlorine | 1.2 |
Potassium | 1.2 |
Lithium | 1.2 |
Mercury | 1 |
Platinum | 1 |
Zinc | 0.9 |
Sulfur | 0.8 | sulphur
Plutonium | 0.8 |
Magnesium | 0.7 |
Titanium | 0.7 |
Silicon | 0.6 |
Phosphorus | 0.5 |
Tin | 0.5 |
Nickel | 0.4 |
Argon | 0.4 |
Fluorine | 0.4 |
Radium | 0.3 |
Iodine | 0.3 |
Cobalt | 0.3 |
Krypton | 0.3 |
Boron | 0.2 |
Arsenic | 0.2 |
Tungsten | 1.5 | wolfram | fools-gold
Beryllium | 0.15 |
Chromium | 0.15 |
Xenon | 0.15 |
Radon | 0.15 |
Cesium | 0.1 | caesium
Manganese | 0.1 |
Bromine | 0.1 |
Barium | 0.1 |
Bismuth | 0.08 |
Cadmium | 0.06 |
Strontium | 0.06 |
Palladium | 0.06 |
Einsteinium | 1 | | fools-gold
Thorium | 0.04 |
Polonium | 0.04 |
Gallium | 0.04 |
Selenium | 0.04 |
Americium | 0.03 |
Francium | 0.03 |
Germanium | 0.03 |
Vanadium | 0.03 |
Rubidium | 0.02 |
Scandium | 0.02 |
Zirconium | 0.02 |
Molybdenum | 0.02 |
Rhodium | 0.02 |
Indium | 0.02 |
Antimony | 0.02 |
Neodymium | 0.02 |
Osmium | 0.02 |
Iridium | 0.02 |
Yttrium | 0.01 |
Niobium | 0.01 |
Technetium | 0.01 |
Ruthenium | 0.01 |
Tellurium | 0.01 |
Lanthanum | 0.01 |
Cerium | 0.01 |
Europium | 0.01 |
Tantalum | 0.01 |
Thallium | 0.01 |
Astatine | 0.01 |
Neptunium | 0.01 |
Curium | 0.01 |
Californium | 0.01 |
Praseodymium | 0.005 |
Promethium | 0.005 |
Samarium | 0.005 |
Gadolinium | 0.005 |
Terbium | 0.005 |
Dysprosium | 0.005 |
Holmium | 0.005 |
Erbium | 0.005 |
Thulium | 0.005 |
Ytterbium | 0.005 |
Lutetium | 0.005 |
Hafnium | 0.005 |
Rhenium | 0.005 |
Actinium | 0.005 |
Protactinium | 0.005 |
Berkelium | 0.005 |
Fermium | 0.005 |
Mendelevium | 0.005 |
Nobelium | 0.005 |
Lawrencium | 0.005 |
Rutherfordium | 0.005 |
Dubnium | 0.005 |
Seaborgium | 0.005 |
Bohrium | 0.005 |
Hassium | 0.005 |
Meitnerium | 0.005 |
Darmstadtium | 0.005 |
Roentgenium | 0.005 |
Copernicium | 0.005 |
Nihonium | 0.005 |
Flerovium | 0.005 |
Moscovium | 0.005 |
Livermorium | 0.005 |
Tennessine | 0.005 |
Oganesson | 1 | | fools-gold
`,
      },
    ],
  },
];
