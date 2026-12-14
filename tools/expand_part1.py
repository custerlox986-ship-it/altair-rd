# Expansion pack 1: United States — deep-dive paragraphs ("deeper" block) for chapters.
# Each entry: (topic, chapter number) -> {d: [2-3 rich paragraphs], f: [optional extra facts]}
EXP = {}

def add(k, i, d, f=None):
    EXP[(k, i)] = {'d': d, 'f': f or []}

# ---------------- USA GEOGRAPHY ----------------
add('usa-geo', 1, [
 "The three-tier structure of American government explains almost every number in this chapter. The Constitution of 1787 lists exactly which powers belong to the federal government — war, treaties, currency, post offices, the census, interstate trade — and the Tenth Amendment says that everything else is left to the states. So the federal capital is a special district, not a state, while each state has its own capital, its own constitution, its own supreme court and its own criminal law; a marriage licence or a car registration belongs to the state, a passport or an income-tax return to Washington. The census that decides the number of seats in the House of Representatives is taken every ten years, most recently in 2020.",
 "The geography of names is full of traps that reappear every year in olympiad papers. The country's full legal name is 'the United States of America', abbreviated USA or US; 'America' is the informal short form and also the name of two continents, which is why a careful candidate writes 'the USA' in a formal essay. There is a District of Columbia and there is a state of Washington on the Pacific coast, 4,000 km away, named after the same first president; there are also 112 towns and cities called Washington. Alaska is the largest state by area but is 48th by population, Hawaii is the only state entirely made of islands, and Rhode Island is the smallest state although its full name — the State of Rhode Island and Providence Plantations — is the longest.",
 "The numbers that examiners expect are worth learning as a set: 50 states, 48 of them contiguous; about 9.8 million square kilometres of land, the third or fourth largest country in the world depending on whether water is counted; about 335 million people, the third largest population after India and China; 13 stripes and 50 stars on the flag, one star per state. The original thirteen colonies became the original thirteen states, from Delaware in 1787 to Rhode Island in 1790, and the newest two are Alaska and Hawaii, both admitted in 1959 — that is why the flag carried only 48 stars in the Second World War."],
 [ 'Federal powers: war, treaties, currency, the census, interstate trade — the rest to the states (10th Amendment)',
   'The census every ten years decides the House seats; the last was 2020',
   'District of Columbia and the state of Washington are 4,000 km apart',
   'Alaska: largest state by area, 48th by population',
   'Rhode Island: smallest state, longest official name',
   'Flag: 13 stripes, 50 stars; 48 stars during WWII; Alaska and Hawaii 1959' ])

add('usa-geo', 2, [
 "The Atlantic Coastal Plain rises so slowly that a river like the Potomac can look like a lake; it meets the piedmont at the 'fall line', a chain of waterfalls where cities were founded because water power and ocean shipping could meet — Richmond, Washington, Philadelphia, Trenton, and in the south Columbus and Macon. Beyond it the Piedmont rolls upward to the Appalachian chain, which runs 2,400 km from Alabama to Canada and is not a ridge of peaks but a dissected plateau of forests and coal. Mount Mitchell in North Carolina, 2,037 m, is the highest point east of the Mississippi; the Appalachians were once as high as the Alps and are now among the oldest mountains on earth.",
 "The Interior Plains slope from about 1,500 m in the west to a few hundred metres in the east and are drained by the Mississippi system. The Great Plains, the 'short-grass prairie', are drier than the corn belt because they lie in the rain shadow of the Rockies — a fact that explains both the Dust Bowl of the 1930s and the wheat that follows the 100th meridian of longitude. The Rockies themselves rise abruptly from the plains through the Front Range cities (Denver, Colorado Springs, Boulder) and run from New Mexico to the Canadian border and on into Alaska, where the same system produces Denali, 6,190 m, the highest point in North America.",
 "West of the Rockies come the Great Basin — a cold desert of shallow lakes with no outlet to the sea, and the Great Salt Lake — then the Sierra Nevada and the Cascade Range, which catch the Pacific rain, and finally the Pacific coast ranges. The Basin and Range province of Nevada and Utah is the result of the continent being stretched, which is why the region is drier than anywhere else in the country and why the lowest point, Badwater in Death Valley at 86 m below sea level, is only 140 km from the highest peak of the contiguous states, Mount Whitney at 4,421 m. The general pattern to write in an essay: two mountain systems on the coasts, a giant plain in the middle, a great river system draining south."],
 [ 'The fall line: waterfalls where ocean shipping met water power — Richmond, Washington, Philadelphia',
   'Appalachians: 2,400 km long, among the oldest mountains in the world',
   'Mount Mitchell, NC — 2,037 m, the highest point in the east',
   'Great Plains — drier because they lie in the rain shadow of the Rockies',
   'Denali, Alaska — 6,190 m, the highest point in North America',
   'Death Valley (86 m below sea level) and Mount Whitney are 140 km apart',
   'Great Basin — a cold desert with no outlet to the sea' ])

