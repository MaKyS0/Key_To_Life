import type { StaticImageData } from 'next/image';
import building from '@/assets/photos/building.jpg';
import entrance from '@/assets/photos/entrance.jpg';
import hall from '@/assets/photos/hall.jpg';
import plaques from '@/assets/photos/plaques.jpg';
import sign from '@/assets/photos/sign.jpg';

export type Photo = { src: StaticImageData; alt: string; caption: string };

// Only photos of this building, checked one by one; no portraits, no people in close-up, no other schools.
export const PHOTOS = {
  entrance: {
    src: entrance,
    alt: 'Крыльцо лицея: над входом вывески «Білім-инновация лицейі» и «Bilim-Innovation High School», выше синий баннер с орнаментом и надписью «Сапалы білім, саналы тәрбие»',
    caption: 'Вход в лицей, Кобыланды батыра, 31',
  },
  building: {
    src: building,
    alt: 'Кирпичное здание лицея с синим баннером на фасаде, перед ним ели и широкое крыльцо',
    caption: 'Так лицей выглядит с улицы',
  },
  sign: {
    src: sign,
    alt: 'Светящиеся жёлтые буквы «Білім-инновация лицейі» на фасаде вечером',
    caption: 'Вывеска вечером',
  },
  plaques: {
    src: plaques,
    alt: 'Две синие таблички у входа с полным названием лицея на казахском и русском языках',
    caption: 'Таблички у входа',
  },
  hall: {
    src: hall,
    alt: 'Светлый холл лицея с белыми колоннами и плиточным полом',
    caption: 'Холл',
  },
} satisfies Record<string, Photo>;

/** The photos come from the lyceum's gallery on Yandex Maps, uploaded by visitors. */
export const PHOTO_CREDIT = {
  text: 'Фото: пользователи Яндекс Карт',
  href: 'https://yandex.kz/maps/org/119284693707/gallery/',
};
