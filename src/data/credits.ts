/**
 * Credits for the illustrative photography used on the site.
 * Each photo is openly licensed from Wikimedia Commons and has been resized
 * and recompressed for the web (a derivative). Brand logos are credited via
 * `Brand.logoSource` in src/data/brands.ts.
 */
export interface PhotoCredit {
  /** File in src/assets/images. */
  file: string;
  /** Where the photo is used. */
  usedOn: string;
  title: string;
  author: string;
  license: string;
  licenseUrl?: string;
  sourceUrl: string;
}

export const photoCredits: PhotoCredit[] = [
  {
    file: 'hero-construction.jpg',
    usedOn: 'Homepage hero',
    title: 'Belaz haul truck and a Hitachi mining excavator',
    author: 'Sandrerro (original uploader at ru.wikipedia)',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Belaz_haul_truck_and_a_Hitachi_mining_excavator.jpg',
  },
  {
    file: 'excavator-loading.jpg',
    usedOn: 'About page',
    title: 'Excavator loading a dump truck, Eastbourne, East Sussex',
    author: 'Andrew Diack',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Excavator_loading_a_dump_truck,_Eastbourne,_East_Sussex_-_geograph.org.uk_-_7936790.jpg',
  },
  {
    file: 'parts-flatlay.jpg',
    usedOn: 'Homepage — components section',
    title: 'Nüral piston H268X — detail of piston rings',
    author: 'Raimond Spekking',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:N%C3%BCral_piston_H268X_-3987.jpg',
  },
  {
    file: 'engine-kit-6cyl.jpg',
    usedOn: 'About page',
    title: 'Nüral piston H268X — side view with piston rings',
    author: 'Raimond Spekking',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:N%C3%BCral_piston_H268X_-3985.jpg',
  },
];
