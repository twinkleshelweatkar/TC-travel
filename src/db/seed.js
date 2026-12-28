const { getDb } = require('./database');
const { sha1Hash } = require('../config');

const SEED_PACKAGES = [
  {
    slug: 'santorini-sunset-escape',
    title: 'Santorini Cliffside Sunset Escape',
    destination: 'Santorini',
    country: 'Greece',
    region: 'Europe',
    category: 'Honeymoon',
    duration_days: 6,
    duration_label: '6 Days / 5 Nights',
    price_per_person: 1690,
    original_price: 2150,
    rating: 4.9,
    reviews_count: 342,
    max_guests: 6,
    image_url: '/images/hero-santorini.jpg',
    badge: 'Bestseller',
    short_description:
      'Wake up to caldera views in Oia, sail a private catamaran past volcanic hot springs, and savor cliffside Aegean dining.',
    description:
      'Designed for couples and discerning travelers, this six-day Santorini sanctuary pairs cave-suite luxury overlooking the caldera with authentic Cycladic hospitality. Enjoy curated wine tastings across cliffside volcanic vineyards, a golden-hour catamaran cruise with Mediterranean barbecue, and private guided walks through Oia and Fira.',
    highlights: [
      '5 nights in a caldera-view boutique cave suite in Oia',
      'Private sunset catamaran cruise with snorkeling & onboard dinner',
      'Guided volcanic vineyard & Assyrtiko wine tasting tour',
      'Private airport transfers & 24/7 TC Travel concierge',
    ],
    inclusions: [
      'Boutique 5-star caldera hotel with daily Greek breakfast',
      'Round-trip airport transfers in private Mercedes van',
      'Semi-private sunset catamaran cruise with lunch & drinks',
      'Half-day island heritage & winery excursion',
      'All local tourist taxes & service charges',
    ],
    exclusions: [
      'International airfare (add-on available during booking)',
      'Personal shopping, spa treatments & tips',
      'Optional travel insurance (can be added at checkout)',
    ],
    itinerary: [
      { day: 1, title: 'Arrival in Santorini & Oia Caldera Welcome', detail: 'VIP airport pickup, check-in to your whitewashed cliff suite, and welcome cocktails overlooking the glowing sunset caldera.' },
      { day: 2, title: 'Fira to Oia Scenic Trail & Local Flavors', detail: 'Morning coastal walk with breathtaking views, followed by an authentic taverna tasting lunch in Imerovigli.' },
      { day: 3, title: 'Catamaran Sailing & Volcanic Hot Springs', detail: 'Full-afternoon luxury catamaran voyage past Red Beach, White Beach, and geothermal springs with fresh Mediterranean grill.' },
      { day: 4, title: 'Pyrgos Village & Volcanic Wine Tasting', detail: 'Explore medieval Pyrgos hilltop lanes and sample rare Assyrtiko vintages at three acclaimed family wineries.' },
      { day: 5, title: 'Leisure Day & Optional Spa Ritual', detail: 'Unwind by the infinity pool, book a couples thalasso massage, or explore Amoudi Bay seafood terraces.' },
      { day: 6, title: 'Breakfast & Smooth Departure', detail: 'Slow terrace breakfast before private chauffeured transfer to Santorini International Airport.' },
    ],
    meta_title: 'Santorini Sunset Escape Package (6 Days) | Book with TC Travel',
    meta_description:
      'Book our 6-day Santorini cliffside holiday package from $1,690. Includes caldera cave suite, sunset catamaran cruise, wine tasting, and VIP transfers.',
    meta_keywords:
      'Santorini holiday package, Santorini honeymoon trip, Greece tour package, Oia cave hotel booking, TC Travel Greece deals',
    best_season: 'April – October',
    featured: 1,
  },
  {
    slug: 'ubud-bali-wellness-retreat',
    title: 'Ubud & Seminyak Bali Wellness Retreat',
    destination: 'Bali',
    country: 'Indonesia',
    region: 'Asia',
    category: 'Beach',
    duration_days: 7,
    duration_label: '7 Days / 6 Nights',
    price_per_person: 1180,
    original_price: 1520,
    rating: 4.9,
    reviews_count: 428,
    max_guests: 8,
    image_url: '/images/dest-bali.jpg',
    badge: 'Top Value',
    short_description:
      'Unwind in private jungle pool villas overlooking emerald Ubud rice terraces before soaking up golden Seminyak sunsets.',
    description:
      'Experience the dual soul of Bali with four serene nights tucked inside lush Ubud jungle canopies followed by three sunlit nights near Seminyak beach clubs. Includes sunrise Tegallalang hikes, Balinese spa healing rituals, sacred water temple visits, and curated farm-to-table dining.',
    highlights: [
      'Private infinity pool villa in Ubud + beachfront suite in Seminyak',
      'Traditional Balinese blessing & Tirta Empul temple tour',
      '90-minute floral spa ritual & sunrise yoga session',
      'Tegallalang rice terrace walk & Mount Batur scenic breakfast',
    ],
    inclusions: [
      '6 nights luxury resort & villa stays with daily breakfast',
      'Private English-speaking driver throughout all tours',
      'Floating villa breakfast experience in Ubud',
      'Balinese cooking class with organic market visit',
      'Airport pickup & drop-off with fast-track greeting',
    ],
    exclusions: [
      'International flights & Bali visa-on-arrival fee',
      'Personal dining outside scheduled inclusions',
      'Optional surf lessons & Nusa Penida speedboat day trip',
    ],
    itinerary: [
      { day: 1, title: 'Arrive in Denpasar & Transfer to Ubud', detail: 'Chauffeured drive through lush villages to your serene jungle villa with welcome herbal elixir.' },
      { day: 2, title: 'Emerald Rice Terraces & Water Temples', detail: 'Early morning stroll across Tegallalang terraces followed by Tirta Empul purification ritual.' },
      { day: 3, title: 'Yoga, Spa Sanctuary & Market Cooking', detail: 'Morning shala yoga, market tour, Balinese culinary workshop, and indulgent 90-minute massage.' },
      { day: 4, title: 'Mount Batur Sunrise Viewpoint & Coffee Estate', detail: 'Scenic caldera breakfast facing volcanic peaks and single-origin Luwak coffee tasting.' },
      { day: 5, title: 'Transfer to Coastal Seminyak', detail: 'Visit Tanah Lot cliff temple en route to your boutique beachside resort.' },
      { day: 6, title: 'Beach Leisure & Sunset Cocktails', detail: 'Day at your own pace along Seminyak shore followed by reserved front-row sunset seating.' },
      { day: 7, title: 'Farewell Bali', detail: 'Morning swim and private transfer back to Ngurah Rai International Airport.' },
    ],
    meta_title: 'Bali Wellness & Villa Package (7 Days) | TC Travel Deals',
    meta_description:
      'Discover Bali with our 7-day Ubud & Seminyak package from $1,180. Private pool villa, temples, spa ritual, floating breakfast & private chauffeur included.',
    meta_keywords:
      'Bali vacation package, Ubud pool villa tour, cheap Bali holiday deals, Indonesia travel package, Bali honeymoon retreat, TC Travel',
    best_season: 'May – October',
    featured: 1,
  },
  {
    slug: 'swiss-alps-scenic-rail-grand-tour',
    title: 'Swiss Alps Panoramic Rail Grand Tour',
    destination: 'Interlaken & Zermatt',
    country: 'Switzerland',
    region: 'Europe',
    category: 'Mountain',
    duration_days: 8,
    duration_label: '8 Days / 7 Nights',
    price_per_person: 2490,
    original_price: 2990,
    rating: 4.95,
    reviews_count: 219,
    max_guests: 10,
    image_url: '/images/dest-swiss-alps.svg',
    badge: 'Staff Pick',
    short_description:
      'Glide past mirror-still alpine lakes and snow-dusted Matterhorn peaks aboard Switzerland’s legendary panoramic express trains.',
    description:
      'Crafted for scenery lovers and photography enthusiasts, this 8-day Swiss rail odyssey connects Lucerne, Interlaken, and Zermatt using first-class Swiss Travel Pass access. Ride cogwheel railways to Jungfraujoch — Top of Europe — and wake up beneath the iconic silhouette of the Matterhorn.',
    highlights: [
      'Swiss Travel Pass (First Class) covering panoramic trains, boats & buses',
      'Jungfraujoch — Top of Europe glacier excursion included',
      'Lake Lucerne paddle steamer cruise & Mount Pilatus ascent',
      'Boutique chalet-style stays with alpine breakfast spreads',
    ],
    inclusions: [
      '7 nights 4-star alpine hotels in Lucerne, Interlaken & Zermatt',
      '8-day Swiss Travel Pass with panoramic seat reservations',
      'Round-trip Gornergrat Railway ticket for Matterhorn views',
      'Guided chocolate tasting workshop in Zurich',
    ],
    exclusions: [
      'International flights & Schengen visa fee',
      'Lunches & dinners unless listed',
      'Optional tandem paragliding in Interlaken',
    ],
    itinerary: [
      { day: 1, title: 'Zurich Arrival & Lake Lucerne', detail: 'Seamless train transfer from Zurich airport to charming Lucerne old town and wooden Chapel Bridge.' },
      { day: 2, title: 'Lake Cruise & Alpine Peaks', detail: 'Glide across crystal waters before ascending Mount Pilatus by world-steepest cogwheel train.' },
      { day: 3, title: 'GoldenPass Express to Interlaken', detail: 'Scenic panoramic window route winding past turquoise lakes Brienz and Thun.' },
      { day: 4, title: 'Jungfraujoch Glacier Wonderland', detail: 'Ascend to 3,454 meters for Ice Palace tunnels and sweeping Aletsch Glacier views.' },
      { day: 5, title: 'Lauterbrunnen Waterfalls Valley', detail: 'Explore 72 dramatic cliff waterfalls and car-free village meadows.' },
      { day: 6, title: 'Journey to Zermatt & Matterhorn', detail: 'Arrive in electric-only mountain village Zermatt with warm chalet hospitality.' },
      { day: 7, title: 'Gornergrat Sunrise & Alpine Fondue', detail: 'Unobstructed Matterhorn panoramas followed by celebratory Swiss cheese fondue dinner.' },
      { day: 8, title: 'Scenic Return to Zurich', detail: 'Relaxed rail ride back to Zurich with time for artisanal chocolate shopping.' },
    ],
    meta_title: 'Swiss Alps Rail Tour Package (8 Days) | TC Travel Europe',
    meta_description:
      'Ride panoramic Swiss trains through Lucerne, Interlaken & Zermatt. 8-day alpine holiday package from $2,490 with Swiss Travel Pass & Jungfraujoch included.',
    meta_keywords:
      'Swiss Alps tour package, Switzerland train holiday, Interlaken Zermatt itinerary, Matterhorn vacation deals, Europe luxury rail tour, TC Travel',
    best_season: 'June – September & Dec – March',
    featured: 1,
  },
  {
    slug: 'kyoto-heritage-and-tokyo-discovery',
    title: 'Kyoto Heritage & Tokyo Lights Journey',
    destination: 'Kyoto & Tokyo',
    country: 'Japan',
    region: 'Asia',
    category: 'Heritage',
    duration_days: 9,
    duration_label: '9 Days / 8 Nights',
    price_per_person: 2280,
    original_price: 2740,
    rating: 4.9,
    reviews_count: 287,
    max_guests: 8,
    image_url: '/images/dest-kyoto.svg',
    badge: 'Trending',
    short_description:
      'Walk lantern-lit geisha alleys in Gion, join an authentic tea ceremony, then speed by Shinkansen bullet train to vibrant Tokyo.',
    description:
      'Blend timeless Japanese serenity with electric modern culture. Wander bamboo groves in Arashiyama at dawn, stay in a traditional tatami ryokan with mineral onsen baths, ride the iconic Nozomi Shinkansen past Mount Fuji, and taste Michelin-acclaimed ramen across Tokyo neighborhoods.',
    highlights: [
      'Private Gion evening walking tour & traditional matcha ceremony',
      'Shinkansen bullet train tickets with reserved Mt. Fuji window seats',
      '1 night authentic ryokan experience with kaiseki multi-course dinner',
      'Tsukiji culinary tour & Shibuya Sky sunset pass',
    ],
    inclusions: [
      '8 nights boutique hotels & 1 ryokan night with daily breakfast',
      'Kyoto–Tokyo Shinkansen bullet train reserved seats',
      'Private airport limousine transfers & IC transit cards',
      'Guided tours in Kyoto, Nara deer park & Tokyo',
    ],
    exclusions: [
      'International flights to/from Japan',
      'Personal shopping & optional teamLab tickets',
      'Travel insurance',
    ],
    itinerary: [
      { day: 1, title: 'Arrive in Kyoto', detail: 'Smooth transfer to your central Higashiyama boutique hotel near quiet canals.' },
      { day: 2, title: 'Fushimi Inari & Tea Ceremony', detail: 'Dawn walk through vermilion torii gates followed by private Uji matcha ceremony.' },
      { day: 3, title: 'Arashiyama Bamboo Grove & Golden Pavilion', detail: 'Explore towering bamboo trails, Zen rock gardens, and serene Kinkaku-ji.' },
      { day: 4, title: 'Nara Day Excursion & Ryokan Stay', detail: 'Visit Todai-ji bronze Buddha and Nara park deer before soaking in a cedar onsen.' },
      { day: 5, title: 'Bullet Train to Tokyo', detail: 'Board the high-speed Shinkansen north with dramatic Mount Fuji views en route.' },
      { day: 6, title: 'Historic Asakusa to Modern Ginza', detail: 'Explore Senso-ji temple, Sumida river cruise, and sleek architectural avenues.' },
      { day: 7, title: 'Culinary Markets & Shibuya Sky', detail: 'Sample sushi, tamagoyaki, and matcha treats before twilight rooftop panoramas.' },
      { day: 8, title: 'Hakone Optional Day or Free Exploration', detail: 'Design your perfect final full day across Harajuku, Shinjuku, or museums.' },
      { day: 9, title: 'Departure from Tokyo', detail: 'Hassle-free transfer to Haneda or Narita Airport.' },
    ],
    meta_title: 'Japan Tour: Kyoto & Tokyo Package (9 Days) | TC Travel',
    meta_description:
      'Explore Kyoto temples and Tokyo neon in one seamless 9-day Japan holiday package from $2,280. Includes bullet train, ryokan stay & guided cultural tours.',
    meta_keywords:
      'Japan tour package, Kyoto Tokyo itinerary, cherry blossom travel deals, Japan holiday booking, bullet train vacation, TC Travel Asia',
    best_season: 'March – May & Oct – Nov',
    featured: 1,
  },
  {
    slug: 'maldives-overwater-lagoon-sanctuary',
    title: 'Maldives Overwater Lagoon Sanctuary',
    destination: 'North Malé Atoll',
    country: 'Maldives',
    region: 'Asia',
    category: 'Luxury',
    duration_days: 5,
    duration_label: '5 Days / 4 Nights',
    price_per_person: 2650,
    original_price: 3250,
    rating: 4.98,
    reviews_count: 194,
    max_guests: 4,
    image_url: '/images/dest-maldives.svg',
    badge: 'Luxury',
    short_description:
      'Step straight from your private overwater deck into coral gardens with all-inclusive fine dining and twilight dhoni cruises.',
    description:
      'Unplug in barefoot perfection inside a spacious overwater villa framed by endlessly clear Indian Ocean horizons. Enjoy complimentary reef snorkeling, sunset dolphin cruises, beachside cinema nights, and effortless speedboat transfers from Malé.',
    highlights: [
      '4 nights in an Overwater Lagoon Villa with glass floor panel',
      'Half-board gourmet dining across 3 oceanfront restaurants',
      'Guided house-reef snorkeling & sunset dolphin dhoni cruise',
      'Round-trip luxury speedboat transfer from Velana Airport',
    ],
    inclusions: [
      'Overwater villa accommodation with private plunge deck',
      'Daily lavish buffet breakfast & sunset à la carte dinner',
      'Complimentary snorkeling gear, kayaks & paddleboards',
      'Green tax, resort fees & return speedboat transfers',
    ],
    exclusions: [
      'International flights to Malé',
      'Alcoholic beverage upgrade & scuba diving certifications',
      'Overwater spa treatments',
    ],
    itinerary: [
      { day: 1, title: 'Malé Arrival & Lagoon Speedboat', detail: 'Sparkling ocean crossing straight to your jetty welcome and villa check-in.' },
      { day: 2, title: 'Coral Reef Discovery & Kayak', detail: 'Guided snorkeling with tropical reef fish and sea turtles right beside the lagoon.' },
      { day: 3, title: 'Sunset Dolphin Cruise', detail: 'Sail a traditional Maldivian dhoni at golden hour searching for playful spinner dolphins.' },
      { day: 4, title: 'Barefoot Bliss & Beach Cinema', detail: 'Unwind by your ocean hammock followed by a starlit private screening on the sand.' },
      { day: 5, title: 'Morning Swim & Departure', detail: 'Final lagoon dip and breakfast before smooth speedboat return to Malé.' },
    ],
    meta_title: 'Maldives Overwater Villa Package (5 Days) | TC Travel Luxury',
    meta_description:
      'Escape to a private Maldives overwater bungalow from $2,650. 5-day luxury package with gourmet dining, speedboat transfers & dolphin cruise.',
    meta_keywords:
      'Maldives overwater villa package, Maldives honeymoon deals, luxury island resort booking, all inclusive Maldives holiday, TC Travel',
    best_season: 'November – April',
    featured: 1,
  },
  {
    slug: 'dubai-desert-and-skyline-experience',
    title: 'Dubai Desert Dunes & Skyline Luxe',
    destination: 'Dubai',
    country: 'UAE',
    region: 'Middle East',
    category: 'Adventure',
    duration_days: 5,
    duration_label: '5 Days / 4 Nights',
    price_per_person: 1290,
    original_price: 1640,
    rating: 4.85,
    reviews_count: 376,
    max_guests: 10,
    image_url: '/images/dest-dubai.jpg',
    badge: 'Popular',
    short_description:
      'Pair architectural wonders like Burj Khalifa with private golden-dune safaris, Bedouin starlit dinners, and marina yacht cruises.',
    description:
      'Discover the extraordinary contrasts of Dubai across five vibrant days. Ascend the world’s tallest observation deck, ride a luxury catamaran past Dubai Marina towers, explore historic Al Fahidi wind towers, and embark on an unforgettable red-dune desert safari under the stars.',
    highlights: [
      'Burj Khalifa At The Top skip-the-line sunset tickets',
      'Private 4x4 red-dune desert safari with stargazing BBQ dinner',
      '2-hour luxury yacht cruise across Dubai Marina & Palm Jumeirah',
      'Old Dubai creek abra ride & spice souk tasting walk',
    ],
    inclusions: [
      '4 nights 5-star Downtown Dubai hotel with breakfast',
      'Airport meet-and-greet & private round-trip transfers',
      'All entry tickets & desert safari camp dinner',
      'Dedicated local guide for heritage tour',
    ],
    exclusions: [
      'International flights & UAE tourist visa if applicable',
      'Tourism Dirham fee paid directly at hotel',
      'Optional skydiving or helicopter tour',
    ],
    itinerary: [
      { day: 1, title: 'Dubai Welcome & Fountain Show', detail: 'Private arrival transfer, Downtown check-in, and dazzling evening fountain views.' },
      { day: 2, title: 'Heritage Souks & Burj Khalifa Sunset', detail: 'Old Dubai wooden abra cruise followed by golden-hour skyline vistas from level 124/125.' },
      { day: 3, title: 'Red-Dune Safari & Starlit Feast', detail: 'Thrilling desert drive, camel ride, falconry showcase, and gourmet Arabian barbecue.' },
      { day: 4, title: 'Marina Yacht Cruise & Leisure', detail: 'Sail past Atlantis and Ain Dubai before a free evening at JBR or Mall of the Emirates.' },
      { day: 5, title: 'Relaxed Departure', detail: 'Breakfast and seamless chauffeur transfer to DXB Airport.' },
    ],
    meta_title: 'Dubai Holiday Package (5 Days) | Safari & Burj Khalifa | TC Travel',
    meta_description:
      'Book a 5-day Dubai travel package from $1,290. Includes 5-star hotel, Burj Khalifa tickets, luxury yacht cruise, and private desert safari dinner.',
    meta_keywords:
      'Dubai tour package, Dubai desert safari holiday, Burj Khalifa vacation deals, UAE family trip, cheap Dubai packages, TC Travel',
    best_season: 'October – April',
    featured: 1,
  },
  {
    slug: 'amalfi-coast-la-dolce-vita',
    title: 'Amalfi Coast La Dolce Vita Tour',
    destination: 'Positano & Capri',
    country: 'Italy',
    region: 'Europe',
    category: 'Beach',
    duration_days: 7,
    duration_label: '7 Days / 6 Nights',
    price_per_person: 2140,
    original_price: 2590,
    rating: 4.92,
    reviews_count: 185,
    max_guests: 8,
    image_url: '/images/dest-amalfi.jpg',
    badge: 'Limited',
    short_description:
      'Savor lemon groves, dramatic cliffside villages, hand-rolled pasta workshops, and a sparkling boat day circling Capri island.',
    description:
      'Live the timeless rhythm of southern Italy along the UNESCO-listed Amalfi Coast. Cruise past limestone sea stacks around Capri, stroll fragrant Ravello villa gardens perched above the sea, and cook authentic Campania dishes inside a family-run cliffside farmhouse.',
    highlights: [
      'Full-day traditional gozzo boat excursion to Capri & Faraglioni rocks',
      'Hands-on lemon farm & handmade pasta cooking class',
      'Guided tour of Ravello’s Villa Cimbrone Terrace of Infinity',
      'Private scenic coastal transfers from Naples',
    ],
    inclusions: [
      '6 nights boutique coastal hotels with terrace breakfasts',
      'Private Naples airport/station round-trip transfers',
      'Capri boat tour with prosecco & swimming stops',
      'Campania cooking class with wine pairing',
    ],
    exclusions: [
      'International airfare to Naples or Rome',
      'Blue Grotto optional admission ticket',
      'Local city tourist taxes',
    ],
    itinerary: [
      { day: 1, title: 'Naples to Positano', detail: 'Private coastal drive arriving above pastel cliffside homes overlooking the Tyrrhenian Sea.' },
      { day: 2, title: 'Positano Beaches & Boutiques', detail: 'Leisurely coastal day exploring linen ateliers, Spiaggia Grande, and sunset aperitivo.' },
      { day: 3, title: 'Capri Island by Classic Boat', detail: 'Swim inside hidden turquoise coves and explore chic Piazzetta squares.' },
      { day: 4, title: 'Path of the Gods & Farmhouse Feast', detail: 'Moderate panoramic cliff hike rewarded with rustic Mozzarella & wine tasting.' },
      { day: 5, title: 'Amalfi Cathedral & Ravello', detail: 'Medieval cloisters, paper mills, and soaring Mediterranean villa gardens.' },
      { day: 6, title: 'Limoncello Grove & Pasta Workshop', detail: 'Roll fresh scialatielli pasta beneath fragrant Amalfi lemon pergolas.' },
      { day: 7, title: 'Arrivederci Italia', detail: 'Morning espresso by the sea and smooth transfer to Naples.' },
    ],
    meta_title: 'Amalfi Coast & Capri Tour (7 Days) | Italy Holiday | TC Travel',
    meta_description:
      'Experience Positano, Amalfi & Capri in 7 sunlit days from $2,140. Includes Capri boat day, cooking class, boutique sea-view stays & private transfers.',
    meta_keywords:
      'Amalfi Coast holiday package, Positano Capri tour, Italy luxury vacation, Mediterranean summer deals, romantic Italy getaway, TC Travel',
    best_season: 'May – September',
    featured: 0,
  },
  {
    slug: 'royal-udaipur-rajasthan-heritage',
    title: 'Royal Udaipur & Rajasthan Heritage Trail',
    destination: 'Udaipur & Jodhpur',
    country: 'India',
    region: 'Asia',
    category: 'Heritage',
    duration_days: 6,
    duration_label: '6 Days / 5 Nights',
    price_per_person: 890,
    original_price: 1180,
    rating: 4.88,
    reviews_count: 263,
    max_guests: 12,
    image_url: '/images/dest-rajasthan.svg',
    badge: 'Best Value',
    short_description:
      'Stay in restored lakeside havelis, glide across shimmering Lake Pichola at dusk, and uncover regal sandstone forts across Rajasthan.',
    description:
      'Step into centuries of royal Mewar and Marwar splendor. Watch sunsets gild the marble domes of Lake Pichola, wander ornate courtyards inside Udaipur City Palace, explore indigo alleys below Jodhpur’s towering Mehrangarh Fort, and relish traditional Rajasthani thali feasts.',
    highlights: [
      'Private sunset shikara boat ride on Lake Pichola',
      'Curated heritage stays in restored royal havelis',
      'Guided architectural walks of City Palace & Mehrangarh Fort',
      'Authentic rooftop Rajasthani culinary & folk evening',
    ],
    inclusions: [
      '5 nights heritage boutique hotels with daily breakfast',
      'Chauffeured AC private vehicle across all sightseeing',
      'Monument entry tickets & expert licensed historians',
      'Sunset boat ride & cultural dinner',
    ],
    exclusions: [
      'Domestic or international flights',
      'Camera fees at palaces & personal shopping',
      'Optional desert jeep extension',
    ],
    itinerary: [
      { day: 1, title: 'Arrive in Udaipur — City of Lakes', detail: 'Warm marigold welcome at your lakeside haveli followed by sunset rooftop dining.' },
      { day: 2, title: 'City Palace & Lake Pichola Cruise', detail: 'Ornate mirrorwork chambers, Jagdish Temple, and golden boat ride past Lake Palace.' },
      { day: 3, title: 'Artisans, Gardens & Folk Evenings', detail: 'Explore Saheliyon-ki-Bari fountains, miniature painting studios, and Bagore Ki Haveli dance.' },
      { day: 4, title: 'Scenic Drive via Ranakpur to Jodhpur', detail: 'Admire 1,444 hand-carved marble pillars before reaching the vibrant Blue City.' },
      { day: 5, title: 'Mehrangarh Fort & Indigo Old Town', detail: 'Commanding hilltop fort vistas, stepwell cafés, and bustling spice markets.' },
      { day: 6, title: 'Departure from Jodhpur', detail: 'Transfer to Jodhpur airport or station with unforgettable memories.' },
    ],
    meta_title: 'Royal Udaipur & Rajasthan Tour (6 Days) | India Package | TC Travel',
    meta_description:
      'Discover India’s royal heritage on a 6-day Udaipur & Jodhpur tour from $890. Heritage haveli stays, Lake Pichola sunset boat & expert historians included.',
    meta_keywords:
      'Udaipur tour package, Rajasthan heritage holiday, India cultural tour, Lake Pichola boat ride, Jodhpur vacation deals, TC Travel India',
    best_season: 'October – March',
    featured: 0,
  },
  {
    slug: 'iceland-northern-lights-expedition',
    title: 'Iceland Northern Lights & Glacier Quest',
    destination: 'Reykjavik & South Coast',
    country: 'Iceland',
    region: 'Europe',
    category: 'Adventure',
    duration_days: 6,
    duration_label: '6 Days / 5 Nights',
    price_per_person: 2090,
    original_price: 2560,
    rating: 4.94,
    reviews_count: 162,
    max_guests: 10,
    image_url: '/images/dest-iceland.svg',
    badge: 'Aurora Season',
    short_description:
      'Chase dancing emerald auroras above glacier lagoons, soak in steaming geothermal waters, and hike dramatic volcanic waterfalls.',
    description:
      'An unforgettable Arctic adventure designed around Iceland’s clearest aurora corridors. Drive the Golden Circle past erupting geysers, stand beside black-sand basalt columns at Reynisfjara, walk safely inside crystalline ice caves, and unwind in warm mineral lagoons.',
    highlights: [
      'Two dedicated guided Northern Lights chase excursions (with photo help)',
      'Glacier lagoon Jökulsárlón & sparkling Diamond Beach visit',
      'Geothermal Sky Lagoon ritual pass with ocean infinity edge',
      'Golden Circle waterfalls, geysers & tectonic rift valley',
    ],
    inclusions: [
      '5 nights Scandinavian design hotels with Icelandic breakfast',
      'Modern super-jeep/coach tours with certified aurora guide',
      'Sky Lagoon admission & warm insulated coveralls on glacier day',
      'Return Keflavik airport shuttle',
    ],
    exclusions: [
      'International flights to Reykjavik (KEF)',
      'Lunches & evening dining',
      'Personal cold-weather base layers & boots',
    ],
    itinerary: [
      { day: 1, title: 'Reykjavik Arrival & Geothermal Soak', detail: 'Land amidst lava fields and decompress inside the steaming seaside Sky Lagoon.' },
      { day: 2, title: 'Golden Circle Wonders', detail: 'Þingvellir national park, Gullfoss waterfall spray, and erupting Strokkur geyser.' },
      { day: 3, title: 'South Coast Waterfalls & Black Sand', detail: 'Seljalandsfoss, Skógafoss, and dramatic Reynisfjara basalt sea stacks.' },
      { day: 4, title: 'Glacier Lagoons & Aurora Hunt', detail: 'Marvel at floating blue icebergs on Jökulsárlón followed by peak-forecast aurora viewing.' },
      { day: 5, title: 'Crystal Ice Cave or Reykjavik Cafés', detail: 'Optional glacier ice cave walk and cozy harborfront return with northern lights standby.' },
      { day: 6, title: 'Farewell Arctic Skies', detail: 'Early Nordic breakfast and comfortable transfer to Keflavik airport.' },
    ],
    meta_title: 'Iceland Northern Lights Tour (6 Days) | TC Travel Adventure',
    meta_description:
      'Book our 6-day Iceland Northern Lights expedition from $2,090. Includes aurora chases, glacier lagoon, Golden Circle, Sky Lagoon & boutique stays.',
    meta_keywords:
      'Iceland Northern Lights package, aurora borealis tour, Reykjavik holiday deals, Golden Circle glacier trip, winter adventure travel, TC Travel',
    best_season: 'September – April',
    featured: 0,
  },
];