add('usa-geo', 3, [
 "The Mississippi–Missouri–Ohio system is the largest in North America and the third or fourth in the world: the Mississippi is 3,770 km from Lake Itasca in Minnesota to the Gulf of Mexico, but its basin is what matters — it drains 41 per cent of the contiguous states, including the Missouri, the longest river in the country at 4,090 km with the Ohio as the third. The boundaries of thirty-one states are drawn on these rivers, which is why the west of so many states is the Mississippi and the south of so many others is the Ohio. New Orleans stands on the delta; Memphis sits where the fourth Chickasaw Bluff meets the river; and the 'Father of Waters' is the translation of the native name, not a poetic addition.",
 "The Great Lakes hold about 21 per cent of the world's surface fresh water and about 84 per cent of North America's fresh water, and only one of them, Lake Superior, is entirely in the USA; the other four — Michigan, Huron, Erie and Ontario — are shared with Canada. They are the reason why the north-east turned into an industrial belt: iron ore from Minnesota could travel by boat to the steel cities of Gary, Cleveland, Detroit and Buffalo, and grain from the plains could be shipped down the St Lawrence. The St Lawrence Seaway, opened in 1959, lets ocean ships reach Chicago; the Chicago Portage made Chicago, and the Erie Canal in 1825 made New York the trade capital of the continent.",
 "Two other water features are exam favourites. The Colorado River (2,330 km) carved the Grand Canyon and supplies 40 million Americans across seven states with water — water it no longer reaches the sea with, except in flood years. The Rio Grande forms the border with Mexico from El Paso to the Gulf of Mexico and is 3,050 km long; the Columbia in the north-west is the greatest producer of hydro-electric power in the country and gave the region the dam-building age of the Grand Coulee. The Great Salt Lake in Utah is the largest lake in the west and is several times saltier than the ocean; the Salton Sea in California is an accidental lake created when an irrigation canal broke in 1905."],
 [ 'Mississippi: 3,770 km from Lake Itasca to the Gulf; 31 states have a river boundary',
   'Longest river: the Missouri (4,090 km), then the Mississippi, then the Ohio',
   'The Great Lakes hold about 21% of the world\'s surface fresh water',
   'Only Lake Superior lies entirely in the USA',
   'St Lawrence Seaway (1959) lets ocean ships reach Chicago',
   'Erie Canal, 1825 — made New York the trade capital',
   'Colorado River (2,330 km) — carved the Grand Canyon; water for 7 states',
   'Rio Grande — 3,050 km, the border with Mexico',
   'Columbia — the greatest hydro-electric river in the USA',
   'Great Salt Lake, Utah — several times saltier than the ocean' ])

