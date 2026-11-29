import type { PortfolioCategory, PortfolioItem } from '@/types';

/**
 * DEMO PORTFOLIO — royalty-free sample photography from Unsplash (unsplash.com/license).
 * Replace `image` with the client's own photographs (Unsplash id or full URL / local path).
 */
export const portfolioCategories: { id: 'all' | PortfolioCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'weddings', label: 'Weddings' },
  { id: 'pre-weddings', label: 'Pre-Weddings' },
  { id: 'engagements', label: 'Engagements' },
  { id: 'portraits', label: 'Portraits' },
  { id: 'events', label: 'Events' },
  { id: 'lifestyle', label: 'Lifestyle' },
];

export const portfolio: PortfolioItem[] = [
  { id: 'p1', title: 'The Golden Mandap', caption: 'A candle-lit ceremony beneath crystal chandeliers.', category: 'weddings', image: '1587271407850-8d438ca9fdf2', layout: 'wide', location: 'Chandigarh' },
  { id: 'p2', title: 'Hills at Dusk', caption: 'A quiet moment above the valley before sunset.', category: 'pre-weddings', image: '1604017011826-d3b4c23f8914', layout: 'tall', location: 'Kasauli' },
  { id: 'p3', title: 'Henna & Heirlooms', caption: 'Mehndi details, bangles and promises.', category: 'weddings', image: '1597157639073-69284dc0fdaf', layout: 'square', location: 'Mohali' },
  { id: 'p4', title: 'Portrait in Monochrome', caption: 'Natural light, honest expression.', category: 'portraits', image: '1623091410901-00e2d268901f', layout: 'tall' },
  { id: 'p5', title: 'Ring of Roses', caption: 'Engagement rings resting on a bed of blooms.', category: 'engagements', image: '1515934751635-c81c6bc9a2d8', layout: 'square' },
  { id: 'p6', title: 'Veiled in Wheat', caption: 'Golden-hour embrace in the fields.', category: 'pre-weddings', image: '1546032996-6dfacbacbf3f', layout: 'tall', location: 'Punjab' },
  { id: 'p7', title: 'Petals in the Air', caption: 'The recessional — pure joy, captured.', category: 'weddings', image: '1583939003579-730e3918a45a', layout: 'tall' },
  { id: 'p8', title: 'A Toast to Forever', caption: 'Reception laughter and clinking glasses.', category: 'events', image: '1527529482837-4698179dc6ce', layout: 'wide' },
  { id: 'p9', title: 'The Gaze', caption: 'An editorial portrait session.', category: 'portraits', image: '1488426862026-3ee34a7d66df', layout: 'square' },
  { id: 'p10', title: 'Black Sand Vows', caption: 'A dramatic coastline pre-wedding story.', category: 'pre-weddings', image: '1544078751-58fee2d8a03b', layout: 'wide' },
  { id: 'p11', title: 'Hand in Hand', caption: 'Engagement walk through the evening light.', category: 'engagements', image: '1520854221256-17451cc331bf', layout: 'square' },
  { id: 'p12', title: 'Colours of Holi', caption: 'Festival energy in every frame.', category: 'lifestyle', image: '1496024840928-4c417adf211d', layout: 'tall' },
  { id: 'p13', title: 'Through the Veil', caption: 'A timeless black & white first kiss.', category: 'weddings', image: '1460978812857-470ed1c77af0', layout: 'wide' },
  { id: 'p14', title: 'Sparklers & Secrets', caption: 'An after-dark engagement celebration.', category: 'engagements', image: '1467810563316-b5476525c0f9', layout: 'tall' },
  { id: 'p15', title: 'Studio Light', caption: 'Moody headshot for a creative professional.', category: 'portraits', image: '1524504388940-b1c1722653e1', layout: 'tall' },
  { id: 'p16', title: 'Table for Two Hundred', caption: 'Décor details from a garden reception.', category: 'events', image: '1519225421980-715cb0215aed', layout: 'square' },
  { id: 'p17', title: 'Urban Denim', caption: 'Lifestyle session in the city.', category: 'lifestyle', image: '1517841905240-472988babdf9', layout: 'square' },
  { id: 'p18', title: 'Forever Starts Here', caption: 'Bride and groom with a blush bouquet.', category: 'engagements', image: '1550005809-91ad75fb315f', layout: 'tall' },
  { id: 'p19', title: 'Celebrate Out Loud', caption: 'A milestone birthday with confetti skies.', category: 'events', image: '1492684223066-81342ee5ff30', layout: 'square' },
  { id: 'p20', title: 'Lakeside Promise', caption: 'Autumn tones and a quiet smile.', category: 'weddings', image: '1591604466107-ec97de577aff', layout: 'tall' },
  { id: 'p21', title: 'Wanderers', caption: 'Two hearts, one long road ahead.', category: 'pre-weddings', image: '1532712938310-34cb3982ef74', layout: 'wide' },
  { id: 'p22', title: 'Joyful', caption: 'Colour-blocked lifestyle portraits.', category: 'lifestyle', image: '1502685104226-ee32379fefbe', layout: 'tall' },
  { id: 'p23', title: 'Keynote Evening', caption: 'Corporate summit coverage.', category: 'events', image: '1540575467063-178a50c2df87', layout: 'wide' },
  { id: 'p24', title: 'Quiet Confidence', caption: 'A portrait in soft daylight.', category: 'portraits', image: '1438761681033-6461ffad8d80', layout: 'square' },
  { id: 'p25', title: 'Something Blue', caption: 'Bridesmaids, veils and sea breeze.', category: 'weddings', image: '1537633552985-df8429e8048b', layout: 'tall' },
  { id: 'p26', title: 'Sunlit Together', caption: 'A candid laugh between takes.', category: 'pre-weddings', image: '1621621667797-e06afc217fb0', layout: 'square' },
  { id: 'p27', title: 'Yellow Hour', caption: 'Bold styling for a fashion lifestyle shoot.', category: 'lifestyle', image: '1515886657613-9f3515b0c78f', layout: 'tall' },
  { id: 'p28', title: 'Gold Bands', caption: 'Details that tell the story.', category: 'engagements', image: '1606800052052-a08af7148866', layout: 'wide' },
];