const SEED_BLOGS = [
  {
    slug: 'top-10-best-budget-international-destinations-2026',
    title: 'Top 10 Best Budget-Friendly International Destinations to Visit in 2026',
    excerpt:
      'Stretch your travel budget further without sacrificing five-star experiences. Discover the smartest destinations for flights, boutique stays, and authentic cuisine in 2026.',
    category: 'Budget Travel',
    tags: ['Budget Travel', '2026 Travel Trends', 'Cheap Holidays', 'Travel Planning'],
    author_name: 'Maya Lin',
    author_role: 'Head of Editorial, TC Travel',
    reading_time: '8 min read',
    image_url: '/images/blog-travel-guide.jpg',
    meta_title: '10 Best Budget International Travel Destinations for 2026 | TC Travel',
    meta_description:
      'Planning an affordable getaway? Explore the top 10 budget-friendly international destinations for 2026 with daily cost breakdowns, best months to visit, and flight hacks.',
    meta_keywords:
      'budget travel destinations 2026, cheap international trips, affordable holiday packages, best value vacations, low cost travel guide, TC Travel blog',
    related_package_slug: 'ubud-bali-wellness-retreat',
    published_at: '2026-11-18',
    faqs: [
      {
        q: 'What is the cheapest month to book international travel packages?',
        a: 'Shoulder seasons — typically late April to early June and mid-September through November — offer up to 35% lower airfare and hotel rates with pleasant weather and smaller crowds.',
      },
      {
        q: 'How far in advance should I book to get the lowest package price?',
        a: 'For international routes, booking 8 to 14 weeks ahead usually unlocks the best combination of flight availability and early-bird hotel discounts on TC Travel.',
      },
    ],
    content: `
      <p>Traveling internationally does not have to drain your savings. In 2026, favorable exchange rates, expanding low-cost routes, and curated boutique packages make it possible to experience turquoise beaches, royal heritage palaces, and alpine vistas at remarkably accessible prices.</p>

      <h2 id="why-value-beats-cheap">Why Smart Value Beats "Cheapest Possible"</h2>
      <p>True budget travel is never about choosing uncomfortable stays or losing hours to triple-stop layovers. It is about picking destinations where your daily dollar unlocks extraordinary hospitality, local cuisine, and included experiences. All ten picks below consistently deliver under $120 per day for mid-range travelers — including boutique lodging, memorable meals, and guided sightseeing.</p>

      <h2 id="top-destinations">1. Bali, Indonesia — Pool Villas for the Price of Standard Hotels</h2>
      <p>Ubud and Canggu continue to dominate value-for-money rankings. Beyond emerald rice terraces and spiritual temples, travelers can book private infinity pool villas with floating breakfasts for what a basic city hotel costs in Western Europe. Pair it with our <a href="/packages/ubud-bali-wellness-retreat">Ubud &amp; Seminyak Bali Wellness Retreat</a> for effortless private transfers and spa inclusions.</p>

      <h2 id="rajasthan">2. Udaipur &amp; Jodhpur, India — Royal Heritage at Accessible Rates</h2>
      <p>Few places rival the architectural grandeur of Rajasthan. Staying in a restored lakeside haveli overlooking Lake Pichola, enjoying rooftop thali dinners, and exploring massive hilltop forts delivers luxury atmosphere at roughly one-third of European rates. Browse the <a href="/packages/royal-udaipur-rajasthan-heritage">Royal Udaipur &amp; Rajasthan Heritage Trail</a> starting at just $890.</p>

      <h2 id="more-picks">3. Lisbon &amp; Porto, Portugal</h2>
      <p>With historic yellow trams, sunlit riverfronts, flaky pastéis de nata, and walkable coastal neighborhoods, Portugal remains Western Europe's friendliest entry point for savvy travelers visiting outside July and August.</p>

      <h2>4. Vietnam (Hoi An &amp; Da Nang)</h2>
      <p>Lantern-lit riverside towns, golden beaches, world-renowned street food costing under $3 a bowl, and high-speed regional flights make Vietnam an unbeatable 10-day itinerary choice.</p>

      <h2>5. Krakow &amp; Zakopane, Poland</h2>
      <p>Pair UNESCO medieval squares with dramatic Tatra Mountain hikes. Boutique hotels and hearty local dining stay comfortably under budget year-round.</p>

      <h2>6. Chiang Mai, Thailand</h2>
      <p>Northern Thailand brings misty mountain temples, ethical elephant sanctuaries, night bazaars, and cozy design hotels at consistently low seasonal rates.</p>

      <h2>7. Georgia (Tbilisi &amp; Kazbegi)</h2>
      <p>Straddling Europe and Asia, Georgia offers ancient wine cellars, snow-dusted Caucasus peaks, and famously generous guesthouse feasts.</p>

      <h2>8. Mérida, Mexico</h2>
      <p>Skip overcrowded mega-resorts for colorful colonial streets, freshwater cenote swims, and Maya archaeological wonders just minutes away.</p>

      <h2>9. Budva &amp; Kotor, Montenegro</h2>
      <p>Think Dubrovnik scenery without peak cruise-ship crowds or steep hotel surcharges along the sparkling Adriatic coastline.</p>

      <h2>10. Sofia &amp; Plovdiv, Bulgaria</h2>
      <p>Roman amphitheaters, vibrant arts districts, and scenic mountain day trips make Bulgaria one of Europe's best-kept budget secrets.</p>

      <h2 id="quick-comparison">Estimated Daily Cost Comparison (Mid-Range Traveler)</h2>
      <table>
        <thead>
          <tr><th>Destination</th><th>Avg. Daily Spend</th><th>Best Value Months</th><th>Top Experience</th></tr>
        </thead>
        <tbody>
          <tr><td>Bali, Indonesia</td><td>$75 – $110</td><td>May, Jun, Sep</td><td>Ubud rice terraces &amp; private spa</td></tr>
          <tr><td>Udaipur, India</td><td>$55 – $90</td><td>Oct – Nov, Feb</td><td>Lake Pichola sunset cruise</td></tr>
          <tr><td>Vietnam</td><td>$50 – $85</td><td>Mar – Apr, Oct</td><td>Hoi An lantern evenings</td></tr>
          <tr><td>Portugal</td><td>$95 – $125</td><td>Apr – May, Oct</td><td>Coastal trains &amp; Douro Valley</td></tr>
        </tbody>
      </table>

      <h2 id="booking-hacks">5 Proven Ways to Cut Trip Costs by 25%+</h2>
      <ul>
        <li><strong>Bundle transfers &amp; stays:</strong> Pre-arranged airport pickups and guided excursions inside a package eliminate surprise surge pricing.</li>
        <li><strong>Fly mid-week:</strong> Tuesday and Wednesday departures consistently undercut Friday–Sunday fares on long-haul routes.</li>
        <li><strong>Travel shoulder season:</strong> You get warmer human connections, shorter queues, and better room upgrades.</li>
        <li><strong>Track one hub airport:</strong> Compare departures from major regional hubs nearby to unlock direct-flight savings.</li>
        <li><strong>Protect flexibility:</strong> Adding optional travel insurance at checkout safeguards non-refundable flights against unexpected changes.</li>
      </ul>

      <p>Ready to turn inspiration into boarding passes? Explore all curated <a href="/packages">TC Travel holiday packages</a> with transparent pricing and instant booking confirmation.</p>
    `,
  },
  {
    slug: 'ultimate-santorini-and-amalfi-honeymoon-guide',
    title: 'Santorini vs. Amalfi Coast: The Ultimate Mediterranean Honeymoon Guide',
    excerpt:
      'Torn between whitewashed Aegean sunsets and pastel Italian cliffside romance? Compare costs, vibe, cuisine, beaches, and ideal 7-day itineraries side by side.',
    category: 'Honeymoon',
    tags: ['Honeymoon', 'Santorini', 'Amalfi Coast', 'Luxury Travel', 'Europe'],
    author_name: 'Elena Rossi',
    author_role: 'Luxury Romance Specialist',
    reading_time: '7 min read',
    image_url: '/images/dest-santorini-alt.jpg',
    meta_title: 'Santorini vs Amalfi Coast Honeymoon Guide | TC Travel',
    meta_description:
      'Compare Santorini and the Amalfi Coast for your honeymoon: hotel styles, private boat days, dining, budgets, and best months to visit in 2026.',
    meta_keywords:
      'Santorini vs Amalfi Coast, best Mediterranean honeymoon, romantic Europe packages, luxury honeymoon ideas, Santorini cave hotel, Positano honeymoon',
    related_package_slug: 'santorini-sunset-escape',
    published_at: '2026-11-05',
    faqs: [
      {
        q: 'Which is better for a 5-day honeymoon: Santorini or Amalfi Coast?',
        a: 'Santorini is slightly easier to cover smoothly in 5 to 6 days thanks to its compact island layout and single airport, whereas Amalfi Coast shines best across 6 to 8 days if you include Capri and Ravello.',
      },
      {
        q: 'Can couples combine both Santorini and Amalfi Coast in one trip?',
        a: 'Yes! With a short seasonal flight from Naples to Athens (or direct summer charters), a 12-day dual Mediterranean honeymoon gives you the best of both worlds.',
      },
    ],
    content: `
      <p>Few romantic dilemmas are sweeter than deciding between the sun-bleached caldera cliffs of Santorini and the fragrant lemon-scented terraces of Italy's Amalfi Coast. Both deliver postcard-perfect sea views, unforgettable sunsets, and effortless indulgence — yet they feel surprisingly distinct once you unpack your bags.</p>

      <h2 id="atmosphere">Atmosphere &amp; Scenery</h2>
      <p><strong>Santorini</strong> feels minimalist, serene, and sculptural. Expect iconic blue-domed churches, dramatic volcanic beaches, and quiet plunge pools carved straight into whitewashed cliffs high above the deep cobalt Aegean Sea. If you dream of lingering inside your private suite while the sky melts into coral and violet, our <a href="/packages/santorini-sunset-escape">Santorini Cliffside Sunset Escape</a> was crafted for exactly that rhythm.</p>
      <p><strong>The Amalfi Coast</strong> bursts with color, energy, and classic cinema glamour. Pastel villages like Positano spill steeply down toward bustling pebble coves, lively piazzas hum past midnight, and vintage wooden gozzo boats dart across sparkling waters toward Capri. Discover it firsthand on our <a href="/packages/amalfi-coast-la-dolce-vita">Amalfi Coast La Dolce Vita Tour</a>.</p>

      <h2 id="cuisine">Dining &amp; Wine Comparison</h2>
      <ul>
        <li><strong>Santorini highlights:</strong> Crisp volcanic Assyrtiko wines, charred octopus overlooking Amoudi Bay, creamy fava, cherry tomato fritters, and honey-soaked baklava.</li>
        <li><strong>Amalfi highlights:</strong> Handmade lemon scialatielli pasta, buffalo mozzarella straight from Campania farms, crisp limoncello spritzes, and romantic candlelit cliff terraces.</li>
      </ul>

      <h2 id="comparison-table">Side-by-Side Honeymoon Scorecard</h2>
      <table>
        <thead>
          <tr><th>Category</th><th>Santorini, Greece</th><th>Amalfi Coast, Italy</th></tr>
        </thead>
        <tbody>
          <tr><td>Ideal Trip Length</td><td>5 – 6 Days</td><td>6 – 8 Days</td></tr>
          <tr><td>Best Months</td><td>May, Jun, Sep</td><td>May, Jun, Sep – early Oct</td></tr>
          <tr><td>Signature Experience</td><td>Sunset catamaran &amp; cave suite</td><td>Capri boat day &amp; cooking class</td></tr>
          <tr><td>Getting Around</td><td>Compact island, easy private vans</td><td>Scenic coastal drives &amp; ferries</td></tr>
          <tr><td>Overall Budget</td><td>$$$ (From $1,690 pp)</td><td>$$$ – $$$$ (From $2,140 pp)</td></tr>
        </tbody>
      </table>

      <h2 id="verdict">The Final Verdict: Which Should You Choose?</h2>
      <p>Choose <strong>Santorini</strong> if privacy, architectural serenity, effortless logistics, and iconic sunset suite views top your wish list. Choose the <strong>Amalfi Coast</strong> if you crave iconic Italian cuisine, boutique shopping lanes, historic hillside villas, and energetic day-tripping across Capri and Ravello.</p>
      <p>Still undecided? Reach out through our <a href="/contact">concierge desk</a> and our specialists will design a personalized route matching your dates and honeymoon style.</p>
    `,
  },
  {
    slug: 'first-timers-guide-japan-kyoto-tokyo-itinerary',
    title: 'First-Timer’s 9-Day Japan Itinerary: Kyoto Temples, Ryokans & Tokyo Lights',
    excerpt:
      'Navigate Japan like a seasoned traveler. Everything you need to know about Shinkansen bullet trains, etiquette, seasonal timing, ryokan stays, and can’t-miss neighborhoods.',
    category: 'Destination Guides',
    tags: ['Japan Travel', 'Kyoto', 'Tokyo', 'Itinerary', 'Culture'],
    author_name: 'Kenji Takahashi',
    author_role: 'Asia Route Curator',
    reading_time: '9 min read',
    image_url: '/images/dest-kyoto.svg',
    meta_title: 'Perfect 9-Day Japan Itinerary: Kyoto & Tokyo Guide | TC Travel',
    meta_description:
      'Plan your first trip to Japan with our detailed 9-day Kyoto and Tokyo itinerary covering bullet trains, ryokan etiquette, cherry blossoms, food tips & hotels.',
    meta_keywords:
      '9 day Japan itinerary, Kyoto Tokyo travel guide, first time in Japan tips, Shinkansen bullet train guide, best time to visit Japan, TC Travel',
    related_package_slug: 'kyoto-heritage-and-tokyo-discovery',
    published_at: '2026-10-22',
    faqs: [
      {
        q: 'Should I visit Kyoto or Tokyo first?',
        a: 'Starting in Kyoto lets you gently shake off jet lag amid calm temples and garden walks before ramping up to Tokyo’s thrilling energy and final-day shopping before flying home.',
      },
      {
        q: 'Is the JR Pass still worth buying for Kyoto and Tokyo only?',
        a: 'For a classic one-way Kyoto-to-Tokyo journey, individual reserved Shinkansen tickets are typically cheaper than a nationwide rail pass — and are already included inside TC Travel’s Japan package.',
      },
    ],
    content: `
      <p>Few countries harmonize ancient grace and effortless futuristic convenience like Japan. From mist-shrouded cedar shrines echoing at sunrise to neon-lit ramen counters humming late into the night, a well-paced nine-day itinerary lets first-time visitors experience both worlds without rushing.</p>

      <h2 id="days-1-4">Days 1–4: Timeless Kyoto &amp; Nara</h2>
      <p>Arrive in Kyoto and base yourself near Higashiyama or the tranquil Kamo River. Begin early before 7:30 AM to stroll beneath the crimson torii gates of <strong>Fushimi Inari</strong> in peaceful silence, then savor a traditional Uji matcha ceremony. Dedicate day three to Arashiyama's soaring bamboo grove and Golden Pavilion, followed by a serene detour to Nara's bowing deer park and monumental bronze Buddha.</p>
      <p>Reserve at least one evening for an authentic <strong>ryokan stay</strong> complete with woven tatami mats, seasonal multi-course kaiseki cuisine, and steaming mineral onsen baths. Want every rail reservation and ryokan arranged seamlessly? Explore our <a href="/packages/kyoto-heritage-and-tokyo-discovery">Kyoto Heritage &amp; Tokyo Lights Journey</a>.</p>

      <h2 id="days-5-9">Days 5–9: Shinkansen &amp; Electric Tokyo</h2>
      <p>Board the sleek <strong>Nozomi Shinkansen</strong> and sit on the E-seat (window left heading east) for a postcard glimpse of snow-capped Mount Fuji. In Tokyo, split your exploration across contrasting districts: historic Senso-ji lantern markets in Asakusa, refined galleries in Ginza, indie vintage lanes in Harajuku, and twilight skyline views atop Shibuya Sky.</p>

      <h2 id="best-time">When to Go: Cherry Blossoms vs. Autumn Foliage</h2>
      <ul>
        <li><strong>Spring (Late March – April):</strong> Soft pink sakura canopies along canals, crisp mornings, peak photography (book 4+ months ahead).</li>
        <li><strong>Autumn (Late October – November):</strong> Fiery crimson maple gardens around Kyoto temples, comfortable walking temperatures, and clearer Mt. Fuji visibility.</li>
      </ul>

      <h2 id="etiquette">Essential Etiquette Tips for Smooth Travels</h2>
      <ul>
        <li>Keep voices quiet inside subways and bullet trains; switch phones to silent mode.</li>
        <li>Carry a small coin pouch and compact hand towel (many temple restrooms skip paper dryers).</li>
        <li>No tipping required — exceptional hospitality is seamlessly built into posted pricing.</li>
        <li>Pack lightweight slip-on shoes for effortless temple and ryokan entryways.</li>
      </ul>
    `,
  },
  {
    slug: 'swiss-alps-panoramic-train-travel-guide',
    title: 'How to Plan a Magical Swiss Alps Scenic Train Holiday Without Stress',
    excerpt:
      'From the GoldenPass Express to Jungfraujoch and Matterhorn views from Gornergrat, learn how to time tickets, pack light, and maximize every panoramic window seat.',
    category: 'Scenic Rail',
    tags: ['Switzerland', 'Scenic Trains', 'Europe', 'Mountain Travel'],
    author_name: 'Lukas Meyer',
    author_role: 'European Rail Expert',
    reading_time: '6 min read',
    image_url: '/images/dest-swiss-alps.svg',
    meta_title: 'Swiss Alps Panoramic Train Guide & Tips | TC Travel Europe',
    meta_description:
      'Master Swiss rail travel with our complete guide to panoramic trains, Jungfraujoch, Lake Lucerne, Zermatt & first-class passes. Book your seamless alpine tour.',
    meta_keywords:
      'Swiss Alps train guide, Switzerland panoramic trains, Interlaken Zermatt itinerary, Swiss Travel Pass worth it, Matterhorn rail trip, TC Travel',
    related_package_slug: 'swiss-alps-scenic-rail-grand-tour',
    published_at: '2026-10-08',
    faqs: [
      {
        q: 'Is First Class worth it on Swiss panoramic trains?',
        a: 'During peak summer and festive December weeks, First Class offers noticeably quieter carriages, wider panoramic windows, extra luggage space, and easier side-by-side window seating.',
      },
      {
        q: 'How do I handle big suitcases between train transfers?',
        a: 'Switzerland’s seamless luggage service lets you drop bags at major stations, or travel with one medium spinner per person for effortless roll-on boarding during short 5-minute Swiss connections.',
      },
    ],
    content: `
      <p>Switzerland turns everyday transit into the centerpiece of your vacation. Clockwork-precise electric trains glide effortlessly over arched stone viaducts, skirt turquoise glacial lakes, and climb high into cloud-kissed alpine meadows — no rental car stress, steep mountain switchbacks, or parking fees required.</p>

      <h2 id="top-routes">The Golden Triangle of Swiss Scenic Rail</h2>
      <p>If it is your first alpine rail voyage, link three contrasting regions: medieval <strong>Lucerne</strong> with its paddle steamers, adventure-packed <strong>Interlaken</strong> as gateway to the Lauterbrunnen Valley, and car-free <strong>Zermatt</strong> nestled directly beneath the jagged silhouette of the Matterhorn.</p>
      <p>Our <a href="/packages/swiss-alps-scenic-rail-grand-tour">Swiss Alps Panoramic Rail Grand Tour</a> weaves all three together with a First Class Swiss Travel Pass and guaranteed panoramic seat reservations.</p>

      <h2 id="mountain-excursions">Unmissable Mountain Summits</h2>
      <ul>
        <li><strong>Jungfraujoch — Top of Europe (3,454 m):</strong> Walk through glowing blue Ice Palace tunnels and gaze across Europe's longest glacier.</li>
        <li><strong>Gornergrat Ridge:</strong> A crisp 33-minute cogwheel climb framing the Matterhorn reflected inside Riffelsee lake on calm mornings.</li>
        <li><strong>Mount Pilatus Golden Round Trip:</strong> Combine lake steamer, world's steepest cogwheel railway, and sweeping aerial cableway over Lucerne.</li>
      </ul>

      <h2 id="packing-smart">Smart Layering Checklist</h2>
      <p>Even in sunny July, glacier summits regularly dip near freezing. Pack breathable base layers, a packable windproof shell, sunglasses (snow glare is strong at altitude), and comfortable trail sneakers for lush valley walks.</p>
    `,
  },
  {
    slug: 'northern-lights-iceland-photography-and-packing-guide',
    title: 'Chasing the Aurora: Best Time & Expert Tips to See the Northern Lights in Iceland',
    excerpt:
      'Maximize your odds of witnessing vivid emerald auroras in Iceland. Learn KP forecast reading, moon phases, camera settings, and geothermal lagoon pairings.',
    category: 'Adventure',
    tags: ['Iceland', 'Northern Lights', 'Adventure', 'Photography'],
    author_name: 'Soren Lindqvist',
    author_role: 'Arctic Expedition Leader',
    reading_time: '7 min read',
    image_url: '/images/dest-iceland.svg',
    meta_title: 'Northern Lights Iceland Guide: Best Time & Tips | TC Travel',
    meta_description:
      'Increase your chances of seeing the Northern Lights in Iceland. Read our guide on best aurora months, KP index, South Coast viewpoints, packing & photography.',
    meta_keywords:
      'Iceland northern lights guide, best time aurora borealis Iceland, how to photograph northern lights, Iceland winter itinerary, TC Travel adventure',
    related_package_slug: 'iceland-northern-lights-expedition',
    published_at: '2026-09-25',
    faqs: [
      {
        q: 'When is the peak season to see the Northern Lights in Iceland?',
        a: 'Dark skies stretch from early September through mid-April. Late September–October and February–March often offer the sweet spot of high geomagnetic activity, accessible roads, and milder daytime light.',
      },
      {
        q: 'Can you see the aurora with a smartphone?',
        a: 'Modern smartphones using Night Mode (3–10 second exposure) on a lightweight mini-tripod easily capture vibrant green and violet aurora ribbons even when faint to the naked eye.',
      },
    ],
    content: `
      <p>Few natural phenomena feel as cinematic as watching ribbons of emerald, teal, and soft magenta dance silently across a star-studded Arctic sky. Because auroras rely on both solar energy and clear dark skies, a thoughtful strategy dramatically multiplies your chances of success.</p>

      <h2 id="three-conditions">The 3 Rules of Reliable Aurora Hunting</h2>
      <ol>
        <li><strong>Darkness:</strong> Escape city glow around Reykjavik toward open South Coast valleys, Þingvellir, or Jökulsárlón glacier lagoon.</li>
        <li><strong>Clear Cloud Windows:</strong> Cloud cover blocks auroras more often than low KP scores. Local guides actively chase clear micro-climate pockets hour by hour.</li>
        <li><strong>Patience Across Multiple Nights:</strong> Booking a 5-to-6-day stay — such as our <a href="/packages/iceland-northern-lights-expedition">Iceland Northern Lights &amp; Glacier Quest</a> — provides multiple weather windows so you never hinge a dream trip on a single evening.</li>
      </ol>

      <h2 id="camera-settings">Recommended Camera Settings (Quick Card)</h2>
      <p>Use manual focus set to infinity, widen your aperture (f/1.4 to f/2.8), select ISO 1600–3200, and try shutter speeds between 4 and 10 seconds depending on how rapidly the aurora waves move. Always mount on a sturdy tripod and pack spare batteries kept warm inside your inner jacket pocket.</p>

      <h2 id="daytime-magic">Make the Most of Daylight Hours</h2>
      <p>Pair late-night aurora vigils with unforgettable daytime landscapes: erupting Strokkur geysers, roaring Skógafoss rainbows, black-sand basalt columns, and restorative soaking inside steaming oceanfront geothermal lagoons.</p>
    `,
  },
  {
    slug: 'smart-packing-and-travel-insurance-checklist',
    title: 'The Complete Pre-Trip Travel Checklist: Packing, Documents & Stress-Free Booking',
    excerpt:
      'From passport validity rules and travel insurance coverage to carry-on capsule wardrobes, follow TC Travel’s printable checklist before every international departure.',
    category: 'Travel Tips',
    tags: ['Travel Tips', 'Packing List', 'Travel Insurance', 'Planning'],
    author_name: 'Maya Lin',
    author_role: 'Head of Editorial, TC Travel',
    reading_time: '6 min read',
    image_url: '/images/dest-maldives.svg',
    meta_title: 'Ultimate International Travel Checklist & Packing Guide | TC Travel',
    meta_description:
      'Never forget a travel essential again. Download our complete international packing checklist covering passports, visas, eSIMs, carry-on hacks, and trip insurance.',
    meta_keywords:
      'international travel checklist, packing list vacation, travel documents needed, travel insurance guide, stress free flight tips, TC Travel blog',
    related_package_slug: 'maldives-overwater-lagoon-sanctuary',
    published_at: '2026-09-12',
    faqs: [
      {
        q: 'How many months of passport validity do I need?',
        a: 'Most international destinations strictly require at least 6 months of passport validity remaining beyond your return date, plus two blank visa pages.',
      },
      {
        q: 'Should I keep digital copies of travel documents?',
        a: 'Always keep encrypted offline PDFs of your passport, booking confirmation code, travel insurance policy, and embassy contacts in both your email and phone files.',
      },
    ],
    content: `
      <p>Whether you are boarding a dream flight to the <a href="/packages/maldives-overwater-lagoon-sanctuary">Maldives Overwater Lagoon Sanctuary</a> or embarking on a week-long skyline escape in <a href="/packages/dubai-desert-and-skyline-experience">Dubai</a>, effortless travel always begins a week before departure.</p>

      <h2 id="documents">1. Essential Documents (Check 30 Days Out)</h2>
      <ul>
        <li>Verify your passport has <strong>6+ months validity</strong> and at least two blank pages.</li>
        <li>Confirm visa-on-arrival or e-visa requirements for your nationality.</li>
        <li>Save your TC Travel booking reference code (e.g., <code>TC-XXXXXX</code>) offline inside your dashboard or printed itinerary.</li>
        <li>Activate travel insurance covering medical emergencies, flight delays, and baggage loss.</li>
      </ul>

      <h2 id="connectivity">2. Connectivity, Currency &amp; Power</h2>
      <ul>
        <li>Pre-load a regional eSIM data plan so maps and airport pickups connect instantly on landing.</li>
        <li>Alert your bank of destination dates and carry one zero-foreign-fee backup card.</li>
        <li>Pack a compact universal GaN travel adapter plus a 10,000 mAh power bank (always inside your carry-on).</li>
      </ul>

      <h2 id="capsule-packing">3. The Carry-On Capsule Rule</h2>
      <p>Aim for three versatile neutrals plus two vibrant statement pieces that mix seamlessly into seven distinct outfits. Roll breathable fabrics inside compression cubes, keep a fresh outfit and toothbrush inside your personal item, and leave 20% empty luggage space for artisan souvenirs coming home.</p>
    `,
  },
];