add('usa-geo', 4, [
 "The Census Bureau uses four regions (Northeast, Midwest, South, West) and nine divisions, but the exam prefers the cultural map. The Northeast is the old money and the old ideas: New England, with Boston as its capital in every sense, and the Mid-Atlantic, the most densely populated strip of the country, centred on New York. It is the smallest region and the most urbanised, the region of the Ivy League, of the autumn foliage of Vermont and Maine, of the lobster and the lighthouse, and of the first Thanksgiving. The Midwest — the census now includes it but the locals say 'the heartland' — is the country's breadbasket and its manufacturing core, with Chicago, Detroit and the Twin Cities; the accent there is the neutral 'broadcast English' of the national networks.",
 "The South is the largest region and the most distinct: from Virginia and the Carolinas through Georgia, Florida, Alabama, Mississippi, Louisiana, Tennessee, Texas and Oklahoma, it was the Confederacy of 1861–65, it is the Bible Belt, and its cooking, music and speech are the most recognisable in the world — fried chicken, barbecue, the blues, country, jazz, the southern drawl. Texas is a region inside the region, with more people than any state but California and an economy the size of a G20 country. Florida is the exceptional corner: Spanish, Caribbean and Jewish history, and the country's retirement and holiday home, with Miami as its metropolis.",
 "The West is the youngest and the most varied: the Pacific coast (Washington, Oregon, California — Seattle's coffee and aircraft, Oregon's timber and wine, California's technology, film and agriculture, the largest state economy in the country) and the Mountain West, with the Mormons of Utah, the casinos and desert of Nevada, the copper of Arizona and the oil and cattle of Wyoming. The national belts cut across all of it: the Rust Belt is the old industrial north around the Great Lakes, once the Manufacturing Belt and now named for its closed mills; the Sun Belt is the fast-growing south and south-west, from Florida to California, with the most seats in Congress; the Corn Belt is Iowa, Illinois, Indiana and Nebraska; the Cotton Belt is the old plantation south; the Bible Belt is the Protestant south; and Silicon Valley, in California south of San Francisco, is the belt that names itself after a product."],
 [ 'Four census regions: Northeast, Midwest, South, West; nine divisions',
   'Northeast: newest and oldest — Boston, New York; the most densely populated',
   'Midwest = "the heartland"; Chicago, Detroit; the neutral broadcast accent',
   'South: the largest region — the Confederacy, the Bible Belt, jazz, blues, country',
   'Texas: second in population and area, an economy the size of a G20 state',
   'Florida: Spanish and Caribbean history; retirement and holiday home; Miami',
   'West: Pacific coast + Mountain West (Utah Mormons, Nevada casinos)',
   'Rust Belt — the old industrial north around the Great Lakes',
   'Sun Belt — the growing south and south-west; most House seats',
   'Corn Belt — Iowa, Illinois, Indiana, Nebraska; Cotton Belt — the old South' ])

add('usa-geo', 5, [
 "The 'city must-knows' fall into a few lists. The biggest cities are New York (about 8.3 million inside the five boroughs, 19 million in the metropolitan area, the largest urban economy in the country), Los Angeles (3.8 million, the second city, with Hollywood, the port and the mountains), Chicago (2.7 million, the capital of the Midwest, and the city that invented the skyscraper), Houston (2.3 million, the energy capital), Phoenix, Philadelphia (the birthplace of the country, with Independence Hall and the Liberty Bell), San Antonio, San Diego, Dallas, San Jose and Austin, the capital of Texas and the fastest-growing big city.",
 "The state capitals are the trap: 32 of the 50 are not the largest city of their state. Los Angeles is not the capital of California — Sacramento is; Chicago is not the capital of Illinois — Springfield is; New York City is not the capital of New York — Albany is; Houston and Dallas are not the capital of Texas — Austin is; Seattle is not the capital of Washington — Olympia is; Miami and Tampa are not the capital of Florida — Tallahassee is, a legacy of the panhandle. Only in about a dozen states is the capital also the biggest city: Phoenix, Boston, Indianapolis, Denver, Atlanta, Columbus and a few more.",
 "Beyond the big cities, the country has a hierarchy of meanings: Washington, D.C., is the political capital; New York is the financial and cultural capital; Los Angeles is the entertainment capital; Chicago is the third city and the historic rail hub; Boston is the academic capital (Harvard and MIT are across the river in Cambridge); Philadelphia and Washington hold the founding documents; San Francisco is the technology gateway; Seattle is Microsoft and Boeing; Detroit is Motown and the motor car; Nashville is country music; New Orleans is jazz and Mardi Gras; Las Vegas is the desert casino; Niagara Falls and Yellowstone and the Grand Canyon are the landscapes; and Orlando and Anaheim are the theme-park capitals."],
 [ 'New York: about 8.3 million in the city, 19 million in the metro area',
   'Los Angeles, Chicago, Houston — the next three largest cities',
   'Seat of government traps: Sacramento, Springfield, Albany, Austin, Olympia, Tallahassee',
   '32 of the 50 state capitals are NOT the largest city of their state',
   'Washington DC — politics; New York — finance and culture; Los Angeles — entertainment',
   'Boston and Cambridge — academic; Seattle — Microsoft and Boeing; Detroit — Motown',
   'Nashville — country music; New Orleans — jazz; Las Vegas — casinos' ])

