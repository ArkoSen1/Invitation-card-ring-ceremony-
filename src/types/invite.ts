export interface CeremonyFunction {
  id: string;
  titleBengali: string;
  titleEnglish: string;
  dayAndDate: string;
  time: string;
  venue: string;
  dressCode: string;
  swatchColor: string;
  themeBg: string;
  iconType: 'ashirwad' | 'rings' | 'dinner' | 'music';
}

export interface StoryPhoto {
  id: string;
  url: string;
  captionBengali: string;
  captionEnglish: string;
}

export interface GuestWish {
  id: string;
  name: string;
  attending: 'yes' | 'maybe';
  guestsCount: number;
  message: string;
  createdAt: string;
}

export interface InviteData {
  // Book Cover
  bookTitleBengali: string;
  bookTitleEnglish: string;
  bookSubtitle: string;

  // Couple & Family
  groomName: string;
  groomBengaliName: string;
  groomFather: string;
  groomMother: string;
  brideName: string;
  brideBengaliName: string;
  brideFather: string;
  brideMother: string;
  inviteHeadingBengali: string;
  inviteHeadingEnglish: string;
  inviteLineBengali: string;
  inviteLineEnglish: string;
  closingFamilyLine: string;

  // Main Ring Ceremony Date & Time
  eventDayOfWeek: string;
  eventDayNumber: string;
  eventMonthYear: string;
  eventFullDateISO: string; // e.g. "2026-12-06T11:00:00"
  muhuratTimeLine: string;

  // Venue & Map
  venueName: string;
  venueHall: string;
  venueAddress: string;
  busStopLandmark: string;
  contactNumbers: string[];
  googleMapsUrl: string;

  // Grand Highlight Card (Step 6)
  highlightTitleBengali: string;
  highlightTitleEnglish: string;
  highlightSubtitle: string;
  highlightDressCode: string;

  // Functions Carousel (Step 4)
  functions: CeremonyFunction[];

  // Photos (Step 2 background & Step 5 Our Story)
  heroPhotoUrl: string;
  photos: StoryPhoto[];

  // Music
  customMp3DataUrl: string;
  customMp3Name: string;
  youtubeSongUrl: string;
  youtubeSongTitle: string;
}

