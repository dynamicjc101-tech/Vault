/**
 * THE VAULT — the prompt pool.
 *
 * Each day the game deals 3 prompts from this pool, the same for everyone, with
 * no repeats until every prompt has been played (see promptIdsForDay in
 * src/lib/game.ts). Prompts with `startsWith` are always dealt as lock 1 and at
 * most one a day, because banked answers burn their first letter.
 *
 * `id` keys the real answer stats in Supabase: never rename or reuse an id.
 * Retire a prompt by deleting it; add one with a new id.
 *
 * Every answer line is:
 *
 *   Name | rarity % | aliases | tags
 *
 * - Name     the canonical answer shown to players.
 * - rarity % the share of players who give that answer (lower = rarer = more gold).
 * - aliases  optional, comma-separated extra spellings, shorthand and common
 *            misspellings that also count. Plurals are forgiven automatically.
 * - tags     optional, comma-separated:
 *              obvious     what most people say first. Real player data can
 *                          never make it rarer than its estimate.
 *              fools-gold  sounds rare but lots of people say it. Shown as
 *                          "Fool's Gold" instead of its rarity tier.
 *
 * Blank lines and lines starting with # are ignored.
 */

export interface PromptData {
  /** Stable id. Real answer stats are keyed by it. */
  id: string;
  prompt: string;
  /** Short hint shown under the prompt. */
  hint: string;
  /** Every answer starts with this letter (dealt as lock 1, at most one a day). */
  startsWith?: string;
  answers: string;
}