add('usa-geo', 6, [
 "The states carry a second name each, and the nicknames are a complete olympiad genre in themselves. 'The Last Frontier' is Alaska, 'the Land of the Midnight Sun' and also 'Seward's Folly' (the purchase was mocked in 1867, then gold was found and the opinion changed); 'the Aloha State' is Hawaii; 'the Golden State' is California; 'the Lonesome State' would be wrong — Nevada is the 'Silver State' and 'the Battle Born State' (admitted during the Civil War); Texas is 'the Lone Star State' for the single star on its flag; New York is the 'Empire State'; Florida is 'the Sunshine State'; Kentucky is 'the Bluegrass State'; Louisiana is 'the Pelican State'; Pennsylvania is 'the Keystone State'; Georgia is 'the Peach State'; Maine is 'the Pine Tree State'.",
 "Capitals come in similar pairs. The largest state capital by population is usually thought to be Phoenix (Arizona), the smallest is Montpelier in Vermont with about 8,000 people; the oldest state capital is Santa Fe, New Mexico (1610), and the highest is Denver, at one mile above sea level — hence the city's own nickname, 'the Mile-High City'. Juneau, the capital of Alaska, cannot be reached by road; Honolulu is the only state capital on an island and the only one in the tropics; Boston, the capital of Massachusetts, is home to the oldest public park (Boston Common, 1634) and the first subway in the United States (1897).",
 "The classic traps are worth a chapter of their own. Four states call themselves 'commonwealths', not states — Kentucky, Massachusetts, Pennsylvania and Virginia — a legal relic with no practical difference. The name 'Washington' belongs to a state, a city (the federal capital), a mountain and a president; 'New York' is a state, a city and a county; 'California' is a state and, in the popular imagination, a lifestyle. And the statehood sequence: the first state was Delaware (7 December 1787), the 50th was Hawaii (21 August 1959), Vermont and Kentucky entered in the same year (1791, 1792) and the 13 colonies became 13 states in the order in which their conventions ratified the Constitution, not the order in which they were founded."],
 [ '"Seward\'s Folly" — the 1867 purchase of Alaska; gold changed the name',
   'Nicknames: Lone Star (TX), Silver (NV), Keystone (PA), Peach (GA), Pelican (LA)',
   'Largest state capital: Phoenix; smallest: Montpelier, Vermont (about 8,000)',
   'Oldest capital: Santa Fe (1610); highest: Denver, the Mile-High City',
   'Juneau, Alaska — the only state capital not reachable by road',
   'Four commonwealths: Kentucky, Massachusetts, Pennsylvania, Virginia',
   'First state: Delaware (1787); 50th: Hawaii (1959)',
   'Boston Common (1634) — the oldest public park; the first subway (1897)' ])

add('usa-geo', 7, [
 "The national park idea is an American export: Yellowstone was made a park by Congress in 1872, the first in the world, 'for the benefit and enjoyment of the people', and the National Park Service dates from 1916 with about 420 sites today. The parks are the landscapes the country puts on its stamps: the Grand Canyon in Arizona (the Colorado, 446 km long and up to 29 km wide); Yosemite in California with El Capitan and Half Dome; Yellowstone, the first, with Old Faithful and a supervolcano underneath; Glacier in Montana; the Great Smoky Mountains, the most visited park, on the border of Tennessee and North Carolina; Zion, Bryce Canyon and Arches in Utah; the Grand Tetons in Wyoming; Mount Rainier and Olympic in Washington; Acadia in Maine; the Everglades in Florida; the Badlands in South Dakota and the Petrified Forest in Arizona.",
 "The natural wonders list runs alongside: Niagara Falls on the border with Canada (three falls: Horseshoe, Bridal Veil and American); the geysers of Yellowstone; the giant sequoias and redwoods of California, the tallest trees on earth (a coast redwood called Hyperion is 115.9 m); the saguaro cactus of the Sonoran Desert; the moose and grizzly of Alaska; the aurora borealis in Fairbanks; and the Florida everglades, the only place where alligators and crocodiles live together. The lowest, hottest and driest national park is Death Valley; the largest is Wrangell–St Elias in Alaska, bigger than Switzerland.",
 "A second American invention is the national monument: Devils Tower in Wyoming (the first, 1906), the Statue of Liberty (a national monument), Mount Rushmore, and the hundreds of sites the Antiquities Act of 1906 lets a president protect. The vocabulary of the exam is a short list: 'the first national park' — Yellowstone; 'the most visited' — the Great Smoky Mountains; 'the largest' — Wrangell–St Elias; 'the lowest' — Death Valley; 'the oldest trees' — the bristlecone pines; 'the tallest' — the coast redwood; and 'the Grand Canyon is in Arizona, on the Colorado River', a sentence that must not come out as 'in Colorado'."],
 [ 'Yellowstone, 1872 — the first national park in the world',
   'The National Park Service, 1916; about 420 sites',
   'Grand Canyon — Arizona, the Colorado River, 446 km long',
   'Great Smoky Mountains — the most visited park',
   'Yosemite: El Capitan, Half Dome; Yellowstone: Old Faithful, a supervolcano',
   'Redwoods: the tallest trees on earth (Hyperion, 115.9 m)',
   'Niagara Falls: Horseshoe, Bridal Veil, American',
   'Largest park: Wrangell–St Elias, Alaska (bigger than Switzerland)',
   'Devils Tower (1906) — the first national monument; the Antiquities Act' ])

