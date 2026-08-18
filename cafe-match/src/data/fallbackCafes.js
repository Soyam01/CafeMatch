const photos = [
  'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1525610553991-2bede1a236e2?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1493857671505-72967e2e2760?auto=format&fit=crop&w=1400&q=85',
]

const places = [
  ['himalayan-java-thamel', 'Himalayan Java Thamel', 'Kathmandu', 'Thamel', 'Tridevi Marg, Thamel', 27.7141, 85.3122, 4.5, 1240, 350, 750, ['Modern', 'Social'], ['Coffee', 'Friends', 'Working']],
  ['karma-coffee-jhamsikhel', 'Karma Coffee', 'Lalitpur', 'Jhamsikhel', 'Gyan Mandala, Jhamsikhel', 27.6769, 85.3102, 4.7, 486, 300, 700, ['Minimal', 'Cozy'], ['Coffee', 'Working', 'Relaxing']],
  ['the-village-cafe', 'The Village Cafe', 'Lalitpur', 'Pulchowk', 'Pulchowk Road, Lalitpur', 27.6784, 85.3161, 4.4, 620, 350, 800, ['Rustic', 'Artistic'], ['Food', 'Friends', 'Dates']],
  ['piano-b-lazimpat', 'Piano B', 'Kathmandu', 'Lazimpat', 'Lazimpat Road, Kathmandu', 27.7206, 85.3203, 4.5, 348, 500, 1100, ['Cozy', 'Modern'], ['Dates', 'Food', 'Relaxing']],
  ['cafe-soma-jhamsikhel', 'Cafe Soma', 'Lalitpur', 'Jhamsikhel', 'Jhamsikhel Road, Lalitpur', 27.6774, 85.3088, 4.5, 790, 400, 850, ['Cozy', 'Rustic'], ['Studying', 'Working', 'Food']],
  ['higher-ground-bhaisepati', 'Higher Ground Bakery & Cafe', 'Lalitpur', 'Bhaisepati', 'Bhaisepati, Lalitpur', 27.6538, 85.2994, 4.4, 275, 300, 650, ['Modern', 'Quiet'], ['Studying', 'Food', 'Friends']],
  ['kaffee-codes-boudha', 'Kaffeine', 'Kathmandu', 'Boudha', 'Boudhanath Sadak, Kathmandu', 27.7217, 85.3619, 4.6, 312, 300, 700, ['Minimal', 'Quiet'], ['Coffee', 'Studying', 'Working']],
  ['garden-of-dreams-cafe', 'Kaiser Cafe', 'Kathmandu', 'Thamel', 'Garden of Dreams, Tridevi Marg', 27.7148, 85.3144, 4.3, 890, 500, 1200, ['Outdoor', 'Heritage'], ['Dates', 'Photography', 'Relaxing']],
  ['dhokaima-cafe-patan', 'Dhokaima Cafe', 'Lalitpur', 'Patan', 'Patan Dhoka, Lalitpur', 27.6809, 85.3216, 4.4, 542, 350, 850, ['Heritage', 'Outdoor'], ['Food', 'Friends', 'Photography']],
  ['bikalpa-art-cafe', 'Bikalpa Art Cafe', 'Lalitpur', 'Pulchowk', 'Pulchowk, Lalitpur', 27.6764, 85.3148, 4.5, 236, 250, 600, ['Artistic', 'Outdoor'], ['Photography', 'Relaxing', 'Friends']],
  ['coffee-talks-baneshwor', 'Coffee Talks', 'Kathmandu', 'Baneshwor', 'New Baneshwor, Kathmandu', 27.6897, 85.3421, 4.3, 188, 250, 550, ['Modern', 'Social'], ['Studying', 'Friends', 'Coffee']],
  ['freedom-cafe-baluwatar', 'The Freedom Cafe', 'Kathmandu', 'Baluwatar', 'Baluwatar, Kathmandu', 27.7270, 85.3310, 4.4, 164, 300, 700, ['Cozy', 'Quiet'], ['Working', 'Relaxing', 'Coffee']],
  ['lavie-garden-maharajgunj', 'Lavie Garden', 'Kathmandu', 'Maharajgunj', 'Maharajgunj, Kathmandu', 27.7391, 85.3334, 4.4, 712, 500, 1200, ['Outdoor', 'Modern'], ['Dates', 'Friends', 'Food']],
  ['local-project-nepal', 'Local Project Nepal Cafe', 'Kathmandu', 'Kirtipur', 'Kirtipur Ring Road', 27.6765, 85.2789, 4.6, 121, 200, 500, ['Rustic', 'Quiet'], ['Studying', 'Coffee', 'Relaxing']],
  ['sano-cafe-koteshwor', 'Sano Cafe', 'Kathmandu', 'Koteshwor', 'Koteshwor, Kathmandu', 27.6782, 85.3492, 4.2, 98, 180, 450, ['Cozy', 'Minimal'], ['Studying', 'Friends', 'Food']],
  ['red-mud-pokhara', 'Red Mud Coffee', 'Pokhara', 'Lakeside', 'Lakeside Road, Pokhara', 28.2104, 83.9582, 4.6, 638, 300, 700, ['Rustic', 'Social'], ['Coffee', 'Working', 'Friends']],
  ['am-pm-organic-cafe', 'AM/PM Organic Cafe', 'Pokhara', 'Lakeside', 'Lakeside Road, Pokhara', 28.2082, 83.9580, 4.5, 804, 350, 850, ['Outdoor', 'Cozy'], ['Food', 'Relaxing', 'Friends']],
  ['french-creperie-pokhara', 'French Creperie Pokhara', 'Pokhara', 'Lakeside', 'Khahare, Lakeside', 28.2186, 83.9567, 4.7, 1060, 350, 800, ['Cozy', 'Artistic'], ['Food', 'Dates', 'Relaxing']],
  ['the-coffee-pokhara', 'The Coffee', 'Pokhara', 'Hallan Chowk', 'Hallan Chowk, Lakeside', 28.2143, 83.9584, 4.5, 275, 250, 650, ['Minimal', 'Quiet'], ['Working', 'Studying', 'Coffee']],
  ['little-windows-pokhara', 'Little Windows', 'Pokhara', 'Lakeside', 'Lakeside Road, Pokhara', 28.2115, 83.9575, 4.4, 912, 400, 900, ['Outdoor', 'Social'], ['Food', 'Friends', 'Dates']],
  ['med5-pokhara', 'MED5 Restaurant & Cafe', 'Pokhara', 'Lakeside Road', 'Lakeside Road, Pokhara', 28.2097, 83.9588, 4.6, 1180, 450, 950, ['Modern', 'Outdoor'], ['Food', 'Friends', 'Relaxing']],
  ['cafe-camellia-pokhara', 'Cafe Camellia', 'Pokhara', 'Damside', 'Damside Road, Pokhara', 28.1975, 83.9708, 4.5, 146, 250, 600, ['Quiet', 'Cozy'], ['Studying', 'Working', 'Coffee']],
  ['pumpernickel-bakery', 'Pumpernickel Bakery', 'Pokhara', 'Lakeside', 'Lakeside Road, Pokhara', 28.2131, 83.9580, 4.4, 764, 250, 650, ['Rustic', 'Social'], ['Food', 'Coffee', 'Friends']],
  ['sun-welcome-sedi', 'Sun Welcome Cafe', 'Pokhara', 'Sedi', 'Sedi Height, Pokhara', 28.2352, 83.9562, 4.7, 219, 300, 750, ['Outdoor', 'Rustic'], ['Photography', 'Relaxing', 'Dates']],
]

