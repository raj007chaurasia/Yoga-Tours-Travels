import destRishikesh from '../assets/dest-rishikesh.png';
import pkgYoga from '../assets/pkg-yoga.png';
import destBali from '../assets/dest-bali.png';
import pkgWellness from '../assets/pkg-wellness.png';
import destSwiss from '../assets/dest-swiss.png';
import gallerySpa from '../assets/gallery-spa.png';
import destKerala from '../assets/dest-kerala.png';
import destHimalayas from '../assets/dest-himalayas.png';
import galleryBeach from '../assets/gallery-beach.png';
import galleryInterior from '../assets/gallery-interior.png';
import galleryPool from '../assets/gallery-pool.png';
import pkgRetreat from '../assets/pkg-retreat.png';
import galleryRestaurant from '../assets/gallery-restaurant.png';
import galleryLobby from '../assets/gallery-lobby.png';
import retreatVideo from '../assets/retreat-tour.mp4';

// Default exclusions used as fallback
export const defaultExclusions = [
  'International & domestic flight ticket fares',
  'Personal shopping, souvenirs & laundry expenses',
  'Optional localized sightseeing or adventure tour add-ons',
  'Customized private wellness consultancy sessions',
  'Traditional tips and gratuities for driver & local assistants'
];

// Dynamic highlight emoji selector to achieve premium boutique feeling
export const getHighlightEmoji = (text) => {
  const lower = text.toLowerCase();
  if (lower.includes('meal') || lower.includes('diet') || lower.includes('food') || lower.includes('feast') || lower.includes('sattvic') || lower.includes('coconut')) return '🥗';
  if (lower.includes('yoga') || lower.includes('hatha') || lower.includes('vinyasa') || lower.includes('asana') || lower.includes('flow')) return '🧘';
  if (lower.includes('meditation') || lower.includes('mindful') || lower.includes('silence') || lower.includes('contemplation') || lower.includes('breath') || lower.includes('zen') || lower.includes('inner')) return '✨';
  if (lower.includes('trek') || lower.includes('hike') || lower.includes('walk') || lower.includes('mountain') || lower.includes('climb') || lower.includes('tour') || lower.includes('canyon') || lower.includes('sherpa')) return '🥾';
  if (lower.includes('massage') || lower.includes('spa') || lower.includes('bath') || lower.includes('treatment') || lower.includes('healing') || lower.includes('rejuvenat') || lower.includes('purification') || lower.includes('steam') || lower.includes('soak')) return '💆';
  if (lower.includes('sound') || lower.includes('ceremony') || lower.includes('chant') || lower.includes('aarti') || lower.includes('singing') || lower.includes('bowl')) return '🎶';
  if (lower.includes('cruise') || lower.includes('yacht') || lower.includes('surf') || lower.includes('water') || lower.includes('sea') || lower.includes('river')) return '⛵';
  return '✨';
};