add('usa-geo', 8, [
 "The climate vocabulary: the USA has nearly every type — arctic in Alaska, tropical in Hawaii and Florida, Mediterranean in coastal California, desert in the south-west, continental in the north-east and the plains, humid subtropical in the south-east. The two great risks are the hurricane in the south-east and the tornado in the plains. The hurricane season runs from 1 June to 30 November and peaks in September; the names are alphabetical and alternate in gender; the deadliest in history was the Galveston hurricane of 1900 (about 8,000 dead), the costliest Katrina in 2005 (New Orleans, about $125 billion, and the failure of the levees), and Sandy in 2012, which flooded the New York subway. 'Hurricane' is the Atlantic word, 'typhoon' the Pacific, 'cyclone' the Indian Ocean — all the same storm.",
 "Tornado Alley runs through Texas, Oklahoma, Kansas and Nebraska, where cold dry air from the Rockies meets warm wet air from the Gulf; the USA has more tornadoes than any other country — about 1,200 a year — and the deadliest was the Tri-State Tornado of 1925 (695 dead). Earthquakes belong to California, the San Andreas Fault, and to Alaska (the Good Friday earthquake of 1964, the second most powerful ever recorded); the New Madrid earthquakes of 1811–12 shook the middle of the country so hard that the Mississippi flowed backwards for a time, according to witnesses. Volcanoes: Mount St Helens erupted in Washington in 1980, and the Yellowstone hotspot is the largest known supervolcano.",
 "The human side of the climate is the number the exam likes: the USA has about 4 per cent of the world's people and produces about 13 per cent of its carbon dioxide, one of the highest totals per person. The Paris Agreement of 2015 was signed by President Obama, abandoned by President Trump in 2017 and rejoined by President Biden in 2021, the classic example of American climate policy swinging with the presidency. Wildfires in California, the droughts and the Colorado River shortage, the rising sea around Miami and New Orleans — the modern texts in olympiad papers are full of these, and the phrase 'the climate crisis' is now standard vocabulary."],
 [ 'Climate types: arctic, tropical, desert, Mediterranean, continental, subtropical',
   'Hurricane season: 1 June – 30 November, peaking in September',
   'Names are alphabetical and alternate in gender',
   'Galveston 1900 — the deadliest (about 8,000); Katrina 2005 — the costliest',
   'hurricane = Atlantic, typhoon = Pacific, cyclone = Indian Ocean',
   'About 1,200 tornadoes a year — more than any other country',
   'Tri-State Tornado, 1925 — 695 dead; San Andreas Fault — California',
   'Mount St Helens, 1980; the New Madrid earthquakes, 1811–12',
   'About 4% of the world\'s people, about 13% of its CO2',
   'Paris Agreement: out in 2017, back in 2021' ])