export const fallbackCafes = places.map((place, index) => {
  const [id, name, city, neighborhood, address, latitude, longitude, rating, reviewCount, minPrice, maxPrice, aesthetics, suitableFor] = place
  return {
    id, name, city, neighborhood, address, latitude, longitude, rating, reviewCount,
    minPrice, maxPrice, priceRange: `NPR ${minPrice}-${maxPrice}`,
    description: `${name} is a ${aesthetics.join(' and ').toLowerCase()} cafe in ${neighborhood}, suited to ${suitableFor.join(', ').toLowerCase()}. This locally authored profile is demonstration content for CafeMatch.`,
    images: [photos[index % photos.length], photos[(index + 2) % photos.length], photos[(index + 4) % photos.length]],
    openingHours: index % 4 === 0 ? '7:00 AM - 10:00 PM' : index % 3 === 0 ? '8:00 AM - 11:00 PM' : '8:00 AM - 9:00 PM',
    openHour: index % 4 === 0 ? 7 : 8,
    closeHour: index % 3 === 0 ? 23 : index % 4 === 0 ? 22 : 21,
    phone: `+977 98${String(10000000 + index * 13791).slice(0, 8)}`,
    website: '',
    facilities: ['Wi-Fi', ...(index % 3 !== 0 ? ['Power outlets'] : []), ...(aesthetics.includes('Outdoor') ? ['Outdoor seating'] : []), ...(index % 2 === 0 ? ['Parking'] : []), ...(index % 7 === 0 ? ['Pet friendly'] : []), ...(index % 4 === 0 ? ['Air conditioning'] : [])],
    aesthetics,
    suitableFor,
    tags: [...aesthetics, ...suitableFor].slice(0, 4),
    studyFriendly: suitableFor.includes('Studying') || suitableFor.includes('Working'),
    wifi: true,
    powerOutlets: index % 3 !== 0,
    outdoorSeating: aesthetics.includes('Outdoor'),
    distance: Number((0.7 + (index % 8) * 0.55).toFixed(1)),
    featured: rating >= 4.6,
  }
})

export const seededReviews = [
  { id: 'seed-1', cafeId: 'karma-coffee-jhamsikhel', userName: 'Aarav S.', rating: 5, text: 'A calm place for focused work, with thoughtful coffee and comfortable seating.', tags: ['Good Wi-Fi', 'Quiet'], date: '2026-07-12', status: 'approved', seeded: true },
  { id: 'seed-2', cafeId: 'red-mud-pokhara', userName: 'Maya T.', rating: 4, text: 'Reliable coffee stop near Lakeside with a lively but relaxed atmosphere.', tags: ['Great Coffee'], date: '2026-06-28', status: 'approved', seeded: true },
  { id: 'seed-3', cafeId: 'cafe-soma-jhamsikhel', userName: 'Nischal P.', rating: 5, text: 'Good breakfast, attentive service, and enough room to settle in with a book.', tags: ['Good Food', 'Comfortable'], date: '2026-07-02', status: 'approved', seeded: true },
]