// Complete Package Dataset (Expanded to 12 items to test pagination)
export const packagesData = [
  {
    id: 1,
    title: 'Rishikesh Spiritual Awakening',
    destination: 'Rishikesh',
    category: 'Spiritual',
    duration: 5,
    price: 19999,
    rating: 4.8,
    reviews: 42,
    difficulty: 'Beginner',
    img: destRishikesh,
    badge: 'Spiritual Retreat',
    desc: 'Immerse yourself in traditional Hatha yoga and daily meditation on the sacred banks of the Ganges.',
    highlights: ['Ganga Aarti Ceremony', 'Sound Healing Session', 'Sattvic Organic Meals', 'Ashram Guided Tour'],
    itinerary: [
      { day: 1, title: 'Arrival & Welcome Ceremony', desc: 'Settle into the ashram, attend the welcome circle and join the evening Ganga Aarti ceremony.' },
      { day: 2, title: 'Intro to Hatha & Mantra Chanting', desc: 'Start with early morning mantra chanting followed by classical Hatha yoga and yogic detox meals.' },
      { day: 3, title: 'Silent Meditation & Nature Walk', desc: 'A day of inner silence, guided pranayama beside the river, and an afternoon forest hike.' },
      { day: 4, title: 'Sound Healing & Yoga Nidra', desc: 'Experience deep relaxation with sacred sound therapy and Hatha flow session.' },
      { day: 5, title: 'Closing Circle & Departure', desc: 'Farewell meditation, feedback, and departure after a nutritious breakfast.' }
    ],
    inclusions: ['4 Nights Ashram Stay', '3 Sattvic Meals Daily', 'All Yoga & Meditation Sessions', 'Guided Local Walks'],
    exclusions: defaultExclusions,
    galleryImages: [destRishikesh, pkgYoga, gallerySpa],
    videoUrl: retreatVideo
  },
  {
    id: 2,
    title: 'Ganges Meditation & Detox',
    destination: 'Rishikesh',
    category: 'Detox',
    duration: 7,
    price: 29999,
    rating: 4.9,
    reviews: 58,
    difficulty: 'All Levels',
    img: pkgYoga,
    badge: 'Best Seller',
    desc: 'A comprehensive mind-body purification program using Shatkarma detox techniques, pranayama, and yoga.',
    highlights: ['Ayurvedic Doctor Consult', 'Shatkarma Cleansing', 'Daily Pranayama Mastery', 'Jal Neti Practice'],
    itinerary: [
      { day: 1, title: 'Personal Ayurvedic Consultation', desc: 'Receive your custom dosha analysis and personalized detox schedule.' },
      { day: 2, title: 'Introduction to Shatkarma', desc: 'Begin traditional yogic cleansing practices, light yoga, and customized herbal juices.' },
      { day: 3, title: 'Herb Baths & Restorative Yoga', desc: 'Unwind with organic herbal steam baths and soothing restorative yoga sessions.' },
      { day: 4, title: 'Pranayama & Silence', desc: 'Deep dive into breathwork and maintain silence (Mouna) until evening.' },
      { day: 5, title: 'Detox Massage & Hatha Flow', desc: 'Indulge in Abhyanga Ayurvedic full body massage and dynamic Hatha yoga.' },
      { day: 6, title: 'Himalayan Cave Meditation', desc: 'Special meditation session inside an ancient cave on the bank of the Ganges.' },
      { day: 7, title: 'Graduation & Diet Plan', desc: 'Receive your customized lifestyle diet plan, closing circle, and checkout.' }
    ],
    inclusions: ['6 Nights Deluxe Eco-Stay', 'Customized Detox Meals', 'Daily Ayurvedic Treatments', 'All Cleansing Kits'],
    exclusions: defaultExclusions,
    galleryImages: [pkgYoga, destRishikesh, galleryInterior],
    videoUrl: retreatVideo
  },
  {
    id: 3,
    title: 'Bali Ubud Zen Retreat',
    destination: 'Bali',
    category: 'Detox',
    duration: 7,
    price: 45999,
    rating: 4.9,
    reviews: 94,
    difficulty: 'Beginner',
    img: destBali,
    badge: 'Popular',
    desc: 'Reconnect with nature in the lush jungles of Ubud. Features raw food detox, daily Vinyasa, and spiritual purification.',
    highlights: ['Tirta Empul Holy Water', 'Organic Vegan Cooking Class', 'Jungle Swing & Rice Terraces', 'Flower Bath Healing'],
    itinerary: [
      { day: 1, title: 'Welcome to Ubud Javanese Oasis', desc: 'Arrive at the jungle resort, settle in, and enjoy a fresh organic raw-food welcome dinner.' },
      { day: 2, title: 'Tirta Empul Water Purification', desc: 'Visit the sacred Tirta Empul temple for a spiritual water cleansing ritual.' },
      { day: 3, title: 'Organic Cooking & Vinyasa Flow', desc: 'Learn the secrets of Balinese organic vegan cooking followed by active Vinyasa yoga.' },
      { day: 4, title: 'Sacred Monkey Forest & Massage', desc: 'Explore the monkey forest followed by a 2-hour Balinese holistic massage.' },
      { day: 5, title: 'Breathwork & Cacao Ceremony', desc: 'Experience transformation through breathwork and a heart-opening raw cacao ceremony.' },
      { day: 6, title: 'Campuhan Ridge Walk & Yin Yoga', desc: 'Sunrise ridge walk followed by relaxing Yin yoga in the forest.' },
      { day: 7, title: 'Closing Blessing & Farewell', desc: 'Closing flower blessing ceremony, healthy breakfast, and transfers to airport.' }
    ],
    inclusions: ['6 Nights Luxury Jungle Villa', 'All Vegan Organic Meals', 'Holy Water Blessing Tour', '2 Spa Treatments'],
    exclusions: defaultExclusions,
    galleryImages: [galleryPool, galleryBeach, destBali],
    videoUrl: retreatVideo
  },
  {
    id: 4,
    title: 'Uluwatu Ocean Wellness',
    destination: 'Bali',
    category: 'Wellness',
    duration: 10,
    price: 64999,
    rating: 4.8,
    reviews: 31,
    difficulty: 'Intermediate',
    img: pkgWellness,
    badge: 'Complete Luxury',
    desc: 'Unmatched luxury perched above the Indian Ocean. Daily restorative yoga, surf coaching, and sound therapy.',
    highlights: ['Ocean Cliff-side Yoga', 'Sunset Surf Coaching', 'Pyramid of Chi Sound Bath', 'Kecak Fire Dance'],
    itinerary: [
      { day: 1, title: 'Cliff-side Resort Check-in', desc: 'Arrive at the luxury cliff resort, welcome drinks, and sunset restorative yoga.' },
      { day: 2, title: 'Surf School & Ocean Flow', desc: 'Learn to ride the waves with expert surf coaches followed by deep stretching ocean-front yoga.' },
      { day: 3, title: 'Pyramids of Chi Sound Healing', desc: 'Private sound bath inside the famous Pyramids of Chi in Ubud.' },
      { day: 4, title: 'Temple Tour & Kecak Dance', desc: 'Visit the Uluwatu cliff temple and watch the dramatic traditional Kecak Fire Dance.' },
      { day: 5, title: 'Paddleboard Yoga & Reef Snorkeling', desc: 'Test your balance with paddleboard yoga followed by snorkeling in turquoise waters.' },
      { day: 6, title: 'Massage & Sunset Yacht Cruise', desc: 'Pamper yourself with deep-tissue massage and board a luxury private yacht at sunset.' },
      { day: 7, title: 'Ice Bath & Breathwork', desc: 'Build resilience with cold plunge therapy and active breathwork coaching.' },
      { day: 8, title: 'Free Exploration Day', desc: 'A leisure day to explore Bali\'s beaches or relax in the infinity pool.' },
      { day: 9, title: 'Sunset Fire Ritual & Dinner', desc: 'Join the sacred fire circle and enjoy a premium beach seafood barbecue.' },
      { day: 10, title: 'Departure Ceremony', desc: 'Final sunrise meditation, packing, and luxury airport transfers.' }
    ],
    inclusions: ['9 Nights Five-Star Ocean Resort', 'Premium Breakfast & Dinner', 'Surf & Sound Therapy entry', 'Private Yacht Cruise'],
    exclusions: defaultExclusions,
    galleryImages: [pkgWellness, galleryBeach, galleryPool],
    videoUrl: retreatVideo
  },
  {
    id: 5,
    title: 'Alps Breathwork & Hiking',
    destination: 'Switzerland',
    category: 'Adventure',
    duration: 8,
    price: 95000,
    rating: 4.7,
    reviews: 23,
    difficulty: 'Advanced',
    img: destSwiss,
    badge: 'High Altitude',
    desc: 'Combine rigorous alpine trekking with deep breathwork, cold plunges, and high-altitude yoga.',
    highlights: ['Glacier Yoga Deck', 'Cold Plunge in Alpine Lakes', 'Matterhorn Sunrise Trek', 'Spa & Herbal Sauna'],
    itinerary: [
      { day: 1, title: 'Arrival in Zermatt', desc: 'Welcome gathering in a cozy mountain chalet, overview of the week, and alpine dinner.' },
      { day: 2, title: 'Matterhorn Peak Sunrise Trek', desc: 'A stunning early morning hike to view Matterhorn, followed by mountain-side yoga.' },
      { day: 3, title: 'Pranayama & Alpine Lake Plunge', desc: 'Active breathwork followed by an optional cold plunge in a crystal-clear glacier lake.' },
      { day: 4, title: 'Glacier Walk & Yoga Deck', desc: 'Guided trek onto the glacier and yoga on the highest wooden platform in Europe.' },
      { day: 5, title: 'Rest & Mountain Herbal Spa', desc: 'Soothe tired muscles with mountain herb steam, massage, and hot pools.' },
      { day: 6, title: 'Peak Climbing & Vinyasa Flow', desc: 'Climb a moderate peak (3,000m) and celebrate with high-energy Vinyasa yoga.' },
      { day: 7, title: 'Campfire Gathering & Raclette', desc: 'Evening campfire under the stars with traditional Swiss Raclette cheese feast.' },
      { day: 8, title: 'Farewell Swiss Breakfast', desc: 'Closing breathwork session, mountain breakfast, and train departures.' }
    ],
    inclusions: ['7 Nights Swiss Alpine Chalet', 'All High-Energy Organic Meals', 'Professional Mountain Guide', 'Mountain Railway Passes'],
    exclusions: defaultExclusions,
    galleryImages: [destSwiss, galleryInterior, gallerySpa],
    videoUrl: retreatVideo
  },
  {
    id: 6,
    title: 'St. Moritz Luxury Healing',
    destination: 'Switzerland',
    category: 'Wellness',
    duration: 12,
    price: 145000,
    rating: 4.9,
    reviews: 18,
    difficulty: 'Beginner',
    img: gallerySpa,
    badge: 'Super Premium',
    desc: 'The pinnacle of luxury wellness. Medical spa therapies, hot mineral springs, and personal life coaching.',
    highlights: ['Thermal Mineral Springs', 'Anti-aging Cell Therapy', 'Private Life Coaching', 'Helicopter Alpine Sightseeing'],
    itinerary: [
      { day: 1, title: 'VIP St. Moritz Check-in', desc: 'Arrive at the 5-star grand hotel via private transfer. Settle into your suite.' },
      { day: 2, title: 'Thermal Mineral Diagnostics', desc: 'A medical-grade diagnostics of your physical markers and mineral thermal bath session.' },
      { day: 3, title: 'Personal Coaching & Yin Yoga', desc: 'First private session with a life coach followed by ultra-restorative Yin yoga.' },
      { day: 4, title: 'Helicopter Alps Tour', desc: 'Unbelievable private helicopter ride over the snow peaks with mountaintop landing.' },
      { day: 5, title: 'Clay Detox & Aromatherapy', desc: 'Mineral clay body wrap, customized facial, and essential oil bath therapy.' },
      { day: 6, title: 'Gourmet Wellness Dinner', desc: 'A multi-course dinner prepared by a Michelin-starred wellness chef.' },
      { day: 7, title: 'Nature Walk & Mindfulness', desc: 'Forest therapy walking meditation along the beautiful St. Moritz lake.' },
      { day: 8, title: 'Cryotherapy & Energy Healing', desc: 'State-of-the-art cold chamber therapy followed by Reiki energy balancing.' },
      { day: 9, title: 'Hatha Flow & Sound Meditation', desc: 'Gentle sunrise Hatha yoga and restorative crystal singing bowl meditation.' },
      { day: 10, title: 'Private Life Coaching Part 2', desc: 'Strategize your post-retreat lifestyle plan with your coach.' },
      { day: 11, title: 'Farewell Gala Dinner', desc: 'Celebrate your rejuvenation with a formal organic gala dinner and live harp music.' },
      { day: 12, title: 'Departure in Rejuvenation', desc: 'Final checkup, spa bag gifts, and VIP private airport transfer.' }
    ],
    inclusions: ['11 Nights 5-Star Luxury Resort', 'Michelin-star Wellness Diet', 'All Diagnostics & Therapies', 'Helicopter Tour Included'],
    exclusions: defaultExclusions,
    galleryImages: [gallerySpa, galleryLobby, galleryInterior],
    videoUrl: retreatVideo
  },
  {
    id: 7,
    title: 'Kerala Backwater Ayurveda',
    destination: 'Kerala',
    category: 'Detox',
    duration: 7,
    price: 39999,
    rating: 4.8,
    reviews: 67,
    difficulty: 'All Levels',
    img: destKerala,
    badge: 'Ayurveda Focus',
    desc: 'Unwind along Kerala\'s serene backwaters. Focuses on classical Shirodhara, Panchakarma, and slow-paced Hatha.',
    highlights: ['Shirodhara Treatment', 'Traditional Kettuvallam Cruise', 'Herbal Garden Tour', 'Neem & Turmeric Detox Bath'],
    itinerary: [
      { day: 1, title: 'Backwater Oasis Welcome', desc: 'Arrive at the floating water villa resort. Traditional greeting and organic coconut drink.' },
      { day: 2, title: 'Ayurvedic Consult & Abhyanga', desc: 'Consultation with Vaidya (doctor) followed by warm oil synchronized massage.' },
      { day: 3, title: 'Shirodhara & Slow Hatha Flow', desc: 'Unbelievably relaxing Shirodhara (warm oil poured on forehead) and slow restorative Hatha.' },
      { day: 4, title: 'Houseboat Sunset Cruise', desc: 'Spend the afternoon cruising the emerald backwaters on a traditional wooden houseboat.' },
      { day: 5, title: 'Panchakarma Detox & Herbal Bath', desc: 'Guided internal cleansing, steam therapy, and organic flower & herbal bath.' },
      { day: 6, title: 'Organic Farm Visit & Feast', desc: 'Pick your own ingredients at the organic farm and enjoy a traditional Sadya feast on a banana leaf.' },
      { day: 7, title: 'Farewell & Rasayana Elixir', desc: 'Final checkup, receive Rasayana rejuvenation herbs, and check-out.' }
    ],
    inclusions: ['6 Nights Floating Water Villa', 'Organic Ayurvedic Meals (Sadya)', 'Daily Abhyanga & Shirodhara', 'Houseboat Day Cruise'],
    exclusions: defaultExclusions,
    galleryImages: [destKerala, galleryBeach, galleryRestaurant],
    videoUrl: retreatVideo
  },
  {
    id: 8,
    title: 'Himalayan Buddhist Mindfulness',
    destination: 'Himalayas',
    category: 'Spiritual',
    duration: 10,
    price: 32999,
    rating: 4.9,
    reviews: 51,
    difficulty: 'Beginner',
    img: destHimalayas,
    badge: 'Zen Spirit',
    desc: 'Meditation-heavy spiritual quest. Join Tibetan Buddhist monks for morning prayers, silent hikes, and wisdom talks.',
    highlights: ['Monastery Prayer Chants', 'McLeod Ganj Temple Visit', 'Silent Mountain Trek', 'Tibetan Tea Tasting'],
    itinerary: [
      { day: 1, title: 'Welcome to McLeod Ganj', desc: 'Check in to a quiet boutique hotel with mountain views. Acclimatization and warm tea circle.' },
      { day: 2, title: 'Monastery Morning Chanting', desc: 'Join the monks of Namgyal Monastery for their early morning prayer chanting and meditation.' },
      { day: 3, title: 'Tibetan Healing Yoga & Breath', desc: 'Learn Lu Jong (ancient Tibetan healing yoga) and deep mindfulness breathwork.' },
      { day: 4, title: 'Wisdom Teachings with Lama', desc: 'A special afternoon session of teachings and Q&A with a senior Tibetan Buddhist Lama.' },
      { day: 5, title: 'Silent Forest Walk & Meditation', desc: 'Trek in silence through the cedar forest, meditating under ancient trees.' },
      { day: 6, title: 'Triund Trekking & Camping', desc: 'Moderate climb to Triund meadow (2,800m) for an incredible camp out under the stars.' },
      { day: 7, title: 'Triund Sunrise & Descend', desc: 'Stunning sunrise yoga above the clouds on Triund ridge, then descend for a warm bath.' },
      { day: 8, title: 'Tibetan Medicine & Tea Class', desc: 'Learn Tibetan wellness herbal tea formulation and Ayurvedic cooking.' },
      { day: 9, title: 'Sound Bath & Yoga Nidra', desc: 'Singing bowl therapy in the mountain garden, followed by deep sleep Yoga Nidra.' },
      { day: 10, title: 'Departure with Blessings', desc: 'Closing circle, monk blessing scarf (Kata) ceremony, and airport transfers.' }
    ],
    inclusions: ['8 Nights Hotel + 1 Night Camping', 'Healthy Vegetarian Meals', 'Monastery Entries & Lama Teaching', 'Triund Camping Gear'],
    exclusions: defaultExclusions,
    galleryImages: [destHimalayas, galleryInterior, gallerySpa],
    videoUrl: retreatVideo
  },
  {
    id: 9,
    title: 'Ubud Jungle Healing Retreat',
    destination: 'Bali',
    category: 'Detox',
    duration: 5,
    price: 34999,
    rating: 4.8,
    reviews: 39,
    difficulty: 'Beginner',
    img: galleryPool,
    badge: 'Inner Peace',
    desc: 'Unplug and heal inside Ubud\'s lush green valley. Features custom raw organic juices, deep chakra balance therapy, and gentle morning yoga.',
    highlights: ['Guided Meditation', 'Organic Green Juices', 'Chakra Balance Sound', 'Jungle Spa Massage'],
    itinerary: [
      { day: 1, title: 'Jungle Arrival & Organic Juice', desc: 'Arrive at the forest sanctuary, settle into your villa, and enjoy raw cleansing elixirs.' },
      { day: 2, title: 'Chakra Balance Sound Session', desc: 'Indulge in high-frequency crystal bowl meditation to align the body\'s energy nodes.' },
      { day: 3, title: 'Guided Deep Meditation Walk', desc: 'Walk in deep mindfulness through ancient jungle paths under towering cedar branches.' },
      { day: 4, title: 'Ayurvedic Massage & Herbal Soak', desc: 'Refresh with a premium full body Balinese massage and custom fresh flower bath.' },
      { day: 5, title: 'Departure with Rejuvenated Spirit', desc: 'A closing meditation and organic breakfast before checking out.' }
    ],
    inclusions: ['4 Nights Forest Sanctuary Stay', 'Daily Fresh Organic Cold-pressed Juices', 'All Sound & Yoga Sessions', 'One Balinese Massage'],
    exclusions: defaultExclusions,
    galleryImages: [galleryPool, destBali, gallerySpa],
    videoUrl: retreatVideo
  },
  {
    id: 10,
    title: 'Alps Snow-Peak Yoga & Breath',
    destination: 'Switzerland',
    category: 'Spiritual',
    duration: 6,
    price: 89000,
    rating: 4.9,
    reviews: 15,
    difficulty: 'All Levels',
    img: galleryInterior,
    badge: 'Alpine Zen',
    desc: 'Recharge your spirit in the crisp clean air of the Swiss Alps. Features high-altitude meditation, organic mountain diets, and thermal pool soaking.',
    highlights: ['Snow Walk Meditation', 'Pranayama Masterclass', 'Thermal Spring Soak', 'Starlight Fireside Talk'],
    itinerary: [
      { day: 1, title: 'Chalet Welcome Ceremony', desc: 'Arrive in Zermatt, settle into our premium timber chalet, and enjoy a warm herbal tea circle.' },
      { day: 2, title: 'Pranayama Masterclass & Yoga', desc: 'Learn complex breathing techniques to expand energy at high altitudes, followed by soft Vinyasa.' },
      { day: 3, title: 'Silent Snow Walk & Peak Meditation', desc: 'A gorgeous silent hike across the pristine alpine snow with peak-side quiet contemplation.' },
      { day: 4, title: 'Thermal Mineral Spring Soaking', desc: 'Soften tired muscles in natural warm mineral spring waters with sweeping mountain views.' },
      { day: 5, title: 'Starlight Fireside Teachings', desc: 'Connect around the open mountain hearth with deep wisdom talks and organic herbal teas.' },
      { day: 6, title: 'Farewell Swiss Alpine Breakfast', desc: 'A closing breath circle, final group breakfast, and departures.' }
    ],
    inclusions: ['5 Nights Mountain Chalet Stay', 'All High-Nutrient Organic Meals', 'Daily Guided Meditation & Yoga', 'Thermal Springs Entry'],
    exclusions: defaultExclusions,
    galleryImages: [galleryInterior, destSwiss, galleryLobby],
    videoUrl: retreatVideo
  },
  {
    id: 11,
    title: 'Kerala Coastal Rejuvenation',
    destination: 'Kerala',
    category: 'Wellness',
    duration: 5,
    price: 24999,
    rating: 4.7,
    reviews: 45,
    difficulty: 'Beginner',
    img: galleryBeach,
    badge: 'Beachside Bliss',
    desc: 'Immerse yourself in gentle sea breezes and traditional Ayurvedic therapies. Perfect for resetting busy minds beside the Arabian Sea.',
    highlights: ['Sunrise Beach Yoga', 'Abhyanga Herbal Massage', 'Sattvic Coconut Diet', 'Backwater Canoe Ride'],
    itinerary: [
      { day: 1, title: 'Coastal Sanctuary Check-in', desc: 'Receive a traditional seashell welcome at our beach resort. Settle into ocean-view rooms.' },
      { day: 2, title: 'Sunrise Beach Yoga & Organic Coconut Drink', desc: 'Practice basic Hatha yoga directly on the white sand as the sun rises over the horizon.' },
      { day: 3, title: 'Abhyanga Herbal Full-Body Massage', desc: 'Indulge in a synchronized warm oil massage performed by traditional Ayurvedic therapists.' },
      { day: 4, title: 'Emerald Backwater Canoe Exploration', desc: 'Glide peacefully through winding backwaters in a hand-crafted wooden canoe.' },
      { day: 5, title: 'Closing Sea-side Blessing & Checkout', desc: 'A final ocean meditation, group feedback, and checkout after a fresh local breakfast.' }
    ],
    inclusions: ['4 Nights Beach Resort Stay', '3 Daily Organic Sattvic Meals', 'All Yoga & Backwater Canoe Tours', 'One Full-body Abhyanga Massage'],
    exclusions: defaultExclusions,
    galleryImages: [galleryBeach, destKerala, galleryRestaurant],
    videoUrl: retreatVideo
  },
  {
    id: 12,
    title: 'Himalayan Heights Pilgrimage',
    destination: 'Himalayas',
    category: 'Adventure',
    duration: 8,
    price: 28999,
    rating: 4.8,
    reviews: 29,
    difficulty: 'Intermediate',
    img: pkgRetreat,
    badge: 'Peak Adventure',
    desc: 'An inspiring adventure through ancient Himalayan high-altitude valleys. Features silent cave meditation and wisdom shares with local Sherpa masters.',
    highlights: ['Altitude Hatha Practice', 'Sacred Cave Meditation', 'Glacial Stream Dip', 'Local Sherpa Wisdom'],
    itinerary: [
      { day: 1, title: 'Boutique Lodge Arrival', desc: 'Settle into our eco-lodge in Dharamshala with grand snow-capped views.' },
      { day: 2, title: 'Altitude Breathwork & Hatha Flow', desc: 'Learn techniques to adapt to high-altitude and join early morning Hatha session.' },
      { day: 3, title: 'Guided Sacred Cave Meditation Walk', desc: 'Hike silently through dense oak forest to meditate inside an ancient sacred cave.' },
      { day: 4, title: 'Glacial Stream Rejuvenating Dip', desc: 'Re-energize your nervous system with a quick guided plunge in a cold mountain stream.' },
      { day: 5, title: 'Sherpa Wisdom Circle & Dinner', desc: 'Listen to incredible local life stories and enjoy traditional Himalayan organic broth.' },
      { day: 6, title: 'Sunrise Valley Peak Practice', desc: 'Experience yoga above the clouds on a panoramic high meadow platform.' },
      { day: 7, title: 'Mindfulness & Singing Bowl Bath', desc: 'Relax deeply under the open sky with professional singing bowl therapy.' },
      { day: 8, title: 'Final Mountain Blessing & Transfers', desc: 'A special Tibetan scarf blessing, final breakfast, and departures.' }
    ],
    inclusions: ['7 Nights Eco-Lodge Stay', 'All Nutritious Vegetarian Meals', 'Guided Forest Hikes & Cave Tours', 'Singing Bowl Therapy Session'],
    exclusions: defaultExclusions,
    galleryImages: [destHimalayas, pkgRetreat, galleryInterior],
    videoUrl: retreatVideo
  }
];
