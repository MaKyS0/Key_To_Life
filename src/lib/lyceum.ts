// Facts about the lyceum, each from a public source (checked December 2026).
// Nothing here is guessed: what the sources do not say is not on the site.
// See docs/superpowers/specs/2026-12-11-lyceum-pages-design.md.

/** Address from the footer of kostanaybilim.edupage.org; the same address and phone are listed on bil.edu.kz. */
export const LYCEUM = {
  nameKk: 'Дарынды балаларға арналған «Білім-инновация» лицей-интернаты',
  /** How bil.edu.kz lists it among the network's lyceums. */
  listedAs: 'Костанай БИЛ для мальчиков',
  city: 'Костанай',
  address: 'Кобыланды батыра, 31',
  phone: '+7 (7142) 55-04-11',
  phoneHref: 'tel:+77142550411',
};

/** From bil.edu.kz. */
export const NETWORK = {
  lyceums: 32,
  languages: 'казахском, русском, английском и турецком',
  languageNames: ['казахский', 'русский', 'английский', 'турецкий'],
  examStageOne: 'математика-логика и грамотность чтения',
  graduates: { year: '2024–2025', grants: 1221, nazarbayev: 179 },
};

export const LINKS = {
  edupage: 'https://kostanaybilim.edupage.org/',
  bil: 'https://bil.edu.kz/',
  exam: 'https://www.bilemtihan.kz/',
  map: `https://2gis.kz/kostanay/search/${encodeURIComponent('Кобыланды батыра 31')}`,
};