export const PROMPTS: PromptData[] = [
  {
    id: "midnight-museum-1",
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
    id: "midnight-museum-2",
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
    id: "midnight-museum-3",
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
  {
    id: "high-roller-casino-1",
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
    id: "high-roller-casino-2",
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
    id: "gold-reserve-1",
    prompt: "Name a country in Africa",
    hint: "All 54 are on the board.",
    answers: `
Egypt | 13.9 | | obvious
South Africa | 8.9 | rsa | obvious
Nigeria | 7.9 | | obvious
Kenya | 6.9 | | obvious
Morocco | 4.9 |
Ethiopia | 4.5 |
Ghana | 4 |
Madagascar | 4 | | fools-gold
Algeria | 2.5 |
Libya | 2.5 |
Somalia | 2.5 |
Zimbabwe | 2.5 |
Sudan | 2 |
Uganda | 2 |
Tanzania | 2 |
Rwanda | 2 |
Democratic Republic of the Congo | 1.5 | drc, dr congo, congo kinshasa, zaire, congo
Republic of the Congo | 0.99 | congo brazzaville, congo republic, congo
Tunisia | 1.5 |
Senegal | 1.5 |
Cameroon | 1.5 |
Ivory Coast | 1.2 | cote d'ivoire, cote divoire
Angola | 1.2 |
Mozambique | 1.2 |
Zambia | 1.2 |
Namibia | 1.2 |
Botswana | 1.2 |
Mali | 0.99 |
Niger | 0.99 |
Chad | 0.99 |
Sierra Leone | 0.99 |
Liberia | 0.99 |
Eritrea | 0.59 |
South Sudan | 0.59 |
Malawi | 0.59 |
Togo | 0.49 |
Benin | 0.49 |
Burkina Faso | 0.49 |
Gambia | 0.49 | the gambia
Guinea | 0.4 |
Guinea-Bissau | 0.25 | guinea bissau
Equatorial Guinea | 0.3 |
Gabon | 0.4 |
Mauritania | 0.4 |
Mauritius | 0.4 |
Seychelles | 0.35 |
Cape Verde | 0.3 | cabo verde
Lesotho | 0.3 |
Eswatini | 0.3 | swaziland
Burundi | 0.3 |
Djibouti | 0.3 |
Central African Republic | 0.3 | car
Comoros | 0.15 |
Sao Tome and Principe | 0.099 | sao tome
`,
  },
  {
    id: "gold-reserve-2",
    prompt: "Name a vegetable",
    hint: "Kitchen rules: if it goes in a salad or a stir-fry, it counts.",
    answers: `
Carrot | 15.7 | | obvious
Broccoli | 11.8 | | obvious
Potato | 7.8 | | obvious
Lettuce | 4.9 |
Spinach | 4.4 |
Cucumber | 3.9 |
Tomato | 3.9 |
Onion | 3.9 |
Corn | 3.4 | sweetcorn, sweet corn, maize, corn on the cob
Celery | 3.4 |
Peas | 2.9 | green peas
Cauliflower | 2.9 |
Cabbage | 2.9 |
Asparagus | 2.5 |
Bell Pepper | 2.5 | pepper, capsicum, green pepper, red pepper, sweet pepper
Zucchini | 2 | courgette
Green Beans | 2 | string beans, beans, french beans
Kale | 2 |
Brussels Sprouts | 2 | brussel sprouts, sprouts
Eggplant | 1.5 | aubergine
Sweet Potato | 1.5 |
Mushroom | 1.5 |
Garlic | 1.2 |
Beetroot | 1.2 | beet, beets
Radish | 0.98 |
Squash | 0.78 | butternut squash, butternut
Pumpkin | 0.78 |
Artichoke | 0.69 |
Leek | 0.59 |
Okra | 0.49 |
Turnip | 0.49 |
Parsnip | 0.49 |
Bok Choy | 0.39 | pak choi, pak choy, bok choi
Scallion | 0.29 | green onion, spring onion
Arugula | 0.29 | rocket
Yam | 0.29 |
Jalapeno | 0.2 | chili, chilli, chili pepper, hot pepper
Swiss Chard | 0.2 | chard
Rutabaga | 0.2 | swede
Fennel | 0.2 |
Shallot | 0.15 |
Kohlrabi | 0.098 |
Jicama | 0.098 |
Watercress | 0.098 |
Edamame | 0.098 |
Collard Greens | 0.098 | collards
Snow Peas | 0.049 | mangetout, sugar snap peas, snap peas
Cassava | 0.049 | yuca, manioc
Celeriac | 0.049 |
Daikon | 0.049 |
Endive | 0.049 |
Radicchio | 0.049 |
Horseradish | 0.049 |
Taro | 0.029 |
Jerusalem Artichoke | 0.02 | sunchoke
Romanesco | 0.02 |
`,
  },
  {
    id: "gold-reserve-3",
    prompt: "Name a Greek god or goddess",
    hint: "Olympians, Titans and the rest of the family.",
    answers: `
Zeus | 23.8 | | obvious
Poseidon | 11 | | obvious
Hades | 9.1 | | obvious
Athena | 8.2 | athene | obvious
Aphrodite | 6.4 |
Apollo | 5.5 |
Ares | 4.6 |
Hermes | 4.1 |
Artemis | 3.2 |
Hera | 3.2 |
Dionysus | 2.3 | dionysos
Hephaestus | 1.8 | hephaistos
Heracles | 1.4 | hercules | fools-gold
Demeter | 1.4 |
Nike | 1.4 |
Eros | 1.1 |
Persephone | 1.1 |
Kronos | 1.1 | cronus, cronos
Gaia | 0.91 | gaea
Hestia | 0.73 |
Prometheus | 0.73 |
Atlas | 0.73 |
Pan | 0.55 |
Uranus | 0.46 | ouranos
Helios | 0.46 |
Nyx | 0.37 |
Hecate | 0.37 | hekate
Nemesis | 0.37 |
Selene | 0.27 |
Eos | 0.27 |
Hypnos | 0.27 |
Thanatos | 0.27 |
Morpheus | 0.27 |
Rhea | 0.27 |
Chronos | 0.18 |
Iris | 0.18 |
Tyche | 0.14 |
Hebe | 0.14 |
Asclepius | 0.14 | asklepios
Oceanus | 0.14 |
Hyperion | 0.14 |
Eris | 0.14 |
Themis | 0.091 |
Mnemosyne | 0.091 |
Chaos | 0.091 |
Triton | 0.091 |
Tethys | 0.073 |
Erebus | 0.073 |
Metis | 0.046 |
Epimetheus | 0.046 |
Tartarus | 0.046 |
Aeolus | 0.046 |
Boreas | 0.046 |
Zephyrus | 0.046 |
Phobos | 0.046 |
Pontus | 0.027 |
Nereus | 0.027 |
Deimos | 0.027 |
Harmonia | 0.018 |
`,
  },
  {
    id: "forgers-loft-1",
    prompt: "Name a famous painter",
    hint: "Any era, any style. Last names work.",
    answers: `
Da Vinci | 18.2 | leonardo, leonardo da vinci, davinci | obvious
Van Gogh | 16.2 | vincent van gogh, vincent, vangogh | obvious
Picasso | 15.2 | pablo picasso | obvious
Michelangelo | 6.1 | michelangelo buonarroti
Monet | 6.1 | claude monet
Dali | 4 | salvador dali
Rembrandt | 3.5 | rembrandt van rijn
Bob Ross | 3 |
Kahlo | 3 | frida kahlo, frida
Warhol | 3 | andy warhol
Raphael | 1.5 |
Vermeer | 1.2 | johannes vermeer
Munch | 1.2 | edvard munch
Pollock | 1.2 | jackson pollock
O'Keeffe | 1 | georgia o'keeffe, okeefe, georgia okeefe
Klimt | 1 | gustav klimt
Matisse | 1 | henri matisse
Renoir | 1 | pierre auguste renoir, auguste renoir
Banksy | 1 |
Degas | 0.81 | edgar degas
Cezanne | 0.61 | paul cezanne
Manet | 0.51 | edouard manet
Botticelli | 0.51 | sandro botticelli
Caravaggio | 0.51 |
Magritte | 0.51 | rene magritte
Kandinsky | 0.51 | wassily kandinsky
Basquiat | 0.51 | jean michel basquiat
Gauguin | 0.4 | paul gauguin
Goya | 0.4 | francisco goya
Lichtenstein | 0.4 | roy lichtenstein
Rockwell | 0.4 | norman rockwell
Haring | 0.3 | keith haring
Hopper | 0.3 | edward hopper
Rothko | 0.3 | mark rothko
Mondrian | 0.3 | piet mondrian
Turner | 0.3 | jmw turner, william turner, j m w turner
Wood | 0.2 | grant wood
Miro | 0.2 | joan miro
Chagall | 0.2 | marc chagall
Bosch | 0.2 | hieronymus bosch
Seurat | 0.2 | georges seurat
Constable | 0.15 | john constable
Durer | 0.15 | albrecht durer
Titian | 0.15 |
Velazquez | 0.15 | diego velazquez
El Greco | 0.15 |
Toulouse-Lautrec | 0.15 | henri de toulouse lautrec, lautrec
Klee | 0.15 | paul klee
Rivera | 0.15 | diego rivera
Hockney | 0.15 | david hockney
Hokusai | 0.15 | katsushika hokusai
Van Eyck | 0.1 | jan van eyck
Bruegel | 0.1 | brueghel, pieter bruegel
Schiele | 0.1 | egon schiele
Kusama | 0.1 | yayoi kusama
Kinkade | 0.1 | thomas kinkade
Rubens | 0.1 | peter paul rubens
Cassatt | 0.081 | mary cassatt
Bacon | 0.081 | francis bacon
Whistler | 0.081 | james mcneill whistler
Freud | 0.051 | lucian freud
Richter | 0.051 | gerhard richter
Giotto | 0.051 |
De Kooning | 0.051 | willem de kooning
Delacroix | 0.051 | eugene delacroix
Pissarro | 0.051 | camille pissarro
Friedrich | 0.051 | caspar david friedrich
Gentileschi | 0.051 | artemisia gentileschi, artemisia
`,
  },
  {
    id: "forgers-loft-2",
    prompt: "Name a color",
    hint: "Any shade with a name of its own.",
    answers: `
Blue | 18.9 | | obvious
Red | 15.1 | | obvious
Green | 9.5 | | obvious
Purple | 7.6 | | obvious
Yellow | 6.6 |
Orange | 5.7 |
Pink | 4.7 |
Black | 3.8 |
White | 3.3 |
Brown | 2.4 |
Gray | 1.9 | grey
Teal | 1.1 |
Turquoise | 0.95 |
Magenta | 0.95 |
Cyan | 0.76 |
Maroon | 0.76 |
Indigo | 0.76 |
Violet | 0.76 |
Gold | 0.76 | golden
Silver | 0.66 |
Beige | 0.57 |
Lavender | 0.57 |
Navy | 0.57 | navy blue
Crimson | 0.47 |
Lime | 0.47 | lime green
Burgundy | 0.38 |
Aqua | 0.38 |
Coral | 0.38 |
Tan | 0.38 |
Chartreuse | 1.9 | | fools-gold
Mint | 0.28 | mint green
Olive | 0.28 | olive green
Peach | 0.28 |
Salmon | 0.28 |
Lilac | 0.24 |
Mauve | 0.24 |
Fuchsia | 0.24 | fuschia
Scarlet | 0.24 |
Ivory | 0.19 |
Khaki | 0.19 |
Cream | 0.19 |
Periwinkle | 0.19 |
Puce | 1.9 | | fools-gold
Charcoal | 0.14 |
Amber | 0.14 |
Cerulean | 0.14 |
Azure | 0.14 |
Emerald | 0.14 | emerald green
Sky Blue | 0.095 | light blue, baby blue
Ruby | 0.095 |
Jade | 0.095 |
Rust | 0.095 |
Rose | 0.095 |
Vermilion | 0.095 | vermillion
Sapphire | 0.076 |
Taupe | 0.076 |
Cobalt | 0.076 | cobalt blue
Plum | 0.076 |
Mustard | 0.076 |
Bronze | 0.076 |
Copper | 0.076 |
Ochre | 0.047 | ocher
Sepia | 0.047 |
Mahogany | 0.047 |
Ultramarine | 0.047 |
Tangerine | 0.047 |
Hot Pink | 0.047 |
Sienna | 0.028 | burnt sienna
Umber | 0.028 | burnt umber
Champagne | 0.028 |
Eggshell | 0.028 |
Auburn | 0.028 |
Slate | 0.028 |
Apricot | 0.028 |
Cerise | 0.019 |
Carmine | 0.019 |
Gunmetal | 0.019 |
`,
  },
  {
    id: "forgers-loft-3",
    prompt: "Name a dinosaur",
    hint: "Flying and swimming reptiles of the age count too.",
    answers: `
Tyrannosaurus Rex | 25.4 | t rex, trex, tyrannosaurus | obvious
Triceratops | 14.8 | | obvious
Velociraptor | 10.6 | raptor | obvious
Stegosaurus | 9.5 | | obvious
Brachiosaurus | 6.4 |
Brontosaurus | 5.3 |
Pterodactyl | 4.2 | pterodactylus
Spinosaurus | 3.7 |
Ankylosaurus | 3.2 |
Diplodocus | 2.6 |
Allosaurus | 1.6 |
Pteranodon | 1.6 |
Apatosaurus | 1.3 |
Parasaurolophus | 1.3 |
Iguanodon | 0.85 |
Dilophosaurus | 0.85 |
Pachycephalosaurus | 0.64 |
Giganotosaurus | 0.64 |
Mosasaurus | 0.64 | mosasaur
Plesiosaurus | 0.42 | plesiosaur
Carnotaurus | 0.42 |
Gallimimus | 0.42 |
Compsognathus | 0.32 |
Archaeopteryx | 0.32 |
Argentinosaurus | 0.32 |
Deinonychus | 0.26 |
Utahraptor | 0.21 |
Therizinosaurus | 0.21 |
Baryonyx | 0.21 |
Oviraptor | 0.21 |
Protoceratops | 0.16 |
Styracosaurus | 0.16 |
Quetzalcoatlus | 0.16 |
Microraptor | 0.085 |
Maiasaura | 0.085 |
Edmontosaurus | 0.085 |
Albertosaurus | 0.085 |
Megalosaurus | 0.085 |
Ichthyosaurus | 0.085 | ichthyosaur
Corythosaurus | 0.053 |
Coelophysis | 0.053 |
Ceratosaurus | 0.053 |
Troodon | 0.053 |
Elasmosaurus | 0.053 |
Liopleurodon | 0.053 |
Mamenchisaurus | 0.032 |
Suchomimus | 0.032 |
Kentrosaurus | 0.032 |
Amargasaurus | 0.032 |
Herrerasaurus | 0.032 |
Eoraptor | 0.032 |
`,
  },
  {
    id: "midnight-express-2",
    prompt: "Name a pizza topping",
    hint: "Anything you'd put on a pie.",
    answers: `
Pepperoni | 33.4 | peperoni | obvious
Mushrooms | 10 | mushroom | obvious
Cheese | 6.7 | extra cheese
Sausage | 6.7 | italian sausage
Pineapple | 6.7 |
Olives | 4.5 | olive, black olives, green olives
Onions | 3.9 | onion, red onion
Ham | 3.3 |
Bacon | 3.3 |
Green Peppers | 3.3 | peppers, bell peppers, pepper, green pepper
Chicken | 2.2 | bbq chicken, buffalo chicken
Anchovies | 2.2 | anchovy | fools-gold
Jalapenos | 1.7 | jalapeno
Spinach | 1.1 |
Tomatoes | 1.1 | tomato
Basil | 1.1 |
Mozzarella | 1.1 | fresh mozzarella
Ground Beef | 0.89 | beef, hamburger, mince
Garlic | 0.78 |
Meatballs | 0.56 | meatball
Feta | 0.45 |
Salami | 0.45 |
Artichokes | 0.33 | artichoke
Prosciutto | 0.33 |
Parmesan | 0.33 |
Canadian Bacon | 0.33 |
Arugula | 0.22 | rocket
Shrimp | 0.22 | prawns
Ricotta | 0.22 |
Banana Peppers | 0.22 |
Pesto | 0.22 |
Sun-Dried Tomatoes | 0.17 | sundried tomatoes, sun dried tomatoes
Egg | 0.17 | eggs
Corn | 0.17 | sweetcorn
Goat Cheese | 0.17 |
Hot Honey | 0.17 | honey
Chorizo | 0.17 |
Gorgonzola | 0.11 |
Eggplant | 0.11 | aubergine
Broccoli | 0.11 |
BBQ Sauce | 0.11 | bbq
Truffle | 0.089 |
Zucchini | 0.089 |
Tuna | 0.089 |
Potato | 0.056 |
Capers | 0.056 |
Pickles | 0.056 | pickle
Clams | 0.033 |
Fig | 0.033 |
Pear | 0.022 |
Kimchi | 0.022 |
Squid | 0.022 | calamari
Mussels | 0.022 |
`,
  },
  {
    id: "midnight-express-3",
    prompt: "Name a bone in the human body",
    hint: "Scientific or everyday names.",
    answers: `
Femur | 20.2 | thigh bone, thighbone | obvious
Skull | 11.2 | cranium | obvious
Ribs | 10.1 | rib, rib cage, ribcage | obvious
Tibia | 6.7 | shinbone, shin bone
Humerus | 5.6 | funny bone
Spine | 4.5 | spinal column, backbone, vertebral column
Vertebrae | 3.4 | vertebra
Fibula | 3.4 |
Radius | 3.4 |
Ulna | 3.4 |
Pelvis | 3.4 | hip bone, hipbone, hip
Clavicle | 3.4 | collarbone, collar bone
Patella | 2.2 | kneecap, knee cap
Sternum | 2.2 | breastbone, breast bone
Scapula | 2.2 | shoulder blade, shoulderblade
Mandible | 2.2 | jaw, jawbone, jaw bone
Coccyx | 1.7 | tailbone, tail bone
Stapes | 1.7 | stirrup | fools-gold
Phalanges | 1.1 | phalanx, finger bones, toe bones
Metacarpals | 0.67 | metacarpal
Metatarsals | 0.67 | metatarsal
Sacrum | 0.56 |
Hyoid | 0.56 |
Maxilla | 0.56 |
Carpals | 0.45 | carpal
Tarsals | 0.45 | tarsal
Incus | 0.45 | anvil
Malleus | 0.45 | hammer
Calcaneus | 0.45 | heel bone
Talus | 0.34 | ankle bone
Ilium | 0.22 |
Occipital | 0.17 |
Parietal | 0.17 |
Temporal | 0.17 |
Frontal | 0.17 |
Zygomatic | 0.17 | cheekbone, cheek bone
Ischium | 0.11 |
Pubis | 0.11 |
Nasal | 0.11 |
Atlas | 0.11 |
Sphenoid | 0.09 |
Axis | 0.09 |
Scaphoid | 0.09 |
Ethmoid | 0.056 |
Lacrimal | 0.056 |
Vomer | 0.034 |
Palatine | 0.034 |
Lunate | 0.034 |
Cuboid | 0.034 |
Navicular | 0.034 |
Cuneiform | 0.034 |
Hamate | 0.022 |
Pisiform | 0.022 |
Trapezium | 0.022 |
Sesamoid | 0.022 |
`,
  },
  {
    id: "crown-jewels-1",
    prompt: "Name a gemstone",
    hint: "Precious, semi-precious or just pretty.",
    answers: `
Diamond | 24.6 | | obvious
Ruby | 16.4 | | obvious
Emerald | 13.3 | | obvious
Sapphire | 11.3 | | obvious
Amethyst | 6.2 |
Topaz | 4.1 |
Opal | 3.6 |
Pearl | 3.1 |
Jade | 2.6 |
Garnet | 2.1 |
Aquamarine | 1.5 |
Onyx | 1.2 |
Quartz | 1.2 | rose quartz
Turquoise | 1 |
Peridot | 0.82 |
Citrine | 0.62 |
Tanzanite | 0.51 |
Moonstone | 0.51 |
Lapis Lazuli | 0.41 | lapis
Tourmaline | 0.41 |
Jasper | 0.31 |
Obsidian | 0.31 |
Amber | 0.31 |
Malachite | 0.21 |
Agate | 0.21 |
Alexandrite | 0.15 |
Tiger's Eye | 0.15 | tigers eye, tiger eye
Painite | 2.1 | | fools-gold
Morganite | 0.1 |
Spinel | 0.1 |
Zircon | 0.1 |
Beryl | 0.1 |
Bloodstone | 0.051 |
Carnelian | 0.051 |
Coral | 0.051 |
Kunzite | 0.031 |
Iolite | 0.031 |
Labradorite | 0.031 |
Chrysoberyl | 0.021 |
Sunstone | 0.021 |
Hematite | 0.021 |
Fluorite | 0.021 |
Jet | 0.021 |
Taaffeite | 0.021 |
Benitoite | 0.01 |
`,
  },
  {
    id: "harbor-heist-1",
    prompt: "Name a sea creature",
    hint: "Anything that swims or crawls under the waves.",
    answers: `
Shark | 15.3 | great white, great white shark | obvious
Dolphin | 11 | | obvious
Whale | 9.9 | blue whale, humpback, humpback whale, sperm whale | obvious
Octopus | 8.8 | | obvious
Jellyfish | 5.5 | jelly
Starfish | 4.4 | sea star
Crab | 4.4 |
Seahorse | 3.3 | sea horse
Lobster | 3.3 |
Sea Turtle | 3.3 | turtle
Squid | 2.7 | giant squid
Clownfish | 2.2 | clown fish
Stingray | 2.2 | sting ray, ray
Orca | 2.2 | killer whale
Seal | 2.2 |
Shrimp | 1.3 | prawn
Sea Lion | 1.1 | sealion
Eel | 1.1 | moray, moray eel
Walrus | 1.1 |
Narwhal | 2.2 | | fools-gold
Sea Urchin | 0.88 | urchin
Pufferfish | 0.88 | puffer fish, blowfish, puffer
Coral | 0.66 |
Clam | 0.66 |
Oyster | 0.66 |
Manta Ray | 0.66 | manta
Tuna | 0.66 |
Manatee | 0.66 |
Swordfish | 0.55 |
Anglerfish | 0.55 | angler fish
Sea Anemone | 0.44 | anemone
Sea Otter | 0.44 | otter
Barracuda | 0.33 |
Hammerhead | 0.33 | hammerhead shark
Sea Cucumber | 0.33 |
Cuttlefish | 0.33 |
Beluga | 0.33 | beluga whale
Mussel | 0.22 |
Scallop | 0.22 |
Sponge | 0.22 | sea sponge
Krill | 0.22 |
Plankton | 0.22 |
Salmon | 0.22 |
Barnacle | 0.16 |
Nautilus | 0.16 |
Marlin | 0.16 |
Lionfish | 0.16 |
Hermit Crab | 0.16 |
Blobfish | 0.16 |
Sunfish | 0.11 | mola, mola mola
Mantis Shrimp | 0.11 |
Sardine | 0.11 |
Cod | 0.11 |
Nudibranch | 0.088 | sea slug
Flounder | 0.088 |
Dugong | 0.055 |
Halibut | 0.055 |
Grouper | 0.055 |
Sea Snake | 0.055 |
Horseshoe Crab | 0.055 |
Parrotfish | 0.055 |
Coelacanth | 0.033 |
Viperfish | 0.033 |
Leafy Sea Dragon | 0.033 | sea dragon
Remora | 0.022 |
`,
  },
  {
    id: "harbor-heist-2",
    prompt: "Name a type of boat",
    hint: "Anything that floats with a job to do.",
    answers: `
Canoe | 12.3 | | obvious
Kayak | 9.8 | | obvious
Sailboat | 9.8 | sail boat | obvious
Yacht | 8.6 |
Speedboat | 6.1 | speed boat, motorboat, motor boat
Ship | 4.9 |
Submarine | 4.9 | sub
Rowboat | 4.9 | row boat
Ferry | 4.3 |
Cruise Ship | 3.7 | cruise liner
Raft | 3.7 |
Tugboat | 3.1 | tug
Pontoon | 1.8 | pontoon boat
Fishing Boat | 1.8 |
Gondola | 1.8 |
Jet Ski | 1.8 | jetski, personal watercraft
Catamaran | 1.5 |
Paddle Boat | 1.2 | pedal boat, paddleboat
Aircraft Carrier | 1.2 | carrier
Battleship | 1.2 |
Barge | 0.98 |
Dinghy | 0.98 |
Lifeboat | 0.74 |
Houseboat | 0.74 |
Pirate Ship | 0.74 |
Steamboat | 0.61 | steamship, paddle steamer
Galleon | 0.61 |
Schooner | 0.61 |
Destroyer | 0.49 |
Frigate | 0.49 |
Tanker | 0.49 | oil tanker
Container Ship | 0.49 | cargo ship, freighter
Hovercraft | 0.49 |
Longship | 0.37 | viking ship, viking longship
Trawler | 0.37 |
Airboat | 0.25 |
Junk | 0.18 |
Ocean Liner | 0.18 | liner
Punt | 0.12 |
Narrowboat | 0.12 | canal boat
Clipper | 0.12 |
Paddleboard | 0.12 | paddle board, sup
Sloop | 0.098 |
Cutter | 0.098 |
Icebreaker | 0.098 |
Ark | 0.098 | noahs ark
Sampan | 0.061 |
Trireme | 0.061 |
Ketch | 0.061 |
Hydrofoil | 0.061 |
Dragon Boat | 0.061 |
Banana Boat | 0.061 |
Dhow | 0.037 |
Coracle | 0.037 |
Outrigger | 0.037 |
Trimaran | 0.037 |
Whaler | 0.037 |
`,
  },
  {
    id: "penthouse-1",
    prompt: "Name a car brand",
    hint: "Makers, not models.",
    answers: `
Toyota | 13.8 | | obvious
Ford | 11.8 | | obvious
Honda | 7.9 | | obvious
BMW | 6.9 |
Chevrolet | 5.9 | chevy
Tesla | 5.9 |
Mercedes-Benz | 4.9 | mercedes, benz
Ferrari | 3.9 |
Lamborghini | 2.9 | lambo
Audi | 2.9 |
Nissan | 2.9 |
Porsche | 2.5 |
Volkswagen | 2.5 | vw
Hyundai | 2 |
Kia | 1.8 |
Jeep | 1.5 |
Dodge | 1.5 |
Subaru | 1.5 |
Mazda | 1.2 |
Lexus | 0.98 |
Volvo | 0.98 |
Bugatti | 2 | | fools-gold
Jaguar | 0.79 |
Cadillac | 0.79 |
Rolls-Royce | 0.79 | rolls royce, rolls
Bentley | 0.59 |
Maserati | 0.59 |
GMC | 0.49 |
Aston Martin | 0.49 |
Land Rover | 0.49 | range rover
Mitsubishi | 0.49 |
Buick | 0.49 |
Chrysler | 0.49 |
McLaren | 0.49 |
Lincoln | 0.39 |
Fiat | 0.39 |
Mini | 0.39 |
Ram | 0.29 |
Acura | 0.29 |
Infiniti | 0.29 |
Pontiac | 0.29 |
Alfa Romeo | 0.2 | alfa
Peugeot | 0.2 |
Renault | 0.2 |
Hummer | 0.2 |
Suzuki | 0.2 |
Pagani | 0.15 |
Koenigsegg | 0.15 |
Lotus | 0.15 |
Rivian | 0.15 |
Citroen | 0.098 |
Skoda | 0.098 |
Genesis | 0.098 |
DeLorean | 0.098 |
Saturn | 0.079 |
Oldsmobile | 0.079 |
BYD | 0.079 |
Lucid | 0.049 |
Polestar | 0.049 |
Plymouth | 0.049 |
Isuzu | 0.049 |
Seat | 0.049 |
Opel | 0.049 |
Saab | 0.049 |
Smart | 0.049 |
Shelby | 0.049 |
Dacia | 0.029 |
Vauxhall | 0.029 |
Studebaker | 0.02 |
`,
  },
  {
    id: "penthouse-2",
    prompt: "Name a cheese",
    hint: "From any country.",
    answers: `
Cheddar | 23.5 | | obvious
Mozzarella | 13.9 | | obvious
Swiss | 7.5 | emmental, emmentaler
Parmesan | 7.5 | parmigiano, parmigiano reggiano, parm
Brie | 5.3 |
American | 4.3 |
Gouda | 4.3 |
Provolone | 3.2 |
Feta | 3.2 |
Pepper Jack | 2.1 | pepperjack
Blue Cheese | 2.1 | blue, bleu
Monterey Jack | 1.6 | jack, monterey
Ricotta | 1.6 |
Cream Cheese | 1.6 |
Colby | 1.3 | colby jack
Cottage Cheese | 1.3 |
Gorgonzola | 1.1 |
Goat Cheese | 1.1 | chevre
Camembert | 1.1 |
Havarti | 0.64 |
Muenster | 0.64 | munster
Roquefort | 0.53 |
Gruyere | 0.53 |
Stilton | 0.43 |
Mascarpone | 0.43 |
Manchego | 0.43 |
Halloumi | 0.43 |
Asiago | 0.43 |
Burrata | 0.43 |
Pecorino | 0.32 | pecorino romano, romano
Paneer | 0.32 |
Velveeta | 0.32 |
String Cheese | 0.32 |
Edam | 0.32 |
Queso Fresco | 0.21 | queso
Limburger | 0.21 |
Fontina | 0.21 |
Jarlsberg | 0.11 |
Wensleydale | 0.11 |
Raclette | 0.11 |
Cotija | 0.11 |
Casu Marzu | 2.1 | | fools-gold
Pule | 2.1 | | fools-gold
Red Leicester | 0.053 |
Double Gloucester | 0.053 |
Comte | 0.053 |
Taleggio | 0.053 |
Boursin | 0.053 |
Oaxaca | 0.053 |
Neufchatel | 0.032 |
Port Salut | 0.021 |
Reblochon | 0.021 |
Brunost | 0.021 | gjetost
Labneh | 0.021 |
Mimolette | 0.021 |
Epoisses | 0.021 |
Bocconcini | 0.021 |
`,
  },
  {
    id: "penthouse-3",
    prompt: "Name a language",
    hint: "Spoken today or in history.",
    answers: `
English | 16 | | obvious
Spanish | 14 | | obvious
French | 12 | | obvious
German | 7 | | obvious
Chinese | 7 | mandarin, mandarin chinese
Japanese | 5 |
Italian | 5 |
Russian | 4 |
Portuguese | 3 |
Arabic | 3 |
Latin | 2.5 |
Korean | 2 |
Hindi | 2 |
Greek | 1.5 |
Dutch | 1 |
Swedish | 0.8 |
Hebrew | 0.8 |
Esperanto | 2 | | fools-gold
Polish | 0.6 |
Turkish | 0.6 |
Swahili | 0.6 | kiswahili
Vietnamese | 0.5 |
Cantonese | 0.5 |
Norwegian | 0.4 |
Danish | 0.4 |
Finnish | 0.4 |
Tagalog | 0.4 | filipino
Thai | 0.4 |
Urdu | 0.4 |
Persian | 0.4 | farsi
Sign Language | 0.4 | asl, american sign language
Irish | 0.3 | gaelic, irish gaelic
Welsh | 0.3 |
Bengali | 0.3 | bangla
Punjabi | 0.3 |
Ukrainian | 0.3 |
Indonesian | 0.2 | bahasa, bahasa indonesia
Hungarian | 0.2 |
Czech | 0.2 |
Sanskrit | 0.2 |
Tamil | 0.2 |
Romanian | 0.15 |
Navajo | 0.15 |
Hawaiian | 0.15 |
Yiddish | 0.15 |
Icelandic | 0.1 |
Catalan | 0.1 |
Zulu | 0.1 |
Afrikaans | 0.1 |
Basque | 0.08 |
Telugu | 0.08 |
Gujarati | 0.08 |
Malay | 0.08 |
Cherokee | 0.08 |
Maori | 0.08 |
Haitian Creole | 0.08 | creole
Serbian | 0.08 |
Croatian | 0.08 |
Marathi | 0.05 |
Xhosa | 0.05 |
Amharic | 0.05 |
Yoruba | 0.05 |
Armenian | 0.05 |
Aramaic | 0.05 |
Scottish Gaelic | 0.05 | scots gaelic
Igbo | 0.03 |
Hausa | 0.03 |
Somali | 0.03 |
Pashto | 0.03 |
Kurdish | 0.03 |
Georgian | 0.03 |
Mongolian | 0.03 |
Tibetan | 0.03 |
Nepali | 0.03 |
Quechua | 0.03 |
Old English | 0.03 |
Bulgarian | 0.03 |
Burmese | 0.02 |
Khmer | 0.02 |
Lao | 0.02 |
Sinhala | 0.02 |
Guarani | 0.02 |
Slovak | 0.02 |
Slovenian | 0.02 |
Lithuanian | 0.02 |
Latvian | 0.02 |
Estonian | 0.02 |
Albanian | 0.02 |
Maltese | 0.02 |
Luxembourgish | 0.01 |
Javanese | 0.01 |
Cebuano | 0.01 |
`,
  },
  {
    id: "bullion-truck-2",
    prompt: "Name a herb or spice",
    hint: "From the rack or the garden. Salt doesn't count.",
    answers: `
Basil | 10.4 | | obvious
Oregano | 8.3 | | obvious
Cinnamon | 8.3 | | obvious
Pepper | 7.3 | black pepper, peppercorn
Paprika | 5.2 | smoked paprika
Rosemary | 5.2 |
Thyme | 5.2 |
Cumin | 4.2 |
Parsley | 4.2 |
Garlic | 3.7 | garlic powder
Ginger | 3.1 |
Nutmeg | 3.1 |
Turmeric | 3.1 |
Mint | 2.6 | peppermint, spearmint
Cilantro | 2.6 | coriander leaves
Dill | 2.1 |
Sage | 2.1 |
Chili Powder | 2.1 | chili, chilli, chilli powder, chili flakes, red pepper flakes
Cayenne | 2.1 | cayenne pepper
Saffron | 1.6 | | fools-gold
Cloves | 1.6 | clove
Bay Leaf | 1.3 | bay leaves, bay
Coriander | 1 | coriander seed
Cardamom | 1 | cardamon
Chives | 1 | chive
Allspice | 0.83 |
Vanilla | 0.83 |
Tarragon | 0.63 |
Curry Powder | 0.63 | curry
Fennel | 0.52 | fennel seed
Star Anise | 0.42 | anise
Garam Masala | 0.42 |
Marjoram | 0.42 |
Mustard Seed | 0.31 | mustard
Onion Powder | 0.31 |
Lemongrass | 0.31 |
Sumac | 0.21 |
Fenugreek | 0.16 |
Caraway | 0.16 |
Lavender | 0.16 |
Za'atar | 0.1 | zaatar
Mace | 0.1 |
Wasabi | 0.1 |
Sesame | 0.1 | sesame seed
Juniper | 0.083 | juniper berries
Poppy Seed | 0.083 |
Five Spice | 0.083 | chinese five spice
Chervil | 0.052 |
Savory | 0.052 |
Sichuan Pepper | 0.052 | szechuan pepper
Horseradish | 0.052 |
Lovage | 0.031 |
Asafoetida | 0.031 | hing
Celery Seed | 0.031 |
Lemon Balm | 0.031 |
Annatto | 0.031 |
Galangal | 0.031 |
Epazote | 0.021 |
Nigella | 0.021 |
`,
  },
  {
    id: "bullion-truck-3",
    prompt: "Name a shape",
    hint: "Flat or solid.",
    answers: `
Circle | 17.9 | | obvious
Square | 15.9 | | obvious
Triangle | 14.9 | | obvious
Rectangle | 8.9 | | obvious
Star | 5 |
Heart | 4 |
Hexagon | 4 |
Pentagon | 3.5 |
Octagon | 3 |
Oval | 3 |
Diamond | 2.5 |
Cube | 2 |
Sphere | 2 |
Rhombus | 1.5 |
Trapezoid | 1.5 | trapezium
Pyramid | 1.2 |
Cylinder | 1.2 |
Cone | 0.99 |
Parallelogram | 0.99 |
Crescent | 0.5 |
Dodecahedron | 2 | | fools-gold
Kite | 0.4 |
Heptagon | 0.4 | septagon
Ellipse | 0.4 |
Prism | 0.4 |
Nonagon | 0.3 |
Decagon | 0.3 |
Semicircle | 0.3 | half circle
Arrow | 0.2 |
Cross | 0.2 |
Tetrahedron | 0.2 |
Icosahedron | 0.15 |
Octahedron | 0.099 |
Torus | 0.099 | donut
Quadrilateral | 0.099 |
Spiral | 0.099 |
Dodecagon | 0.05 |
Cuboid | 0.05 |
Hemisphere | 0.05 |
Chevron | 0.03 |
Hendecagon | 0.02 | undecagon
Annulus | 0.02 |
Trefoil | 0.02 |
Lozenge | 0.02 |
`,
  },
  {
    id: "observatory-2",
    prompt: "Name an organ of the human body",
    hint: "Inside or out. Skin counts.",
    answers: `
Heart | 23.2 | | obvious
Brain | 17.4 | | obvious
Lungs | 11.6 | lung | obvious
Liver | 8.7 | | obvious
Kidneys | 6.8 | kidney
Stomach | 5.8 |
Skin | 3.4 |
Intestines | 2.9 | intestine, small intestine, large intestine, gut, bowel, bowels
Pancreas | 2.9 |
Spleen | 2.4 |
Bladder | 1.9 | urinary bladder
Gallbladder | 1.5 | gall bladder
Appendix | 1.5 |
Eyes | 1.5 | eye
Colon | 0.77 |
Esophagus | 0.77 | oesophagus
Thyroid | 0.77 |
Uterus | 0.48 | womb
Tongue | 0.39 |
Ovaries | 0.29 | ovary
Prostate | 0.29 |
Tonsils | 0.29 | tonsil
Ears | 0.29 | ear
Adrenal Glands | 0.19 | adrenal gland, adrenals
Pituitary Gland | 0.19 | pituitary
Nose | 0.19 |
Larynx | 0.19 | voice box
Trachea | 0.19 | windpipe
Thymus | 0.15 |
Diaphragm | 0.15 |
Spinal Cord | 0.15 |
Rectum | 0.097 |
Duodenum | 0.097 |
Testes | 0.097 | testicles, testis
Pharynx | 0.077 |
Pineal Gland | 0.077 | pineal
Hypothalamus | 0.077 |
Lymph Nodes | 0.077 | lymph node
Mesentery | 1.9 | | fools-gold
Bone Marrow | 0.048 |
Placenta | 0.048 |
Cerebellum | 0.048 |
Salivary Glands | 0.029 | salivary gland
Parathyroid | 0.029 | parathyroid glands
Interstitium | 0.019 |
`,
  },
  {
    id: "observatory-3",
    prompt: "Name a bird",
    hint: "Wild, tame or extinct.",
    answers: `
Eagle | 11.2 | bald eagle, golden eagle | obvious
Robin | 6.5 | | obvious
Parrot | 5.6 | | obvious
Penguin | 5.6 |
Owl | 5.6 | barn owl, snowy owl
Pigeon | 4.7 |
Crow | 3.7 |
Hawk | 3.7 |
Flamingo | 3.7 |
Blue Jay | 2.8 | bluejay, jay
Cardinal | 2.8 |
Peacock | 2.8 | peafowl
Sparrow | 2.8 |
Hummingbird | 2.3 |
Ostrich | 2.3 |
Duck | 1.9 |
Swan | 1.9 |
Seagull | 1.9 | gull
Chicken | 1.9 | hen, rooster
Toucan | 1.4 |
Falcon | 1.4 | peregrine falcon, peregrine
Woodpecker | 1.4 |
Dove | 1.1 |
Pelican | 1.1 |
Raven | 1.1 |
Turkey | 1.1 |
Goose | 0.93 |
Vulture | 0.93 |
Emu | 0.75 |
Canary | 0.75 |
Finch | 0.75 |
Heron | 0.56 |
Stork | 0.56 |
Kiwi | 0.56 |
Albatross | 0.56 |
Dodo | 1.9 | | fools-gold
Macaw | 0.47 |
Cockatoo | 0.47 |
Parakeet | 0.47 | budgie, budgerigar
Swallow | 0.47 |
Magpie | 0.47 |
Starling | 0.37 |
Kingfisher | 0.37 |
Crane | 0.37 |
Puffin | 0.37 |
Condor | 0.37 |
Roadrunner | 0.37 |
Osprey | 0.28 |
Mockingbird | 0.28 |
Oriole | 0.28 |
Quail | 0.28 |
Pheasant | 0.28 |
Blackbird | 0.28 |
Bluebird | 0.19 |
Wren | 0.19 |
Lark | 0.19 |
Nightingale | 0.19 |
Cassowary | 0.19 |
Egret | 0.14 |
Ibis | 0.14 |
Kookaburra | 0.14 |
Cuckoo | 0.14 |
Chickadee | 0.14 |
Hornbill | 0.093 |
Loon | 0.093 |
Grouse | 0.093 |
Partridge | 0.093 |
Warbler | 0.093 |
Cockatiel | 0.093 |
Goldfinch | 0.075 |
Tern | 0.075 |
Cormorant | 0.075 |
Shoebill | 0.075 |
Lovebird | 0.075 |
Mallard | 0.075 |
Sandpiper | 0.047 |
Plover | 0.047 |
Kestrel | 0.047 |
Lyrebird | 0.047 |
Quetzal | 0.047 |
Spoonbill | 0.047 |
Booby | 0.047 | blue footed booby
Harpy Eagle | 0.047 |
Bird of Paradise | 0.047 |
Kea | 0.028 |
Kakapo | 0.028 |
Nuthatch | 0.028 |
Swift | 0.028 |
Rhea | 0.019 |
Frigatebird | 0.019 |
Secretary Bird | 0.019 |
`,
  },
  {
    id: "toy-factory-1",
    prompt: "Name a board game",
    hint: "Classic or modern, played on a table.",
    answers: `
Monopoly | 25.6 | | obvious
Chess | 11.8 | | obvious
Scrabble | 7.9 | | obvious
Checkers | 5.9 | draughts
Clue | 4.9 | cluedo
Candy Land | 3.9 | candyland
The Game of Life | 3.9 | life, game of life
Sorry! | 3 | sorry
Risk | 3 |
Battleship | 2.5 |
Trouble | 2 |
Chutes and Ladders | 2 | snakes and ladders
Connect Four | 2 | connect 4
Catan | 2 | settlers of catan
Operation | 1.5 |
Guess Who | 1.5 |
Backgammon | 1.2 |
Mouse Trap | 0.99 | mousetrap
Pictionary | 0.99 |
Trivial Pursuit | 0.99 |
Jenga | 0.99 |
Ticket to Ride | 0.99 |
Go | 0.79 |
Yahtzee | 0.79 |
Stratego | 0.59 |
Mancala | 0.59 |
Hungry Hungry Hippos | 0.59 | hungry hippos
Twister | 0.59 |
Parcheesi | 0.49 | ludo
Pandemic | 0.49 |
Boggle | 0.49 |
Carcassonne | 0.39 |
Othello | 0.39 | reversi
Dominoes | 0.39 | domino
Chinese Checkers | 0.39 |
Taboo | 0.3 |
Mastermind | 0.3 |
Codenames | 0.3 |
Mahjong | 0.3 | mah jong, mahjongg
Tic-Tac-Toe | 0.3 | tic tac toe, noughts and crosses
Cranium | 0.2 |
Ouija | 0.2 | ouija board
Rummikub | 0.2 |
Scattergories | 0.2 |
Azul | 0.15 |
Wingspan | 0.15 |
Splendor | 0.099 |
Cribbage | 0.099 |
Kerplunk | 0.099 |
Payday | 0.099 | pay day
Dominion | 0.079 |
Don't Break the Ice | 0.079 | dont break the ice
Shogi | 0.049 |
Hive | 0.049 |
Gloomhaven | 0.049 |
Terraforming Mars | 0.049 |
Axis and Allies | 0.049 | axis & allies
Diplomacy | 0.049 |
Twilight Imperium | 0.03 |
Agricola | 0.03 |
Xiangqi | 0.03 | chinese chess
Senet | 0.03 |
Nine Men's Morris | 0.03 | nine mens morris
`,
  },
  {
    id: "toy-factory-3",
    prompt: "Name a farm animal",
    hint: "Barnyard residents.",
    answers: `
Cow | 25.8 | cattle, bull, calf | obvious
Pig | 17.8 | hog, piglet, swine | obvious
Chicken | 13.9 | hen, rooster, chick | obvious
Horse | 9.9 | foal, mare, stallion | obvious
Sheep | 8.9 | lamb, ewe, ram
Goat | 5.9 |
Duck | 4 |
Donkey | 3 |
Turkey | 2.5 |
Goose | 1.5 |
Llama | 1.2 |
Alpaca | 0.99 |
Rabbit | 0.99 | bunny
Pony | 0.59 |
Mule | 0.5 |
Dog | 0.5 | farm dog, sheepdog
Ox | 0.4 | oxen
Cat | 0.4 | barn cat
Bee | 0.3 | bees, honeybee
Water Buffalo | 0.15 | buffalo
Peacock | 0.099 |
Guinea Fowl | 0.099 |
Yak | 0.099 |
Emu | 0.079 |
Ostrich | 0.079 |
Camel | 0.079 |
Quail | 0.05 |
Pigeon | 0.05 |
Bison | 0.05 |
Reindeer | 0.05 |
Mouse | 0.05 | mice
Guinea Pig | 0.05 |
Rat | 0.03 |
Silkworm | 0.02 |
Zebu | 0.02 |
`,
  },
  {
    id: "bakery-1",
    prompt: "Name a dessert",
    hint: "Something sweet after dinner.",
    answers: `
Cake | 13.3 | chocolate cake, birthday cake | obvious
Ice Cream | 13.3 | icecream | obvious
Cookies | 7.8 | cookie
Pie | 7.8 | apple pie, pumpkin pie, cherry pie, pecan pie
Brownies | 6.7 | brownie
Cheesecake | 5.5 |
Cupcakes | 4.4 | cupcake
Pudding | 3.3 |
Tiramisu | 3.3 |
Donuts | 3.3 | donut, doughnut, doughnuts
Creme Brulee | 2.2 |
Macarons | 1.7 | macaron
Cobbler | 1.3 | peach cobbler
Sundae | 1.3 |
Muffins | 1.1 | muffin
Jell-O | 1.1 | jello, jelly
Banana Split | 1.1 |
Mousse | 1.1 | chocolate mousse
Eclairs | 1.1 | eclair
Cannoli | 1.1 |
Baklava | 1.1 |
Churros | 1.1 | churro
Gelato | 1.1 |
Sorbet | 0.89 |
Fudge | 0.89 |
Flan | 0.89 |
Pavlova | 0.67 |
Panna Cotta | 0.67 |
Trifle | 0.55 |
Tart | 0.55 | fruit tart
Key Lime Pie | 0.55 | key lime
Crumble | 0.44 | apple crumble, apple crisp, crisp
Profiteroles | 0.44 |
Souffle | 0.44 |
Strudel | 0.44 | apple strudel
Shortcake | 0.44 | strawberry shortcake
S'mores | 0.44 | smores
Crepes | 0.44 | crepe
Macaroon | 0.33 |
Bread Pudding | 0.33 |
Rice Pudding | 0.33 |
Popsicle | 0.33 | ice pop, ice lolly
Milkshake | 0.33 | shake
Funnel Cake | 0.33 |
Mochi | 0.33 |
Custard | 0.33 |
Waffles | 0.22 | waffle
Fruit Salad | 0.22 |
Tres Leches | 0.22 | tres leches cake
Carrot Cake | 0.22 |
Cinnamon Rolls | 0.22 | cinnamon roll
Frozen Yogurt | 0.22 | froyo
Lava Cake | 0.22 | molten chocolate cake
Parfait | 0.17 |
Meringue | 0.17 |
Blondies | 0.11 | blondie
Lemon Bars | 0.11 | lemon bar
Rice Krispie Treats | 0.11 | rice krispies
Black Forest Cake | 0.11 | black forest
Baked Alaska | 0.11 |
Sticky Toffee Pudding | 0.11 |
Beignets | 0.11 | beignet
Danish | 0.11 |
Eton Mess | 0.055 |
Gulab Jamun | 0.055 |
Affogato | 0.055 |
Shaved Ice | 0.055 | snow cone
Kulfi | 0.033 |
Halva | 0.033 | halwa
Pastel de Nata | 0.033 | pasteis de nata, portuguese tart
Granita | 0.033 |
Knafeh | 0.022 | kunafa, kanafeh
Zeppole | 0.022 |
Semifreddo | 0.022 |
Clafoutis | 0.022 |
`,
  },
  {
    id: "bakery-2",
    prompt: "Name a type of bread",
    hint: "Loaves, flatbreads and rolls.",
    answers: `
Sourdough | 13.2 | | obvious
Baguette | 9.9 | | obvious
White Bread | 7.7 | white
Whole Wheat | 6.6 | wheat, brown bread, wholemeal
Rye | 5.5 |
Bagel | 5.5 | bagels
Croissant | 4.4 |
Pita | 4.4 | pitta
Naan | 4.4 | nan
Ciabatta | 3.8 |
Focaccia | 3.3 |
Brioche | 3.3 |
Tortilla | 2.7 |
Cornbread | 2.7 | corn bread
Banana Bread | 2.7 |
Pretzel | 1.6 |
Challah | 1.6 |
Multigrain | 1.6 |
Pumpernickel | 1.6 |
Garlic Bread | 1.6 |
Biscuit | 1.1 | biscuits
English Muffin | 1.1 |
Flatbread | 1.1 |
Roti | 1.1 | chapati, chapatti
Soda Bread | 0.88 | irish soda bread
Dinner Roll | 0.66 | roll, rolls
Hamburger Bun | 0.55 | bun, buns
Matzo | 0.55 | matzah, matza
Texas Toast | 0.44 |
Monkey Bread | 0.44 |
Zucchini Bread | 0.33 |
Panettone | 0.33 |
Lavash | 0.22 |
Injera | 0.22 |
Arepa | 0.22 |
Babka | 0.22 |
Paratha | 0.22 |
Bao | 0.22 | steamed bun
Scone | 0.22 |
Stollen | 0.16 |
Milk Bread | 0.16 | shokupan
Crumpet | 0.16 |
Potato Bread | 0.16 |
Pandesal | 0.11 | pan de sal
Pan Dulce | 0.11 | concha
Puri | 0.11 | poori
Raisin Bread | 0.11 | cinnamon raisin
Fry Bread | 0.088 | frybread
Bialy | 0.055 |
Spelt | 0.055 |
Ezekiel | 0.055 |
Kaiser Roll | 0.055 |
Fougasse | 0.033 |
Pain de Mie | 0.033 |
Bannock | 0.033 |
Damper | 0.022 |
Lefse | 0.022 |
Johnnycake | 0.022 |
Simit | 0.022 |
`,
  },
  {
    id: "bakery-3",
    prompt: "Name a kitchen utensil",
    hint: "Things in the drawer, not the appliances.",
    answers: `
Spoon | 14.6 | | obvious
Fork | 10.4 | | obvious
Knife | 10.4 | | obvious
Spatula | 10.4 | | obvious
Whisk | 6.2 |
Ladle | 5.2 |
Tongs | 4.2 |
Can Opener | 3.1 | tin opener
Peeler | 3.1 | vegetable peeler, potato peeler
Grater | 3.1 | cheese grater
Rolling Pin | 3.1 |
Measuring Cups | 2.1 | measuring cup, measuring spoons
Colander | 2.1 | strainer
Cutting Board | 2.1 | chopping board
Pot | 1.6 | saucepan
Pan | 1.6 | frying pan, skillet
Chopsticks | 1.2 | chopstick
Bowl | 1 | mixing bowl
Garlic Press | 1 |
Pizza Cutter | 1 |
Bottle Opener | 0.83 |
Corkscrew | 0.83 |
Funnel | 0.62 |
Sieve | 0.62 |
Mortar and Pestle | 0.62 | pestle, mortar
Ice Cream Scoop | 0.62 | scoop
Oven Mitt | 0.62 | oven mitts, oven glove
Masher | 0.52 | potato masher
Wooden Spoon | 0.52 |
Thermometer | 0.42 | meat thermometer
Zester | 0.42 | microplane
Wok | 0.42 |
Timer | 0.31 | kitchen timer
Skewers | 0.31 | skewer
Baster | 0.31 | turkey baster
Mandoline | 0.31 |
Salad Spinner | 0.31 |
Kitchen Scissors | 0.31 | shears, scissors
Slotted Spoon | 0.31 |
Cleaver | 0.31 |
Baking Sheet | 0.31 | baking tray, cookie sheet
Pastry Brush | 0.21 | basting brush
Sifter | 0.21 | flour sifter
Cookie Cutter | 0.21 |
Juicer | 0.21 | citrus press, lemon squeezer
Kitchen Scale | 0.21 | scale
Pepper Mill | 0.21 | pepper grinder
Dutch Oven | 0.21 |
Melon Baller | 0.16 |
Nutcracker | 0.16 |
Mallet | 0.16 | meat mallet, meat tenderizer
Pastry Cutter | 0.1 |
Piping Bag | 0.1 | pastry bag
Muffin Tin | 0.1 |
Spork | 0.1 |
Bench Scraper | 0.052 | dough scraper
Trivet | 0.052 |
Egg Separator | 0.031 |
Spider | 0.031 | spider strainer
Fish Slice | 0.021 |
Splatter Screen | 0.021 |
`,
  },
  {
    id: "stadium-2",
    prompt: "Name a sport played with a ball",
    hint: "Any size of ball, any surface.",
    answers: `
Soccer | 16 | football, association football | obvious
Basketball | 16 | | obvious
Baseball | 12 | | obvious
American Football | 8 | football, gridiron
Tennis | 8 |
Volleyball | 6 |
Golf | 5 |
Rugby | 3 |
Cricket | 3 |
Bowling | 3 | ten pin bowling
Ping Pong | 2.5 | table tennis
Softball | 2 |
Dodgeball | 2 |
Lacrosse | 1.2 |
Pickleball | 1.2 |
Handball | 1 |
Water Polo | 1 |
Kickball | 1 |
Pool | 1 | billiards
Field Hockey | 0.8 |
Squash | 0.8 |
Racquetball | 0.6 |
Croquet | 0.5 |
Snooker | 0.4 |
Polo | 0.4 |
Netball | 0.4 |
Bocce | 0.4 | bocce ball
Beach Volleyball | 0.4 |
Wiffle Ball | 0.3 | whiffle ball, wiffleball
Tetherball | 0.3 |
Four Square | 0.3 | 4 square
Australian Rules Football | 0.2 | aussie rules, afl
Futsal | 0.2 |
Hurling | 0.1 |
Gaelic Football | 0.1 |
Rounders | 0.1 |
Mini Golf | 0.1 | putt putt, minigolf
Spikeball | 0.1 | roundnet
Sepak Takraw | 0.08 | takraw
Jai Alai | 0.08 |
Hacky Sack | 0.08 | footbag
Petanque | 0.05 | boules
Skee-Ball | 0.05 | skee ball, skeeball
Stickball | 0.05 |
Goalball | 0.05 |
Lawn Bowls | 0.05 | bowls
Korfball | 0.03 |
Pelota | 0.02 | basque pelota
Teqball | 0.02 |
Pesapallo | 0.01 |
Footvolley | 0.01 |
Kemari | 0.01 |
`,
  },
  {
    id: "stadium-3",
    prompt: "Name a martial art",
    hint: "Fighting styles from anywhere in the world.",
    answers: `
Karate | 27.9 | | obvious
Kung Fu | 12.9 | kungfu | obvious
Taekwondo | 10.7 | tae kwon do | obvious
Judo | 8.6 |
Jiu-Jitsu | 7.5 | jiu jitsu, jujitsu, ju jitsu, jujutsu, bjj, brazilian jiu jitsu
Boxing | 5.4 |
Muay Thai | 4.3 | thai boxing
Kickboxing | 3.2 |
Wrestling | 2.7 |
MMA | 2.1 | mixed martial arts
Aikido | 2.1 |
Krav Maga | 2.1 |
Capoeira | 1.6 |
Tai Chi | 1.6 | taichi, tai chi chuan
Kendo | 1.1 |
Wing Chun | 1.1 |
Sumo | 1.1 |
Hapkido | 0.54 |
Fencing | 0.43 |
Kenpo | 0.32 | kempo
Sambo | 0.32 |
Jeet Kune Do | 0.32 |
Shaolin | 0.32 |
Ninjutsu | 0.32 |
Savate | 0.21 |
Escrima | 0.21 | eskrima, arnis, kali
Wushu | 0.21 |
Silat | 0.16 | pencak silat
Kyokushin | 0.11 |
Shotokan | 0.11 |
Systema | 0.054 |
Tang Soo Do | 0.054 |
Bartitsu | 0.032 |
Kalaripayattu | 0.032 |
Iaido | 0.032 |
Kyudo | 0.032 |
Pankration | 0.032 |
Lethwei | 0.021 |
Vovinam | 0.021 |
Hwa Rang Do | 0.021 |
Baguazhang | 0.021 |
Catch Wrestling | 0.021 |
Hung Gar | 0.021 |
Sanda | 0.021 | sanshou
Kajukenbo | 0.021 |
Glima | 0.011 |
Bokator | 0.011 |
Dambe | 0.011 |
`,
  },
  {
    id: "greenhouse-1",
    prompt: "Name a flower",
    hint: "Garden, wild or bouquet.",
    answers: `
Rose | 21.6 | | obvious
Tulip | 9 | | obvious
Sunflower | 8.1 | sun flower | obvious
Daisy | 7.2 | | obvious
Lily | 5.4 | stargazer
Orchid | 4.5 |
Daffodil | 3.6 |
Carnation | 2.7 |
Lavender | 2.2 |
Dandelion | 1.8 |
Poppy | 1.8 |
Hydrangea | 1.8 |
Peony | 1.8 |
Marigold | 1.8 |
Iris | 1.3 |
Chrysanthemum | 1.3 | mum, mums
Violet | 1.3 |
Pansy | 1.1 |
Petunia | 1.1 |
Hibiscus | 1.1 |
Lilac | 0.9 |
Lotus | 0.9 |
Jasmine | 0.9 |
Magnolia | 0.9 |
Cherry Blossom | 0.9 | sakura
Gardenia | 0.72 |
Geranium | 0.72 |
Dahlia | 0.72 |
Zinnia | 0.54 |
Azalea | 0.54 |
Begonia | 0.45 |
Snapdragon | 0.45 |
Bluebell | 0.45 |
Buttercup | 0.45 |
Forget-Me-Not | 0.45 | forget me not
Lily of the Valley | 0.36 |
Camellia | 0.36 |
Morning Glory | 0.36 |
Foxglove | 0.36 |
Hyacinth | 0.36 |
Gerbera | 0.27 | gerbera daisy
Aster | 0.27 |
Freesia | 0.27 |
Gladiolus | 0.27 |
Primrose | 0.27 |
Crocus | 0.27 |
Bird of Paradise | 0.27 |
Wisteria | 0.27 |
Calla Lily | 0.27 | calla
Corpse Flower | 1.8 | titan arum, rafflesia | fools-gold
Lupine | 0.18 | lupin
Anemone | 0.18 |
Ranunculus | 0.18 |
Cosmos | 0.18 |
Snowdrop | 0.18 |
Sweet Pea | 0.18 |
Bougainvillea | 0.18 |
Honeysuckle | 0.18 |
Water Lily | 0.18 |
Amaryllis | 0.18 |
Protea | 0.13 |
Clematis | 0.13 |
Edelweiss | 0.13 |
Thistle | 0.13 |
Black-Eyed Susan | 0.13 | black eyed susan
Heather | 0.09 |
Clover | 0.09 |
Coneflower | 0.09 | echinacea
Plumeria | 0.09 | frangipani
Lisianthus | 0.072 |
Bleeding Heart | 0.045 |
Larkspur | 0.045 | delphinium
Alstroemeria | 0.045 |
Periwinkle | 0.045 |
Impatiens | 0.045 |
Nasturtium | 0.045 |
Hollyhock | 0.045 |
Verbena | 0.027 |
Salvia | 0.027 |
Yarrow | 0.027 |
Goldenrod | 0.027 |
Statice | 0.018 |
Trillium | 0.018 |
`,
  },
  {
    id: "greenhouse-2",
    prompt: "Name a tree",
    hint: "Any species, any continent.",
    answers: `
Oak | 21.7 | | obvious
Maple | 11.8 | | obvious
Pine | 11.8 | | obvious
Palm | 5.9 |
Birch | 4.9 |
Willow | 3.9 | weeping willow
Redwood | 3.4 |
Apple | 3 |
Cherry | 2.5 |
Elm | 2.5 |
Spruce | 2.5 |
Fir | 2 | douglas fir, christmas tree
Cedar | 2 |
Aspen | 1.5 |
Ash | 1.5 |
Sequoia | 1.5 | giant sequoia
Cypress | 1.2 |
Baobab | 2 | | fools-gold
Magnolia | 0.99 |
Dogwood | 0.79 |
Beech | 0.79 |
Poplar | 0.79 |
Sycamore | 0.79 |
Eucalyptus | 0.79 |
Hickory | 0.59 |
Walnut | 0.59 |
Olive | 0.49 |
Orange | 0.49 |
Banyan | 0.39 |
Cottonwood | 0.39 |
Hemlock | 0.39 |
Mahogany | 0.39 |
Coconut | 0.39 |
Chestnut | 0.39 |
Juniper | 0.3 |
Teak | 0.3 |
Lemon | 0.3 |
Yew | 0.3 |
Joshua Tree | 0.3 |
Peach | 0.2 |
Pear | 0.2 |
Larch | 0.2 |
Linden | 0.2 | basswood
Holly | 0.2 |
Jacaranda | 0.2 |
Fig | 0.2 |
Ginkgo | 0.2 | gingko
Acacia | 0.2 |
Mangrove | 0.2 |
Alder | 0.15 |
Hawthorn | 0.15 |
Mango | 0.15 |
Buckeye | 0.099 | horse chestnut
Pecan | 0.099 |
Ebony | 0.079 |
Balsa | 0.079 |
Almond | 0.079 |
Avocado | 0.079 |
Rowan | 0.049 | mountain ash
Hazel | 0.049 | hazelnut
Sassafras | 0.049 |
Locust | 0.049 |
Plum | 0.049 |
Myrtle | 0.049 | crepe myrtle
Redbud | 0.049 |
Bristlecone Pine | 0.049 | bristlecone
Tamarind | 0.03 |
Catalpa | 0.03 |
Rosewood | 0.03 |
Cork Oak | 0.03 |
Dragon Tree | 0.03 | dragon blood tree
Monkey Puzzle | 0.03 |
Persimmon | 0.03 |
Sweetgum | 0.03 |
Tulip Tree | 0.03 | tulip poplar
Kapok | 0.02 |
Ironwood | 0.02 |
`,
  },
  {
    id: "greenhouse-3",
    prompt: "Name an insect",
    hint: "Six legs only. Spiders and ticks can wait outside.",
    answers: `
Ant | 14.5 | | obvious
Bee | 12.4 | honeybee, honey bee | obvious
Butterfly | 10.4 | | obvious
Fly | 6.2 | housefly, house fly
Mosquito | 6.2 |
Ladybug | 5.2 | ladybird, lady bug
Grasshopper | 5.2 |
Beetle | 4.1 |
Cockroach | 4.1 | roach
Dragonfly | 3.6 |
Moth | 3.1 |
Cricket | 2.6 |
Wasp | 2.6 |
Praying Mantis | 2.6 | mantis
Firefly | 2.1 | lightning bug
Termite | 1.6 |
Bumblebee | 1.6 | bumble bee
Flea | 1.2 |
Hornet | 1.2 |
Caterpillar | 1 |
Stick Insect | 0.83 | stick bug, walking stick
Cicada | 0.83 |
Louse | 0.62 | lice
Gnat | 0.62 |
Locust | 0.62 |
Earwig | 0.52 |
Aphid | 0.41 |
Dung Beetle | 0.41 |
Yellow Jacket | 0.41 |
Weevil | 0.31 |
Silverfish | 0.31 |
Stink Bug | 0.31 |
Fruit Fly | 0.31 |
Bed Bug | 0.31 | bedbug
Horsefly | 0.21 | horse fly
Damselfly | 0.16 |
Katydid | 0.16 |
Scarab | 0.16 |
Mayfly | 0.1 |
Stag Beetle | 0.1 |
Hercules Beetle | 0.1 |
Water Strider | 0.083 |
Lacewing | 0.052 |
Assassin Bug | 0.052 |
Midge | 0.052 |
Tsetse Fly | 0.052 | tsetse
Silkworm | 0.052 | silk moth
Leafhopper | 0.031 |
Mealybug | 0.031 |
Botfly | 0.031 |
Leaf Insect | 0.031 |
Thrips | 0.021 |
Sawfly | 0.021 |
Caddisfly | 0.021 |
Antlion | 0.021 |
`,
  },
  {
    id: "ski-lodge-1",
    prompt: "Name a country in Asia",
    hint: "Russia, Turkey and the other two-continent countries count.",
    answers: `
China | 17 | | obvious
Japan | 15.1 | | obvious
India | 11.4 | | obvious
South Korea | 6.6 | korea, republic of korea | obvious
Thailand | 3.8 |
Vietnam | 3.8 | viet nam
Russia | 2.8 |
Philippines | 2.8 | the philippines
Indonesia | 2.4 |
North Korea | 2.4 | dprk, korea
Pakistan | 1.9 |
Saudi Arabia | 1.9 |
Israel | 1.9 |
Iran | 1.9 |
Iraq | 1.9 |
Singapore | 1.9 |
Malaysia | 1.4 |
Afghanistan | 1.4 |
Nepal | 1.4 |
Mongolia | 1.1 |
Taiwan | 1.1 |
Bangladesh | 0.95 |
Cambodia | 0.95 |
Sri Lanka | 0.95 |
Turkey | 0.95 | turkiye
United Arab Emirates | 0.95 | uae, emirates
Laos | 0.57 |
Myanmar | 0.57 | burma
Qatar | 0.57 |
Kazakhstan | 0.57 |
Syria | 0.57 |
Jordan | 0.47 |
Lebanon | 0.47 |
Kuwait | 0.47 |
Bhutan | 1.9 | | fools-gold
Yemen | 0.38 |
Oman | 0.38 |
Maldives | 0.28 |
Uzbekistan | 0.28 |
Georgia | 0.19 |
Armenia | 0.19 |
Azerbaijan | 0.19 |
Brunei | 0.19 |
Bahrain | 0.19 |
Palestine | 0.19 |
Kyrgyzstan | 0.14 |
Tajikistan | 0.14 |
Turkmenistan | 0.14 |
Timor-Leste | 0.095 | east timor, timor leste
Cyprus | 0.095 |
`,
  },
  {
    id: "ski-lodge-2",
    prompt: "Name an item of clothing",
    hint: "Anything you'd wear. Shoes and hats count.",
    answers: `
Shirt | 11.5 | | obvious
Pants | 8.6 | trousers, slacks | obvious
T-Shirt | 5.7 | t shirt, tee, tshirt
Jeans | 5.7 |
Socks | 5.7 | sock
Dress | 4.8 |
Jacket | 4.8 |
Hat | 3.8 |
Shoes | 3.8 | shoe
Sweater | 3.8 | jumper, pullover
Skirt | 2.9 |
Shorts | 2.9 |
Hoodie | 2.9 | hooded sweatshirt, sweatshirt
Coat | 2.9 |
Scarf | 1.9 |
Underwear | 1.9 | boxers, briefs, undies
Gloves | 1.9 | glove
Belt | 1.4 |
Tie | 1.4 | necktie
Boots | 1.4 | boot
Vest | 0.96 | waistcoat
Blouse | 0.96 |
Suit | 0.96 |
Pajamas | 0.96 | pyjamas, pjs
Leggings | 0.96 |
Sweatpants | 0.96 | joggers, tracksuit bottoms
Bra | 0.76 |
Cardigan | 0.76 |
Beanie | 0.76 |
Sneakers | 0.76 | trainers
Sandals | 0.57 |
Swimsuit | 0.57 | bathing suit, swimming costume, swimsuit
Mittens | 0.48 |
Overalls | 0.48 | dungarees
Tank Top | 0.48 | singlet
Baseball Cap | 0.48 | cap
Bikini | 0.48 |
Robe | 0.38 | bathrobe, dressing gown
Poncho | 0.38 |
Kilt | 0.38 |
Tuxedo | 0.38 | tux
Blazer | 0.38 |
Romper | 0.29 |
Jumpsuit | 0.29 |
Parka | 0.29 |
Raincoat | 0.29 |
Turtleneck | 0.29 | polo neck
Polo Shirt | 0.29 | polo
Flip-Flops | 0.29 | flip flops, thongs
Slippers | 0.29 |
Kimono | 0.29 |
Bow Tie | 0.19 |
Sari | 0.19 | saree
Toga | 0.19 |
Tights | 0.19 | pantyhose, stockings
Onesie | 0.19 |
Heels | 0.19 | high heels
Corset | 0.14 |
Windbreaker | 0.14 |
Crop Top | 0.14 |
Gown | 0.14 | ball gown
Camisole | 0.096 | cami
Apron | 0.096 |
Bandana | 0.096 |
Beret | 0.096 |
Fedora | 0.096 |
Sombrero | 0.096 |
Leotard | 0.096 |
Chinos | 0.096 |
Cargo Pants | 0.096 | cargos
Tunic | 0.096 |
Suspenders | 0.096 | braces
Capris | 0.048 |
Sarong | 0.048 |
Kaftan | 0.048 | caftan
Lederhosen | 0.048 |
Earmuffs | 0.048 |
Loafers | 0.048 |
Dashiki | 0.029 |
Cheongsam | 0.029 | qipao
Cummerbund | 0.029 |
Balaclava | 0.029 |
Clogs | 0.029 |
Moccasins | 0.029 |
Muumuu | 0.019 |
Hanbok | 0.019 |
Dirndl | 0.019 |
Cravat | 0.019 |
Ascot | 0.019 |
Espadrilles | 0.01 |
Gaiters | 0.01 |
Spats | 0.01 |
`,
  },
  {
    id: "ski-lodge-3",
    prompt: "Name a kind of weather",
    hint: "Earthquakes and tsunamis aren't weather.",
    answers: `
Rain | 15.2 | rainy, raining | obvious
Snow | 13 | snowy, snowing | obvious
Tornado | 13 | twister | obvious
Hurricane | 10.8 | | obvious
Thunderstorm | 6.5 | storm, thunder
Lightning | 4.3 |
Hail | 4.3 | hailstorm
Blizzard | 4.3 |
Fog | 3.2 | foggy
Wind | 2.2 | windy
Sleet | 2.2 |
Drought | 2.2 |
Flood | 2.2 | flooding, flash flood
Monsoon | 1.6 |
Heat Wave | 1.6 | heatwave
Cyclone | 1.3 |
Typhoon | 1.3 |
Sunshine | 1.1 | sun, sunny
Clouds | 1.1 | cloudy, overcast
Drizzle | 1.1 |
Rainbow | 1.1 |
Dust Storm | 0.65 | sandstorm, sand storm, haboob
Frost | 0.65 |
Mist | 0.54 |
Freezing Rain | 0.43 | ice storm
Humidity | 0.43 | humid
Waterspout | 0.32 |
Derecho | 0.32 |
Polar Vortex | 0.32 |
El Nino | 0.32 |
Squall | 0.22 |
Gale | 0.22 |
Cold Snap | 0.22 | cold wave
Smog | 0.22 |
Nor'easter | 0.22 | noreaster
La Nina | 0.11 |
Whiteout | 0.11 |
Dew | 0.11 |
Haze | 0.11 |
Thundersnow | 0.11 |
Graupel | 0.087 |
Microburst | 0.087 |
Dust Devil | 0.087 |
Supercell | 0.087 |
Bomb Cyclone | 0.054 |
Atmospheric River | 0.054 |
Black Ice | 0.054 |
Funnel Cloud | 0.054 |
Hoarfrost | 0.032 |
Chinook | 0.032 |
Sirocco | 0.032 |
Heat Lightning | 0.032 |
Sun Shower | 0.032 |
Ball Lightning | 0.032 |
Snow Squall | 0.032 |
Fire Whirl | 0.032 | firenado, fire tornado
Mistral | 0.022 |
Virga | 0.022 |
`,
  },
  {
    id: "concert-hall-1",
    prompt: "Name a music genre",
    hint: "Anything with its own section in the record store.",
    answers: `
Rock | 15.8 | rock and roll, rock n roll | obvious
Pop | 13.8 | | obvious
Hip Hop | 9.9 | hip-hop, hiphop | obvious
Jazz | 7.9 | | obvious
Country | 6.9 | country music
Rap | 4.9 |
Classical | 4.9 |
Blues | 3 |
R&B | 3 | rnb, r and b, rhythm and blues
Metal | 3 | heavy metal
EDM | 2 | electronic, electronic dance music
Reggae | 2 |
Punk | 1.5 | punk rock
Techno | 1.5 |
Folk | 1.5 |
K-Pop | 1.5 | kpop
Indie | 1.2 |
Soul | 1.2 |
Gospel | 0.99 |
Funk | 0.99 |
Disco | 0.99 |
Alternative | 0.99 | alt rock, alternative rock
Opera | 0.79 |
House | 0.79 |
Grunge | 0.59 |
Dubstep | 0.59 |
Reggaeton | 0.59 |
Latin | 0.49 |
Bluegrass | 0.49 |
Salsa | 0.39 |
Ska | 0.39 |
Emo | 0.39 |
Trap | 0.39 |
Swing | 0.3 |
Lo-Fi | 0.3 | lofi
Ambient | 0.3 |
Trance | 0.3 |
Drum and Bass | 0.3 | dnb, drum n bass
Polka | 0.3 |
Afrobeat | 0.2 | afrobeats
Bossa Nova | 0.2 |
Motown | 0.2 |
Hardcore | 0.15 |
Flamenco | 0.15 |
Doo-Wop | 0.15 | doo wop
Mariachi | 0.15 |
J-Pop | 0.15 | jpop
Synthwave | 0.099 |
Ragtime | 0.099 |
Big Band | 0.099 |
Grime | 0.079 |
Drill | 0.079 |
Cumbia | 0.079 |
Bachata | 0.079 |
Samba | 0.079 |
Dancehall | 0.079 |
Psychedelic Rock | 0.079 | psychedelic
Progressive Rock | 0.079 | prog rock, prog
New Wave | 0.079 |
Shoegaze | 0.049 |
Zydeco | 0.049 |
Merengue | 0.049 |
Tango | 0.049 |
Bhangra | 0.049 |
Calypso | 0.049 |
Bebop | 0.049 |
Vaporwave | 0.049 |
Sea Shanty | 0.049 | shanty, sea shanties
Show Tunes | 0.049 | showtunes, musical theatre, broadway
Baroque | 0.049 |
Rockabilly | 0.049 |
Soca | 0.03 |
Industrial | 0.03 |
Hyperpop | 0.03 |
Chiptune | 0.03 |
Gregorian Chant | 0.03 | chant
Barbershop | 0.03 |
Glam Rock | 0.03 |
Surf Rock | 0.03 |
Phonk | 0.03 |
Amapiano | 0.02 |
Fado | 0.02 |
Klezmer | 0.02 |
Qawwali | 0.01 |
`,
  },
  {
    id: "concert-hall-2",
    prompt: "Name a classical composer",
    hint: "Last names work.",
    answers: `
Mozart | 26 | wolfgang amadeus mozart, amadeus | obvious
Beethoven | 22 | ludwig van beethoven | obvious
Bach | 12 | johann sebastian bach, js bach | obvious
Chopin | 5 | frederic chopin
Tchaikovsky | 4 | tchaikovski, pyotr tchaikovsky
Vivaldi | 4 | antonio vivaldi
Handel | 2.5 | haendel, george frideric handel
Debussy | 2 | claude debussy
Brahms | 2 | johannes brahms
Schubert | 1.5 | franz schubert
Haydn | 1.5 | joseph haydn
Wagner | 1.5 | richard wagner
Strauss | 1.2 | johann strauss, richard strauss
Liszt | 1 | franz liszt
Verdi | 1 | giuseppe verdi
Rachmaninoff | 1 | rachmaninov, sergei rachmaninoff
Puccini | 0.8 | giacomo puccini
Pachelbel | 2 | johann pachelbel | fools-gold
Stravinsky | 0.6 | igor stravinsky
Mendelssohn | 0.5 | felix mendelssohn
Dvorak | 0.4 | antonin dvorak
Mahler | 0.4 | gustav mahler
Grieg | 0.4 | edvard grieg
Ravel | 0.4 | maurice ravel
Gershwin | 0.4 | george gershwin
John Williams | 0.4 | williams
Satie | 0.3 | erik satie
Holst | 0.3 | gustav holst
Elgar | 0.3 | edward elgar
Rossini | 0.3 | gioachino rossini
Bizet | 0.3 | georges bizet
Schumann | 0.3 | robert schumann, clara schumann
Hans Zimmer | 0.3 | zimmer
Saint-Saens | 0.2 | saint saens
Mussorgsky | 0.2 | modest mussorgsky
Rimsky-Korsakov | 0.2 | rimsky korsakov
Prokofiev | 0.2 | sergei prokofiev
Shostakovich | 0.2 | dmitri shostakovich
Copland | 0.2 | aaron copland
Philip Glass | 0.15 | glass
Paganini | 0.15 | niccolo paganini
Bernstein | 0.15 | leonard bernstein
Sibelius | 0.1 | jean sibelius
Einaudi | 0.1 | ludovico einaudi
Joplin | 0.1 | scott joplin
Sousa | 0.1 | john philip sousa
Morricone | 0.1 | ennio morricone
Salieri | 0.1 | antonio salieri
Purcell | 0.08 | henry purcell
Berlioz | 0.08 | hector berlioz
Monteverdi | 0.05 | claudio monteverdi
Telemann | 0.05 |
Scarlatti | 0.05 |
Bruckner | 0.05 | anton bruckner
Faure | 0.05 | gabriel faure
Offenbach | 0.05 | jacques offenbach
Barber | 0.05 | samuel barber
Orff | 0.05 | carl orff
Hildegard of Bingen | 0.05 | hildegard
Vaughan Williams | 0.05 | ralph vaughan williams
Britten | 0.05 | benjamin britten
Bartok | 0.05 | bela bartok
Schoenberg | 0.05 | arnold schoenberg
Cage | 0.05 | john cage
Arvo Part | 0.03 |
Palestrina | 0.02 |
Gluck | 0.02 |
Borodin | 0.02 |
Smetana | 0.02 |
Ligeti | 0.02 |
Reich | 0.02 | steve reich
Corelli | 0.02 |
Albinoni | 0.02 |
Janacek | 0.01 |
Lully | 0.01 |
`,
  },
  {
    id: "concert-hall-3",
    prompt: "Name a dance",
    hint: "Ballroom, street or party floor.",
    answers: `
Ballet | 13.3 | | obvious
Salsa | 10 | | obvious
Tango | 8.8 | | obvious
Hip Hop | 6.6 | hip-hop, hiphop
Waltz | 6.6 |
Tap | 4.4 | tap dance, tap dancing
Breakdancing | 3.3 | breakdance, breaking, b boying
Cha-Cha | 3.3 | cha cha, cha cha cha
Swing | 3.3 |
Macarena | 3.3 | | fools-gold
Jazz | 2.2 |
Line Dancing | 2.2 | line dance
Foxtrot | 2.2 |
Samba | 2.2 |
Flamenco | 2.2 |
Square Dance | 1.7 | square dancing
The Twist | 1.7 | twist
Rumba | 1.7 |
Polka | 1.7 |
Belly Dance | 1.7 | belly dancing
Irish Dance | 1.1 | irish dancing, step dance
Bachata | 1.1 |
Merengue | 1.1 |
Charleston | 1.1 |
Disco | 1.1 |
Hula | 0.88 |
Contemporary | 0.88 |
Lindy Hop | 0.66 |
Mambo | 0.66 |
Jitterbug | 0.55 |
Modern | 0.55 |
Bollywood | 0.55 |
Can-Can | 0.55 | can can, cancan
Paso Doble | 0.44 |
Conga | 0.44 |
Limbo | 0.44 |
Electric Slide | 0.44 |
Jive | 0.44 |
Zumba | 0.44 |
Quickstep | 0.33 |
Floss | 0.33 |
Twerk | 0.33 | twerking
Haka | 0.33 |
Krumping | 0.22 | krump
Popping | 0.22 |
Voguing | 0.22 | vogue
Boogie | 0.22 |
Shuffle | 0.22 |
Lambada | 0.22 |
Locking | 0.11 |
Clogging | 0.11 |
Cumbia | 0.11 |
Minuet | 0.11 |
Chicken Dance | 0.11 |
Hokey Pokey | 0.11 | hokey cokey
Kathak | 0.055 |
Kizomba | 0.055 |
Bolero | 0.055 |
Mazurka | 0.055 |
Hora | 0.055 |
Morris Dance | 0.055 | morris dancing
Capoeira | 0.055 |
Dougie | 0.055 |
Cupid Shuffle | 0.055 |
Cotton Eye Joe | 0.055 |
Bharatanatyam | 0.033 |
Sirtaki | 0.033 | zorba
Maypole | 0.033 |
Highland Fling | 0.033 | highland dance
Hopak | 0.033 | cossack dance
Gavotte | 0.022 |
Polonaise | 0.022 |
Zouk | 0.022 |
`,
  },
  {
    id: "pharaohs-tomb-2",
    prompt: "Name a desert",
    hint: "Hot or cold, on any continent.",
    answers: `
Sahara | 35.2 | | obvious
Gobi | 11.7 | | obvious
Mojave | 9.4 | mohave, death valley | obvious
Arabian | 5.9 | arabian desert
Kalahari | 5.9 |
Antarctic | 4.7 | antarctica, antarctic desert | fools-gold
Atacama | 4.7 |
Sonoran | 3.5 | sonora
Namib | 2.3 |
Arctic | 2.3 | arctic desert
Chihuahuan | 1.8 | chihuahua
Great Victoria | 1.2 | victoria
Great Basin | 1.2 |
Thar | 1.2 | great indian desert
Patagonian | 0.94 | patagonia
Taklamakan | 0.7 |
Negev | 0.7 |
Great Sandy | 0.59 |
Painted Desert | 0.59 | painted
Syrian | 0.47 |
Sinai | 0.47 |
Rub' al Khali | 0.47 | rub al khali, empty quarter
White Sands | 0.47 |
Simpson | 0.35 |
Karakum | 0.35 | kara kum
Black Rock | 0.35 | black rock desert
Libyan | 0.35 |
Gibson | 0.23 |
Tanami | 0.23 |
Kyzylkum | 0.23 |
Danakil | 0.23 |
Colorado | 0.23 | colorado desert
Nubian | 0.23 |
Dasht-e Kavir | 0.12 | dasht e kavir, great salt desert
Dasht-e Lut | 0.12 | dasht e lut, lut
Western | 0.12 | western desert
Eastern | 0.059 | eastern desert
Strzelecki | 0.059 |
Tabernas | 0.059 |
Little Sandy | 0.035 |
Badain Jaran | 0.035 |
Sechura | 0.035 |
Red Desert | 0.035 |
Bardenas Reales | 0.023 |
Ordos | 0.023 |
Monte | 0.023 |
La Guajira | 0.023 | guajira
Owyhee | 0.023 |
Chalbi | 0.012 |
Ferlo | 0.012 |
`,
  },
  {
    id: "pharaohs-tomb-3",
    prompt: "Name a mythical creature",
    hint: "Legends and folklore from anywhere.",
    answers: `
Dragon | 18.6 | | obvious
Unicorn | 14.9 | | obvious
Phoenix | 7.5 | | obvious
Mermaid | 6.5 | merman, mermaids
Griffin | 3.7 | gryphon, griffon
Centaur | 3.7 |
Pegasus | 3.7 |
Minotaur | 2.8 |
Vampire | 2.8 |
Werewolf | 2.8 |
Medusa | 1.9 |
Hydra | 1.9 |
Kraken | 1.9 |
Bigfoot | 1.9 | sasquatch
Yeti | 1.9 | abominable snowman
Cyclops | 1.4 |
Sphinx | 1.4 |
Fairy | 1.4 | fairies, faerie
Troll | 1.4 |
Goblin | 1.1 |
Leprechaun | 1.1 |
Loch Ness Monster | 1.1 | nessie
Elf | 0.93 | elves
Chupacabra | 0.93 |
Ghost | 0.75 |
Basilisk | 0.75 |
Cerberus | 0.75 |
Siren | 0.56 |
Banshee | 0.56 |
Gnome | 0.56 |
Ogre | 0.56 |
Harpy | 0.47 |
Chimera | 0.47 |
Kitsune | 0.37 |
Wendigo | 0.37 |
Manticore | 0.37 |
Golem | 0.37 |
Djinn | 0.37 | genie, jinn
Kelpie | 0.28 |
Thunderbird | 0.28 |
Satyr | 0.28 | faun
Nymph | 0.28 |
Zombie | 0.28 |
Mothman | 0.28 |
Jackalope | 0.28 |
Krampus | 0.28 |
Valkyrie | 0.19 |
Wyvern | 0.19 |
Leviathan | 0.19 |
Gorgon | 0.19 |
Kappa | 0.14 |
Roc | 0.14 |
Selkie | 0.14 |
Hippogriff | 0.14 |
Pixie | 0.14 |
Tengu | 0.093 |
Qilin | 0.093 | kirin
Dryad | 0.093 |
Behemoth | 0.093 |
Quetzalcoatl | 0.093 |
Imp | 0.093 |
Ghoul | 0.093 |
Mummy | 0.093 |
Sea Serpent | 0.093 |
Jersey Devil | 0.093 |
Cockatrice | 0.075 |
Baba Yaga | 0.075 |
Fenrir | 0.075 |
Dullahan | 0.047 |
Bunyip | 0.047 |
Naga | 0.047 |
Garuda | 0.047 |
Jormungandr | 0.047 | midgard serpent
Sleipnir | 0.047 |
Changeling | 0.047 |
Succubus | 0.047 |
Wraith | 0.047 |
Oni | 0.047 |
Lamia | 0.028 |
Rakshasa | 0.028 |
Tanuki | 0.028 |
Drop Bear | 0.028 |
Yowie | 0.019 |
Pooka | 0.019 | puca
Nue | 0.009 |
Hodag | 0.009 |
`,
  },
  {
    id: "the-mint-1",
    prompt: "Name a currency",
    hint: "Money from anywhere, past or present.",
    answers: `
Dollar | 23.8 | us dollar, usd, american dollar, canadian dollar, australian dollar, buck | obvious
Euro | 17.3 | eur | obvious
Pound | 10.8 | pound sterling, british pound, gbp, sterling, quid | obvious
Yen | 9.7 | japanese yen, jpy | obvious
Peso | 6.5 | mexican peso
Rupee | 4.3 | indian rupee
Yuan | 3.2 | renminbi, rmb, chinese yuan
Bitcoin | 3.2 | btc
Franc | 2.7 | swiss franc
Ruble | 2.2 | rouble
Won | 1.6 | korean won
Real | 1.1 | brazilian real
Lira | 1.1 | turkish lira, italian lira
Krona | 0.87 | swedish krona, kronor
Rand | 0.87 | south african rand
Krone | 0.65 | danish krone, norwegian krone
Shekel | 0.65 | new shekel
Dinar | 0.65 |
Drachma | 2.2 | | fools-gold
Dirham | 0.54 |
Riyal | 0.54 | rial
Baht | 0.54 | thai baht
Mark | 0.54 | deutsche mark, deutschmark
Shilling | 0.43 |
Dong | 0.32 | vietnamese dong
Doubloon | 0.32 |
Rupiah | 0.22 |
Zloty | 0.22 |
Ethereum | 0.22 | ether, eth
Ducat | 0.16 |
Ringgit | 0.16 |
Peseta | 0.16 |
Forint | 0.11 |
Naira | 0.11 |
Guilder | 0.11 | gulden
Dogecoin | 0.11 | doge
Guinea | 0.11 |
Koruna | 0.087 | czech koruna
Denarius | 0.087 |
Lev | 0.054 |
Leu | 0.054 |
Kuna | 0.054 |
Hryvnia | 0.054 |
Taka | 0.054 |
Cedi | 0.054 |
Kwacha | 0.054 |
Escudo | 0.054 |
Florin | 0.054 |
Sol | 0.054 | peruvian sol
Bolivar | 0.054 |
Quetzal | 0.054 |
Sestertius | 0.054 | sesterce
Farthing | 0.054 |
Crown | 0.054 |
Tenge | 0.032 |
Afghani | 0.032 |
Kyat | 0.032 |
Birr | 0.032 |
Boliviano | 0.032 |
Colon | 0.032 |
Sovereign | 0.032 |
Lari | 0.022 |
Dram | 0.022 |
Som | 0.022 |
Kip | 0.022 |
Riel | 0.022 |
Kwanza | 0.022 |
Guarani | 0.022 |
Lempira | 0.022 |
Cordoba | 0.022 |
Pula | 0.022 |
Tugrik | 0.022 |
Talent | 0.022 |
Groat | 0.022 |
Dalasi | 0.011 |
Ouguiya | 0.011 |
Gourde | 0.011 |
Rufiyaa | 0.011 |
Loti | 0.011 |
Lilangeni | 0.011 |
Pa'anga | 0.011 | paanga
Vatu | 0.011 |
Kina | 0.011 |
`,
  },
  {
    id: "the-mint-2",
    prompt: "Name a unit of measurement",
    hint: "Length, weight, time, energy, anything.",
    answers: `
Inch | 9.9 | inches | obvious
Meter | 9.9 | metre, meters, metres | obvious
Foot | 7.9 | feet | obvious
Mile | 5.9 | miles
Centimeter | 5.9 | centimetre, cm
Pound | 4.9 | lb, lbs
Kilogram | 4.9 | kilo, kg
Gram | 3.9 | gramme
Yard | 3 |
Ounce | 3 | oz
Liter | 3 | litre
Second | 2.5 |
Minute | 2 |
Hour | 2 |
Gallon | 2 |
Kilometer | 2 | kilometre, km
Millimeter | 2 | millimetre, mm
Celsius | 1.5 | centigrade, degrees celsius
Fahrenheit | 1.5 |
Ton | 1.5 | tonne, tons
Cup | 1.2 |
Quart | 0.99 |
Pint | 0.99 |
Teaspoon | 0.79 | tsp
Tablespoon | 0.79 | tbsp
Milliliter | 0.79 | millilitre, ml
Kelvin | 0.79 |
Watt | 0.79 |
Light-Year | 0.79 | light year, lightyear
Degree | 0.59 |
Volt | 0.59 |
Year | 0.59 |
Ampere | 0.49 | amp, amps
Joule | 0.49 |
Newton | 0.49 |
Day | 0.49 |
Acre | 0.49 |
Calorie | 0.49 |
Hertz | 0.39 | hz
Week | 0.39 |
Mole | 0.39 |
Byte | 0.39 | megabyte, gigabyte, kilobyte, terabyte
Horsepower | 0.39 |
Month | 0.3 |
Hectare | 0.3 |
Pascal | 0.3 |
Ohm | 0.3 |
Knot | 0.3 |
Fathom | 0.3 |
Furlong | 0.3 |
Stone | 0.3 |
Decibel | 0.3 |
Parsec | 0.3 |
Decade | 0.2 |
Century | 0.2 |
League | 0.2 |
Nautical Mile | 0.2 |
Carat | 0.2 | karat
Astronomical Unit | 0.15 | au
Nanometer | 0.15 | nanometre
Cubit | 0.15 |
Angstrom | 0.099 |
Micrometer | 0.099 | micron
Lumen | 0.099 |
Bit | 0.099 |
Hand | 0.099 |
Bushel | 0.099 |
Barrel | 0.099 |
PSI | 0.099 | pounds per square inch
Kilowatt | 0.099 | kilowatt hour, kwh
Fortnight | 0.099 |
Tesla | 0.079 |
Mach | 0.079 |
Candela | 0.049 |
Coulomb | 0.049 |
Rod | 0.049 | perch
Hogshead | 0.049 |
Smoot | 0.049 |
Bar | 0.049 |
Atmosphere | 0.049 | atm
RPM | 0.049 |
BTU | 0.049 | british thermal unit
Millennium | 0.049 |
Nanosecond | 0.049 |
Millisecond | 0.049 |
Weber | 0.03 |
Henry | 0.03 |
Farad | 0.03 |
Sievert | 0.03 |
Lux | 0.03 |
Chain | 0.03 |
Peck | 0.03 |
Grain | 0.03 |
Siemens | 0.02 |
Becquerel | 0.02 |
Erg | 0.02 |
Dyne | 0.02 |
Gill | 0.02 |
Dram | 0.02 |
Cord | 0.02 |
Torr | 0.02 |
Microsecond | 0.02 |
`,
  },
  {
    id: "the-garage-1",
    prompt: "Name a part of a car",
    hint: "Under the hood or anywhere else.",
    answers: `
Engine | 14.2 | motor | obvious
Tires | 10.2 | tire, tyre, tyres | obvious
Wheel | 8.1 | wheels | obvious
Steering Wheel | 6.1 |
Brakes | 6.1 | brake
Battery | 4.1 |
Transmission | 3.6 | gearbox
Windshield | 3 | windscreen
Headlights | 2.5 | headlight, headlamps
Bumper | 2.5 |
Seats | 2 | seat
Muffler | 2 | silencer
Radiator | 2 |
Exhaust | 1.5 | exhaust pipe, tailpipe
Hood | 1.5 | bonnet
Spark Plug | 1.5 | spark plugs
Windshield Wipers | 1.5 | wipers, wiper
Trunk | 1.2 | boot
Doors | 1.2 | door
Mirror | 1.2 | rear view mirror, side mirror, wing mirror
Alternator | 1.2 |
Axle | 1 |
Carburetor | 1 | carburettor, carb
Gas Tank | 1 | fuel tank, petrol tank
Clutch | 1 |
Pistons | 0.81 | piston
Horn | 0.81 |
Seatbelt | 0.81 | seat belt
Airbag | 0.81 | airbags
Dashboard | 0.81 | dash
Gear Shift | 0.61 | gear stick, gearstick, shifter, stick shift
Shock Absorbers | 0.61 | shocks, shock absorber, struts
Oil Filter | 0.51 |
Suspension | 0.51 |
Catalytic Converter | 0.51 | catalytic
Fuel Pump | 0.41 |
Air Filter | 0.41 |
Timing Belt | 0.41 | cambelt
Crankshaft | 0.41 |
Starter | 0.41 | starter motor
Gas Pedal | 0.41 | accelerator
Brake Pads | 0.41 | brake pad
Hubcap | 0.41 | hub cap
Rims | 0.41 | rim
Fender | 0.41 |
Taillights | 0.41 | tail lights, brake lights
Turbocharger | 0.41 | turbo
Speedometer | 0.41 |
Camshaft | 0.3 |
Drive Shaft | 0.3 | driveshaft
Grille | 0.3 | grill
License Plate | 0.3 | number plate
Differential | 0.3 |
Ignition | 0.3 |
Glove Box | 0.3 | glovebox, glove compartment
Chassis | 0.3 | frame
Handbrake | 0.3 | parking brake, emergency brake, e brake
Fan Belt | 0.2 | serpentine belt
Rotor | 0.2 | brake disc, brake rotor
Cylinder | 0.2 |
Odometer | 0.2 |
Sunroof | 0.2 |
Cup Holder | 0.2 |
Spoiler | 0.2 |
Supercharger | 0.15 |
Valve | 0.15 |
Head Gasket | 0.15 |
Thermostat | 0.15 |
Water Pump | 0.15 |
Distributor | 0.15 |
Radio | 0.15 | stereo
Tachometer | 0.1 |
Manifold | 0.1 | intake manifold, exhaust manifold
Fuel Injector | 0.1 | injector
Dipstick | 0.1 |
Antenna | 0.1 | aerial
Spare Tire | 0.1 | spare
Flywheel | 0.081 |
Oil Pan | 0.081 |
Steering Column | 0.051 |
Tie Rod | 0.051 |
Mud Flaps | 0.051 | mudflap, mudflaps
Lug Nuts | 0.051 | lug nut
Ball Joint | 0.03 |
Control Arm | 0.03 |
Sway Bar | 0.03 |
Cigarette Lighter | 0.03 |
`,
  },
  {
    id: "the-garage-2",
    prompt: "Name a hand tool",
    hint: "Things in the toolbox that don't plug in.",
    answers: `
Hammer | 22.9 | | obvious
Screwdriver | 18.7 | | obvious
Wrench | 12.5 | spanner | obvious
Pliers | 7.3 |
Saw | 6.2 | handsaw, hand saw
Tape Measure | 4.2 | measuring tape
Level | 3.1 | spirit level
Chisel | 2.6 |
Allen Key | 2.1 | allen wrench, hex key
Mallet | 1.6 |
Crowbar | 1.6 | pry bar
Clamp | 1.2 |
Utility Knife | 1.2 | box cutter, stanley knife
File | 1 |
Hacksaw | 1 |
Socket Wrench | 1 | ratchet, socket
Axe | 0.83 | ax
Sledgehammer | 0.83 | sledge hammer
Vise Grips | 0.62 | locking pliers
Wire Cutters | 0.62 |
Shovel | 0.62 |
Hatchet | 0.42 |
Trowel | 0.42 |
Plane | 0.42 | hand plane, block plane
Vise | 0.42 | vice
Square | 0.31 | try square, speed square
Awl | 0.31 |
Pipe Wrench | 0.31 |
Pickaxe | 0.31 | pick
Sandpaper | 0.31 |
Monkey Wrench | 0.31 |
Ruler | 0.31 |
Tin Snips | 0.21 | snips
Wire Strippers | 0.21 |
Putty Knife | 0.21 |
Rake | 0.21 |
Pruning Shears | 0.21 | secateurs
Paintbrush | 0.21 | paint brush
Hand Drill | 0.21 | brace
Bolt Cutters | 0.21 |
Adjustable Wrench | 0.21 | crescent wrench
Needle-Nose Pliers | 0.21 | needle nose pliers
Multitool | 0.21 | multi tool
Plunger | 0.21 |
Scraper | 0.16 |
Hoe | 0.16 |
Caulking Gun | 0.16 | caulk gun
Stud Finder | 0.16 |
Staple Gun | 0.16 |
Pocket Knife | 0.16 | penknife
Torque Wrench | 0.1 |
Machete | 0.1 |
Chalk Line | 0.083 |
Plumb Bob | 0.083 |
Coping Saw | 0.083 |
Rasp | 0.083 |
Nail Set | 0.052 |
Calipers | 0.052 | caliper
Scythe | 0.052 |
Sickle | 0.052 |
Pitchfork | 0.052 |
Nail Puller | 0.031 |
Center Punch | 0.031 | punch
Tap and Die | 0.031 |
Bow Saw | 0.031 |
Spokeshave | 0.021 |
Drawknife | 0.021 |
Feeler Gauge | 0.021 |
`,
  },
  {
    id: "the-garage-3",
    prompt: "Name a way to get around",
    hint: "Anything that gets you from A to B.",
    answers: `
Car | 16.8 | automobile | obvious
Bus | 10.5 | | obvious
Train | 10.5 | | obvious
Airplane | 9.4 | plane, aeroplane, jet | obvious
Bicycle | 8.4 | bike
Boat | 5.2 |
Motorcycle | 4.2 | motorbike
Walking | 3.1 | walk, on foot
Subway | 3.1 | metro, underground, tube
Taxi | 2.6 | cab
Helicopter | 2.6 |
Truck | 2.1 | lorry
Ship | 2.1 |
Scooter | 1.6 |
Skateboard | 1.6 |
Horse | 1.6 | horseback
Tram | 1 | streetcar, trolley
Van | 1 |
Ferry | 1 |
Rocket | 1 | spaceship, space shuttle
Hot Air Balloon | 0.84 | balloon
Rollerblades | 0.63 | roller skates, inline skates
Camel | 0.42 |
Canoe | 0.42 |
Cable Car | 0.42 |
Monorail | 0.42 |
Rickshaw | 0.42 | tuk tuk, auto rickshaw
Kayak | 0.31 |
Gondola | 0.31 |
Segway | 0.31 |
Carriage | 0.31 | horse and carriage, stagecoach
Sled | 0.31 | sledge, sleigh
Snowmobile | 0.31 |
Hovercraft | 0.31 |
Blimp | 0.31 | airship, zeppelin
Unicycle | 0.31 |
Running | 0.31 | run, jogging
Elephant | 0.21 |
Glider | 0.21 |
Jet Pack | 0.21 | jetpack
Tricycle | 0.21 |
Golf Cart | 0.21 |
Submarine | 0.21 |
Moped | 0.21 |
Bullet Train | 0.21 | high speed rail, shinkansen
Dog Sled | 0.16 |
Tractor | 0.16 |
Ski Lift | 0.1 | chairlift
Escalator | 0.1 |
Elevator | 0.1 | lift
Yacht | 0.1 |
Jet Ski | 0.1 |
Ambulance | 0.1 |
Limousine | 0.1 | limo
RV | 0.1 | camper, motorhome
Wheelchair | 0.1 |
Swimming | 0.1 | swim
Funicular | 0.084 |
Zip Line | 0.084 | zipline
Parachute | 0.084 |
Hang Glider | 0.052 |
Hyperloop | 0.052 |
Pogo Stick | 0.052 |
Raft | 0.052 |
Hitchhiking | 0.052 | hitchhike
Moving Walkway | 0.031 | travelator
Ox Cart | 0.031 | oxcart
Paraglider | 0.031 | paragliding
`,
  },
  {
    id: "jungle-outpost-1",
    prompt: "Name a snake",
    hint: "Venomous or harmless.",
    answers: `
Python | 16.2 | | obvious
Cobra | 16.2 | | obvious
Rattlesnake | 13.9 | rattler | obvious
Anaconda | 10.4 | | obvious
Boa Constrictor | 5.8 | boa
Black Mamba | 5.8 | mamba
King Cobra | 4.6 |
Garter Snake | 3.5 | garden snake, garter
Viper | 2.9 |
Copperhead | 2.3 |
Corn Snake | 2.3 |
Coral Snake | 1.7 |
Cottonmouth | 1.4 | water moccasin
Adder | 1.2 |
Sea Snake | 0.92 |
Taipan | 0.92 | inland taipan
King Snake | 0.92 | kingsnake
Ball Python | 0.92 | royal python
Green Mamba | 0.69 |
Milk Snake | 0.69 |
Reticulated Python | 0.46 |
Puff Adder | 0.46 |
Hognose | 0.46 | hognose snake, hog nosed snake
Sidewinder | 0.46 |
Gaboon Viper | 0.35 |
Asp | 0.35 |
Krait | 0.35 |
Boomslang | 0.35 |
Rat Snake | 0.35 |
Brown Snake | 0.35 | eastern brown snake
Diamondback | 0.35 | western diamondback, eastern diamondback
Burmese Python | 0.35 |
Bushmaster | 0.23 |
Fer-de-Lance | 0.23 | fer de lance
Green Tree Python | 0.23 |
Tiger Snake | 0.23 |
Death Adder | 0.17 |
Bull Snake | 0.12 | gopher snake
Grass Snake | 0.12 |
Water Snake | 0.12 |
Pit Viper | 0.12 |
Titanoboa | 0.12 |
Mojave Rattlesnake | 0.058 | mojave green
Flying Snake | 0.058 |
Emerald Tree Boa | 0.058 |
Racer | 0.058 |
Whip Snake | 0.058 |
Saw-Scaled Viper | 0.035 | saw scaled viper
Vine Snake | 0.035 |
Horned Viper | 0.035 |
Eyelash Viper | 0.035 |
Russell's Viper | 0.035 | russells viper
Rinkhals | 0.023 |
Massasauga | 0.023 |
Blind Snake | 0.023 |
Rubber Boa | 0.023 |
Rosy Boa | 0.023 |
Habu | 0.023 |
Sunbeam Snake | 0.012 |
Wolf Snake | 0.012 |
`,
  },
  {
    id: "jungle-outpost-2",
    prompt: "Name a primate",
    hint: "Apes, monkeys and their relatives. Name the kind, not just \"monkey\".",
    answers: `
Gorilla | 21.6 | | obvious
Chimpanzee | 19.2 | chimp | obvious
Orangutan | 12 | orang utan, orangutang | obvious
Baboon | 7.2 |
Lemur | 6 | ring tailed lemur
Human | 3.6 | humans, homo sapiens, people
Capuchin | 3.6 |
Gibbon | 3.6 |
Bonobo | 3.6 |
Mandrill | 3 |
Spider Monkey | 2.4 |
Howler Monkey | 2.4 | howler
Macaque | 1.8 | rhesus monkey, rhesus macaque
Marmoset | 1.8 |
Tamarin | 1.2 | golden lion tamarin
Squirrel Monkey | 1.2 |
Proboscis Monkey | 0.96 |
Snow Monkey | 0.72 | japanese macaque
Aye-Aye | 0.72 | aye aye
Tarsier | 0.72 |
Loris | 0.48 | slow loris
Bush Baby | 0.48 | galago
Colobus | 0.36 |
Gelada | 0.24 |
Vervet | 0.18 |
Langur | 0.18 |
Snub-Nosed Monkey | 0.12 | snub nosed monkey, golden snub nosed monkey
Siamang | 0.096 |
Uakari | 0.06 |
Saki | 0.06 |
Titi | 0.06 |
Owl Monkey | 0.06 | night monkey
Woolly Monkey | 0.06 |
Drill | 0.06 |
Sifaka | 0.06 |
Gigantopithecus | 0.06 |
Mangabey | 0.036 |
Indri | 0.036 |
Barbary Macaque | 0.036 | barbary ape
Guenon | 0.024 |
Patas Monkey | 0.012 |
`,
  },
  {
    id: "jungle-outpost-3",
    prompt: "Name a river",
    hint: "Any river on Earth.",
    answers: `
Nile | 18.4 | | obvious
Amazon | 16.4 | | obvious
Mississippi | 12.3 | | obvious
Thames | 5.1 |
Yangtze | 3.1 | chang jiang, yangtse
Danube | 3.1 |
Colorado | 3.1 |
Rhine | 2.6 |
Ganges | 2.6 | ganga
Missouri | 2 |
Hudson | 2 |
Seine | 2 |
Rio Grande | 2 | rio bravo
Ohio | 1.5 |
Euphrates | 1.5 |
Tigris | 1.5 |
Volga | 1 |
Jordan | 1 |
Congo | 1 |
Yellow River | 1 | huang he, yellow
Mekong | 1 |
Columbia | 1 |
Potomac | 1 |
Tiber | 0.82 |
Indus | 0.61 |
Niger | 0.61 |
Zambezi | 0.61 |
Snake | 0.51 |
Delaware | 0.51 |
Yukon | 0.51 |
St. Lawrence | 0.51 | saint lawrence, st lawrence
Arkansas | 0.41 |
Tennessee | 0.41 |
Loire | 0.41 |
Red River | 0.31 | red
Rhone | 0.31 |
Elbe | 0.31 |
Po | 0.31 |
Shannon | 0.31 |
Charles | 0.31 |
Chicago | 0.31 |
Orinoco | 0.31 |
Murray | 0.31 |
Brahmaputra | 0.31 |
Sacramento | 0.2 |
Susquehanna | 0.2 |
Ob | 0.2 |
Parana | 0.2 |
Rubicon | 0.2 |
Limpopo | 0.15 |
Dnieper | 0.15 |
Platte | 0.1 |
Brazos | 0.1 |
Lena | 0.1 |
Yenisei | 0.1 |
Amur | 0.1 |
Darling | 0.1 |
Irrawaddy | 0.1 |
Orange | 0.1 |
Tagus | 0.1 |
Don | 0.1 |
Severn | 0.1 |
Avon | 0.1 |
Liffey | 0.1 |
Mersey | 0.1 |
Blue Nile | 0.1 |
White Nile | 0.1 |
Ebro | 0.082 |
Vistula | 0.082 |
Arno | 0.082 |
Mackenzie | 0.082 |
Oder | 0.051 |
Douro | 0.051 |
Clyde | 0.051 |
Trent | 0.051 |
Tyne | 0.051 |
Spree | 0.051 |
Moselle | 0.051 |
Neva | 0.051 |
Fraser | 0.051 |
Rio Negro | 0.051 |
Okavango | 0.051 |
Main | 0.031 |
Madeira | 0.031 |
Sao Francisco | 0.031 |
Yamuna | 0.031 |
Han | 0.031 |
Pearl | 0.031 |
Chao Phraya | 0.031 |
Allegheny | 0.031 |
Wabash | 0.031 |
Connecticut | 0.031 |
Pecos | 0.031 |
Willamette | 0.031 |
Nelson | 0.02 |
Kaveri | 0.02 |
Godavari | 0.02 |
Li | 0.02 |
Monongahela | 0.02 |
Cumberland | 0.02 |
Klondike | 0.02 |
Gila | 0.02 |
Salween | 0.01 |
Kanawha | 0.01 |
`,
  },
  {
    id: "all-night-diner-1",
    prompt: "Name a breakfast food",
    hint: "Morning plates from anywhere. Drinks don't count.",
    answers: `
Pancakes | 14.2 | pancake, hotcakes, flapjacks | obvious
Eggs | 12.2 | egg, scrambled eggs, fried eggs, boiled eggs | obvious
Bacon | 10.1 | | obvious
Waffles | 8.1 | waffle
Cereal | 7.1 | corn flakes
Toast | 6.1 |
Oatmeal | 4.1 | porridge, oats
French Toast | 4.1 |
Sausage | 3 | sausages
Bagel | 3 |
Omelette | 3 | omelet
Hash Browns | 3 | hashbrowns, hash brown
Yogurt | 2 | yoghurt
Croissant | 1.5 |
Muffin | 1.5 |
Granola | 1.5 |
Biscuits and Gravy | 1.2 | biscuits, biscuit and gravy
Breakfast Burrito | 1 |
Avocado Toast | 1 |
Eggs Benedict | 1 | benedict
Fruit | 0.81 |
Smoothie | 0.81 |
Grits | 0.81 |
Donut | 0.81 | doughnut
Crepes | 0.61 | crepe
Cinnamon Roll | 0.51 |
Ham | 0.41 |
Huevos Rancheros | 0.41 |
Full English | 0.41 | english breakfast, fry up
Breakfast Sandwich | 0.41 |
Hash | 0.3 | corned beef hash
Quiche | 0.3 |
Frittata | 0.3 |
Chilaquiles | 0.3 |
Shakshuka | 0.3 |
Pop-Tarts | 0.3 | pop tarts, poptarts
Beans on Toast | 0.2 |
Congee | 0.2 | jook
Pastry | 0.2 |
Danish | 0.2 |
Scone | 0.2 |
Chicken and Waffles | 0.2 |
Muesli | 0.2 |
Acai Bowl | 0.2 | acai
Parfait | 0.2 |
Breakfast Tacos | 0.2 | breakfast taco
Black Pudding | 0.1 |
Dim Sum | 0.1 |
Miso Soup | 0.1 |
Crumpet | 0.1 |
Cream of Wheat | 0.1 |
Steak and Eggs | 0.1 |
Kippers | 0.051 |
Natto | 0.051 |
Toaster Strudel | 0.051 |
Cottage Cheese | 0.051 |
Arepa | 0.051 |
Paratha | 0.051 |
Idli | 0.051 |
Dosa | 0.051 |
Dutch Baby | 0.051 |
Beignet | 0.051 |
Tamagoyaki | 0.03 | tamago
Scrapple | 0.03 |
Bubble and Squeak | 0.03 |
Egg in a Basket | 0.03 | eggs in a basket
Kolache | 0.03 |
Kedgeree | 0.02 |
Pan con Tomate | 0.02 |
Menemen | 0.02 |
Poha | 0.02 |
Upma | 0.02 |
Johnnycake | 0.01 |
`,
  },
  {
    id: "all-night-diner-2",
    prompt: "Name a sauce or condiment",
    hint: "Squeeze it, dip it or pour it.",
    answers: `
Ketchup | 23.2 | catsup | obvious
Mustard | 12.7 | | obvious
Mayonnaise | 10.5 | mayo | obvious
Ranch | 6.3 | ranch dressing
Barbecue Sauce | 6.3 | bbq, bbq sauce, barbecue
Hot Sauce | 4.2 |
Soy Sauce | 4.2 | soy
Salsa | 3.2 |
Relish | 2.6 |
Sriracha | 2.1 |
Pesto | 1.6 |
Gravy | 1.6 |
Marinara | 1.6 | tomato sauce, pasta sauce
Hollandaise | 1.1 |
Tartar Sauce | 1.1 | tartare sauce, tartar
Honey Mustard | 1.1 |
Teriyaki | 1.1 | teriyaki sauce
Alfredo | 1.1 | alfredo sauce
Guacamole | 1.1 | guac
Buffalo Sauce | 0.84 | buffalo
Worcestershire | 0.84 | worcestershire sauce, worcester sauce
Hummus | 0.63 |
Thousand Island | 0.63 |
Tabasco | 0.63 |
Vinegar | 0.53 |
Olive Oil | 0.42 |
Aioli | 0.42 |
Chimichurri | 0.42 |
Hoisin | 0.42 |
Tzatziki | 0.42 |
Blue Cheese Dressing | 0.32 | blue cheese
Fish Sauce | 0.32 | nam pla
Horseradish | 0.32 |
Wasabi | 0.32 |
Chutney | 0.32 | mango chutney
Cranberry Sauce | 0.32 |
Sweet and Sour | 0.32 | sweet and sour sauce
Sour Cream | 0.32 |
Maple Syrup | 0.32 | syrup
Oyster Sauce | 0.21 |
Apple Sauce | 0.21 | applesauce
Gochujang | 0.21 |
Tahini | 0.21 |
Bechamel | 0.21 | white sauce
Cocktail Sauce | 0.21 |
Sweet Chili | 0.21 | sweet chili sauce, sweet chilli
Mole | 0.21 |
Queso | 0.21 | nacho cheese, cheese sauce
Vinaigrette | 0.21 | italian dressing
Caesar Dressing | 0.21 | caesar
Pico de Gallo | 0.21 |
Honey | 0.21 |
Harissa | 0.16 |
Mint Sauce | 0.11 |
Remoulade | 0.11 |
Chili Oil | 0.11 | chilli oil, chili crisp
Brown Sauce | 0.11 | hp sauce
Steak Sauce | 0.11 | a1
Peri-Peri | 0.11 | piri piri, peri peri
Jam | 0.11 | jelly
Peanut Butter | 0.11 |
Sambal | 0.084 |
Ponzu | 0.084 |
Miso | 0.053 |
Bearnaise | 0.053 |
Salsa Verde | 0.053 |
Enchilada Sauce | 0.053 |
Vegemite | 0.053 | marmite
Fry Sauce | 0.053 |
Duck Sauce | 0.053 | plum sauce
Tamari | 0.032 |
Romesco | 0.021 |
Piccalilli | 0.021 |
XO Sauce | 0.021 |
Toum | 0.021 |
Aji Amarillo | 0.021 | aji
Jerk Sauce | 0.021 |
Zhug | 0.011 | schug
Comeback Sauce | 0.011 |
Mumbo Sauce | 0.011 |
`,
  },
  {
    id: "all-night-diner-3",
    prompt: "Name a soup",
    hint: "Any bowl, hot or cold. Stews count.",
    answers: `
Chicken Noodle | 23.9 | chicken noodle soup, chicken soup | obvious
Tomato | 15.2 | tomato soup | obvious
Minestrone | 5.4 |
Clam Chowder | 5.4 | chowder, new england clam chowder
French Onion | 5.4 | onion soup, onion
Broccoli Cheddar | 3.3 | broccoli cheese, broccoli
Pho | 3.3 |
Ramen | 3.3 |
Miso | 3.3 |
Split Pea | 2.7 | pea soup, pea
Potato | 2.2 | potato leek, leek and potato
Vegetable | 2.2 | veggie, vegetable soup
Lentil | 1.6 |
Chili | 1.6 | chilli, chili con carne
Gazpacho | 1.6 |
Gumbo | 1.6 |
Mushroom | 1.6 | cream of mushroom
Butternut Squash | 1.6 | squash
Beef Stew | 1.1 | stew
Borscht | 1.1 | borsch
Wonton | 1.1 | won ton
Egg Drop | 1.1 |
Hot and Sour | 0.87 |
Matzo Ball | 0.87 | matzah ball
Tortilla | 0.87 |
Lobster Bisque | 0.87 | bisque
Pumpkin | 0.54 |
Tom Yum | 0.54 |
Pozole | 0.43 | posole
Bouillabaisse | 0.43 |
Goulash | 0.43 |
Italian Wedding | 0.43 | wedding soup
Menudo | 0.33 |
Mulligatawny | 0.33 |
Vichyssoise | 0.33 |
Laksa | 0.33 |
Bean | 0.33 | bean soup, black bean
Tom Kha | 0.22 | tom kha gai
Udon | 0.22 |
Pasta e Fagioli | 0.22 | pasta fagioli
Zuppa Toscana | 0.22 |
Bone Broth | 0.22 | broth
Alphabet | 0.22 | alphabet soup
Avgolemono | 0.11 |
Consomme | 0.11 |
Cabbage | 0.11 |
Cream of Chicken | 0.11 |
Oxtail | 0.11 |
Cock-a-Leekie | 0.054 | cock a leekie
Bird's Nest | 0.054 | birds nest
Sancocho | 0.054 |
Cioppino | 0.054 |
Cullen Skink | 0.033 |
Callaloo | 0.033 |
Caldo Verde | 0.033 |
Harira | 0.033 |
Kimchi Jjigae | 0.033 | kimchi stew
Sinigang | 0.033 |
Solyanka | 0.022 |
Shchi | 0.022 |
Okroshka | 0.022 |
Tteokguk | 0.022 |
Sundubu | 0.022 | sundubu jjigae
Soto | 0.022 |
Bun Bo Hue | 0.022 |
Tinola | 0.011 |
Ajiaco | 0.011 |
`,
  },
  {
    id: "arcade-1",
    prompt: "Name a video game console",
    hint: "Home or handheld, any generation.",
    answers: `
PlayStation | 14.6 | ps1, playstation 1, psx, ps one | obvious
Nintendo Switch | 11 | switch | obvious
Xbox | 11 | original xbox | obvious
PlayStation 2 | 5.5 | ps2
PlayStation 5 | 5.5 | ps5
PlayStation 4 | 4.6 | ps4
Xbox 360 | 4.6 | 360
Wii | 4.6 | nintendo wii
Nintendo 64 | 3.7 | n64
Game Boy | 3.7 | gameboy
PlayStation 3 | 2.7 | ps3
NES | 2.7 | nintendo entertainment system, nintendo
Xbox One | 2.7 |
SNES | 2.3 | super nintendo, super nes
GameCube | 2.3 | game cube
Nintendo DS | 2.3 | ds
Sega Genesis | 1.8 | genesis, mega drive, sega mega drive, sega
Atari 2600 | 1.8 | atari
Xbox Series X | 1.8 | series x, xbox series s, series s
Nintendo 3DS | 1.4 | 3ds
Nintendo Switch 2 | 1.4 | switch 2
PSP | 1.1 | playstation portable
Wii U | 0.91 |
Game Boy Advance | 0.91 | gba
Dreamcast | 0.91 | sega dreamcast
Steam Deck | 0.91 |
Game Boy Color | 0.46 | gbc
Sega Saturn | 0.37 | saturn
PS Vita | 0.37 | vita, playstation vita
Game Gear | 0.27 | sega game gear
Virtual Boy | 0.27 |
Master System | 0.18 | sega master system
Neo Geo | 0.18 |
Meta Quest | 0.18 | oculus quest, quest, oculus
TurboGrafx-16 | 0.14 | turbografx, turbografx 16
Atari Jaguar | 0.14 | jaguar
3DO | 0.091 |
ColecoVision | 0.091 | coleco
Intellivision | 0.091 |
Magnavox Odyssey | 0.091 | odyssey
Pong | 0.091 | home pong
Atari Lynx | 0.046 | lynx
Ouya | 0.046 |
Sega CD | 0.046 |
Game & Watch | 0.046 | game and watch
Nintendo DSi | 0.046 | dsi
Stadia | 0.046 |
Sega 32X | 0.027 | 32x
N-Gage | 0.027 | ngage
Atari 7800 | 0.027 |
ROG Ally | 0.027 |
Atari 5200 | 0.018 |
Vectrex | 0.018 |
Playdate | 0.018 |
Neo Geo Pocket | 0.018 |
CD-i | 0.018 | cdi, philips cdi
Pippin | 0.009 |
Evercade | 0.009 |
WonderSwan | 0.009 |
`,
  },
  {
    id: "arcade-2",
    prompt: "Name a card game",
    hint: "Played with a deck, any deck.",
    answers: `
Poker | 15.9 | texas holdem, hold em | obvious
Uno | 13.9 | | obvious
Solitaire | 9.9 | patience, klondike | obvious
Go Fish | 8 | | obvious
Blackjack | 7 | twenty one, 21
War | 5 |
Rummy | 4 | gin rummy, gin
Old Maid | 3 |
Crazy Eights | 3 | crazy 8s, crazy 8
Spades | 3 |
Hearts | 3 |
Bridge | 2.5 |
Euchre | 1.5 |
Magic: The Gathering | 1.2 | magic, mtg, magic the gathering
Speed | 0.99 |
Slapjack | 0.99 |
Egyptian Ratscrew | 0.99 | egyptian rat screw, ers
Cribbage | 0.99 |
Canasta | 0.99 |
Baccarat | 0.99 |
Spoons | 0.99 |
Pokemon | 0.99 | pokemon cards, pokemon tcg
Spit | 0.8 |
Pinochle | 0.8 |
Snap | 0.8 |
Yu-Gi-Oh! | 0.8 | yugioh, yu gi oh
Exploding Kittens | 0.8 |
Cheat | 0.6 | bs, i doubt it
President | 0.6 | scum
Skip-Bo | 0.6 | skip bo, skipbo
Phase 10 | 0.6 | phase ten
Cards Against Humanity | 0.6 |
Kings in the Corner | 0.4 | kings corner
Apples to Apples | 0.4 |
Whist | 0.3 |
Concentration | 0.3 | memory, pairs
Spider Solitaire | 0.3 | spider
Durak | 0.2 |
Pitch | 0.2 |
FreeCell | 0.2 | free cell
Rook | 0.099 |
Oh Hell | 0.099 | oh heck
Nertz | 0.099 | pounce
Hand and Foot | 0.099 |
Golf | 0.099 |
Pig | 0.099 |
Three Card Monte | 0.099 |
Dutch Blitz | 0.099 |
Sushi Go | 0.099 |
Hearthstone | 0.099 |
Skat | 0.05 |
Tarot | 0.05 | tarock
Scopa | 0.05 |
Briscola | 0.05 |
Big Two | 0.05 |
Hanafuda | 0.05 |
Beggar My Neighbour | 0.05 | beggar my neighbor
Hanabi | 0.05 |
Love Letter | 0.05 |
Gwent | 0.05 |
Coup | 0.05 |
Fluxx | 0.05 |
Munchkin | 0.05 |
Trash | 0.05 |
Sheepshead | 0.03 |
Teen Patti | 0.03 |
Mau-Mau | 0.03 | mau mau
Bang! | 0.03 | bang
Mille Bornes | 0.03 |
Pit | 0.03 |
Bezique | 0.02 |
Piquet | 0.02 |
Belote | 0.02 |
Tien Len | 0.02 |
Daifugo | 0.02 |
Klaverjas | 0.01 |
Mus | 0.01 |
Koi-Koi | 0.01 | koi koi
Flinch | 0.01 |
Authors | 0.01 |
`,
  },
  {
    id: "arcade-3",
    prompt: "Name a programming language",
    hint: "Code that runs somewhere. HTML and CSS are welcome too.",
    answers: `
Python | 21.5 | | obvious
JavaScript | 15.6 | js | obvious
Java | 11.7 | | obvious
C++ | 7.8 | cpp, c plus plus
HTML | 3.9 |
C | 4.9 |
C# | 4.9 | c sharp, csharp
SQL | 2.4 | sequel
Ruby | 2.4 |
Swift | 2 |
Rust | 2 |
PHP | 2 |
CSS | 1.5 |
Go | 1.5 | golang
TypeScript | 1.5 | ts
Scratch | 1.5 |
Kotlin | 1.2 |
R | 0.98 |
Perl | 0.78 |
Lua | 0.78 |
Assembly | 0.78 | asm, assembly language
MATLAB | 0.59 |
Fortran | 0.59 |
COBOL | 0.59 |
BASIC | 0.59 | visual basic, vb
Haskell | 0.49 |
Pascal | 0.39 |
Lisp | 0.39 |
Objective-C | 0.39 | objective c
Bash | 0.39 | shell
Scala | 0.29 |
Dart | 0.29 |
Julia | 0.2 |
Elixir | 0.2 |
Erlang | 0.15 |
Prolog | 0.15 |
Brainfuck | 2 | brainf | fools-gold
Clojure | 0.098 |
PowerShell | 0.098 |
Logo | 0.098 |
Scheme | 0.078 |
Groovy | 0.049 |
F# | 0.049 | f sharp
OCaml | 0.049 |
Zig | 0.049 |
Delphi | 0.049 |
Ada | 0.049 |
Smalltalk | 0.049 |
Solidity | 0.049 |
Racket | 0.029 |
Verilog | 0.029 |
VHDL | 0.029 |
ALGOL | 0.029 |
SAS | 0.029 |
Elm | 0.02 |
Nim | 0.02 |
Crystal | 0.02 |
APL | 0.02 |
Forth | 0.02 |
GDScript | 0.02 |
Mojo | 0.02 |
LOLCODE | 0.02 |
Haxe | 0.01 |
Simula | 0.01 |
Whitespace | 0.01 |
Befunge | 0.01 |
Carbon | 0.01 |
`,
  },
  {
    id: "lighthouse-1",
    prompt: "Name an ocean or sea",
    hint: "Oceans, seas, gulfs and bays.",
    answers: `
Pacific | 21.3 | | obvious
Atlantic | 17.4 | | obvious
Indian | 9.7 | | obvious
Arctic | 7.7 | | obvious
Mediterranean | 6.8 | mediterranean sea, med
Southern | 3.9 | antarctic ocean, antarctic
Caribbean | 3.9 | caribbean sea
Dead Sea | 3.9 | dead
Red Sea | 2.9 | red
Black Sea | 2.4 | black
Caspian Sea | 1.9 | caspian
North Sea | 1.9 |
Gulf of Mexico | 1.9 | gulf
Baltic Sea | 1.4 | baltic
Bering Sea | 0.97 | bering
South China Sea | 0.97 | south china
Aegean Sea | 0.97 | aegean
Sea of Japan | 0.77 | east sea
Arabian Sea | 0.77 |
Adriatic Sea | 0.77 | adriatic
Coral Sea | 0.58 |
Sargasso Sea | 0.58 | sargasso
Persian Gulf | 0.58 | arabian gulf
Bay of Bengal | 0.48 |
Tasman Sea | 0.39 | tasman
Hudson Bay | 0.39 |
Irish Sea | 0.39 |
Ionian Sea | 0.29 | ionian
Yellow Sea | 0.29 |
East China Sea | 0.29 |
English Channel | 0.29 | la manche
Tyrrhenian Sea | 0.19 | tyrrhenian
Philippine Sea | 0.19 |
Barents Sea | 0.19 | barents
Aral Sea | 0.19 | aral
Sea of Galilee | 0.19 | galilee
Sea of Okhotsk | 0.14 | okhotsk
Ligurian Sea | 0.097 | ligurian
Java Sea | 0.097 |
Beaufort Sea | 0.097 | beaufort
Weddell Sea | 0.097 | weddell
Ross Sea | 0.097 |
Labrador Sea | 0.097 |
Norwegian Sea | 0.097 |
Greenland Sea | 0.097 |
Gulf of Aden | 0.097 |
Gulf of Alaska | 0.097 |
Gulf of California | 0.097 | sea of cortez
Salton Sea | 0.097 | salton
Bay of Biscay | 0.097 | biscay
Chesapeake Bay | 0.097 | chesapeake
Kara Sea | 0.048 |
Laptev Sea | 0.048 | laptev
Celtic Sea | 0.048 |
Gulf of Thailand | 0.048 |
Andaman Sea | 0.048 | andaman
Salish Sea | 0.048 | salish
Sea of Marmara | 0.048 | marmara
Sea of Azov | 0.048 | azov
Bay of Fundy | 0.048 | fundy
Gulf of Guinea | 0.048 |
Drake Passage | 0.048 |
White Sea | 0.029 |
Mozambique Channel | 0.029 |
Scotia Sea | 0.019 |
Amundsen Sea | 0.019 |
Bismarck Sea | 0.019 |
Solomon Sea | 0.019 |
Arafura Sea | 0.019 | arafura
Timor Sea | 0.019 |
Banda Sea | 0.019 |
Celebes Sea | 0.019 | celebes
Sulu Sea | 0.019 |
Wadden Sea | 0.019 | wadden
Gulf of Bothnia | 0.019 | bothnian sea
Great Australian Bight | 0.019 |
Molucca Sea | 0.01 |
Alboran Sea | 0.01 |
`,
  },
  {
    id: "lighthouse-2",
    prompt: "Name an island",
    hint: "Any island on Earth. Continents don't count.",
    answers: `
Hawaii | 15.4 | big island | obvious
Greenland | 7.7 | | obvious
Iceland | 5.8 | | obvious
Madagascar | 4.8 |
Jamaica | 3.9 |
Ireland | 2.9 |
Great Britain | 2.9 | britain
Bali | 2.9 |
Cuba | 2.9 |
Sicily | 2.4 |
Puerto Rico | 2.4 |
Tahiti | 1.9 |
Fiji | 1.9 |
Maui | 1.9 |
Manhattan | 1.9 | | fools-gold
Long Island | 1.9 |
Borneo | 1.4 |
Sri Lanka | 1.4 |
Galapagos | 1.4 |
Bahamas | 1.4 |
Easter Island | 1.4 | rapa nui
Crete | 1.2 |
Cyprus | 0.96 |
Malta | 0.96 |
Bermuda | 0.96 |
Santorini | 0.96 |
Sumatra | 0.77 |
Java | 0.77 |
Taiwan | 0.77 |
Sardinia | 0.77 |
Bora Bora | 0.77 |
Maldives | 0.77 |
Corsica | 0.58 |
Ibiza | 0.58 |
Aruba | 0.58 |
Barbados | 0.58 |
Tasmania | 0.58 |
Oahu | 0.58 |
Alcatraz | 0.58 |
Mykonos | 0.48 |
Capri | 0.48 |
Majorca | 0.48 | mallorca
Philippines | 0.48 |
Tenerife | 0.39 |
Canary Islands | 0.39 | canaries
Zanzibar | 0.39 |
Mauritius | 0.39 |
Seychelles | 0.39 |
Newfoundland | 0.39 |
Ellis Island | 0.39 |
Staten Island | 0.39 |
Nantucket | 0.39 |
Martha's Vineyard | 0.39 | marthas vineyard
Key West | 0.39 |
Guam | 0.39 |
New Guinea | 0.39 | papua
Singapore | 0.29 |
Vancouver Island | 0.29 |
Baffin Island | 0.29 | baffin
Kauai | 0.29 |
Samoa | 0.29 |
Isle of Man | 0.29 |
Isle of Wight | 0.29 |
Okinawa | 0.29 |
Phuket | 0.29 |
Trinidad | 0.29 | trinidad and tobago
Coney Island | 0.29 |
Tonga | 0.19 |
Skye | 0.19 | isle of skye
Jersey | 0.19 |
Faroe Islands | 0.19 | faroes
Svalbard | 0.19 |
Hokkaido | 0.19 |
Honshu | 0.19 |
St. Lucia | 0.19 | saint lucia, st lucia
Turks and Caicos | 0.19 |
Cayman Islands | 0.19 | grand cayman, caymans
Virgin Islands | 0.19 | british virgin islands, us virgin islands
Prince Edward Island | 0.19 | pei
Guernsey | 0.096 |
Jeju | 0.096 |
Komodo | 0.096 |
Grenada | 0.096 |
Dominica | 0.096 |
Martinique | 0.096 |
Guadeloupe | 0.096 |
Corfu | 0.096 |
Elba | 0.096 |
St. Helena | 0.096 | saint helena, st helena
North Island | 0.096 |
South Island | 0.096 |
Hilton Head | 0.096 |
Mackinac | 0.096 |
Iwo Jima | 0.096 |
Rhodes | 0.14 |
Antigua | 0.14 |
Curacao | 0.14 |
Catalina | 0.14 | santa catalina
Galveston | 0.096 |
Lombok | 0.048 |
Sulawesi | 0.048 |
Mindanao | 0.048 |
Luzon | 0.048 |
St. Barts | 0.048 | saint barthelemy, st barts
Lesbos | 0.048 |
Christmas Island | 0.048 |
Krakatoa | 0.048 |
Cape Breton | 0.048 |
Padre Island | 0.048 | south padre
Kodiak | 0.048 |
Bikini Atoll | 0.048 | bikini
Midway | 0.048 |
Socotra | 0.029 |
Robben Island | 0.029 |
Ellesmere | 0.029 |
Pitcairn | 0.029 |
K'gari | 0.029 | kgari, fraser island
Kangaroo Island | 0.029 |
Tristan da Cunha | 0.019 |
Lampedusa | 0.019 |
Gotland | 0.019 |
Sakhalin | 0.019 |
Victoria Island | 0.019 |
Wake Island | 0.019 |
Norfolk Island | 0.019 |
Lord Howe | 0.019 |
Rottnest | 0.019 |
Wrangel Island | 0.01 |
`,
  },
  {
    id: "lighthouse-3",
    prompt: "Name a fish",
    hint: "Fresh water, salt water or dinner plate.",
    answers: `
Salmon | 13.5 | | obvious
Tuna | 9.6 | | obvious
Goldfish | 7.7 | gold fish | obvious
Trout | 5.8 | rainbow trout
Shark | 4.8 |
Bass | 4.8 | largemouth bass
Cod | 4.8 |
Catfish | 3.8 |
Clownfish | 3.8 | clown fish
Swordfish | 2.4 |
Tilapia | 1.9 |
Halibut | 1.9 |
Carp | 1.9 |
Koi | 1.9 |
Piranha | 1.9 |
Mahi-Mahi | 1.4 | mahi mahi, dorado
Pike | 1.4 |
Perch | 1.4 |
Sardine | 1.4 | sardines
Pufferfish | 1.4 | puffer fish, blowfish, puffer
Betta | 1.4 | betta fish, siamese fighting fish
Mackerel | 1.2 |
Flounder | 1.2 |
Snapper | 1.2 | red snapper
Anchovy | 0.96 | anchovies
Grouper | 0.96 |
Guppy | 0.96 |
Barracuda | 0.77 |
Marlin | 0.77 |
Angelfish | 0.77 |
Eel | 0.77 |
Herring | 0.77 |
Haddock | 0.77 |
Sole | 0.58 |
Sturgeon | 0.58 |
Minnow | 0.48 |
Walleye | 0.48 |
Bluegill | 0.38 |
Pollock | 0.38 |
Sea Bass | 0.38 | chilean sea bass
Stingray | 0.38 | ray
Lionfish | 0.38 |
Anglerfish | 0.38 |
Crappie | 0.29 |
Sunfish | 0.29 | mola
Tetra | 0.29 | neon tetra
Molly | 0.19 |
Oscar | 0.19 |
Cichlid | 0.19 |
Gar | 0.19 | alligator gar
Muskie | 0.19 | muskellunge
Arapaima | 0.19 |
Barramundi | 0.19 |
Flying Fish | 0.19 |
Tang | 0.19 | blue tang
Coelacanth | 0.19 |
Seahorse | 0.19 |
Discus | 0.096 |
Plecostomus | 0.096 | pleco
Snakehead | 0.096 |
Lamprey | 0.096 |
Hagfish | 0.096 |
Mudskipper | 0.096 |
Parrotfish | 0.096 |
Monkfish | 0.096 |
Blobfish | 0.096 |
Sailfish | 0.096 |
Swordtail | 0.048 |
Platy | 0.048 |
Danio | 0.048 | zebrafish
Loach | 0.048 |
Gourami | 0.048 |
Arowana | 0.048 |
Triggerfish | 0.048 |
Wahoo | 0.048 |
Tarpon | 0.048 |
Skate | 0.048 |
Turbot | 0.048 |
Plaice | 0.048 |
Whiting | 0.048 |
Hake | 0.048 |
Yellowtail | 0.048 |
Oarfish | 0.048 |
Char | 0.048 | arctic char
Stonefish | 0.048 |
Wrasse | 0.029 |
Goby | 0.029 |
Bonefish | 0.029 |
Pompano | 0.029 |
Smelt | 0.029 |
Bream | 0.029 |
Lungfish | 0.029 |
Damselfish | 0.019 |
Blenny | 0.019 |
Amberjack | 0.019 |
Cobia | 0.019 |
Opah | 0.019 | moonfish
Viperfish | 0.019 |
Bonito | 0.019 |
Shad | 0.019 |
Grayling | 0.019 |
Whitefish | 0.019 |
Paddlefish | 0.019 |
Scorpionfish | 0.019 |
Roach | 0.01 |
Tench | 0.01 |
Zander | 0.01 |
Bowfin | 0.01 |
Gulper Eel | 0.01 |
`,
  },
  {
    id: "royal-library-1",
    prompt: "Name a fairy tale",
    hint: "Classic stories from any teller.",
    answers: `
Cinderella | 16.4 | | obvious
Snow White | 11 | | obvious
Little Red Riding Hood | 9.1 | red riding hood | obvious
Sleeping Beauty | 7.3 |
Hansel and Gretel | 6.4 | hansel & gretel
Goldilocks and the Three Bears | 5.5 | goldilocks
Jack and the Beanstalk | 5.5 |
Rapunzel | 5.5 |
The Little Mermaid | 3.7 |
Beauty and the Beast | 3.7 |
The Three Little Pigs | 3.7 |
Rumpelstiltskin | 2.7 |
The Frog Prince | 1.8 |
The Princess and the Pea | 1.8 |
The Ugly Duckling | 1.8 |
Pinocchio | 1.4 |
Puss in Boots | 1.1 |
The Gingerbread Man | 1.1 |
Thumbelina | 0.91 |
The Emperor's New Clothes | 0.91 | emperors new clothes
Aladdin | 0.91 |
The Elves and the Shoemaker | 0.55 |
The Snow Queen | 0.55 |
The Pied Piper of Hamelin | 0.55 | pied piper
Peter Pan | 0.55 |
The Tortoise and the Hare | 0.55 | tortoise and the hare
The Three Billy Goats Gruff | 0.55 | billy goats gruff
The Little Match Girl | 0.46 |
Tom Thumb | 0.37 |
The Boy Who Cried Wolf | 0.37 |
Ali Baba and the Forty Thieves | 0.37 | ali baba
Chicken Little | 0.37 | henny penny
The Little Red Hen | 0.37 |
Bluebeard | 0.27 |
The Twelve Dancing Princesses | 0.27 |
The Golden Goose | 0.18 |
The Bremen Town Musicians | 0.18 |
The Steadfast Tin Soldier | 0.18 | tin soldier
Sinbad the Sailor | 0.18 | sinbad
Stone Soup | 0.18 |
The Nightingale | 0.091 |
The Wild Swans | 0.091 |
The Red Shoes | 0.091 |
The Goose Girl | 0.046 |
Snow White and Rose Red | 0.046 | rose red
The Fisherman and His Wife | 0.046 |
Baba Yaga | 0.046 |
Jack the Giant Killer | 0.046 |
Dick Whittington | 0.046 |
Mother Holle | 0.027 |
Momotaro | 0.027 | peach boy
Tam Lin | 0.018 |
East of the Sun and West of the Moon | 0.018 |
Vasilisa the Beautiful | 0.018 | vasilisa
Urashima Taro | 0.018 |
The Tale of the Bamboo Cutter | 0.018 | bamboo cutter, kaguya
Donkeyskin | 0.018 |
The Juniper Tree | 0.018 |
The Six Swans | 0.018 |
Diamonds and Toads | 0.009 |
Tom Tit Tot | 0.009 |
Molly Whuppie | 0.009 |
`,
  },
  {
    id: "royal-library-3",
    prompt: "Name a famous scientist",
    hint: "Any field, any century. Last names work.",
    answers: `
Einstein | 25.3 | albert einstein | obvious
Newton | 15.6 | isaac newton | obvious
Darwin | 5.8 | charles darwin
Tesla | 5.8 | nikola tesla
Curie | 4.9 | marie curie, madame curie
Galileo | 4.9 | galileo galilei
Hawking | 4.9 | stephen hawking
Edison | 2.9 | thomas edison
Neil deGrasse Tyson | 1.5 | degrasse tyson, tyson
Copernicus | 1.5 | nicolaus copernicus
Oppenheimer | 1.5 | robert oppenheimer, j robert oppenheimer
Pasteur | 1.2 | louis pasteur
Mendel | 0.97 | gregor mendel
Faraday | 0.97 | michael faraday
Archimedes | 0.97 |
Bill Nye | 0.97 |
Da Vinci | 0.97 | leonardo da vinci, leonardo
Bohr | 0.78 | niels bohr
Kepler | 0.78 | johannes kepler
Aristotle | 0.78 |
Pythagoras | 0.78 |
Feynman | 0.78 | richard feynman
Franklin (Benjamin) | 0.78 | benjamin franklin, ben franklin, franklin
Sagan | 0.78 | carl sagan
Mendeleev | 0.58 | dmitri mendeleev
Bell | 0.58 | alexander graham bell
Heisenberg | 0.58 | werner heisenberg
Schrodinger | 0.58 | erwin schrodinger
Turing | 0.58 | alan turing
Goodall | 0.49 | jane goodall
Fleming | 0.49 | alexander fleming
Lovelace | 0.49 | ada lovelace
Freud | 0.49 | sigmund freud
Franklin (Rosalind) | 0.39 | rosalind franklin, franklin
Planck | 0.39 | max planck
Maxwell | 0.39 | james clerk maxwell
Hubble | 0.39 | edwin hubble
Rutherford | 0.39 | ernest rutherford
Lavoisier | 0.29 | antoine lavoisier
Hooke | 0.29 | robert hooke
Boyle | 0.29 | robert boyle
Fermi | 0.29 | enrico fermi
Dalton | 0.29 | john dalton
Watson | 0.29 | james watson
Crick | 0.29 | francis crick
Hippocrates | 0.29 |
Euclid | 0.29 |
Nobel | 0.29 | alfred nobel
Pavlov | 0.29 | ivan pavlov
Salk | 0.29 | jonas salk
Carver | 0.29 | george washington carver
Linnaeus | 0.19 | carl linnaeus
Ptolemy | 0.19 |
Brahe | 0.15 | tycho brahe, tycho
Leeuwenhoek | 0.15 | van leeuwenhoek, antonie van leeuwenhoek
Jenner | 0.15 | edward jenner
Hopper | 0.15 | grace hopper
Higgs | 0.15 | peter higgs
Avogadro | 0.15 | amedeo avogadro
Fibonacci | 0.15 |
Ride | 0.097 | sally ride
Carson | 0.097 | rachel carson
Meitner | 0.097 | lise meitner
Dirac | 0.097 | paul dirac
Celsius | 0.097 | anders celsius
Kelvin | 0.097 | lord kelvin
Volta | 0.097 | alessandro volta
Euler | 0.097 | leonhard euler
Gauss | 0.097 | carl friedrich gauss
Descartes | 0.097 | rene descartes
Pascal | 0.097 | blaise pascal
Katherine Johnson | 0.097 | johnson
Noether | 0.049 | emmy noether
Pauli | 0.049 | wolfgang pauli
Fahrenheit | 0.049 |
Ampere | 0.049 |
Ohm | 0.049 | georg ohm
Doppler | 0.049 |
Hertz | 0.049 |
Joule | 0.049 |
Bernoulli | 0.049 |
Leibniz | 0.049 |
Ramanujan | 0.049 |
Lamarck | 0.029 |
Humboldt | 0.029 |
Wallace | 0.029 | alfred russel wallace
Wegener | 0.029 | alfred wegener
Avicenna | 0.029 | ibn sina
Al-Khwarizmi | 0.029 | al khwarizmi
Alhazen | 0.019 | ibn al haytham
Aryabhata | 0.019 |
Raman | 0.019 | cv raman
Bose | 0.019 | satyendra nath bose
Chandrasekhar | 0.019 |
Wu | 0.019 | chien shiung wu
Hutton | 0.019 |
Lyell | 0.019 |
Yukawa | 0.01 |
Tu Youyou | 0.01 |
`,
  },
  {
    id: "pasta-house-1",
    prompt: "Name a pasta shape",
    hint: "Long, short, stuffed or tiny.",
    answers: `
Spaghetti | 21.6 | | obvious
Penne | 11.8 | | obvious
Macaroni | 9.8 | mac, elbow, elbows, elbow macaroni | obvious
Fettuccine | 6.9 | fettucine, fettuccini
Lasagna | 5.9 | lasagne
Ravioli | 5.9 |
Rigatoni | 3.9 |
Linguine | 3.9 | linguini
Fusilli | 2.9 |
Farfalle | 2.9 | bow tie, bowtie, bow ties
Tortellini | 2.9 |
Angel Hair | 2 | capellini
Ziti | 2 |
Gnocchi | 2 |
Rotini | 2 |
Orzo | 1.5 |
Shells | 1.5 | conchiglie, pasta shells
Manicotti | 0.98 |
Cannelloni | 0.98 |
Orecchiette | 0.98 |
Pappardelle | 0.98 |
Tagliatelle | 0.98 |
Bucatini | 0.78 |
Vermicelli | 0.59 |
Ditalini | 0.49 | ditali
Cavatappi | 0.49 |
Gemelli | 0.39 |
Egg Noodles | 0.29 | noodles
Radiatori | 0.29 |
Campanelle | 0.2 |
Rotelle | 0.2 | wagon wheels, ruote
Paccheri | 0.2 |
Couscous | 0.2 |
Alphabet | 0.2 | alphabet pasta
Stelline | 0.15 | stars
Acini di Pepe | 0.15 |
Cavatelli | 0.15 |
Mafaldine | 0.098 |
Trofie | 0.098 |
Casarecce | 0.098 |
Agnolotti | 0.098 |
Mostaccioli | 0.098 |
Spatzle | 0.098 | spaetzle
Strozzapreti | 0.078 |
Tortelloni | 0.078 |
Lumache | 0.049 |
Cappelletti | 0.049 |
Spaghettini | 0.049 |
Fideo | 0.049 |
Garganelli | 0.029 |
Pici | 0.029 |
Fregola | 0.029 |
Anelli | 0.029 |
Mezzelune | 0.029 |
Bigoli | 0.02 |
Fiori | 0.02 |
Gigli | 0.02 |
Sacchettini | 0.01 |
Calamarata | 0.01 |
Bavette | 0.01 |
`,
  },
  {
    id: "pasta-house-2",
    prompt: "Name a nut",
    hint: "If it's sold as a nut, it counts.",
    answers: `
Peanut | 21.9 | peanuts, groundnut, monkey nut | obvious
Almond | 17.5 | | obvious
Cashew | 13.1 | | obvious
Walnut | 10.9 | black walnut | obvious
Pecan | 7.7 |
Pistachio | 7.7 |
Hazelnut | 5.5 | filbert, cobnut
Macadamia | 4.4 |
Brazil Nut | 3.3 | brazil
Pine Nut | 2.2 | pine, pignoli
Chestnut | 2.2 |
Coconut | 1.6 |
Acorn | 1.1 |
Hickory Nut | 0.33 | hickory
Kola Nut | 0.22 | cola nut
Butternut | 0.11 |
Betel Nut | 0.11 | areca nut, betel
Beechnut | 0.055 | beech nut
Candlenut | 0.033 | kukui
Tiger Nut | 0.033 |
Pili Nut | 0.033 | pili
Ginkgo Nut | 0.033 | ginkgo
Shea Nut | 0.033 | shea
Baru | 0.011 |
Mongongo | 0.011 |
Bunya Nut | 0.011 | bunya
`,
  },
  {
    id: "pasta-house-3",
    prompt: "Name an ice cream flavor",
    hint: "Any scoop in any shop.",
    answers: `
Chocolate | 20.4 | | obvious
Vanilla | 18.4 | | obvious
Strawberry | 12.2 | | obvious
Mint Chocolate Chip | 6.1 | mint chip, mint choc chip, mint
Cookies and Cream | 6.1 | cookies n cream, oreo
Cookie Dough | 4.1 | chocolate chip cookie dough
Rocky Road | 3.1 |
Butter Pecan | 3.1 |
Neapolitan | 2 |
Pistachio | 2 |
Coffee | 2 |
Chocolate Chip | 2 |
Salted Caramel | 2 | caramel
Birthday Cake | 1 | cake batter
Moose Tracks | 1 |
Peanut Butter | 1 | peanut butter cup
Matcha | 0.82 | green tea
Rum Raisin | 0.61 |
Black Cherry | 0.61 | cherry
Coconut | 0.61 |
Mango | 0.61 |
Cotton Candy | 0.61 |
Bubblegum | 0.61 | bubble gum
Rainbow Sherbet | 0.61 | sherbet
French Vanilla | 0.61 |
Dulce de Leche | 0.51 |
Lemon | 0.41 |
Raspberry | 0.41 |
Banana | 0.41 |
Tutti Frutti | 0.41 |
Pralines and Cream | 0.41 | pralines
Spumoni | 0.31 |
Butterscotch | 0.31 |
Toffee | 0.31 | english toffee
Cheesecake | 0.31 |
Peach | 0.31 |
Ube | 0.31 |
Blueberry | 0.2 |
Maple Walnut | 0.2 |
Pumpkin | 0.2 |
Brownie | 0.2 | chocolate fudge brownie
Black Sesame | 0.15 |
Lavender | 0.15 |
Stracciatella | 0.15 |
Hazelnut | 0.15 | gianduja
Red Bean | 0.1 |
Honey | 0.1 |
Eggnog | 0.1 |
Fudge Ripple | 0.1 | fudge
Cinnamon | 0.1 |
Pineapple | 0.1 |
Lime | 0.1 |
Creamsicle | 0.1 | orange creamsicle, orange cream
Tiramisu | 0.1 |
S'mores | 0.1 | smores
Horchata | 0.051 |
Durian | 0.051 |
Garlic | 0.051 |
Bacon | 0.051 |
Superman | 0.051 |
Blue Moon | 0.051 |
Root Beer | 0.051 |
Malt | 0.051 | malted
Chai | 0.051 |
Key Lime | 0.051 |
Avocado | 0.031 |
Olive Oil | 0.031 |
Earl Grey | 0.031 |
Rose | 0.031 |
Grape-Nuts | 0.02 | grape nuts
Tiger Tail | 0.02 |
Saffron | 0.02 |
`,
  },
  {
    id: "ranch-1",
    prompt: "Name a cat breed",
    hint: "Pedigree cats only. Tabby is a coat pattern.",
    answers: `
Siamese | 19.2 | | obvious
Persian | 15 | | obvious
Maine Coon | 10.7 | | obvious
Sphynx | 7.5 | sphinx, hairless
Bengal | 6.4 |
Ragdoll | 5.3 |
British Shorthair | 4.3 |
Scottish Fold | 4.3 |
Russian Blue | 3.2 |
Abyssinian | 2.7 |
Himalayan | 2.1 |
Siberian | 1.6 |
Norwegian Forest Cat | 1.6 | norwegian forest
American Shorthair | 1.3 |
Savannah | 1.3 |
Birman | 1.1 |
Burmese | 1.1 |
Devon Rex | 1.1 | rex
Exotic Shorthair | 0.85 | exotic
Cornish Rex | 0.85 | rex
Manx | 0.85 |
Turkish Angora | 0.64 | angora
Egyptian Mau | 0.64 |
Bombay | 0.64 |
Munchkin | 0.64 |
Tonkinese | 0.43 |
Oriental Shorthair | 0.43 | oriental
Turkish Van | 0.43 |
Chartreux | 0.32 |
Ocicat | 0.32 |
Balinese | 0.32 |
Ragamuffin | 0.32 |
Japanese Bobtail | 0.32 |
Domestic Shorthair | 0.32 | domestic short hair, dsh
Somali | 0.21 |
Singapura | 0.21 |
American Curl | 0.21 |
Selkirk Rex | 0.16 | rex
Toyger | 0.16 |
Snowshoe | 0.16 |
LaPerm | 0.11 | la perm
Havana Brown | 0.11 |
Korat | 0.11 |
Nebelung | 0.053 |
Pixiebob | 0.053 | pixie bob
Lykoi | 0.053 |
European Shorthair | 0.053 |
American Bobtail | 0.053 |
Peterbald | 0.032 |
Chausie | 0.032 |
Burmilla | 0.032 |
Khao Manee | 0.021 |
Donskoy | 0.021 |
Cymric | 0.021 |
Bambino | 0.021 |
Colorpoint Shorthair | 0.021 |
Javanese | 0.021 |
Sokoke | 0.011 |
Kurilian Bobtail | 0.011 |
Minuet | 0.011 |
Serengeti | 0.011 |
Highlander | 0.011 |
York Chocolate | 0.011 |
`,
  },
  {
    id: "ranch-2",
    prompt: "Name a rodent",
    hint: "Gnawers great and small. Rabbits aren't rodents.",
    answers: `
Mouse | 17.9 | mice | obvious
Rat | 15.9 | | obvious
Squirrel | 11.9 | grey squirrel, gray squirrel | obvious
Hamster | 10 | | obvious
Guinea Pig | 7 | cavy
Beaver | 6 |
Chipmunk | 5 |
Gerbil | 4 |
Capybara | 4 | | fools-gold
Porcupine | 3 |
Chinchilla | 3 |
Groundhog | 2 | woodchuck
Prairie Dog | 2 |
Gopher | 1.5 | pocket gopher
Vole | 1 |
Lemming | 1 |
Naked Mole Rat | 0.8 | naked mole-rat
Marmot | 0.6 |
Muskrat | 0.6 |
Dormouse | 0.5 |
Flying Squirrel | 0.4 |
Degu | 0.3 |
Jerboa | 0.3 |
Nutria | 0.3 | coypu
Agouti | 0.2 |
Kangaroo Rat | 0.2 |
Packrat | 0.1 | woodrat, pack rat
Field Mouse | 0.1 |
Ground Squirrel | 0.1 |
Paca | 0.05 |
Mara | 0.05 | patagonian mara
Viscacha | 0.05 |
Mole Rat | 0.05 | blind mole rat
Deer Mouse | 0.05 |
Harvest Mouse | 0.05 |
Red Squirrel | 0.05 |
Pacarana | 0.02 |
Springhare | 0.02 |
Hutia | 0.02 |
Cane Rat | 0.02 |
Spiny Mouse | 0.02 |
Tuco-Tuco | 0.01 | tuco tuco
Gundi | 0.01 |
Dassie Rat | 0.01 |
Jird | 0.01 |
`,
  },
  {
    id: "ranch-3",
    prompt: "Name a part of the body",
    hint: "Anything on the outside you could point to.",
    answers: `
Hand | 8.9 | hands | obvious
Head | 8 | | obvious
Arm | 8 | arms | obvious
Leg | 7.1 | legs | obvious
Nose | 6.2 |
Foot | 5.3 | feet
Eye | 5.3 | eyes
Ear | 4.4 | ears
Mouth | 3.5 |
Finger | 3.5 | fingers
Toe | 2.7 | toes
Knee | 2.7 | knees
Elbow | 2.7 | elbows
Shoulder | 2.2 | shoulders
Neck | 2.2 |
Hair | 1.8 |
Chin | 1.3 |
Lips | 1.3 | lip
Thumb | 1.3 |
Stomach | 1.3 | belly, tummy, abdomen
Back | 1.3 |
Chest | 1.1 |
Ankle | 1.1 |
Wrist | 1.1 |
Hip | 0.89 | hips
Cheek | 0.89 | cheeks
Forehead | 0.89 |
Eyebrow | 0.89 | eyebrows, brow
Belly Button | 0.71 | navel
Eyelash | 0.53 | eyelashes, lashes
Heel | 0.53 |
Thigh | 0.53 |
Teeth | 0.53 | tooth
Tongue | 0.53 |
Butt | 0.53 | buttocks, bottom, behind, rear
Fingernail | 0.44 | nail, nails, toenail
Armpit | 0.44 | underarm
Eyelid | 0.35 |
Calf | 0.35 | calves
Shin | 0.35 |
Palm | 0.35 |
Knuckle | 0.35 | knuckles
Skin | 0.35 |
Waist | 0.27 |
Jaw | 0.27 |
Nostril | 0.27 | nostrils
Earlobe | 0.27 | ear lobe
Pinky | 0.27 | little finger, pinkie
Forearm | 0.27 |
Temple | 0.18 |
Scalp | 0.18 |
Sole | 0.18 |
Torso | 0.18 |
Bicep | 0.18 | biceps
Uvula | 0.089 |
Gums | 0.089 |
Big Toe | 0.089 |
Index Finger | 0.089 | pointer finger
Abs | 0.089 | six pack
Adam's Apple | 0.089 | adams apple
Instep | 0.044 |
Groin | 0.044 |
Nape | 0.044 |
Philtrum | 1.8 | | fools-gold
Dimple | 0.044 |
Cuticle | 0.044 |
Arch | 0.044 |
Ring Finger | 0.044 |
Middle Finger | 0.044 |
Beard | 0.044 |
Crown | 0.027 |
Sideburns | 0.018 |
Glabella | 0.018 |
Lunula | 0.009 |
`,
  },
  {
    id: "ranger-station-2",
    prompt: "Name a berry",
    hint: "Real berries, or anything sold as one.",
    answers: `
Strawberry | 22.1 | | obvious
Blueberry | 20.1 | | obvious
Raspberry | 16.1 | | obvious
Blackberry | 12.1 | | obvious
Cranberry | 7 |
Gooseberry | 3 |
Elderberry | 2.5 |
Boysenberry | 2 |
Huckleberry | 2 |
Goji Berry | 1.5 | goji, wolfberry
Acai | 1.5 | acai berry
Mulberry | 1.5 |
Currant | 1 | blackcurrant, redcurrant, black currant, red currant
Grape | 2 | | fools-gold
Banana | 2 | | fools-gold
Lingonberry | 0.6 | cowberry
Loganberry | 0.4 |
Cloudberry | 0.3 |
Juniper Berry | 0.3 | juniper
Bilberry | 0.3 |
Tomato | 0.3 |
Salmonberry | 0.15 |
Dewberry | 0.15 |
Marionberry | 0.15 |
Chokeberry | 0.1 | aronia
Serviceberry | 0.1 | saskatoon, juneberry
Barberry | 0.05 |
Thimbleberry | 0.05 |
Tayberry | 0.05 |
Sea Buckthorn | 0.05 |
Sloe | 0.05 |
Cape Gooseberry | 0.05 | golden berry, goldenberry, physalis
Miracle Berry | 0.05 | miracle fruit
Bearberry | 0.03 |
Wineberry | 0.03 |
Olallieberry | 0.02 |
Rowanberry | 0.02 |
Hackberry | 0.02 |
Snowberry | 0.02 |
Crowberry | 0.02 |
Honeyberry | 0.02 | haskap
Coffee Berry | 0.02 | coffee cherry
Buffaloberry | 0.01 |
Partridgeberry | 0.01 |
Jostaberry | 0.01 |
Maqui | 0.01 |
Jabuticaba | 0.01 |
Salal | 0.01 |
`,
  },
  {
    id: "ranger-station-3",
    prompt: "Name a fabric",
    hint: "Woven, knitted or synthetic.",
    answers: `
Cotton | 22.6 | | obvious
Silk | 12.2 | | obvious
Wool | 8.7 | | obvious
Polyester | 7.8 | | obvious
Denim | 5.2 |
Leather | 4.4 |
Linen | 4.4 |
Nylon | 3.5 |
Velvet | 3.5 |
Satin | 2.6 |
Spandex | 2.2 | lycra, elastane
Fleece | 1.7 | polar fleece
Flannel | 1.7 |
Cashmere | 1.7 |
Lace | 1.3 |
Corduroy | 1.3 |
Suede | 1 |
Tweed | 0.87 |
Chiffon | 0.87 |
Rayon | 0.87 | viscose
Canvas | 0.87 |
Felt | 0.87 |
Jersey | 0.7 |
Burlap | 0.52 | hessian
Muslin | 0.52 |
Tulle | 0.52 |
Organza | 0.35 |
Taffeta | 0.35 |
Gingham | 0.35 |
Acrylic | 0.35 |
Microfiber | 0.35 | microfibre
Chambray | 0.26 |
Twill | 0.26 |
Mohair | 0.26 |
Alpaca | 0.26 |
Angora | 0.26 |
Bamboo | 0.26 |
Hemp | 0.26 |
Jute | 0.26 |
Gore-Tex | 0.26 | goretex
Neoprene | 0.26 |
Vinyl | 0.17 |
Seersucker | 0.17 |
Poplin | 0.17 |
Gauze | 0.17 |
Terry Cloth | 0.17 | terrycloth, towelling
Merino | 0.17 | merino wool
Oxford | 0.13 | oxford cloth
Chenille | 0.13 |
Crepe | 0.13 |
Calico | 0.13 |
Mesh | 0.13 |
Jacquard | 0.087 |
Damask | 0.087 |
Brocade | 0.087 |
Chintz | 0.087 |
Velour | 0.087 |
Kevlar | 0.087 |
Faux Fur | 0.087 |
Georgette | 0.044 |
Voile | 0.044 |
Madras | 0.044 |
Tencel | 0.044 | lyocell
Modal | 0.044 |
Cheesecloth | 0.044 |
Sateen | 0.044 |
Percale | 0.044 |
Pashmina | 0.044 |
Batiste | 0.026 |
Oilcloth | 0.026 |
Ripstop | 0.026 |
Camel Hair | 0.026 |
Boucle | 0.026 |
Batik | 0.026 |
Sharkskin | 0.017 |
Cordura | 0.017 |
Vicuna | 0.017 |
Charmeuse | 0.017 |
Crinoline | 0.017 |
Lame | 0.017 |
Tyvek | 0.017 |
Moleskin | 0.017 |
Kente | 0.017 |
Shantung | 0.009 |
Dupioni | 0.009 |
Buckram | 0.009 |
Ikat | 0.009 |
Raffia | 0.009 |
`,
  },
  {
    id: "fashion-house-1",
    prompt: "Name a kind of hat",
    hint: "Anything you wear on your head.",
    answers: `
Baseball Cap | 18.2 | cap, ball cap | obvious
Beanie | 13.7 | tuque, toque, toboggan | obvious
Cowboy Hat | 11.4 | stetson | obvious
Top Hat | 8 |
Sombrero | 5.7 |
Fedora | 5.7 |
Bowler | 3.4 | bowler hat, derby
Beret | 3.4 |
Bucket Hat | 3.4 | fisherman hat
Sun Hat | 2.3 |
Visor | 2.3 | sun visor
Helmet | 2.3 |
Crown | 1.7 |
Trucker Hat | 1.7 | trucker cap
Panama | 1.4 | panama hat
Fez | 1.4 |
Snapback | 1.1 |
Trilby | 0.91 |
Newsboy Cap | 0.91 | newsboy, gatsby
Flat Cap | 0.91 |
Bonnet | 0.91 |
Turban | 0.68 |
Hard Hat | 0.68 |
Tiara | 0.57 |
Party Hat | 0.57 |
Chef's Hat | 0.57 | chefs hat
Pork Pie | 0.46 | porkpie
Boater | 0.46 | straw boater
Fascinator | 0.46 |
Witch Hat | 0.46 | witches hat
Graduation Cap | 0.46 | mortarboard
Deerstalker | 0.34 |
Tricorn | 0.34 | tricorne
Wizard Hat | 0.23 |
Balaclava | 0.23 |
Bearskin | 0.23 |
Pith Helmet | 0.23 |
Stovepipe | 0.23 |
Ten-Gallon Hat | 0.23 | ten gallon
Cloche | 0.17 |
Pillbox | 0.17 |
Ushanka | 0.11 | trapper hat, earflap hat
Bicorne | 0.11 |
Kippah | 0.11 | yarmulke
Conical Hat | 0.11 | rice hat, non la
Sailor Hat | 0.11 | dixie cup
Captain's Hat | 0.11 | captains hat
Jester Hat | 0.11 |
Nightcap | 0.11 |
Tam o' Shanter | 0.057 | tam, tam o shanter
Dunce Cap | 0.057 |
Shower Cap | 0.057 |
Mitre | 0.057 | miter
Kufi | 0.034 |
Akubra | 0.034 |
Kepi | 0.034 |
Sou'wester | 0.034 | souwester
Homburg | 0.034 |
Boonie | 0.034 |
Busby | 0.023 |
Campaign Hat | 0.023 | smokey bear hat
Tyrolean | 0.023 | alpine hat
Balmoral | 0.023 |
Glengarry | 0.011 |
Zucchetto | 0.011 |
Gat | 0.011 |
`,
  },
  {
    id: "fashion-house-2",
    prompt: "Name a piece of furniture",
    hint: "Anything in a furnished room.",
    answers: `
Chair | 16.2 | | obvious
Table | 14.2 | | obvious
Couch | 10.1 | sofa | obvious
Bed | 10.1 | | obvious
Desk | 5.1 |
Dresser | 4.1 | chest of drawers
Bookshelf | 4.1 | bookcase, shelf, shelves
Lamp | 3 |
Nightstand | 2.5 | bedside table, night stand
Ottoman | 2 | footstool, pouf
Recliner | 2 |
Stool | 2 | bar stool, barstool
Bench | 2 |
Cabinet | 2 |
Armchair | 2 |
Wardrobe | 2 | armoire
Coffee Table | 2 |
Rocking Chair | 1.5 |
Futon | 1.2 |
Loveseat | 1 | love seat
Crib | 0.81 | cot
Bunk Bed | 0.81 |
Hammock | 0.51 |
TV Stand | 0.51 | entertainment center
Bean Bag | 0.61 | beanbag
Chaise Longue | 0.41 | chaise lounge, chaise
Sideboard | 0.41 | buffet
Vanity | 0.41 |
Mirror | 0.41 |
Sectional | 0.41 |
End Table | 0.41 | side table
Hutch | 0.3 |
Credenza | 0.3 |
Rug | 0.3 |
Dining Table | 0.3 |
Coat Rack | 0.3 | coat stand
Filing Cabinet | 0.3 |
Hope Chest | 0.2 | chest
Daybed | 0.2 |
Murphy Bed | 0.2 |
Settee | 0.2 |
Console Table | 0.2 |
Shoe Rack | 0.2 |
China Cabinet | 0.2 |
High Chair | 0.2 |
Trunk | 0.1 |
Divan | 0.1 |
Chesterfield | 0.1 |
Canopy Bed | 0.1 | four poster
Throne | 0.1 |
Folding Chair | 0.1 |
Office Chair | 0.1 | swivel chair
Sofa Bed | 0.1 | pull out couch
Hall Tree | 0.051 |
Curio Cabinet | 0.051 |
Bar Cart | 0.051 |
Highboy | 0.051 |
Secretary | 0.051 | secretary desk
Davenport | 0.051 |
Bassinet | 0.051 |
Changing Table | 0.051 |
Pew | 0.051 |
Gaming Chair | 0.051 |
Papasan | 0.051 |
Lectern | 0.03 |
Lowboy | 0.02 |
Escritoire | 0.02 |
Tallboy | 0.02 |
Etagere | 0.02 |
Kotatsu | 0.02 |
Tansu | 0.01 |
`,
  },
  {
    id: "fashion-house-3",
    prompt: "Name a holiday",
    hint: "Days people celebrate, anywhere in the world.",
    answers: `
Christmas | 23.5 | xmas | obvious
Halloween | 11.7 | | obvious
Thanksgiving | 9.8 | | obvious
Easter | 7.8 | | obvious
New Year's Day | 4.9 | new years, new year, new years eve, new years day
Valentine's Day | 4.9 | valentines day, valentines
Fourth of July | 3.9 | 4th of july, independence day, july 4th
Hanukkah | 2.9 | chanukah, hanukah
St. Patrick's Day | 2.9 | st patricks day, saint patricks day, st paddys day
Diwali | 2.4 |
Chinese New Year | 2 | lunar new year
Labor Day | 1.5 | labour day
Memorial Day | 1.5 |
Kwanzaa | 1.5 |
Eid | 1.5 | eid al fitr, eid al adha
Mother's Day | 1.2 | mothers day
Cinco de Mayo | 1.2 |
Father's Day | 0.98 | fathers day
Ramadan | 0.98 |
Day of the Dead | 0.98 | dia de los muertos
Mardi Gras | 0.98 |
Passover | 0.78 |
April Fools' Day | 0.78 | april fools day, april fools
Boxing Day | 0.59 |
Martin Luther King Jr. Day | 0.59 | mlk day, martin luther king day
Juneteenth | 0.59 |
Groundhog Day | 0.59 |
Holi | 0.59 |
Veterans Day | 0.49 |
Rosh Hashanah | 0.39 |
Yom Kippur | 0.39 |
Presidents' Day | 0.39 | presidents day
Earth Day | 0.39 |
Columbus Day | 0.29 | indigenous peoples day
Bastille Day | 0.29 |
Canada Day | 0.29 |
Oktoberfest | 0.29 |
Carnival | 0.29 | carnaval
Good Friday | 0.29 |
Christmas Eve | 0.29 |
Pi Day | 0.15 |
Australia Day | 0.15 |
Guy Fawkes Night | 0.15 | bonfire night, guy fawkes
Hogmanay | 0.098 |
Lent | 0.098 |
Palm Sunday | 0.098 |
Ash Wednesday | 0.098 |
Epiphany | 0.098 | three kings day
All Saints' Day | 0.098 | all saints day
Purim | 0.098 |
Arbor Day | 0.098 |
Remembrance Day | 0.098 |
Solstice | 0.098 | winter solstice, summer solstice
Yule | 0.098 |
Sukkot | 0.049 |
Vesak | 0.049 | buddha day
Songkran | 0.049 |
Obon | 0.049 |
Tet | 0.049 |
Nowruz | 0.049 | persian new year
Navratri | 0.049 |
Mid-Autumn Festival | 0.049 | moon festival
Flag Day | 0.049 |
Leap Day | 0.049 |
Midsummer | 0.049 |
Anzac Day | 0.049 |
Samhain | 0.049 |
Chuseok | 0.029 |
Dragon Boat Festival | 0.029 |
Lantern Festival | 0.029 |
Grandparents Day | 0.029 |
Raksha Bandhan | 0.02 |
Pentecost | 0.02 | whitsun
St. Lucia Day | 0.02 | saint lucia day
Walpurgis Night | 0.02 |
Burns Night | 0.02 |
Beltane | 0.02 |
Boss's Day | 0.02 | bosses day
Onam | 0.01 |
Pongal | 0.01 |
Lohri | 0.01 |
Hina Matsuri | 0.01 |
Waitangi Day | 0.01 |
`,
  },
  {
    id: "coffee-shop-1",
    prompt: "Name a coffee drink",
    hint: "Hot or iced, from any café.",
    answers: `
Latte | 18.4 | caffe latte, vanilla latte, caramel latte, iced latte | obvious
Cappuccino | 16.4 | | obvious
Espresso | 14.3 | | obvious
Americano | 7.2 |
Mocha | 7.2 | caffe mocha, iced mocha
Macchiato | 5.1 | caramel macchiato
Iced Coffee | 4.1 |
Frappuccino | 4.1 |
Cold Brew | 4.1 |
Flat White | 3.1 |
Black Coffee | 2 | black, drip coffee, filter coffee, drip
Cortado | 1.5 |
Irish Coffee | 1.5 |
Pumpkin Spice Latte | 1.5 | psl, pumpkin spice
Affogato | 1 |
Turkish Coffee | 1 |
Cafe au Lait | 1 |
Ristretto | 0.82 |
Frappe | 0.61 |
Lungo | 0.51 |
Red Eye | 0.41 |
Vietnamese Coffee | 0.41 | ca phe sua da
Dalgona | 0.41 | whipped coffee
Doppio | 0.41 |
Nitro Cold Brew | 0.31 | nitro
White Mocha | 0.31 |
Pour Over | 0.31 |
French Press | 0.31 |
Breve | 0.2 |
Cafe Cubano | 0.2 | cuban coffee, cafecito
Long Black | 0.2 |
Decaf | 0.2 |
Bulletproof Coffee | 0.1 |
Piccolo | 0.1 |
Con Panna | 0.1 |
Dirty Chai | 0.1 |
Cafe Bombon | 0.051 |
Cafe de Olla | 0.051 |
Gibraltar | 0.051 |
Black Eye | 0.051 |
Freddo Espresso | 0.031 |
Egg Coffee | 0.031 |
Shot in the Dark | 0.031 |
Galao | 0.02 |
Eiskaffee | 0.02 |
Yuanyang | 0.02 |
Mazagran | 0.01 |
`,
  },
  {
    id: "coffee-shop-2",
    prompt: "Name a fast food chain",
    hint: "Burgers, chicken, tacos, subs or pizza.",
    answers: `
McDonald's | 23.3 | mcdonalds, mcd, maccas, mickey ds | obvious
Burger King | 9 | bk | obvious
Wendy's | 6.3 | wendys
Taco Bell | 6.3 |
Chick-fil-A | 5.4 | chickfila, chick fil a
KFC | 5.4 | kentucky fried chicken
Subway | 4.5 |
Popeyes | 2.7 |
In-N-Out | 2.7 | in n out, in and out
Five Guys | 1.8 |
Sonic | 1.8 |
Arby's | 1.8 | arbys
Domino's | 1.8 | dominos
Pizza Hut | 1.8 |
Dairy Queen | 1.8 | dq
Chipotle | 1.8 |
Panda Express | 1.8 |
Jack in the Box | 1.3 |
Whataburger | 1.1 |
Shake Shack | 1.1 |
Carl's Jr. | 0.9 | carls jr
White Castle | 0.9 |
Raising Cane's | 0.9 | raising canes, canes
Little Caesars | 0.9 |
Dunkin' | 0.9 | dunkin donuts, dunkin
Starbucks | 0.9 |
Hardee's | 0.72 | hardees
Wingstop | 0.72 |
Culver's | 0.72 | culvers
Papa John's | 0.72 | papa johns
Tim Hortons | 0.72 | timmies
Jimmy John's | 0.54 | jimmy johns
Jersey Mike's | 0.54 | jersey mikes
Panera | 0.54 | panera bread
Del Taco | 0.36 |
Bojangles | 0.36 |
Checkers | 0.36 | rallys
Steak 'n Shake | 0.36 | steak n shake
Nando's | 0.36 | nandos
Jollibee | 0.36 |
Firehouse Subs | 0.27 |
Qdoba | 0.27 |
El Pollo Loco | 0.27 |
Church's Chicken | 0.27 | churchs
Zaxby's | 0.27 | zaxbys
Long John Silver's | 0.27 | long john silvers
A&W | 0.27 | a and w
Greggs | 0.18 |
Quiznos | 0.13 |
Krispy Kreme | 0.13 |
Krystal | 0.09 |
Captain D's | 0.09 | captain ds
Pret a Manger | 0.09 | pret
Freddy's | 0.09 | freddys
Smashburger | 0.09 |
Moe's | 0.09 | moes
Auntie Anne's | 0.09 | auntie annes
Cinnabon | 0.09 |
Baskin-Robbins | 0.09 | baskin robbins
Sbarro | 0.09 |
Wimpy | 0.045 |
The Habit | 0.045 | habit burger
Wienerschnitzel | 0.045 |
Taco John's | 0.045 | taco johns
Baja Fresh | 0.045 |
Potbelly | 0.045 |
Blimpie | 0.045 |
Cold Stone | 0.045 | cold stone creamery
Hungry Jack's | 0.045 | hungry jacks
Nathan's | 0.045 | nathans
Portillo's | 0.045 | portillos
Papa Murphy's | 0.027 | papa murphys
Marco's | 0.027 | marcos pizza
Fatburger | 0.027 |
Mos Burger | 0.018 |
Pollo Campero | 0.018 |
Taco Cabana | 0.018 |
Torchy's | 0.018 | torchys
Lotteria | 0.009 |
`,
  },
  {
    id: "coffee-shop-3",
    prompt: "Name a candy bar",
    hint: "Chocolate bars and candy bars, any brand.",
    answers: `
Snickers | 24.9 | | obvious
Kit Kat | 15.9 | kitkat | obvious
Hershey's | 9.1 | hersheys, hershey bar, hershey
Twix | 7.9 |
Reese's | 6.8 | reeses, reeses cups, peanut butter cups
Milky Way | 4.5 |
Butterfinger | 4.5 |
3 Musketeers | 3.4 | three musketeers
Baby Ruth | 2.3 |
Almond Joy | 2.3 |
Crunch | 2.3 | nestle crunch
Toblerone | 1.7 |
Mars | 1.7 | mars bar
Mounds | 1.1 |
PayDay | 1.1 | pay day
100 Grand | 1.1 | hundred grand
Heath | 1.1 |
Dairy Milk | 1.1 | cadbury, cadbury dairy milk
Mr. Goodbar | 0.68 | mr goodbar
Aero | 0.45 |
Bounty | 0.45 |
Whatchamacallit | 0.45 |
Kinder Bueno | 0.45 | bueno
Crunchie | 0.34 |
Lindt | 0.34 |
Flake | 0.23 |
Galaxy | 0.23 |
Charleston Chew | 0.23 |
Zero | 0.23 |
Skor | 0.23 |
Take 5 | 0.23 | take five
Kinder | 0.23 | kinder chocolate
Caramello | 0.23 |
Milka | 0.23 |
Feastables | 0.17 |
Wispa | 0.11 |
Twirl | 0.11 |
Lion | 0.11 |
Ritter Sport | 0.11 |
Oh Henry! | 0.11 | oh henry
Rolo | 0.11 |
Coffee Crisp | 0.11 |
Tony's Chocolonely | 0.11 | tonys chocolonely, tonys
Double Decker | 0.057 |
Yorkie | 0.057 |
Clark Bar | 0.057 |
Krackel | 0.057 |
Symphony | 0.057 |
Special Dark | 0.057 |
Cookies 'n' Creme | 0.057 | cookies n creme
Turkish Delight | 0.057 | frys turkish delight
Boost | 0.034 |
Fifth Avenue | 0.034 |
Chunky | 0.034 |
Violet Crumble | 0.034 |
Freddo | 0.034 |
Mr. Big | 0.034 | mr big
Picnic | 0.023 |
Big Hunk | 0.023 |
Abba-Zaba | 0.023 | abba zaba
Cherry Ripe | 0.023 |
Caramac | 0.023 |
Wunderbar | 0.023 |
Zagnut | 0.023 |
Peanut Chews | 0.011 | goldenbergs peanut chews
U-No | 0.011 | u no
Idaho Spud | 0.011 |
Sky Bar | 0.011 |
Mallo Cup | 0.011 |
`,
  },
  {
    id: "olympic-village-3",
    prompt: "Name an emotion",
    hint: "Anything you can feel.",
    answers: `
Happy | 16.7 | happiness | obvious
Sad | 14.6 | sadness | obvious
Angry | 12.5 | anger, mad | obvious
Love | 6.3 |
Fear | 5.2 | scared, afraid
Joy | 4.2 |
Excited | 3.1 | excitement
Anxious | 3.1 | anxiety
Jealous | 2.6 | jealousy
Surprise | 2.6 | surprised
Disgust | 2.6 | disgusted
Bored | 2.1 | boredom
Lonely | 1.6 | loneliness
Embarrassed | 1.6 | embarrassment
Nervous | 1.6 | nervousness
Confused | 1.3 | confusion
Proud | 1.3 | pride
Guilt | 1 | guilty
Hate | 1 | hatred
Shame | 0.83 | ashamed
Frustrated | 0.83 | frustration
Envy | 0.63 | envious
Hope | 0.63 | hopeful
Calm | 0.63 |
Grief | 0.63 |
Stress | 0.63 | stressed
Content | 0.42 | contentment
Grateful | 0.42 | gratitude
Nostalgia | 0.42 | nostalgic
Regret | 0.42 |
Awe | 0.31 |
Curiosity | 0.31 | curious
Relief | 0.31 | relieved
Rage | 0.31 |
Schadenfreude | 2.1 | | fools-gold
Contempt | 0.21 |
Despair | 0.21 |
Euphoria | 0.21 |
Melancholy | 0.21 |
Annoyed | 0.21 | annoyance, irritated, irritation
Panic | 0.21 |
Dread | 0.21 |
Bliss | 0.21 |
Empathy | 0.21 |
Worry | 0.21 | worried
Disappointment | 0.21 | disappointed
Ennui | 0.16 |
Serenity | 0.1 |
Sympathy | 0.1 |
Compassion | 0.1 |
Pity | 0.1 |
Remorse | 0.1 |
Resentment | 0.1 |
Ecstasy | 0.1 |
Apathy | 0.1 |
Amusement | 0.1 | amused
Desire | 0.1 |
Lust | 0.1 |
Insecure | 0.1 | insecurity
Overwhelmed | 0.1 |
Hangry | 0.1 |
Anticipation | 0.1 |
Confident | 0.1 | confidence
Shy | 0.1 | shyness
Sorrow | 0.1 |
Elation | 0.052 |
Admiration | 0.052 |
Longing | 0.052 | yearning
Saudade | 0.052 |
Trust | 0.052 |
Misery | 0.052 |
Horror | 0.052 |
Terror | 0.052 |
Satisfaction | 0.052 | satisfied
Optimism | 0.052 |
Grumpy | 0.052 |
Cheerful | 0.052 |
Gloom | 0.031 |
Wanderlust | 0.031 |
Hygge | 0.031 |
Pessimism | 0.031 |
Giddy | 0.031 |
Smug | 0.031 |
Sheepish | 0.021 |
Wistful | 0.021 |
Exasperated | 0.021 |
Fernweh | 0.01 |
Indignant | 0.01 |
`,
  },
  {
    id: "space-program-2",
    prompt: "Name an airline",
    hint: "Any carrier, past or present.",
    answers: `
Delta | 16.2 | delta air lines | obvious
American Airlines | 12.1 | american, aa | obvious
United | 12.1 | united airlines | obvious
Southwest | 10.1 | | obvious
JetBlue | 5 | jet blue
Spirit | 4 |
Alaska Airlines | 3 | alaska
Emirates | 3 |
British Airways | 3 | ba
Frontier | 2 |
Lufthansa | 2 |
Air Canada | 2 |
Qantas | 2 |
Ryanair | 1.5 |
Air France | 1.5 |
KLM | 1.2 |
Hawaiian Airlines | 1.2 | hawaiian
Singapore Airlines | 1.2 | singapore
easyJet | 1 | easy jet
Qatar Airways | 1 | qatar
Virgin Atlantic | 1 | virgin
Pan Am | 2 | pan american | fools-gold
Allegiant | 0.81 |
Cathay Pacific | 0.61 | cathay
Turkish Airlines | 0.61 | turkish
Etihad | 0.61 |
Japan Airlines | 0.5 | jal
ANA | 0.4 | all nippon airways
Korean Air | 0.4 |
Aer Lingus | 0.4 |
Air India | 0.4 |
WestJet | 0.4 | west jet
TWA | 0.4 | trans world airlines
Iberia | 0.3 |
Alitalia | 0.3 |
Swiss | 0.3 | swiss air, swissair
Aeromexico | 0.3 |
Continental | 0.3 |
Air New Zealand | 0.3 |
LATAM | 0.2 |
Avianca | 0.2 |
Sun Country | 0.2 |
Northwest | 0.2 |
US Airways | 0.2 |
El Al | 0.2 |
Aeroflot | 0.2 |
Norwegian | 0.15 |
Icelandair | 0.15 |
Copa | 0.1 |
Breeze | 0.1 |
Virgin Australia | 0.1 |
Jetstar | 0.1 |
Philippine Airlines | 0.1 |
Thai Airways | 0.1 | thai
Malaysia Airlines | 0.1 |
EVA Air | 0.1 | eva
Air China | 0.1 |
SAS | 0.1 | scandinavian airlines
Finnair | 0.1 |
Wizz Air | 0.1 | wizz
AirAsia | 0.1 | air asia
Avelo | 0.05 |
ITA Airways | 0.05 |
Virgin America | 0.05 |
Garuda Indonesia | 0.05 | garuda
China Airlines | 0.05 |
China Southern | 0.05 |
China Eastern | 0.05 |
Vueling | 0.05 |
TAP Air Portugal | 0.05 | tap
Ethiopian Airlines | 0.05 | ethiopian
South African Airways | 0.05 |
EgyptAir | 0.05 |
IndiGo | 0.05 |
Volaris | 0.05 |
Eastern | 0.05 |
Brussels Airlines | 0.03 |
Austrian Airlines | 0.03 | austrian
LOT | 0.03 |
Kenya Airways | 0.03 |
Saudia | 0.03 |
flydubai | 0.03 | fly dubai
Azul | 0.03 |
SkyWest | 0.03 |
Braniff | 0.03 |
Royal Jordanian | 0.02 |
Gulf Air | 0.02 |
Cebu Pacific | 0.02 |
Scoot | 0.02 |
GOL | 0.02 |
Horizon | 0.02 |
People Express | 0.02 |
Oman Air | 0.01 |
`,
  },
  {
    id: "space-program-3",
    prompt: "Name a part of a computer",
    hint: "Inside the case or plugged into it.",
    answers: `
CPU | 15.6 | processor, central processing unit | obvious
Keyboard | 11.1 | | obvious
Mouse | 11.1 | | obvious
Monitor | 10 | screen, display | obvious
RAM | 7.8 | memory, random access memory
Hard Drive | 6.7 | hard disk, hdd
Motherboard | 5.6 | mainboard, logic board
Graphics Card | 5.6 | gpu, video card
Power Supply | 3.3 | psu
SSD | 3.3 | solid state drive
Fan | 2.8 | cooling fan
Speakers | 1.7 | speaker
USB Port | 1.7 | usb
Case | 1.7 | tower, chassis
Webcam | 1.1 | camera
Heat Sink | 1.1 | heatsink, cpu cooler
Printer | 0.89 |
Microphone | 0.67 | mic
Sound Card | 0.67 |
CD Drive | 0.67 | dvd drive, optical drive, disc drive
Modem | 0.56 |
Router | 0.45 |
Network Card | 0.45 | nic, ethernet card
Floppy Drive | 0.45 | floppy disk, floppy
Trackpad | 0.45 | touchpad
BIOS | 0.45 |
Battery | 0.45 |
Thermal Paste | 0.45 |
Flash Drive | 0.33 | thumb drive, usb stick
Cache | 0.22 |
ROM | 0.22 |
HDMI Port | 0.22 | hdmi
Cables | 0.22 | cable
Headphones | 0.22 | headset
Ethernet Port | 0.11 | ethernet
Wi-Fi Card | 0.11 | wifi card, wireless card
Bluetooth | 0.11 |
Liquid Cooler | 0.11 | water cooling, aio
Joystick | 0.11 |
Controller | 0.11 | game controller, gamepad
Scanner | 0.11 |
External Drive | 0.11 |
Chipset | 0.056 |
Transistor | 0.056 |
Capacitor | 0.056 |
CMOS Battery | 0.056 | cmos
Stylus | 0.056 |
Touchscreen | 0.056 |
Mouse Pad | 0.056 | mousepad
NVMe | 0.056 |
RGB Lights | 0.056 | rgb
Resistor | 0.033 |
Clock | 0.033 |
Expansion Slot | 0.033 | pcie slot, pci
Docking Station | 0.033 |
Card Reader | 0.033 |
USB Hub | 0.033 | hub
M.2 | 0.033 | m2
SATA | 0.033 |
Bus | 0.022 |
Surge Protector | 0.022 |
KVM Switch | 0.011 |
UPS | 0.011 |
Front Panel | 0.011 |
Riser Cable | 0.011 |
I/O Shield | 0.011 | io shield
Northbridge | 0.011 |
Southbridge | 0.011 |
ALU | 0.011 |
Register | 0.011 |
`,
  },
  {
    id: "country-s",
    prompt: "Name a country that starts with S",
    hint: "Any country that begins with S.",
    startsWith: "S",
    answers: `
Spain | 21.7 | | obvious
Sweden | 13.8 | | obvious
Switzerland | 9.9 | | obvious
South Africa | 7.9 |
Saudi Arabia | 5.9 |
Singapore | 4.9 |
South Korea | 4.9 | korea
Scotland | 4 |
Serbia | 3 |
Syria | 3 |
Sri Lanka | 3 |
Somalia | 2.5 |
Sudan | 2 |
Senegal | 2 |
Slovakia | 2 |
Slovenia | 2 |
Samoa | 0.99 |
San Marino | 0.99 |
Seychelles | 0.99 |
Sierra Leone | 0.99 |
South Sudan | 0.99 |
Suriname | 0.79 |
Solomon Islands | 0.59 |
Swaziland | 0.4 |
Saint Lucia | 0.4 | st lucia
Sao Tome and Principe | 0.2 | sao tome
Saint Kitts and Nevis | 0.2 | st kitts and nevis, st kitts, saint kitts
Saint Vincent and the Grenadines | 0.15 | st vincent and the grenadines, saint vincent, st vincent
`,
  },
  {
    id: "country-m",
    prompt: "Name a country that starts with M",
    hint: "Any country that begins with M.",
    startsWith: "M",
    answers: `
Mexico | 29.5 | | obvious
Morocco | 9.5 | | obvious
Madagascar | 8.4 |
Malaysia | 7.4 |
Mongolia | 6.3 |
Monaco | 5.3 |
Maldives | 5.3 |
Mali | 4.2 |
Malta | 4.2 |
Mozambique | 3.2 |
Myanmar | 3.2 |
Montenegro | 2.6 |
Moldova | 2.1 |
Mauritius | 2.1 |
Malawi | 2.1 |
Mauritania | 1.6 |
Macedonia | 1.6 |
Micronesia | 0.84 |
Marshall Islands | 0.63 |
`,
  },
  {
    id: "country-b",
    prompt: "Name a country that starts with B",
    hint: "Any country that begins with B.",
    startsWith: "B",
    answers: `
Brazil | 32.4 | | obvious
Belgium | 13 | | obvious
Bolivia | 6.5 |
Bulgaria | 6.5 |
Bangladesh | 5.4 |
The Bahamas | 5.4 | bahama
Barbados | 4.3 |
Bhutan | 3.2 |
Belarus | 3.2 |
Botswana | 3.2 |
Bosnia and Herzegovina | 3.2 | bosnia, bosnia herzegovina
Belize | 2.7 |
Bahrain | 2.7 |
Brunei | 2.2 |
Burkina Faso | 1.6 |
Burundi | 1.6 |
Benin | 1.6 |
Burma | 1.1 |
`,
  },
  {
    id: "animal-b",
    prompt: "Name an animal that starts with B",
    hint: "Any animal that begins with B.",
    startsWith: "B",
    answers: `
Bear | 16.5 | | obvious
Bee | 8.3 | honeybee, honey bee | obvious
Butterfly | 7.1 | | obvious
Bat | 7.1 |
Buffalo | 4.7 |
Beaver | 4.7 |
Bison | 3.5 |
Badger | 3.5 |
Baboon | 3.5 |
Blue Whale | 3 |
Bobcat | 2.4 |
Bull | 2.4 |
Beetle | 2.4 |
Bird | 2.4 |
Bunny | 1.8 |
Bald Eagle | 1.8 |
Black Bear | 1.2 |
Brown Bear | 1.2 |
Barracuda | 1.2 |
Black Widow | 1.2 |
Boar | 1.2 | wild boar
Beagle | 1.2 |
Bulldog | 0.94 |
Bumblebee | 0.94 | bumble bee
Bullfrog | 0.71 |
Blue Jay | 0.71 | bluejay
Boa Constrictor | 0.71 | boa
Beluga | 0.71 | beluga whale
Bengal Tiger | 0.59 |
Black Panther | 0.59 |
Bottlenose Dolphin | 0.47 |
Bluebird | 0.47 |
Blackbird | 0.47 |
Barn Owl | 0.47 |
Buzzard | 0.47 |
Bearded Dragon | 0.47 |
Black Mamba | 0.47 |
Bonobo | 0.47 |
Budgie | 0.47 | budgerigar, parakeet
Bed Bug | 0.35 | bedbug
Basset Hound | 0.35 |
Boxer | 0.35 |
Border Collie | 0.35 |
Bighorn Sheep | 0.35 | bighorn
Bull Shark | 0.35 |
Bass | 0.35 |
Betta Fish | 0.35 | betta, siamese fighting fish
Blobfish | 0.35 |
Bactrian Camel | 0.24 |
Bandicoot | 0.24 |
Barnacle | 0.24 |
Basking Shark | 0.24 |
Bluefin Tuna | 0.24 |
Box Jellyfish | 0.24 |
Box Turtle | 0.24 |
Black Rhino | 0.24 | black rhinoceros
Blue Tang | 0.24 |
Bush Baby | 0.24 | galago
Blue-Footed Booby | 0.24 | booby, blue footed booby
Bloodhound | 0.24 |
Bichon Frise | 0.12 | bichon
Bernese Mountain Dog | 0.12 | bernese
Burro | 0.12 |
Bobwhite | 0.12 | bobwhite quail
Bowhead Whale | 0.12 |
Bluegill | 0.12 |
Blue-Ringed Octopus | 0.12 | blue ringed octopus
Brittle Star | 0.059 |
Bullfinch | 0.059 |
Bunting | 0.059 |
Bowerbird | 0.059 |
Bittern | 0.059 |
Binturong | 0.059 | bearcat
Bilby | 0.059 |
Bongo | 0.059 |
Babirusa | 0.035 |
Banteng | 0.035 |
Blackbuck | 0.035 |
Bushbuck | 0.035 |
Bontebok | 0.024 |
Bat-Eared Fox | 0.035 | bat eared fox
Bush Dog | 0.024 |
Bettong | 0.024 |
Boll Weevil | 0.035 |
Botfly | 0.035 |
Bonefish | 0.024 |
Bowfin | 0.024 |
Burbot | 0.024 |
Bichir | 0.012 |
Bullsnake | 0.024 |
Basilisk | 0.035 | basilisk lizard
Bog Turtle | 0.012 |
Brolga | 0.012 |
Bobolink | 0.012 |
`,
  },
  {
    id: "animal-s",
    prompt: "Name an animal that starts with S",
    hint: "Any animal that begins with S.",
    startsWith: "S",
    answers: `
Snake | 9.6 | | obvious
Shark | 8.7 | | obvious
Squirrel | 6.8 | | obvious
Sheep | 5.8 |
Seal | 4.8 |
Skunk | 4.8 |
Spider | 4.8 |
Sloth | 4.8 |
Swan | 3.9 |
Snail | 2.9 |
Starfish | 2.9 | sea star
Scorpion | 2.9 |
Salmon | 1.9 |
Stingray | 1.9 | sting ray
Seahorse | 1.9 | sea horse
Sea Lion | 1.9 |
Sparrow | 1.9 |
Stork | 1.4 |
Snow Leopard | 1.4 |
Salamander | 1.4 |
Shrimp | 1.4 |
Squid | 1.4 |
Swordfish | 0.96 |
Seagull | 0.96 | gull, sea gull
Sea Turtle | 0.96 |
Sea Otter | 0.96 |
Starling | 0.77 |
Shrew | 0.77 |
Snapping Turtle | 0.77 |
Sardine | 0.58 |
Siberian Tiger | 0.58 |
Sea Urchin | 0.58 | urchin
Slug | 0.58 |
Swallow | 0.58 |
Stallion | 0.48 |
Springbok | 0.48 |
Snowy Owl | 0.48 |
Spider Monkey | 0.48 |
Sun Bear | 0.39 |
Stoat | 0.39 |
Serval | 0.39 |
Sea Cucumber | 0.39 |
Stick Insect | 0.39 | stick bug, walking stick
Sugar Glider | 0.39 |
Saint Bernard | 0.29 | st bernard
Sable | 0.29 |
Scallop | 0.29 |
Sand Dollar | 0.29 |
Stag Beetle | 0.29 |
Stink Bug | 0.29 |
Shoebill | 0.29 |
Sturgeon | 0.29 |
Skink | 0.29 |
Slow Loris | 0.29 |
Shih Tzu | 0.19 |
Siamese Cat | 0.19 | siamese
Silkworm | 0.19 |
Silverfish | 0.19 |
Sandpiper | 0.19 |
Secretary Bird | 0.19 |
Spoonbill | 0.19 |
Scarlet Macaw | 0.19 |
Sailfish | 0.19 |
Snapper | 0.19 |
Sidewinder | 0.19 |
Squirrel Monkey | 0.19 |
Sponge | 0.19 |
Sea Slug | 0.19 |
Saiga | 0.14 | saiga antelope
Schnauzer | 0.096 |
Sea Snake | 0.096 |
Sea Dragon | 0.096 | leafy sea dragon
Sea Eagle | 0.096 |
Sole | 0.096 |
Skate | 0.096 |
Swine | 0.096 |
Sheepdog | 0.096 | old english sheepdog
Shetland Pony | 0.096 |
Siamang | 0.048 |
Sifaka | 0.048 |
Spotted Owl | 0.048 |
Spiny Lobster | 0.048 |
Steenbok | 0.029 |
Sitatunga | 0.019 |
Springhare | 0.019 |
Saola | 0.029 |
Serow | 0.019 |
Solenodon | 0.019 |
Sunfish | 0.048 | ocean sunfish, mola
Stonefish | 0.048 |
Shoveler | 0.019 |
Siskin | 0.019 |
Shrike | 0.029 |
`,
  },
  {
    id: "food-p",
    prompt: "Name a food that starts with P",
    hint: "Any food or dish that begins with P.",
    startsWith: "P",
    answers: `
Pizza | 24.6 | | obvious
Pasta | 8.8 | | obvious
Pancakes | 6.9 | pancake | obvious
Popcorn | 4.9 |
Potato | 4.9 |
Pie | 3.9 |
Peanut Butter | 2.9 |
Pepperoni | 2.5 |
Pretzel | 2.5 |
Pickle | 2.5 |
Pineapple | 2 |
Peach | 2 |
Pork | 2 |
Pear | 1.5 |
Pudding | 1.5 |
Peas | 1.5 | pea
Pumpkin | 1.5 |
Pad Thai | 1.2 |
Popsicle | 0.98 |
Paella | 0.98 |
Pho | 0.98 |
Pierogi | 0.79 | pierogies, perogies
Pork Chop | 0.59 |
Potato Chips | 0.59 | chips
Peanuts | 0.59 | peanut
Pesto | 0.59 |
Penne | 0.59 |
Pita | 0.59 | pita bread
Plum | 0.59 |
Pomegranate | 0.59 |
Pepper | 0.59 | peppers, bell pepper
Pot Roast | 0.49 |
Pulled Pork | 0.49 |
Pecan Pie | 0.49 |
Pumpkin Pie | 0.49 |
Parmesan | 0.49 | parmesan cheese, parmigiano
Pistachio | 0.49 |
Papaya | 0.49 |
Poutine | 0.49 |
Prawns | 0.49 | prawn
Pastrami | 0.39 |
Prosciutto | 0.39 |
Pastry | 0.39 |
Pop-Tarts | 0.39 | pop tarts, poptarts
Panini | 0.39 |
Porridge | 0.39 |
Parfait | 0.29 |
Pecan | 0.29 |
Passion Fruit | 0.29 |
Prune | 0.29 |
Parsnip | 0.29 |
Paneer | 0.29 |
Pot Pie | 0.29 | chicken pot pie
Pot Stickers | 0.29 | potstickers
Poke | 0.29 | poke bowl
Pringles | 0.29 |
Persimmon | 0.2 |
Polenta | 0.2 |
Pound Cake | 0.2 |
Peking Duck | 0.2 |
Plantain | 0.2 |
Pumpernickel | 0.15 |
Pakora | 0.15 |
Pavlova | 0.15 |
Profiteroles | 0.15 | profiterole
Panna Cotta | 0.15 |
Pizza Rolls | 0.15 |
Pigs in a Blanket | 0.15 |
Pork Rinds | 0.15 | chicharron
Pupusa | 0.098 |
Pozole | 0.098 | posole
Paratha | 0.098 |
Praline | 0.098 |
Pate | 0.098 |
Pancetta | 0.098 |
Paprika | 0.098 |
Pilaf | 0.098 | pilau
Pinto Beans | 0.098 |
Provolone | 0.098 |
Peppermint | 0.098 |
Peeps | 0.098 |
Pez | 0.049 |
Panettone | 0.049 |
Pomelo | 0.049 |
Pepper Jack | 0.049 |
Pop Rocks | 0.049 |
Peanut Brittle | 0.049 |
Pav Bhaji | 0.049 |
Pastel de Nata | 0.029 | pasteis de nata
Pecorino | 0.029 |
Pad See Ew | 0.029 |
Pemmican | 0.029 |
Pumpkin Seeds | 0.049 | pepitas
Pain au Chocolat | 0.049 |
Pupu Platter | 0.01 |
Pirozhki | 0.01 |
Ponzu | 0.02 |
`,
  },
  {
    id: "fruit-veg-c",
    prompt: "Name a fruit or vegetable that starts with C",
    hint: "Anything from the produce aisle that begins with C.",
    startsWith: "C",
    answers: `
Carrot | 26.5 | | obvious
Cucumber | 10.8 | | obvious
Cherry | 10.8 | | obvious
Corn | 8.4 | sweet corn, corn on the cob
Cabbage | 7.2 |
Cauliflower | 6 |
Celery | 6 |
Cantaloupe | 4.8 |
Coconut | 4.8 |
Cranberry | 3.6 |
Clementine | 2.4 |
Chili Pepper | 1.2 | chili, chile, chilli
Cherry Tomato | 0.6 |
Collard Greens | 0.72 | collards
Chickpea | 0.96 | chick pea
Chard | 0.48 | swiss chard
Currant | 0.48 | blackcurrant, redcurrant
Cassava | 0.36 | yuca
Chives | 0.48 |
Cilantro | 0.48 | coriander
Courgette | 0.36 |
Crabapple | 0.24 | crab apple
Capers | 0.12 |
Carambola | 0.12 |
Celeriac | 0.12 |
Chayote | 0.12 |
Cherimoya | 0.12 | custard apple
Chicory | 0.12 |
Citron | 0.12 |
Cress | 0.12 | watercress
Chestnut | 0.24 |
Chinese Cabbage | 0.12 | napa cabbage
Calamansi | 0.036 |
Cardoon | 0.036 |
Cloudberry | 0.036 |
Cucamelon | 0.036 |
Cape Gooseberry | 0.024 |
Cactus Pear | 0.06 | prickly pear
Cashew | 0.24 |
Cayenne Pepper | 0.12 | cayenne
Cremini | 0.06 | cremini mushroom
Chokecherry | 0.012 |
Cupuacu | 0.012 |
`,
  },
  {
    id: "city-b",
    prompt: "Name a city that starts with B",
    hint: "Anywhere in the world that begins with B.",
    startsWith: "B",
    answers: `
Boston | 14.7 | | obvious
Berlin | 10.5 | | obvious
Barcelona | 8.4 | | obvious
Beijing | 7.4 |
Bangkok | 5.3 |
Brussels | 4.2 |
Budapest | 4.2 |
Buenos Aires | 4.2 |
Baltimore | 3.2 |
Buffalo | 3.2 |
Birmingham | 2.1 |
Bogota | 2.1 |
Brisbane | 2.1 |
Bristol | 1.6 |
Belfast | 1.6 |
Brooklyn | 1.6 |
Bombay | 1.1 |
Bangalore | 1.1 | bengaluru
Bern | 1.1 |
Bordeaux | 1.1 |
Boise | 1.1 |
Bologna | 0.84 |
Baton Rouge | 0.84 |
Belgrade | 0.84 |
Bucharest | 0.84 |
Beirut | 0.84 |
Baghdad | 0.84 |
Brasilia | 0.63 |
Beverly Hills | 0.63 |
Boulder | 0.63 |
Berkeley | 0.63 |
Bratislava | 0.63 |
Busan | 0.63 |
Bakersfield | 0.53 |
Brighton | 0.53 |
Bronx | 0.53 |
Bismarck | 0.42 |
Burlington | 0.42 |
Boca Raton | 0.42 |
Bilbao | 0.42 |
Bruges | 0.42 |
Bergen | 0.42 |
Bremen | 0.32 |
Bonn | 0.32 |
Bath | 0.32 |
Basel | 0.32 |
Billings | 0.32 |
Baku | 0.32 |
Bethlehem | 0.32 |
Bergamo | 0.21 |
Bari | 0.21 |
Bradford | 0.21 |
Bournemouth | 0.21 |
Blackpool | 0.21 |
Bloomington | 0.16 |
Bozeman | 0.16 |
Burbank | 0.16 |
Belo Horizonte | 0.16 |
Brno | 0.16 |
Bellevue | 0.11 |
Bethesda | 0.11 |
Bridgeport | 0.11 |
Biloxi | 0.11 |
Branson | 0.11 |
Benghazi | 0.11 |
Bishkek | 0.11 |
Brazzaville | 0.11 |
Beaumont | 0.053 |
Brownsville | 0.053 |
Bend | 0.053 |
Biarritz | 0.053 |
Bhopal | 0.053 |
Bloemfontein | 0.053 |
Bamako | 0.053 |
Bangui | 0.053 |
Barranquilla | 0.053 |
Banjul | 0.032 |
Bujumbura | 0.032 |
Bulawayo | 0.032 |
Bandung | 0.032 |
Braga | 0.032 |
Benidorm | 0.032 |
Bendigo | 0.021 |
Ballarat | 0.021 |
Bydgoszcz | 0.011 |
`,
  },
  {
    id: "job-p",
    prompt: "Name a job that starts with P",
    hint: "Any job or profession that begins with P.",
    startsWith: "P",
    answers: `
Pilot | 17 | | obvious
Police Officer | 14.9 | police, policeman, policewoman, cop | obvious
Plumber | 10.6 | | obvious
Painter | 6.4 |
Photographer | 5.3 |
Professor | 5.3 |
Pharmacist | 4.2 |
Programmer | 3.2 | software programmer
Psychologist | 3.2 |
Pediatrician | 2.1 |
Paramedic | 2.1 |
Postman | 2.1 | postal worker, mailman, mail carrier, postwoman
Priest | 2.1 |
Politician | 1.6 |
Principal | 1.6 |
Physician | 1.6 |
Pastor | 1.1 |
Producer | 1.1 |
Pianist | 1.1 |
Poet | 1.1 |
Psychiatrist | 1.1 |
Physicist | 0.85 |
Physical Therapist | 0.85 | physiotherapist, pt
Park Ranger | 0.85 | ranger
Personal Trainer | 0.85 |
Paleontologist | 0.64 |
Paralegal | 0.53 |
Pastry Chef | 0.42 |
Publisher | 0.42 |
Pirate | 0.42 |
Private Investigator | 0.42 | private detective, pi
Prosecutor | 0.42 |
Project Manager | 0.42 |
Potter | 0.42 |
Pathologist | 0.32 |
Podiatrist | 0.32 |
Professional Athlete | 0.32 | pro athlete
Pizza Delivery Driver | 0.32 | pizza delivery
Personal Assistant | 0.21 |
Product Manager | 0.21 |
Puppeteer | 0.21 |
Pet Groomer | 0.21 | dog groomer
Porter | 0.21 |
Prison Guard | 0.21 | corrections officer
Podcaster | 0.21 |
Printer | 0.11 |
Plasterer | 0.11 |
Parole Officer | 0.11 |
Pawnbroker | 0.11 |
Proofreader | 0.11 |
Pharmacy Technician | 0.11 |
Piercer | 0.053 |
Pipefitter | 0.053 |
Prospector | 0.053 |
Pit Crew | 0.053 |
Personal Shopper | 0.053 |
Patent Attorney | 0.053 |
Perfumer | 0.032 |
Purser | 0.032 |
Projectionist | 0.032 |
Pollster | 0.021 |
Phlebotomist | 0.053 |
Prosthetist | 0.011 |
`,
  },
  {
    id: "word-q",
    prompt: "Name a word that starts with Q",
    hint: "Any real English word that begins with Q.",
    startsWith: "Q",
    answers: `
Queen | 27.4 | | obvious
Quiet | 9.9 | | obvious
Quick | 8.8 | | obvious
Question | 7.7 |
Quiz | 6.6 |
Quilt | 3.3 |
Quack | 3.3 |
Quarter | 3.3 |
Quail | 2.2 |
Quality | 2.2 |
Quote | 2.2 |
Quest | 1.6 |
Quit | 1.6 |
Queue | 1.6 |
Quite | 1.1 |
Quarantine | 1.1 |
Quartz | 1.1 |
Quiche | 1.1 |
Quirky | 0.88 |
Quantity | 0.88 |
Quinoa | 0.88 |
Quake | 0.66 |
Quill | 0.66 |
Quicksand | 0.66 |
Quarterback | 0.66 |
Quesadilla | 0.66 |
Quiver | 0.55 |
Quantum | 0.55 |
Quarrel | 0.44 |
Quota | 0.44 |
Quaint | 0.44 |
Queasy | 0.44 |
Quench | 0.33 |
Query | 0.33 |
Quart | 0.33 |
Quokka | 0.33 |
Quadrant | 0.22 |
Quadruple | 0.22 |
Quartet | 0.22 |
Qualify | 0.22 |
Quarry | 0.22 |
Queso | 0.22 |
Quasar | 0.16 |
Quince | 0.16 |
Quip | 0.16 |
Quay | 0.11 |
Quell | 0.11 |
Quibble | 0.11 |
Quintet | 0.11 |
Quixotic | 0.11 |
Quotient | 0.11 |
Quagmire | 0.11 |
Quandary | 0.11 |
Quadratic | 0.11 |
Quadriceps | 0.11 | quads
Quaker | 0.11 |
Quotation | 0.11 |
Quark | 0.11 |
Quorum | 0.055 |
Quaff | 0.055 |
Qualm | 0.055 |
Quaver | 0.055 |
Quadrilateral | 0.055 |
Quizzical | 0.055 |
Quetzal | 0.055 |
Quicksilver | 0.055 |
Quahog | 0.033 |
Quintessential | 0.033 |
Quoll | 0.022 |
`,
  },
  {
    id: "word-z",
    prompt: "Name a word that starts with Z",
    hint: "Any real English word that begins with Z.",
    startsWith: "Z",
    answers: `
Zebra | 32.5 | | obvious
Zoo | 15.6 | | obvious
Zero | 11.7 | | obvious
Zipper | 6.5 |
Zombie | 6.5 |
Zone | 3.9 |
Zip | 3.9 |
Zigzag | 2.6 | zig zag
Zoom | 2.6 |
Zucchini | 2.6 |
Zest | 1.3 |
Zinc | 1.3 |
Zodiac | 1 |
Zen | 0.78 |
Zap | 0.65 |
Zeppelin | 0.65 |
Zeal | 0.52 |
Zoology | 0.52 |
Zenith | 0.39 |
Zilch | 0.39 |
Zillion | 0.39 |
Zany | 0.39 |
Zit | 0.39 |
Zipline | 0.39 | zip line
Zephyr | 0.26 |
Zing | 0.26 |
Zesty | 0.26 |
Zookeeper | 0.26 |
Ziti | 0.2 |
Zinnia | 0.13 |
Zealot | 0.13 |
Zealous | 0.13 |
Zither | 0.13 |
Zygote | 0.13 |
Zamboni | 0.13 |
Zebu | 0.065 |
Zircon | 0.065 |
Zydeco | 0.065 |
Ziggurat | 0.065 |
Zinger | 0.065 |
Zloty | 0.039 |
`,
  },
  {
    id: "any-job",
    prompt: "Name a job",
    hint: "Any job, trade or profession.",
    answers: `
Doctor | 9.7 | physician | obvious
Teacher | 8.9 | schoolteacher | obvious
Firefighter | 4.8 | fireman, firewoman | obvious
Nurse | 4.8 | | obvious
Police Officer | 4 | police, policeman, policewoman, cop
Lawyer | 3.2 | attorney
Chef | 2.4 | cook
Engineer | 2.4 |
Pilot | 2.4 |
Astronaut | 2 |
Dentist | 2 |
Veterinarian | 2 | vet
Plumber | 1.6 |
Electrician | 1.6 |
Farmer | 1.6 |
Scientist | 1.6 |
Accountant | 1.2 |
Artist | 1.2 |
Actor | 1.2 | actress
Mechanic | 1.2 |
Carpenter | 1.2 |
Cashier | 0.97 |
Waiter | 0.97 | waitress, server
Programmer | 0.97 | software engineer, software developer, developer, coder
Architect | 0.81 |
Banker | 0.81 |
Janitor | 0.81 | custodian
Construction Worker | 0.81 | builder
Truck Driver | 0.81 | trucker
Secretary | 0.64 | receptionist
Librarian | 0.64 |
Musician | 0.64 |
Singer | 0.64 |
Writer | 0.64 | author
Journalist | 0.64 | reporter
Photographer | 0.64 |
Soldier | 0.64 |
Barber | 0.64 |
Hairdresser | 0.64 | hairstylist, stylist
Baker | 0.64 |
Butcher | 0.48 |
Bus Driver | 0.48 |
Taxi Driver | 0.48 | cab driver, uber driver
Mail Carrier | 0.48 | mailman, postman, postal worker
Lifeguard | 0.48 |
Pharmacist | 0.48 |
Surgeon | 0.48 |
Professor | 0.48 |
Judge | 0.48 |
Detective | 0.48 |
Paramedic | 0.4 | emt
Psychologist | 0.4 |
Therapist | 0.4 | counselor
Dancer | 0.4 |
Athlete | 0.4 |
Designer | 0.4 | graphic designer
Painter | 0.4 |
Plasterer | 0.04 |
Manager | 0.4 |
CEO | 0.4 |
Salesman | 0.4 | salesperson, sales rep
Real Estate Agent | 0.4 | realtor
Flight Attendant | 0.4 | stewardess, air hostess
Zookeeper | 0.32 |
Gardener | 0.32 | landscaper
Fisherman | 0.32 | fisher
Tailor | 0.32 | seamstress
Babysitter | 0.32 | nanny
Bartender | 0.32 |
Security Guard | 0.32 |
Translator | 0.24 | interpreter
Economist | 0.24 |
Politician | 0.24 |
President | 0.24 |
Priest | 0.24 | pastor, minister
Optometrist | 0.24 |
Chiropractor | 0.24 |
Magician | 0.24 |
Clown | 0.24 |
YouTuber | 0.24 | influencer, content creator, streamer
Model | 0.24 |
Comedian | 0.24 |
Director | 0.24 |
Editor | 0.24 |
Coach | 0.24 |
Referee | 0.24 | umpire
Miner | 0.24 | coal miner
Welder | 0.24 |
Roofer | 0.16 |
Locksmith | 0.16 |
Blacksmith | 0.16 |
Jeweler | 0.16 |
Florist | 0.16 |
Archaeologist | 0.16 |
Astronomer | 0.16 |
Biologist | 0.16 |
Chemist | 0.16 |
Geologist | 0.16 |
Historian | 0.16 |
Mathematician | 0.16 |
Physicist | 0.16 |
Marine Biologist | 0.16 |
Paleontologist | 0.16 |
Data Scientist | 0.16 | data analyst
Air Traffic Controller | 0.16 |
Ship Captain | 0.16 | captain, sailor
Lumberjack | 0.16 | logger
Cowboy | 0.16 | rancher
Beekeeper | 0.16 |
Undertaker | 0.16 | mortician, funeral director
Tattoo Artist | 0.16 |
DJ | 0.16 |
Personal Trainer | 0.16 |
Dog Walker | 0.16 |
Delivery Driver | 0.16 | courier
Stockbroker | 0.16 | trader
Auditor | 0.081 |
Actuary | 0.081 |
Sommelier | 0.081 |
Usher | 0.081 |
Bouncer | 0.081 |
Chimney Sweep | 0.081 |
Glassblower | 0.081 |
Cobbler | 0.081 | shoemaker
Taxidermist | 0.081 |
Stuntman | 0.081 | stunt double
Puppeteer | 0.081 |
Ventriloquist | 0.04 |
Auctioneer | 0.04 |
Cartographer | 0.04 |
Lexicographer | 0.024 |
Farrier | 0.024 |
Cooper | 0.016 |
Toll Booth Operator | 0.016 |
Foley Artist | 0.016 |
Ombudsman | 0.008 |
Sherpa | 0.04 |
Diplomat | 0.081 | ambassador
Spy | 0.081 | secret agent
Monk | 0.04 |
Nun | 0.04 |
Rabbi | 0.04 |
Midwife | 0.081 |
Dietitian | 0.081 | nutritionist
Radiologist | 0.081 |
Anesthesiologist | 0.081 |
Pediatrician | 0.081 |
Dermatologist | 0.081 |
Cardiologist | 0.081 |
Neurosurgeon | 0.081 |
Orthodontist | 0.081 |
Paralegal | 0.04 |
Notary | 0.024 |
Bailiff | 0.04 |
Sheriff | 0.081 |
Park Ranger | 0.081 |
Game Warden | 0.024 |
Crossing Guard | 0.04 |
Animator | 0.081 |
Illustrator | 0.081 |
Composer | 0.081 |
Conductor | 0.081 |
Sculptor | 0.081 |
Potter | 0.04 |
Barista | 0.24 |
Dishwasher | 0.081 |
Line Cook | 0.04 |
Butler | 0.081 |
Maid | 0.081 | housekeeper
Concierge | 0.04 |
Tour Guide | 0.081 |
Travel Agent | 0.04 |
Event Planner | 0.04 | wedding planner
Interior Designer | 0.04 |
Fashion Designer | 0.081 |
Video Game Designer | 0.081 | game designer, game developer
`,
  },
  {
    id: "kitchen-thing",
    prompt: "Name something in a kitchen",
    hint: "Appliances, tools, furniture, anything you'd find there.",
    answers: `
Fridge | 13.7 | refrigerator | obvious
Stove | 8.8 | range, cooktop | obvious
Oven | 7.8 | | obvious
Microwave | 6.9 | | obvious
Sink | 4.9 |
Toaster | 3.9 |
Dishwasher | 2.9 |
Knife | 2.9 | knives
Spoon | 2.4 |
Fork | 2.4 |
Plate | 2 |
Pan | 2 | frying pan, skillet
Pot | 2 |
Table | 2 | kitchen table
Cup | 1.5 |
Bowl | 1.5 |
Blender | 1.5 |
Cabinet | 1.5 | cupboard
Spatula | 1.2 |
Kettle | 1.2 | tea kettle
Coffee Maker | 1.2 | coffee machine
Chair | 0.98 |
Counter | 0.98 | countertop
Cutting Board | 0.98 | chopping board
Mug | 0.98 |
Glass | 0.98 |
Freezer | 0.98 |
Trash Can | 0.78 | garbage can, bin, trash
Food | 0.78 |
Dish Soap | 0.49 |
Sponge | 0.59 |
Towel | 0.59 | dish towel, tea towel
Oven Mitt | 0.59 | oven glove
Whisk | 0.59 |
Ladle | 0.49 |
Tongs | 0.49 |
Grater | 0.49 | cheese grater
Peeler | 0.49 |
Can Opener | 0.49 |
Colander | 0.39 | strainer
Rolling Pin | 0.39 |
Measuring Cup | 0.39 |
Mixing Bowl | 0.39 |
Baking Sheet | 0.39 | cookie sheet
Air Fryer | 0.39 |
Mixer | 0.39 | stand mixer, hand mixer
Food Processor | 0.29 |
Slow Cooker | 0.29 | crockpot
Instant Pot | 0.29 | pressure cooker
Rice Cooker | 0.29 |
Waffle Iron | 0.2 | waffle maker
Wok | 0.29 |
Apron | 0.39 |
Paper Towels | 0.39 | paper towel
Aluminum Foil | 0.29 | tin foil, foil
Plastic Wrap | 0.2 | cling film, saran wrap
Salt | 0.39 | salt shaker
Pepper | 0.29 | pepper grinder
Spice Rack | 0.29 | spices
Cookbook | 0.29 |
Recipe | 0.098 |
Timer | 0.2 | kitchen timer
Clock | 0.2 |
Faucet | 0.29 | tap
Drawer | 0.29 |
Pantry | 0.29 |
Island | 0.29 | kitchen island
Lunchbox | 0.049 |
Napkin | 0.29 |
Placemat | 0.098 |
Tablecloth | 0.098 |
Fruit Bowl | 0.098 |
Bread Box | 0.098 |
Cookie Jar | 0.2 |
Teapot | 0.2 |
French Press | 0.098 |
Juicer | 0.098 |
Corkscrew | 0.098 | wine opener
Bottle Opener | 0.098 |
Ice Cube Tray | 0.098 |
Ice Maker | 0.098 |
Garbage Disposal | 0.098 |
Range Hood | 0.049 | exhaust fan
Mortar and Pestle | 0.098 |
Sieve | 0.098 |
Funnel | 0.049 |
Baster | 0.029 | turkey baster
Mandoline | 0.029 |
Zester | 0.029 |
Salad Spinner | 0.049 |
Garlic Press | 0.049 |
Pizza Cutter | 0.098 |
Meat Thermometer | 0.049 | thermometer
Kitchen Scale | 0.049 | scale
Chopsticks | 0.098 |
Straw | 0.049 |
Tupperware | 0.2 | food container, container
Ziploc Bag | 0.049 | ziploc, sandwich bag
Dish Rack | 0.098 | drying rack
Smoke Detector | 0.049 | smoke alarm
Fire Extinguisher | 0.049 |
Light | 0.049 |
Window | 0.049 |
Rug | 0.049 |
Magnet | 0.049 | fridge magnet
Cat | 0.02 |
Dog | 0.029 |
Mom | 0.049 |
Ants | 0.02 |
Cheese | 0.049 |
Milk | 0.098 |
Eggs | 0.098 | egg
Bread | 0.098 |
Butter | 0.049 |
Flour | 0.049 |
Sugar | 0.049 |
Oil | 0.049 | olive oil
Ketchup | 0.029 |
Cereal | 0.049 |
Coffee | 0.049 |
Lid | 0.049 |
Ramekin | 0.02 |
Dutch Oven | 0.049 |
Saucepan | 0.098 |
Griddle | 0.049 |
Steamer | 0.029 |
Cleaver | 0.049 |
Butter Knife | 0.049 |
Steak Knife | 0.029 |
Knife Block | 0.049 |
Trivet | 0.02 |
Soap Dispenser | 0.029 |
Dish Brush | 0.02 |
Bleach | 0.02 |
`,
  },
  {
    id: "on-wheels",
    prompt: "Name something with wheels",
    hint: "Anything that rolls.",
    answers: `
Car | 23.7 | automobile | obvious
Bike | 13.3 | bicycle | obvious
Bus | 6.6 | | obvious
Truck | 6.6 | | obvious
Skateboard | 4.7 |
Train | 3.8 |
Motorcycle | 3.8 | motorbike
Wheelchair | 2.8 |
Scooter | 2.8 |
Shopping Cart | 2.4 | cart, grocery cart, trolley
Wagon | 1.9 |
Stroller | 1.9 | pram, baby carriage
Roller Skates | 1.9 | roller skate, rollerskates, skates
Tricycle | 1.4 | trike
Airplane | 1.4 | plane
Van | 1.4 |
Tractor | 1.4 |
Wheelbarrow | 1.1 |
Suitcase | 1.1 | luggage, rolling suitcase
Unicycle | 0.95 |
Office Chair | 0.95 | desk chair, chair
Rollerblades | 0.95 | inline skates
Go-Kart | 0.76 | go kart, kart
Golf Cart | 0.76 |
Fire Truck | 0.57 | fire engine
Ambulance | 0.57 |
Taxi | 0.38 | cab
Limousine | 0.28 | limo
Semi Truck | 0.38 | semi, 18 wheeler, big rig, tractor trailer
Tank | 0.38 |
Bulldozer | 0.38 |
Forklift | 0.38 |
Dump Truck | 0.28 |
Cement Mixer | 0.19 |
Crane | 0.095 |
Tow Truck | 0.19 |
Garbage Truck | 0.19 |
Ice Cream Truck | 0.095 |
School Bus | 0.28 |
RV | 0.28 | motorhome, camper
Trailer | 0.28 |
Carriage | 0.28 | horse carriage
Chariot | 0.28 |
Stagecoach | 0.095 |
Covered Wagon | 0.095 |
Rickshaw | 0.19 |
Segway | 0.28 |
Hoverboard | 0.28 |
Tram | 0.19 | streetcar, trolley car
Subway | 0.19 | subway train
Monster Truck | 0.19 |
Race Car | 0.28 |
Jeep | 0.19 |
Dirt Bike | 0.19 |
ATV | 0.19 | quad, four wheeler
Lawn Mower | 0.38 | lawnmower
Vacuum Cleaner | 0.19 | vacuum
Hospital Bed | 0.095 |
Gurney | 0.047 | stretcher
Hand Truck | 0.095 | dolly
Toy Car | 0.28 | hot wheels, matchbox car
Pizza Cutter | 0.28 |
Hamster Wheel | 0.095 |
Ferris Wheel | 0.19 |
Roller Coaster | 0.19 |
Grill | 0.095 | barbecue
Cannon | 0.095 |
Mars Rover | 0.095 | rover
Spinning Wheel | 0.047 |
Potter's Wheel | 0.028 | pottery wheel
Wheel of Fortune | 0.047 |
Paint Roller | 0.095 |
Baby Walker | 0.028 | walker
Rolling Pin | 0.019 |
Clock | 0.019 |
Cheese | 0.028 | wheel of cheese
Rollator | 0.009 |
Hearse | 0.047 |
Combine Harvester | 0.047 | combine
Steamroller | 0.095 |
Snowplow | 0.047 |
Moped | 0.19 |
Electric Scooter | 0.095 |
Pedicab | 0.019 |
Soapbox Car | 0.019 | soapbox
Kick Scooter | 0.019 |
Longboard | 0.047 |
Penny Board | 0.019 |
Tuk Tuk | 0.047 |
`,
  },
  {
    id: "yellow-thing",
    prompt: "Name something that's yellow",
    hint: "Anything that's naturally or usually yellow.",
    answers: `
Banana | 23.3 | | obvious
Sun | 14.8 | | obvious
Lemon | 9.5 | | obvious
School Bus | 5.3 | bus
Sunflower | 4.2 |
Taxi | 3.2 | cab, taxi cab
Corn | 2.6 |
Cheese | 2.1 |
Duck | 2.1 | rubber duck, duckling
Pineapple | 1.6 |
Butter | 1.6 |
Egg Yolk | 1.6 | yolk
Mustard | 1.6 |
Chick | 1.6 | baby chick
Bee | 1.3 |
Pencil | 1.3 |
Minion | 1.3 | minions
SpongeBob | 1.3 | spongebob squarepants
Pikachu | 1.3 |
Star | 0.85 |
Daffodil | 0.85 |
Dandelion | 0.85 |
Canary | 0.85 |
Gold | 0.85 |
Highlighter | 0.64 |
Sticky Note | 0.64 | post it note, post it
Traffic Light | 0.64 |
Caution Sign | 0.53 | yield sign, warning sign
Tennis Ball | 0.64 |
Smiley Face | 0.53 | emoji
The Simpsons | 0.64 | simpsons, homer simpson, bart simpson
Big Bird | 0.42 |
Tweety | 0.42 | tweety bird
Pac-Man | 0.42 | pacman
Lightning | 0.32 |
Lemonade | 0.42 |
Honey | 0.42 |
Popcorn | 0.32 |
Mango | 0.32 |
Squash | 0.32 | yellow squash
Bell Pepper | 0.32 | yellow pepper
Grapefruit | 0.11 |
Starfruit | 0.11 |
Goldfinch | 0.11 |
Banana Slug | 0.053 |
Yellow Jacket | 0.21 | wasp
Butterfly | 0.21 |
Tulip | 0.21 |
Buttercup | 0.21 |
Marigold | 0.21 |
Rose | 0.11 |
Hard Hat | 0.32 |
Raincoat | 0.32 |
Rain Boots | 0.11 |
Life Jacket | 0.11 |
Safety Vest | 0.11 | high vis vest
Crime Scene Tape | 0.11 | caution tape, police tape
Fire Hydrant | 0.11 |
Construction Equipment | 0.11 | bulldozer, excavator
Lamborghini | 0.11 |
Ferrari | 0.053 |
Rubber Glove | 0.053 | rubber gloves
Sponge | 0.11 |
Legal Pad | 0.11 |
Crayon | 0.11 |
Paint | 0.053 |
Sand | 0.21 |
Straw | 0.11 | hay
Wheat | 0.11 |
Sulfur | 0.11 |
Amber | 0.053 |
Topaz | 0.053 |
Citrine | 0.032 |
Sunset | 0.053 |
Moon | 0.11 |
Fire | 0.053 |
Candle Flame | 0.032 |
Brazil Flag | 0.053 | brazilian flag
McDonald's Logo | 0.11 | golden arches, mcdonalds
Snapchat Logo | 0.053 | snapchat
IKEA | 0.032 |
Shell | 0.021 |
DHL | 0.021 |
Cheerios | 0.032 |
Twinkie | 0.053 | twinkies
Peeps | 0.053 |
Lemonheads | 0.021 |
Starburst | 0.021 |
Cheez-Its | 0.032 | cheez its
Mac and Cheese | 0.11 | macaroni and cheese
Scrambled Eggs | 0.11 | eggs
Custard | 0.053 |
Lemon Meringue | 0.021 |
Curry | 0.053 |
Turmeric | 0.053 |
Saffron | 0.032 |
Ginger Ale | 0.011 |
Gatorade | 0.021 |
Mountain Dew | 0.053 |
Beer | 0.053 |
Pee | 0.11 | urine
Jaundice | 0.021 |
Teeth | 0.032 |
Blonde Hair | 0.11 | blond hair
Goldfish | 0.053 |
Yellow Tang | 0.032 |
Canary Diamond | 0.011 |
Yellow Brick Road | 0.11 |
Submarine | 0.053 | yellow submarine
Winnie the Pooh | 0.21 | pooh, pooh bear
Bumblebee | 0.11 |
Woodstock | 0.032 |
Lisa Simpson | 0.011 |
`,
  },
  {
    id: "landmark",
    prompt: "Name a famous landmark",
    hint: "Anywhere in the world: buildings, monuments, natural wonders.",
    answers: `
Eiffel Tower | 19.8 | | obvious
Statue of Liberty | 10.8 | | obvious
Great Wall of China | 7.2 | great wall | obvious
Big Ben | 4.5 |
Taj Mahal | 4.5 |
Grand Canyon | 3.6 |
Colosseum | 3.6 | coliseum
Mount Rushmore | 2.7 | rushmore
Pyramids of Giza | 2.7 | pyramids, great pyramid, great pyramid of giza, giza pyramids
Golden Gate Bridge | 2.7 | golden gate
Leaning Tower of Pisa | 2.7 | tower of pisa, pisa
Stonehenge | 1.8 |
Machu Picchu | 1.8 |
Sydney Opera House | 1.8 | opera house
Christ the Redeemer | 1.3 |
Empire State Building | 1.3 | empire state
Niagara Falls | 1.3 |
Mount Everest | 1.3 | everest
Times Square | 0.9 |
Hollywood Sign | 0.9 |
White House | 0.9 |
Buckingham Palace | 0.9 |
Sphinx | 0.9 | great sphinx
Petra | 0.72 |
Acropolis | 0.54 |
Parthenon | 0.54 |
Arc de Triomphe | 0.54 |
Louvre | 0.54 |
Notre Dame | 0.54 | notre dame cathedral
Space Needle | 0.54 |
Gateway Arch | 0.45 | st louis arch
Lincoln Memorial | 0.45 |
Washington Monument | 0.45 |
Tower of London | 0.36 |
Tower Bridge | 0.45 | london bridge
London Eye | 0.45 |
Burj Khalifa | 0.72 |
Chichen Itza | 0.45 |
Angkor Wat | 0.36 |
Mount Fuji | 0.45 | fuji
Kremlin | 0.36 |
Red Square | 0.18 |
Saint Basil's Cathedral | 0.27 | st basils cathedral, saint basils
Sagrada Familia | 0.36 |
Brandenburg Gate | 0.27 |
Neuschwanstein Castle | 0.27 | neuschwanstein
Forbidden City | 0.27 |
Great Barrier Reef | 0.45 |
Uluru | 0.27 | ayers rock
Victoria Falls | 0.27 |
Mount Kilimanjaro | 0.27 | kilimanjaro
Easter Island | 0.27 | moai, easter island heads
Alcatraz | 0.36 |
Hoover Dam | 0.27 |
Yellowstone | 0.36 | old faithful
Grand Central Station | 0.18 | grand central terminal, grand central
Central Park | 0.36 |
Brooklyn Bridge | 0.36 |
One World Trade Center | 0.18 | freedom tower, world trade center
Disneyland | 0.27 | disney world
Las Vegas Strip | 0.18 | the strip
CN Tower | 0.27 |
Trevi Fountain | 0.27 |
Vatican | 0.27 | vatican city, st peters basilica
Sistine Chapel | 0.27 |
Pantheon | 0.18 |
Versailles | 0.18 | palace of versailles
Mont Saint-Michel | 0.09 | mont st michel
Alhambra | 0.09 |
Edinburgh Castle | 0.09 |
Windsor Castle | 0.09 |
Westminster Abbey | 0.18 |
Hagia Sophia | 0.18 |
Blue Mosque | 0.09 |
Dome of the Rock | 0.09 |
Western Wall | 0.09 | wailing wall
Pyramid of the Sun | 0.045 | teotihuacan
Terracotta Army | 0.18 | terracotta warriors
Potala Palace | 0.045 |
Golden Temple | 0.045 |
Petronas Towers | 0.18 | petronas twin towers
Marina Bay Sands | 0.09 |
Gardens by the Bay | 0.045 |
Shibuya Crossing | 0.045 |
Tokyo Tower | 0.09 |
Mount Rainier | 0.018 |
Half Dome | 0.045 |
Golden Gate Park | 0.018 |
Liberty Bell | 0.18 |
Alamo | 0.18 | the alamo
Kennedy Space Center | 0.045 |
Pearl Harbor | 0.09 |
Graceland | 0.045 |
Mount Vesuvius | 0.09 | vesuvius, pompeii
Matterhorn | 0.09 |
Table Mountain | 0.09 |
Iguazu Falls | 0.045 |
Galapagos Islands | 0.045 | galapagos
Amazon Rainforest | 0.09 | amazon
Sahara | 0.09 | sahara desert
Dead Sea | 0.045 |
Hadrian's Wall | 0.045 | hadrians wall
Cliffs of Moher | 0.045 |
Giant's Causeway | 0.045 | giants causeway
Atomium | 0.018 |
Manneken Pis | 0.018 |
Little Mermaid Statue | 0.018 | little mermaid
Charles Bridge | 0.018 |
Rialto Bridge | 0.018 |
Grand Canal | 0.027 |
St. Mark's Square | 0.027 | st marks square, piazza san marco
Duomo | 0.045 | florence cathedral
Ha Long Bay | 0.027 | halong bay
Borobudur | 0.018 |
Bagan | 0.009 |
Lalibela | 0.009 |
Great Mosque of Djenne | 0.009 |
Abu Simbel | 0.027 |
Valley of the Kings | 0.045 |
Ephesus | 0.009 |
Cappadocia | 0.027 |
Meteora | 0.009 |
Plitvice Lakes | 0.009 |
Moraine Lake | 0.009 |
Banff | 0.027 |
Chateau Frontenac | 0.009 |
Fallingwater | 0.009 |
Gateway of India | 0.018 |
India Gate | 0.018 |
Lotus Temple | 0.009 |
Chrysler Building | 0.09 |
Flatiron Building | 0.027 |
Willis Tower | 0.09 | sears tower
Cloud Gate | 0.045 | the bean
Shard | 0.045 | the shard
Gherkin | 0.018 |
Wembley | 0.018 |
`,
  },
  {
    id: "camping-gear",
    prompt: "Name something you take camping",
    hint: "Gear, food, anything you'd pack.",
    answers: `
Tent | 25.3 | | obvious
Sleeping Bag | 12.2 | | obvious
Flashlight | 8.1 | torch | obvious
Marshmallows | 5.1 | marshmallow
Water | 4.1 | water bottle
Food | 3 |
Firewood | 2 | wood, logs
Lantern | 2 |
Matches | 2 | match
Lighter | 1.5 |
Bug Spray | 2 | insect repellent, mosquito repellent
Sunscreen | 1.5 | sunblock
Backpack | 1.5 | rucksack
Cooler | 1.5 | ice chest
Hot Dogs | 1.5 | hot dog
Pillow | 1.2 |
Blanket | 1.2 |
Chair | 1 | camping chair, folding chair, camp chair
Knife | 1 | pocket knife, swiss army knife
First Aid Kit | 1 | first aid
Map | 1 |
Compass | 1 |
Graham Crackers | 0.81 |
Chocolate | 0.61 |
S'mores | 0.81 | smores
Stove | 0.61 | camp stove, camping stove
Pot | 0.41 | pan, cooking pot
Rope | 0.61 |
Tarp | 0.61 |
Hammock | 0.61 |
Air Mattress | 0.61 | sleeping pad, air bed
Toilet Paper | 0.61 |
Towel | 0.41 |
Clothes | 0.41 | change of clothes
Jacket | 0.41 | coat
Rain Jacket | 0.3 | raincoat, poncho
Hat | 0.3 |
Boots | 0.41 | hiking boots
Socks | 0.3 |
Fishing Rod | 0.41 | fishing pole
Axe | 0.41 | hatchet
Shovel | 0.2 |
Hammer | 0.2 | mallet
Tent Stakes | 0.2 | stakes, tent pegs, pegs
Batteries | 0.3 | battery
Headlamp | 0.41 |
Phone | 0.3 |
Charger | 0.1 | power bank
Radio | 0.2 |
Binoculars | 0.3 |
Camera | 0.3 |
Guitar | 0.3 |
Cards | 0.3 | playing cards, deck of cards
Board Games | 0.1 |
Book | 0.2 |
Snacks | 0.41 |
Trail Mix | 0.41 |
Granola Bars | 0.2 | granola
Beef Jerky | 0.3 | jerky
Canned Food | 0.2 | cans, canned beans, beans
Coffee | 0.2 |
Beer | 0.2 |
Ice | 0.1 |
Grill | 0.2 |
Skewers | 0.2 | roasting sticks
Plates | 0.1 | paper plates
Utensils | 0.1 | spork, silverware
Cup | 0.1 | mug, tin cup
Water Filter | 0.2 | water purifier
Duct Tape | 0.2 |
Bear Spray | 0.2 |
Whistle | 0.1 |
Multi-tool | 0.1 | multitool, leatherman
Toothbrush | 0.2 |
Toothpaste | 0.1 |
Soap | 0.1 |
Hand Sanitizer | 0.1 | sanitizer
Trash Bags | 0.1 | garbage bags
Kayak | 0.1 | canoe
Bike | 0.051 |
Dog | 0.2 |
Friends | 0.2 |
Family | 0.1 |
Kids | 0.051 |
Ghost Stories | 0.051 |
Bear Canister | 0.03 | bear bag
Trekking Poles | 0.03 | hiking poles, walking stick
GPS | 0.051 |
Mosquito Net | 0.051 |
Sunglasses | 0.1 |
Gloves | 0.051 |
Thermos | 0.051 |
Propane | 0.051 |
Fire Starter | 0.1 | flint, ferro rod
Kindling | 0.03 |
Newspaper | 0.02 |
Tablecloth | 0.01 |
Ear Plugs | 0.02 | earplugs
Eye Mask | 0.01 |
Bandana | 0.03 |
Paracord | 0.03 |
Carabiner | 0.03 |
Dry Bag | 0.02 |
Solar Panel | 0.02 |
Tent Footprint | 0.01 |
Cot | 0.051 |
Wet Wipes | 0.051 | baby wipes
Ukulele | 0.02 |
Harmonica | 0.02 |
Frisbee | 0.051 |
Football | 0.03 |
Telescope | 0.02 |
`,
  },
  {
    id: "hobby",
    prompt: "Name a hobby",
    hint: "Anything people do for fun in their free time.",
    answers: `
Reading | 10.6 | read, books | obvious
Painting | 7.4 | paint | obvious
Fishing | 6.3 | fish | obvious
Gaming | 6.3 | video games, playing video games, games
Drawing | 5.3 | draw, sketching
Cooking | 5.3 | cook
Gardening | 4.2 | garden
Hiking | 4.2 | hike
Knitting | 3.2 | knit
Photography | 3.2 |
Dancing | 3.2 | dance
Singing | 2.6 | sing
Swimming | 2.1 | swim
Running | 2.1 | jogging, run
Baking | 2.1 | bake
Writing | 2.1 | write
Playing Guitar | 1.6 | guitar
Playing Piano | 1.1 | piano
Music | 1.6 | playing music, playing an instrument
Collecting | 1.1 | collecting stamps, stamp collecting, coin collecting
Biking | 1.6 | cycling, bike riding, mountain biking
Camping | 1.6 |
Skateboarding | 1.1 | skating
Surfing | 0.84 |
Woodworking | 0.84 | woodwork
Sewing | 0.84 | sew
Crocheting | 0.63 | crochet
Pottery | 0.63 | ceramics
Yoga | 0.84 |
Golf | 0.84 |
Chess | 0.84 |
Puzzles | 0.84 | jigsaw puzzles, puzzle
Bird Watching | 0.63 | birding
Hunting | 0.63 | hunt
Traveling | 0.63 | travel
Shopping | 0.53 |
Watching TV | 0.53 | tv, watching movies, movies
Scrapbooking | 0.42 |
Journaling | 0.42 |
Calligraphy | 0.32 |
Origami | 0.42 |
Lego | 0.42 | building lego
Model Building | 0.32 | model trains, model planes
Rock Climbing | 0.42 | climbing, bouldering
Kayaking | 0.32 | canoeing
Sailing | 0.21 |
Skiing | 0.42 |
Snowboarding | 0.32 |
Ice Skating | 0.21 |
Roller Skating | 0.21 |
Horseback Riding | 0.32 | horse riding
Martial Arts | 0.21 | karate
Boxing | 0.11 |
Weightlifting | 0.32 | lifting, working out, gym
Board Games | 0.32 |
Card Games | 0.11 | cards, poker
Magic Tricks | 0.11 | magic
Juggling | 0.11 |
Stand-Up Comedy | 0.021 |
Acting | 0.11 | theater
Podcasting | 0.11 |
Blogging | 0.11 |
Vlogging | 0.053 |
Coding | 0.21 | programming
3D Printing | 0.11 |
Astronomy | 0.21 | stargazing
Metal Detecting | 0.11 |
Geocaching | 0.053 |
Beekeeping | 0.053 |
Brewing | 0.053 | homebrewing
Wine Tasting | 0.053 |
Embroidery | 0.11 | cross stitch
Quilting | 0.11 |
Jewelry Making | 0.11 |
Candle Making | 0.053 |
Soap Making | 0.021 |
Glassblowing | 0.021 |
Leathercraft | 0.021 | leatherworking
Whittling | 0.053 |
Wood Carving | 0.053 |
Sculpting | 0.053 | sculpture
Graffiti | 0.032 |
Bowling | 0.21 |
Tennis | 0.11 |
Pickleball | 0.11 |
Basketball | 0.11 |
Soccer | 0.11 |
Volleyball | 0.053 |
Archery | 0.11 |
Fencing | 0.032 |
Paintball | 0.053 |
Airsoft | 0.021 |
Disc Golf | 0.053 |
Frisbee | 0.032 |
Kite Flying | 0.053 |
Scuba Diving | 0.11 | diving
Snorkeling | 0.053 |
Paragliding | 0.021 |
Skydiving | 0.053 |
Bungee Jumping | 0.021 |
Parkour | 0.032 |
Cosplay | 0.053 |
Anime | 0.053 | watching anime
Comic Books | 0.053 | comics
Knife Throwing | 0.011 |
Ham Radio | 0.021 |
Genealogy | 0.032 | family history
Learning Languages | 0.053 | languages
Meditation | 0.053 |
Volunteering | 0.053 |
Thrifting | 0.053 |
Antiquing | 0.021 |
Car Restoration | 0.032 | cars, fixing cars
Fantasy Football | 0.032 |
Rubik's Cube | 0.053 | rubiks cube, cubing
Sudoku | 0.053 |
Crossword | 0.053 | crosswords
Dungeons and Dragons | 0.053 | d and d, dnd
Karaoke | 0.053 |
DJing | 0.032 |
Beatboxing | 0.011 |
Gymnastics | 0.032 |
Bonsai | 0.021 |
Foraging | 0.021 |
Fossil Hunting | 0.011 |
Taxidermy | 0.011 |
Lock Picking | 0.011 | lockpicking
Trainspotting | 0.011 |
Hula Hooping | 0.011 |
Yo-Yo | 0.011 | yoyo
`,
  },
  {
    id: "superhero",
    prompt: "Name a superhero",
    hint: "From comics, movies or TV.",
    answers: `
Spider-Man | 16.6 | spiderman, spider man, peter parker | obvious
Batman | 14.8 | bruce wayne | obvious
Superman | 12.9 | clark kent | obvious
Iron Man | 6.5 | ironman, tony stark
Wonder Woman | 5.5 |
Captain America | 4.6 | steve rogers
Hulk | 3.7 | the hulk, incredible hulk, bruce banner
Thor | 2.8 |
Black Panther | 1.8 |
The Flash | 1.8 | flash
Aquaman | 1.4 |
Wolverine | 1.4 | logan
Black Widow | 1.4 |
Deadpool | 1.4 |
Green Lantern | 0.92 |
Doctor Strange | 0.92 | dr strange
Ant-Man | 0.92 | ant man, antman
Captain Marvel | 0.92 |
Hawkeye | 0.74 |
Robin | 0.74 |
Groot | 0.55 |
Star-Lord | 0.37 | star lord, starlord
Scarlet Witch | 0.55 | wanda
Vision | 0.37 |
Falcon | 0.37 |
Winter Soldier | 0.28 | bucky
Shazam | 0.37 |
Cyborg | 0.37 |
Supergirl | 0.55 |
Batgirl | 0.37 |
Catwoman | 0.28 |
Green Arrow | 0.37 |
Storm | 0.37 |
Cyclops | 0.28 |
Jean Grey | 0.28 | phoenix
Professor X | 0.28 | charles xavier
Beast | 0.092 |
Rogue | 0.18 |
Gambit | 0.18 |
Nightcrawler | 0.18 |
Iceman | 0.092 |
Colossus | 0.092 |
Mystique | 0.046 |
Daredevil | 0.55 |
Punisher | 0.28 | the punisher
Ghost Rider | 0.28 |
Blade | 0.28 |
Moon Knight | 0.28 |
Luke Cage | 0.18 |
Jessica Jones | 0.092 |
Iron Fist | 0.092 |
Silver Surfer | 0.28 |
Mister Fantastic | 0.18 | mr fantastic, reed richards
Invisible Woman | 0.18 | sue storm
Human Torch | 0.18 | johnny storm
The Thing | 0.18 | ben grimm
She-Hulk | 0.28 | she hulk
Ms. Marvel | 0.28 | ms marvel, kamala khan
Miles Morales | 0.37 |
Spider-Gwen | 0.18 | spider gwen, ghost spider, gwen stacy
Venom | 0.28 |
Nova | 0.046 |
Quicksilver | 0.092 |
War Machine | 0.18 |
Shang-Chi | 0.18 | shang chi
Gamora | 0.18 |
Drax | 0.18 |
Rocket Raccoon | 0.28 | rocket
Mantis | 0.046 |
Wasp | 0.092 |
Martian Manhunter | 0.18 |
Nightwing | 0.28 |
Raven | 0.18 |
Starfire | 0.18 |
Beast Boy | 0.18 |
Blue Beetle | 0.092 |
Hawkgirl | 0.092 |
Zatanna | 0.046 |
Booster Gold | 0.028 |
Plastic Man | 0.046 |
Static Shock | 0.092 | static
Black Canary | 0.092 |
Huntress | 0.028 |
Red Hood | 0.092 |
Mr. Incredible | 0.46 | mr incredible, bob parr
Elastigirl | 0.28 | mrs incredible
Frozone | 0.18 |
Dash | 0.092 |
Violet | 0.046 |
Buzz Lightyear | 0.046 |
Captain Underpants | 0.18 |
Mighty Mouse | 0.046 |
Underdog | 0.028 |
The Tick | 0.028 |
Hellboy | 0.18 |
Spawn | 0.18 |
Invincible | 0.28 | mark grayson
Omni-Man | 0.092 | omniman
Homelander | 0.18 |
Starlight | 0.046 |
Hancock | 0.092 |
Kick-Ass | 0.046 | kick ass
Megamind | 0.046 |
Darkwing Duck | 0.028 |
Power Rangers | 0.18 | power ranger
Sailor Moon | 0.092 |
All Might | 0.092 |
Deku | 0.092 |
One Punch Man | 0.092 | saitama
Astro Boy | 0.028 |
Teenage Mutant Ninja Turtles | 0.18 | ninja turtles, tmnt
Powerpuff Girls | 0.092 |
Ladybug | 0.092 | miraculous ladybug
Cat Noir | 0.018 |
Bumblebee | 0.018 |
Captain Planet | 0.046 |
Green Goblin | 0.046 |
Ben 10 | 0.092 | ben tennyson
Kid Flash | 0.028 |
Squirrel Girl | 0.028 |
Moon Girl | 0.018 |
Doctor Fate | 0.018 |
Firestorm | 0.018 |
Atom | 0.018 |
Captain Atom | 0.009 |
Spectre | 0.009 |
`,
  },
  {
    id: "at-the-beach",
    prompt: "Name something you find at the beach",
    hint: "Things, creatures, anything you'd see or bring.",
    answers: `
Sand | 23.2 | | obvious
Shells | 11.6 | shell, seashell, seashells | obvious
Water | 7 | ocean, sea, the ocean | obvious
Sun | 4.6 |
Waves | 3.5 | wave
Towel | 3.5 | beach towel
Umbrella | 3.5 | beach umbrella, parasol
Crab | 3.5 |
Seagull | 2.9 | gull, seagulls
Sandcastle | 2.9 | sand castle
Starfish | 2.3 | sea star
Sunscreen | 2.3 | sunblock, suntan lotion
Surfboard | 1.7 |
Bucket | 1.2 | pail
Shovel | 1.2 | spade
Lifeguard | 1.7 |
Seaweed | 1.7 | kelp
Rocks | 1.2 | rock, pebbles
Beach Ball | 1.2 |
Chair | 1.2 | beach chair
Jellyfish | 1.2 |
Sunglasses | 1.2 |
Swimsuit | 0.93 | bathing suit, bikini, swimming trunks
Palm Tree | 0.93 | palm trees
Driftwood | 0.7 |
Fish | 0.7 |
Dolphin | 0.46 |
Shark | 0.46 |
Coconut | 0.35 |
Sand Dollar | 0.46 |
Boat | 0.35 |
Pier | 0.46 | dock, boardwalk
Lighthouse | 0.35 |
Lifeguard Tower | 0.35 | lifeguard stand
Surfer | 0.35 |
Tourists | 0.35 | people
Kids | 0.12 |
Dogs | 0.12 |
Flip-Flops | 0.7 | flip flops, sandals
Hat | 0.35 | sun hat
Cooler | 0.46 |
Picnic | 0.23 |
Ice Cream | 0.46 |
Snacks | 0.12 |
Frisbee | 0.35 |
Volleyball | 0.35 | volleyball net
Kite | 0.35 |
Boogie Board | 0.35 | bodyboard
Snorkel | 0.23 |
Goggles | 0.12 |
Life Jacket | 0.058 |
Pool Float | 0.12 | float, inflatable
Trash | 0.23 | litter, garbage
Plastic | 0.058 |
Message in a Bottle | 0.12 |
Bottle | 0.12 |
Sea Glass | 0.23 | beach glass
Coral | 0.23 |
Pelican | 0.12 |
Sandpiper | 0.12 |
Seal | 0.12 |
Sea Lion | 0.058 |
Turtle | 0.23 | sea turtle
Clam | 0.12 |
Oyster | 0.058 |
Mussel | 0.058 |
Hermit Crab | 0.23 |
Sand Flea | 0.023 |
Mosquito | 0.023 |
Sandbar | 0.058 |
Tide Pool | 0.12 | tidepool
Dunes | 0.12 | sand dune
Cliffs | 0.058 | cliff
Cave | 0.035 |
Bonfire | 0.12 |
Sunset | 0.23 |
Sunburn | 0.12 |
Tan | 0.058 |
Sunbathers | 0.023 |
Metal Detector | 0.058 |
Treasure | 0.058 |
Fishing Rod | 0.058 | fishing pole
Jet Ski | 0.12 |
Kayak | 0.058 |
Paddleboard | 0.058 |
Sailboat | 0.058 |
Beach Hut | 0.035 | cabana
Tiki Bar | 0.035 |
Hot Dog Stand | 0.012 |
Lemonade | 0.023 |
Popsicle | 0.035 |
Book | 0.035 |
Radio | 0.023 | speaker
Wind | 0.035 |
Salt | 0.023 |
Foam | 0.012 |
Ships | 0.012 |
Buoy | 0.058 |
Flag | 0.023 |
Shark Warning | 0.012 |
Showers | 0.023 | outdoor shower
Parking Lot | 0.012 |
Seahorse | 0.023 |
Stingray | 0.058 |
Barnacles | 0.023 |
Conch | 0.058 |
Sea Urchin | 0.058 |
Piping Plover | 0.012 |
`,
  },
  {
    id: "birthday-party",
    prompt: "Name something at a birthday party",
    hint: "Food, decorations, games, anything.",
    answers: `
Cake | 28.5 | birthday cake | obvious
Balloons | 16 | balloon | obvious
Presents | 11.4 | gifts, present, gift | obvious
Candles | 6.8 | candle
Ice Cream | 4.6 |
Party Hats | 3.4 | party hat, hats
Games | 2.3 |
Friends | 2.3 | guests
Pizza | 2.3 |
Music | 1.7 |
Cupcakes | 1.7 | cupcake
Piñata | 1.7 | pinata
Streamers | 1.1 |
Decorations | 1.1 |
Cards | 1.1 | birthday card
Banner | 0.91 | happy birthday banner
Confetti | 0.91 |
Party Favors | 0.68 | goodie bags, goody bags, party bags
Clown | 0.68 |
Magician | 0.46 |
Bounce House | 0.68 | bouncy castle, moon bounce
Birthday Song | 0.91 | happy birthday, singing
Family | 0.68 |
Kids | 0.68 | children
Candy | 0.68 |
Juice | 0.46 | punch
Soda | 0.46 | pop
Chips | 0.34 |
Snacks | 0.34 |
Hot Dogs | 0.23 |
Noisemakers | 0.34 | party blowers, party horns, blowers
Wrapping Paper | 0.34 |
Bows | 0.11 | ribbon
Paper Plates | 0.23 | plates
Napkins | 0.11 |
Cups | 0.11 |
Tablecloth | 0.057 |
Birthday Girl | 0.23 | birthday boy, birthday person
Parents | 0.11 |
Grandma | 0.057 |
Dog | 0.023 |
Wish | 0.23 |
Lighter | 0.057 | matches
Knife | 0.034 | cake knife
Photos | 0.11 | camera, pictures
Dancing | 0.11 |
DJ | 0.11 |
Karaoke | 0.11 |
Musical Chairs | 0.23 |
Pin the Tail on the Donkey | 0.23 |
Hide and Seek | 0.057 |
Freeze Dance | 0.023 |
Face Painting | 0.11 |
Balloon Animals | 0.11 |
Crown | 0.11 | tiara
Sash | 0.034 |
Sparklers | 0.057 |
Fireworks | 0.057 |
Glitter | 0.057 |
Party Poppers | 0.057 |
Lights | 0.057 | string lights, fairy lights
Disco Ball | 0.023 |
Bubbles | 0.057 |
Costumes | 0.034 |
Theme | 0.023 |
Invitations | 0.057 | invites
Thank You Cards | 0.023 |
Chocolate | 0.057 |
Cookies | 0.057 |
Fruit | 0.023 |
Popcorn | 0.057 |
Sandwiches | 0.023 |
Chicken Nuggets | 0.023 |
Lemonade | 0.023 |
Frosting | 0.057 | icing
Sprinkles | 0.11 |
Champagne | 0.034 |
Tears | 0.023 | crying
Sugar Rush | 0.011 |
Mess | 0.023 |
Chaos | 0.011 |
Trampoline | 0.023 |
Pool | 0.034 | swimming pool
Water Balloons | 0.023 |
Silly String | 0.034 |
Puppet Show | 0.011 |
Pony | 0.034 | pony rides
Petting Zoo | 0.011 |
Video Games | 0.034 |
Movie | 0.023 |
Sleepover | 0.034 |
`,
  },
  {
    id: "any-country",
    prompt: "Name a country",
    hint: "Any of the world's countries. England, Scotland and Wales count on their own.",
    answers: `
United States | 11.3 | usa, us, united states of america, america, the us | obvious
Canada | 6.6 | | obvious
Mexico | 4.7 | | obvious
China | 4.7 | | obvious
France | 4.7 |
Japan | 3.8 |
Germany | 3.8 |
Brazil | 3.8 |
Italy | 3.8 |
Spain | 2.8 |
Russia | 2.8 |
Australia | 2.8 |
India | 2.8 |
England | 2.4 |
United Kingdom | 1.4 | uk, britain, great britain
Ireland | 1.1 |
Egypt | 1.1 |
Greece | 0.94 |
Argentina | 0.94 |
South Africa | 0.94 |
Sweden | 0.94 |
Norway | 0.75 |
Switzerland | 0.75 |
Netherlands | 0.75 | holland
Portugal | 0.75 |
South Korea | 0.75 | korea
North Korea | 0.57 |
Peru | 0.57 |
Chile | 0.57 |
Colombia | 0.57 |
Cuba | 0.57 |
Jamaica | 0.57 |
Nigeria | 0.57 |
Kenya | 0.57 |
New Zealand | 0.57 |
Scotland | 0.47 |
Turkey | 0.47 | turkiye
Iran | 0.47 |
Iraq | 0.47 |
Israel | 0.47 |
Saudi Arabia | 0.47 |
Poland | 0.47 |
Ukraine | 0.47 |
Vietnam | 0.47 |
Thailand | 0.47 |
Philippines | 0.47 |
Indonesia | 0.38 |
Pakistan | 0.38 |
Afghanistan | 0.38 |
Belgium | 0.38 |
Denmark | 0.38 |
Finland | 0.38 |
Iceland | 0.38 |
Austria | 0.38 |
Wales | 0.28 |
Venezuela | 0.28 |
Ecuador | 0.28 |
Bolivia | 0.28 |
Morocco | 0.28 |
Ethiopia | 0.28 |
Ghana | 0.28 |
Madagascar | 0.28 |
Mongolia | 0.28 |
Nepal | 0.28 |
Singapore | 0.28 |
Malaysia | 0.28 |
Syria | 0.28 |
Czech Republic | 0.28 | czechia, czech
Hungary | 0.28 |
Romania | 0.28 |
Croatia | 0.28 |
Serbia | 0.19 |
Bulgaria | 0.19 |
Slovakia | 0.19 |
Slovenia | 0.19 |
Bosnia and Herzegovina | 0.19 | bosnia
Albania | 0.19 |
North Macedonia | 0.14 | macedonia
Montenegro | 0.14 |
Kosovo | 0.094 |
Moldova | 0.094 |
Belarus | 0.19 |
Lithuania | 0.14 |
Latvia | 0.14 |
Estonia | 0.14 |
Luxembourg | 0.14 |
Monaco | 0.19 |
Liechtenstein | 0.14 |
Andorra | 0.094 |
San Marino | 0.094 |
Vatican City | 0.19 | vatican, holy see
Malta | 0.14 |
Cyprus | 0.14 |
Georgia | 0.14 |
Armenia | 0.14 |
Azerbaijan | 0.094 |
Kazakhstan | 0.19 |
Uzbekistan | 0.094 |
Turkmenistan | 0.047 |
Kyrgyzstan | 0.047 |
Tajikistan | 0.047 |
Bangladesh | 0.19 |
Sri Lanka | 0.14 |
Bhutan | 0.094 |
Maldives | 0.14 |
Myanmar | 0.14 | burma
Cambodia | 0.14 |
Laos | 0.094 |
Brunei | 0.047 |
East Timor | 0.028 | timor leste
Taiwan | 0.19 |
Qatar | 0.14 |
United Arab Emirates | 0.14 | uae
Kuwait | 0.094 |
Bahrain | 0.047 |
Oman | 0.094 |
Yemen | 0.094 |
Jordan | 0.14 |
Lebanon | 0.14 |
Palestine | 0.094 |
Algeria | 0.094 |
Tunisia | 0.094 |
Libya | 0.094 |
Sudan | 0.094 |
South Sudan | 0.047 |
Somalia | 0.094 |
Uganda | 0.094 |
Tanzania | 0.094 |
Rwanda | 0.094 |
Burundi | 0.028 |
Democratic Republic of the Congo | 0.094 | drc, dr congo, congo
Republic of the Congo | 0.047 | congo brazzaville, congo
Angola | 0.047 |
Zambia | 0.047 |
Zimbabwe | 0.094 |
Mozambique | 0.047 |
Malawi | 0.047 |
Namibia | 0.047 |
Botswana | 0.047 |
Lesotho | 0.028 |
Eswatini | 0.028 | swaziland
Senegal | 0.094 |
Mali | 0.047 |
Niger | 0.047 |
Chad | 0.047 |
Cameroon | 0.047 |
Ivory Coast | 0.047 | cote divoire
Liberia | 0.047 |
Sierra Leone | 0.047 |
Guinea | 0.028 |
Guinea-Bissau | 0.019 | guinea bissau
Equatorial Guinea | 0.019 |
Gambia | 0.028 | the gambia
Burkina Faso | 0.028 |
Benin | 0.019 |
Togo | 0.028 |
Gabon | 0.019 |
Central African Republic | 0.019 |
Eritrea | 0.019 |
Djibouti | 0.019 |
Mauritania | 0.019 |
Mauritius | 0.028 |
Seychelles | 0.028 |
Comoros | 0.009 |
Cape Verde | 0.019 | cabo verde
Sao Tome and Principe | 0.009 | sao tome
Guatemala | 0.094 |
Honduras | 0.094 |
El Salvador | 0.094 |
Nicaragua | 0.047 |
Costa Rica | 0.14 |
Panama | 0.094 |
Belize | 0.047 |
Haiti | 0.094 |
Dominican Republic | 0.094 |
The Bahamas | 0.047 | bahamas
Barbados | 0.028 |
Trinidad and Tobago | 0.028 | trinidad
Dominica | 0.009 |
Grenada | 0.009 |
Saint Lucia | 0.009 | st lucia
Saint Kitts and Nevis | 0.009 | st kitts and nevis, st kitts
Saint Vincent and the Grenadines | 0.009 | st vincent
Antigua and Barbuda | 0.009 | antigua
Uruguay | 0.094 |
Paraguay | 0.094 |
Guyana | 0.028 |
Suriname | 0.019 |
Papua New Guinea | 0.047 |
Fiji | 0.047 |
Samoa | 0.028 |
Tonga | 0.019 |
Vanuatu | 0.009 |
Solomon Islands | 0.009 |
Kiribati | 0.009 |
Tuvalu | 0.009 |
Nauru | 0.009 |
Palau | 0.009 |
Marshall Islands | 0.009 |
Micronesia | 0.009 |
`,
  },
];
