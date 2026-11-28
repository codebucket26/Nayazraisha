export interface WeddingVenue {
  id: 'nikah' | 'reception';
  badge: string;
  title: string;
  time: string;
  subNote: string;
  venueName: string;
  addressLine: string;
  plusCode: string;
  googleMapsUrl: string;
  embedQuery: string;
}

export const weddingData = {
  bismillah: {
    arabic: 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
    translation: 'In the name of Almighty, The most Beneficent and Most Merciful',
  },
  hosts: {
    names: 'Mrs. & Mr. Anwar',
    address: 'Neha Manzil, Badragiri, Brahmavara',
    invitationLine:
      'Solicit your gracious presence with family on the auspicious occasion of the wedding ceremony of our beloved son',
  },
  couple: {
    groom: 'Mohammed Nayaz',
    groomShort: 'Nayaz',
    groomLineage: 'Grand S/o. Marhoom Meera Saheb, Sagar',
    bride: 'Zainaba Raisha',
    brideShort: 'Raisha',
    brideLineage: 'D/o. Ismail K.A Kannangar, Baithu Thwaiba Kannangar Bypass',
    monogram: 'N & R',
    celebrationLead: 'This celebration of Love is to be held',
  },
  date: {
    dayOfWeek: 'Sunday',
    dayNumber: '13',
    dayOrdinal: '13th',
    month: 'December',
    year: '2026',
    formatted: 'Sunday, the 13th December 2026',
    hijri: 'Chand 04 Rajab, Hijri - 1448',
    targetIso: '2026-12-13T11:00:00+05:30',
    endIso: '2026-12-13T18:00:00+05:30',
    calendarStartUtc: '20261213T053000Z',
    calendarEndUtc: '20261213T103000Z',
  },
  venues: [
    {
      id: 'nikah',
      badge: '01 • Ceremony',
      title: 'Nikah',
      time: '11:00 AM',
      subNote: 'Sunday, 13th December 2026',
      venueName: 'Masjid Al Ansar',
      addressLine: 'Al Ihsan Campus, DKSC Muloor (Sunnni Center), Karnataka 574117',
      plusCode: '6Q22+8X4',
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=6Q22%2B8X4+Al+Ihsan+Campus+DKSC+Muloor+Karnataka+574117',
      embedQuery: '6Q22+8X4, Al Ihsan Campus, Muloor, Karnataka 574117',
    },
    {
      id: 'reception',
      badge: '02 • Celebration',
      title: 'Reception',
      time: 'After Nikah',
      subNote: 'On the same day • Sunday, 13th December 2026',
      venueName: 'Inaasan Auditorium',
      addressLine: 'Koppalangadi, Kapu, Karnataka 574106',
      plusCode: '6Q73+P84',
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=6Q73%2BP84+Inaasan+Auditorium+Kapu+Karnataka+574106',
      embedQuery: '6Q73+P84, Inaasan Auditorium, Koppalangadi, Kaup, Karnataka 574106',
    },
  ] as WeddingVenue[],
  quranicBlessing: {
    arabic: 'وَخَلَقْنَاكُمْ أَزْوَاجًا',
    shortTranslation: 'And We created you in pairs',
    shortSource: 'Surah An-Naba • 78:8',
    verse:
      'And among His Signs is this, that He created for you mates from among yourselves, that you may dwell in tranquility with them, and He has put love and mercy between your hearts.',
    source: 'Surah Ar-Rum • 30:21',
  },
  closing: {
    greeting: 'Jazak Allahu Khairan',
    note: 'Your presence and heartfelt duas are the greatest blessings as we begin this new chapter together.',
  },
};
