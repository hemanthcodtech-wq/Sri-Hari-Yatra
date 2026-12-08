import g1 from '../assets/Gallery/image.png';
import g2 from '../assets/Gallery/image copy.png';
import g3 from '../assets/Gallery/image copy 2.png';
import g4 from '../assets/Gallery/image copy 3.png';
import g5 from '../assets/Gallery/image copy 4.png';
import g6 from '../assets/Gallery/image copy 5.png';
import g7 from '../assets/Gallery/image copy 6.png';
import g8 from '../assets/Gallery/image copy 7.png';
import g9 from '../assets/Gallery/image copy 8.png';
import g10 from '../assets/Gallery/image copy 9.png';
import g11 from '../assets/Gallery/image copy 10.png';
import g12 from '../assets/Gallery/image copy 11.png';
import g13 from '../assets/Gallery/image copy 12.png';
import g14 from '../assets/Gallery/image copy 13.png';
import g15 from '../assets/Gallery/image copy 14.png';
import g16 from '../assets/Gallery/image copy 15.png';
import g17 from '../assets/Gallery/image copy 16.png';
import g18 from '../assets/Gallery/image copy 17.png';
import g19 from '../assets/Gallery/image copy 18.png';
import g20 from '../assets/Gallery/image copy 19.png';
import g21 from '../assets/Gallery/image copy 20.png';
import g22 from '../assets/Gallery/gallery2/image.png';
import g23 from '../assets/Gallery/gallery2/image copy.png';
import g24 from '../assets/Gallery/gallery2/image copy 2.png';
import g25 from '../assets/Gallery/gallery2/image copy 3.png';
import g26 from '../assets/Gallery/gallery2/image copy 4.png';
import g27 from '../assets/Gallery/gallery2/image copy 5.png';
import g28 from '../assets/Gallery/gallery2/image copy 6.png';
import g29 from '../assets/Gallery/gallery2/image copy 7.png';
import g30 from '../assets/Gallery/gallery2/image copy 8.png';
import g31 from '../assets/Gallery/gallery2/image copy 9.png';

const galleryImages = [
  g1, g2, g3, g4, g5, g6, g7, g8, g9, g10,
  g11, g12, g13, g14, g15, g16, g17, g18, g19, g20,
  g21, g22, g23, g24, g25, g26, g27, g28, g29, g30, g31,
].map((img, i) => ({
  id: 100 + i,
  category: 'Scenic Journeys',
  title: `Gallery Image ${i + 1}`,
  image: img,
}));

const fleetImages = [
  // { id: 1, category: 'Our Vehicles', title: 'Bus 27 Seater', image: '/images/fleet/bus27.webp' },
  // { id: 2, category: 'Our Vehicles', title: 'Bus 40 Seater', image: '/images/fleet/bus40.webp' },
  // { id: 3, category: 'Our Vehicles', title: 'Bus 45 Seater', image: '/images/fleet/bus45.webp' },
  // { id: 4, category: 'Our Vehicles', title: 'Tempo 12 Seater', image: '/images/fleet/tempo12.webp' },
  // { id: 5, category: 'Our Vehicles', title: 'Tempo 17 Seater', image: '/images/fleet/tempo17.webp' },
  // { id: 6, category: 'Our Vehicles', title: 'Tempo 20 Seater', image: '/images/fleet/tempo20.webp' },
];

export const galleryData = [...fleetImages, ...galleryImages];