function seedDb() {
  const db = getDb();

  // 1. Seed default Admin account (admin@gmail.com / admin@123)
  const adminEmail = 'admin@gmail.com';
  const existingAdmin = db.prepare('SELECT id FROM users WHERE email = ?').get(adminEmail);
  if (!existingAdmin) {
    db.prepare(`
      INSERT INTO users (name, email, contact, address, nearest_city, password_hash, role)
      VALUES (?, ?, ?, ?, ?, ?, 'admin')
    `).run(
      'TC Travel Administrator',
      adminEmail,
      '+1 (800) 555-0100',
      '450 Harbor Boulevard, Suite 800',
      'San Francisco',
      sha1Hash('admin@123')
    );
  }

  // 2. Seed sample traveler user for demo testing if no non-admin user exists
  const existingDemoUser = db.prepare('SELECT id FROM users WHERE email = ?').get('traveler@tctravel.com');
  let demoUserId = existingDemoUser ? existingDemoUser.id : null;
  if (!existingDemoUser) {
    const info = db.prepare(`
      INSERT INTO users (name, email, contact, address, nearest_city, password_hash, role)
      VALUES (?, ?, ?, ?, ?, ?, 'user')
    `).run(
      'Priya Sharma',
      'traveler@tctravel.com',
      '+91 98765 43210',
      '24 Marine Drive, Colaba',
      'Mumbai',
      sha1Hash('travel123')
    );
    demoUserId = Number(info.lastInsertRowid);
  }

  // 3. Seed Packages idempotently
  const insertPkg = db.prepare(`
    INSERT OR IGNORE INTO packages (
      slug, title, destination, country, region, category, duration_days, duration_label,
      price_per_person, original_price, rating, reviews_count, max_guests, image_url, badge,
      short_description, description, highlights, inclusions, exclusions, itinerary,
      meta_title, meta_description, meta_keywords, best_season, featured, status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'active')
  `);

  for (const p of SEED_PACKAGES) {
    insertPkg.run(
      p.slug, p.title, p.destination, p.country, p.region, p.category, p.duration_days, p.duration_label,
      p.price_per_person, p.original_price, p.rating, p.reviews_count, p.max_guests, p.image_url, p.badge,
      p.short_description, p.description, JSON.stringify(p.highlights), JSON.stringify(p.inclusions),
      JSON.stringify(p.exclusions), JSON.stringify(p.itinerary), p.meta_title, p.meta_description,
      p.meta_keywords, p.best_season, p.featured
    );
  }

  // 4. Seed Blogs idempotently
  const insertBlog = db.prepare(`
    INSERT OR IGNORE INTO blogs (
      slug, title, excerpt, content, category, tags, author_name, author_role, reading_time,
      image_url, meta_title, meta_description, meta_keywords, faqs, related_package_slug,
      views, status, published_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'published', ?)
  `);

  const baseViews = [1842, 1395, 1620, 984, 1178, 862];
  SEED_BLOGS.forEach((b, idx) => {
    insertBlog.run(
      b.slug, b.title, b.excerpt, b.content, b.category, JSON.stringify(b.tags), b.author_name,
      b.author_role, b.reading_time, b.image_url, b.meta_title, b.meta_description,
      b.meta_keywords, JSON.stringify(b.faqs), b.related_package_slug, baseViews[idx] || 420,
      b.published_at
    );
  });

  // 5. Seed sample booking so admin dashboard shows live analytics out of the box
  const bookingCount = db.prepare('SELECT COUNT(*) AS cnt FROM bookings').get().cnt;
  if (bookingCount === 0 && demoUserId) {
    const santorini = db.prepare('SELECT id, price_per_person FROM packages WHERE slug = ?').get('santorini-sunset-escape');
    const bali = db.prepare('SELECT id, price_per_person FROM packages WHERE slug = ?').get('ubud-bali-wellness-retreat');
    const kyoto = db.prepare('SELECT id, price_per_person FROM packages WHERE slug = ?').get('kyoto-heritage-and-tokyo-discovery');

    const insertBooking = db.prepare(`
      INSERT OR IGNORE INTO bookings (
        booking_code, user_id, package_id, travel_date, return_date, adults, children,
        cabin_class, addons, special_requests, contact_name, contact_email, contact_phone,
        total_price, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    if (santorini) {
      insertBooking.run(
        'TC-84K2M9', demoUserId, santorini.id, '2027-05-14', '2027-05-20', 2, 0,
        'Luxury', JSON.stringify(['Airport Transfer', 'Travel Insurance']),
        'High-floor caldera suite if available.', 'Priya Sharma', 'traveler@tctravel.com', '+91 98765 43210',
        4520, 'confirmed'
      );
    }
    if (bali) {
      insertBooking.run(
        'TC-37P9W4', demoUserId, bali.id, '2027-02-08', '2027-02-15', 2, 1,
        'Comfort', JSON.stringify(['Guided Tour']),
        'Vegetarian floating breakfast preference.', 'Priya Sharma', 'traveler@tctravel.com', '+91 98765 43210',
        3185, 'completed'
      );
    }
    if (kyoto) {
      insertBooking.run(
        'TC-52R6Q1', demoUserId, kyoto.id, '2027-04-02', '2027-04-11', 2, 0,
        'Comfort', JSON.stringify(['Airport Transfer']),
        'Cherry blossom season photography tour.', 'Priya Sharma', 'traveler@tctravel.com', '+91 98765 43210',
        4740, 'pending'
      );
    }
  }
}

module.exports = { seedDb };