export const DEFAULT_INVITE_DATA: InviteData = {
  bookTitleBengali: 'শুভ আশীর্বাদ ও আংটি বদল',
  bookTitleEnglish: 'ASHIRBAD & RING CEREMONY',
  bookSubtitle: 'CHANDRAJIT & SMRITHI · 6TH DECEMBER 2026',

  groomName: 'Chandrajit',
  groomBengaliName: 'চন্দ্রজিৎ',
  groomFather: 'Our Beloved Parents',
  groomMother: 'Family Elders',

  brideName: 'Smrithi',
  brideBengaliName: 'স্মৃতি',
  brideFather: 'Our Beloved Parents',
  brideMother: 'Family Elders',

  inviteHeadingBengali: 'শুভ আশীর্বাদ ও আংটি বদল',
  inviteHeadingEnglish: 'WE INVITE YOU ON OUR ASHIRBAD & RING CEREMONY',
  inviteLineBengali: 'আমাদের নতুন পথচলায় আপনার উপস্থিতি ও আশীর্বাদ একান্ত কাম্য',
  inviteLineEnglish: 'We cordially invite you to grace our Ashirbad & Ring Ceremony with your blessings',
  closingFamilyLine: 'With love & pranam, Chandrajit, Smrithi & Both Families',

  eventDayOfWeek: 'SUNDAY · রবিবার',
  eventDayNumber: '06',
  eventMonthYear: 'December 2026',
  eventFullDateISO: '2026-12-06T11:00:00',
  muhuratTimeLine: '11:00 AM Onwards · সকাল ১১টা থেকে',

  venueName: 'BA Block Community Hall - Utsarga',
  venueHall: 'Saltlake Sector 1',
  venueAddress:
    'Bus Stop: Saltlake Gate (Also Known As Hariyana Vidya Mandir School Bus Stop), Near Hariyana Vidya Mandir School, Salt Lake Sector 1, Kolkata',
  busStopLandmark:
    'Bus Stop: Saltlake Gate (Hariyana Vidya Mandir School Bus Stop) · Near Hariyana Vidya Mandir School',
  contactNumbers: [
    '9830594542',
    '8582876100',
    '6291646948',
    '8444898616',
    '7003522993',
  ],
  googleMapsUrl: 'https://share.google/u0r54ZbI8NwZg9JE2',

  highlightTitleBengali: 'শুভ আশীর্বাদ ও আংটি বদল',
  highlightTitleEnglish: 'Ashirbad & Ring Ceremony',
  highlightSubtitle: 'Sunday, 6th December 2026 · 11:00 AM Onwards · Blessings, Ring Exchange & Feast',
  highlightDressCode: '',

  functions: [
    {
      id: 'fn-ashirwad',
      titleBengali: 'শুভ আশীর্বাদ পর্ব',
      titleEnglish: 'Auspicious Ashirbad',
      dayAndDate: 'SUN · 6 DEC 2026 · 11:00 AM',
      time: '11:00 AM Onwards',
      venue: 'BA Block Community Hall - Utsarga, Saltlake Sector 1',
      dressCode: '',
      swatchColor: '#d4af37',
      themeBg: 'linear-gradient(160deg, #fff5e4 0%, #f5deb3 100%)',
      iconType: 'ashirwad',
    },
    {
      id: 'fn-rings',
      titleBengali: 'শুভ আংটি বদল',
      titleEnglish: 'The Ring Ceremony',
      dayAndDate: 'SUN · 6 DEC 2026 · 12:15 PM',
      time: '12:15 PM Onwards',
      venue: 'BA Block Community Hall - Utsarga, Saltlake Sector 1',
      dressCode: '',
      swatchColor: '#6e1f2f',
      themeBg: 'linear-gradient(160deg, #7c2234 0%, #46101b 100%)',
      iconType: 'rings',
    },
    {
      id: 'fn-dinner',
      titleBengali: 'মধ্যাহ্নভোজ ও আনন্দ অনুষ্ঠান',
      titleEnglish: 'Celebration & Grand Feast',
      dayAndDate: 'SUN · 6 DEC 2026',
      time: '',
      venue: 'BA Block Community Hall - Utsarga, Saltlake Sector 1',
      dressCode: '',
      swatchColor: '#9b4d6a',
      themeBg: 'linear-gradient(160deg, #f9ebf0 0%, #edd0dc 100%)',
      iconType: 'dinner',
    },
  ],

  heroPhotoUrl: '/assets/aistudio/IMG_20261130_184114_a226fa1f.jpg',
  photos: [
    {
      id: 'ph-1',
      url: '/assets/aistudio/IMG_20261130_184114_a226fa1f.jpg',
      captionBengali: 'মায়ের আশীর্বাদ নিয়ে আমাদের নতুন পথচলার শুরু',
      captionEnglish: 'Blessed beginnings together — Chandrajit & Smrithi.',
    },
    {
      id: 'ph-2',
      url: '/assets/aistudio/IMG_20261130_184105_4e93bd8a.jpg',
      captionBengali: 'লাল-সাদার সাজে আমাদের প্রিয় একটি মুহূর্ত',
      captionEnglish: 'Wrapped in traditional warmth, smiles, and togetherness.',
    },
    {
      id: 'ph-3',
      url: '/assets/aistudio/IMG_20261130_184041_31512ca3.jpg',
      captionBengali: 'তোমার দিকে তাকিয়েই কেটে যাক সারাজীবন',
      captionEnglish: 'Every carnival light shines brighter when we are together.',
    },
    {
      id: 'ph-4',
      url: '/assets/aistudio/IMG_20261130_184053_6fa62742.jpg',
      captionBengali: 'হাতে হাত রেখে সারাজীবন পাশে থাকার অঙ্গীকার',
      captionEnglish: 'From coffee dates to forever — counting down to 6th December!',
    },
  ],

  customMp3DataUrl:
    '/assets/aistudio/Tomake_Chai_________________Gangster___Arijit_Singh___Arindom___Yash___Mimi___Birsa_Dasgupta___SVF__1f18irP--O8__67096321.mp3',
  customMp3Name: 'Tomake Chai (তোমাকে চাই) · Arijit Singh',
  youtubeSongUrl: 'https://www.youtube.com/watch?v=1f18irP--O8',
  youtubeSongTitle: 'তোমাকে চাই · Tomake Chai',
};