add('usa-geo', 9, [
 "Geography has its own vocabulary that exam papers use as a test of register. A 'range' is a line of mountains, a 'peak' is the top, a 'valley' is between them; a 'plain' is flat land and a 'plateau' is flat land that is high up; a 'peninsula' is land surrounded by water on three sides (Florida, and in Europe Italy); an 'isthmus' joins two larger areas (and 'strait' is water joining two seas, as the Bering Strait); a 'delta' is the mouth of a river (the Mississippi Delta, the Nile Delta); a 'basin' is a bowl of land; a 'canyon' and a 'gorge' are cuts in the rock; a 'bay' is water inside the coast and a 'cape' is land sticking out (Cape Cod, Cape Canaveral, Cape Horn).",
 "The maps and symbols of the country: the Great Seal, an eagle holding an olive branch and arrows with 'E pluribus unum'; the flag with 13 stripes and 50 stars; 'the Stars and Stripes', 'Old Glory' and the 'Star-Spangled Banner' as its names; the bald eagle as the national bird since 1782 (Franklin preferred the turkey — a story told in almost every textbook, though the evidence is thin); the rose as the national flower (chosen in 1986); and the national symbols of the states — the bird, the flower and the tree each state adopts, which appear in tests as matching exercises.",
 "The physical records are a small set worth memorising as a table: the highest point in North America — Denali, Alaska (6,190 m); the highest in the contiguous states — Mount Whitney, California (4,421 m); the lowest — Badwater, Death Valley (86 m below sea level); the longest river — the Missouri; the largest lake in the USA — Lake Superior (entirely American) or Lake Michigan (the largest entirely within the country); the largest state — Alaska; the smallest — Rhode Island; the most populous — California; the least populated — Wyoming; the southernmost point — Ballast Key, Florida; the northernmost state — Alaska; the easternmost — Maine; the highest capital — Denver."],
 [ 'Terms: range, peak, plain, plateau, peninsula, isthmus, strait, delta, basin, canyon, bay, cape',
   'The bald eagle — the national bird since 1782; the rose — the national flower (1986)',
   'The Great Seal: an eagle with an olive branch and arrows, "E pluribus unum"',
   'Names of the flag: the Stars and Stripes, Old Glory, the Star-Spangled Banner',
   'States also have their own bird, flower and tree — a matching-test genre',
   'Records: Alaska largest and northernmost, Rhode Island smallest, Wyoming least populated',
   'Easternmost state — Maine; highest capital — Denver' ])

add('usa-geo', 10, [
 "The map tasks in olympiad papers ask a candidate to point at names, not to draw borders. Learn the four coasts — Pacific, Atlantic, Gulf of Mexico and Arctic (Alaska) — and the five Great Lakes in order from west to east: Superior, Michigan, Huron, Erie, Ontario. Note that Ontario is the one that touches New York, and that Illinois is the only state that touches four of the five lakes. The mountain systems: the Appalachians in the east, the Rockies in the west, the Sierra Nevada and the Cascades on the Pacific. The rivers: the Mississippi, the Missouri, the Ohio, the Colorado, the Rio Grande, the Columbia, the Hudson and the Potomac.",
 "The 'which city is where' question is almost always about a river: Washington and Richmond on the fall line of the Potomac and the James, New Orleans on the delta, Saint Louis and Memphis and Minneapolis on the Mississippi, Pittsburgh at the point where the Allegheny and the Monongahela form the Ohio, Cincinnati on the Ohio, Kansas City and Omaha on the Missouri, Detroit on the strait between Erie and Huron, Chicago on Lake Michigan, Boston on Massachusetts Bay, Seattle on Puget Sound, San Francisco on its bay. If a question gives a river, the answer is usually the city at its mouth or its bend.",
 "The final exam-style skill is reading a chart: population density (the east and the coast, not the middle), time zones (six in the country, from Pacific to Eastern in the contiguous states plus Alaska, Hawaii and the overseas territories), rainfall (more than 200 inches a year in Hawaii, less than 5 in Death Valley), and the pattern of state sizes. The answers follow the map, and the map follows the three systems: the coastal plains, the central river basin and the western mountains."],
 [ 'Four coasts: Pacific, Atlantic, Gulf of Mexico, Arctic (Alaska)',
   'Great Lakes west to east: Superior, Michigan, Huron, Erie, Ontario',
   'Illinois — the only state touching four Great Lakes',
   'Rivers: Mississippi, Missouri, Ohio, Colorado, Rio Grande, Columbia, Hudson, Potomac',
   'Pittsburgh — where the Allegheny and Monongahela form the Ohio',
   'Detroit — on the strait between Erie and Huron; Chicago — Lake Michigan',
   'The USA has six time zones in the contiguous states, plus Alaska and Hawaii (8 including territories)' ])
