import scenicHighwayImg from '../assets/images/scenic-highway.jpg';
import localSightseeingImg from '../assets/images/local-sightseeing.jpg';
import tirupatiPilgrimageImg from '../assets/images/tirupati-pilgrimage.jpg';
import southIndiaTemplesImg from '../assets/images/south-india-temples.jpg';
import familyTourImg from '../assets/images/family-tour.jpg';
import tempoTravellerImg from '../assets/images/tempo-traveller.jpg';
import customTourImg from '../assets/images/custom-tour.jpg';
import executiveSedanImg from '../assets/images/executive-sedan.jpg';
import premiumSuvImg from '../assets/images/premium-suv.jpg';
import tirumalaTempleImg from '../assets/images/tirumala-temple.jpg';

export const servicesData = [
  {
    slug: 'outstation-car-rentals',
    title: 'Outstation Taxi from Tirupati',
    shortDescription: 'Comfortable round-trip and one-way outstation cabs from Tirupati to major South Indian cities.',
    image: scenicHighwayImg,
    category: 'Car Rentals',
    overview:
      'Travel across Andhra Pradesh, Tamil Nadu and Karnataka with ease. Our outstation car rentals are ideal for weekend getaways, family vacations and multi-city pilgrimages.',
    benefits: [
      'Well-maintained vehicles suited for highway travel',
      'Experienced outstation drivers',
      'Flexible multi-day itineraries',
      'Clear per-kilometre and driver allowance structure',
    ],
    suitableFor: ['Weekend getaways', 'Multi-city pilgrimages', 'Family vacations', 'Interstate travel'],
  },
  {
    slug: 'tirupati-local-sightseeing',
    title: 'Tirupati Local Sightseeing',
    shortDescription: 'Curated local sightseeing covering Padmavathi Temple, Govindaraja Swamy Temple, Kapila Theertham and more.',
    image: localSightseeingImg,
    category: 'Sightseeing',
    overview:
      'Discover the spiritual and cultural landmarks of Tirupati in a single well-planned day. Our local sightseeing service covers all major shrines and heritage spots comfortably.',
    benefits: [
      'Covers Sri Padmavathi Ammavari Temple, Kapila Theertham & ISKCON',
      'Flexible pace with comfortable waiting times',
      'Ideal for families with elders and children',
      'Knowledgeable local drivers',
    ],
    suitableFor: ['Pilgrim families', 'One-day visitors', 'Senior citizens', 'Cultural explorers'],
  },
  {
    slug: 'tirumala-pilgrimage-travel',
    title: 'Tirumala Balaji Darshan Packages',
    shortDescription: 'Dedicated ghat-road transfers and pilgrimage travel support between Tirupati and Tirumala.',
    image: tirupatiPilgrimageImg,
    category: 'Pilgrimage',
    overview:
      'Experience a peaceful ascent up the Tirumala hills. We provide reliable pickup and drop services from Tirupati Railway Station, Bus Stand, or Airport to Tirumala.',
    benefits: [
      'Experienced drivers skilled in Tirumala ghat-road driving',
      'Comfortable AC vehicles for families and groups',
      'Flexible waiting or return pickup options',
      'Assistance with local temple circuit planning',
    ],
    suitableFor: ['Tirumala pilgrims', 'Senior citizens', 'Group yatras', 'Family darshan trips'],
  },
  {
    slug: 'south-india-temple-tours',
    title: 'South India Temple Tours',
    shortDescription: 'Multi-day spiritual circuits covering Kanchipuram, Vellore, Tiruvannamalai, Madurai and Rameswaram.',
    image: southIndiaTemplesImg,
    category: 'Pilgrimage',
    overview:
      'Embark on sacred journeys across South India’s most revered temple towns. Customise your circuit with comfortable vehicles and experienced drivers.',
    benefits: [
      'Customisable multi-day temple itineraries',
      'Covers Tamil Nadu, Andhra Pradesh and Karnataka shrines',
      'Spacious SUVs and Tempo Travellers for groups',
      'Transparent multi-day quotation',
    ],
    suitableFor: ['Spiritual tour groups', 'Extended family yatras', 'Heritage & temple enthusiasts'],
  },
  {
    slug: 'family-tour-packages',
    title: 'Family Tour Packages',
    shortDescription: 'Tailored holiday packages to Ooty, Kodaikanal, Mysore, Pondicherry and Bangalore.',
    image: familyTourImg,
    category: 'Tours',
    overview:
      'Create lasting memories with our family-friendly tour packages. From misty hill stations to coastal towns, we ensure a relaxed and enjoyable pace for all ages.',
    benefits: [
      'Child- and elder-friendly travel pacing',
      'Spacious luggage capacity',
      'Curated sightseeing stops',
      'Flexible departure dates from Tirupati',
    ],
    suitableFor: ['Family vacations', 'Weekend holidays', 'School break trips'],
  },
  {
    slug: 'tempo-traveller-rentals',
    title: 'Tempo Traveller Rentals',
    shortDescription: 'Spacious 12 to 17-seater AC Tempo Travellers for group pilgrimages, weddings and family tours.',
    image: tempoTravellerImg,
    category: 'Car Rentals',
    overview:
      'Travel together comfortably in our well-maintained Force Tempo Travellers featuring pushback seats, high roof, and dedicated luggage carriers.',
    benefits: [
      '12–17 seater AC pushback seating configurations',
      'Experienced group-tour drivers',
      'Ample luggage space for multi-day yatras',
      'Ideal for Tirupati, Tirumala & South India circuits',
    ],
    suitableFor: ['Pilgrim groups', 'Extended family tours', 'Corporate outings', 'Wedding travel'],
  },
  {
    slug: 'customised-tour-packages',
    title: 'Customised Tour Packages',
    shortDescription: 'Bespoke itineraries crafted around your preferred destinations, dates and group size.',
    image: customTourImg,
    category: 'Tours',
    overview:
      'Have a specific route or temple list in mind? Share your travel dates, passenger count and destinations, and we will prepare a personalised travel plan.',
    benefits: [
      '100% tailored route and schedule',
      'Choice of hatchback, sedan, SUV or Tempo Traveller',
      'Dedicated quotation based on your exact plan',
    ],
    suitableFor: ['Custom group tours', 'Special occasions', 'Multi-state circuits'],
  },
  {
    slug: 'local-car-rentals',
    title: 'Local Car Rentals',
    shortDescription: 'Convenient hourly and full-day car rentals for city errands, shopping and local visits in Tirupati.',
    image: executiveSedanImg,
    category: 'Car Rentals',
    overview:
      'Explore Tirupati at your own pace with our flexible local car rental packages. Ideal for temple visits, business meetings, family functions and city errands.',
    benefits: [
      'Flexible 4-hour / 40 km and 8-hour / 80 km packages',
      'Clean, air-conditioned sedans, SUVs and hatchbacks',
      'Courteous local drivers familiar with Tirupati roads',
      'Transparent hourly and extra-kilometre rates',
    ],
    suitableFor: ['City errands & shopping', 'Family visits', 'Business meetings', 'Local temple darshan'],
  },
  {
    slug: 'airport-pickup-drop',
    title: 'Airport Pickup & Drop',
    shortDescription: 'Punctual transfers to and from Tirupati Airport (Renigunta) and Chennai International Airport.',
    image: premiumSuvImg,
    category: 'Transfers',
    overview:
      'Start and end your journey stress-free with timely airport pickups and drops. We monitor flight schedules to ensure smooth coordination at Tirupati and Chennai airports.',
    benefits: [
      'Timely pickups at Tirupati (TIR) and Chennai (MAA) airports',
      'Ample luggage space for families and groups',
      'Direct drop to hotels, Tirupati city or Tirumala',
      'Dedicated driver contact shared prior to arrival',
    ],
    suitableFor: ['Domestic & international arrivals', 'Hotel transfers', 'Corporate guests', 'Family arrivals'],
  },
  {
    slug: 'railway-station-transfers',
    title: 'Railway Station Transfers',
    shortDescription: 'Prompt pickup and drop services at Tirupati and Renigunta Railway Stations.',
    image: tirumalaTempleImg,
    category: 'Transfers',
    overview:
      'Avoid the hassle of waiting at the station. Our driver will coordinate your arrival at Tirupati or Renigunta Junction for a smooth transfer to your hotel or destination.',
    benefits: [
      'Direct pickup from Tirupati & Renigunta stations',
      'On-time coordination for early morning or late-night trains',
      'Vehicles sized for your family and luggage',
    ],
    suitableFor: ['Train arrivals & departures', 'Pilgrim groups', 'Solo & family travellers'],
  },
];
