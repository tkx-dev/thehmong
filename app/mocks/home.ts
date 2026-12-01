// DUMMY DATA: placeholder content standing in for the API response.
// Replace with real, sourced content from the API; never ship this as fact.
import type { HomeData, ImageAsset } from '~/types/content'

const SOURCE = 'Placeholder source — replace with verified data'

// Image data mirrors public/images/home/manifest.json (the provenance record).
const heroImage: ImageAsset = {
  src: "/images/home/hero-sapa-terraces.jpg",
  alt: "Sunbeams break through clouds over terraced rice fields on the green hillsides near Trung Chải, Sa Pa, in northern Vietnam",
  width: 2400,
  height: 1600,
  credit: "Phi Phi Hoang / Wikimedia Commons",
  license: "CC BY 2.0",
  licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Ray_over_terrace_rice_field_in_Sapa_-_Trung_Chải..jpg"
}

const introImage: ImageAsset = {
  src: "/images/home/intro-hmong-embroidery.jpg",
  alt: "Close-up of an old embroidered textile with dense orange and yellow cross-stitch and lilac-grey star motifs, edged with red stripes and indigo bands printed with a batik triangle pattern, described by the photographer as Hmong work from Vietnam",
  width: 1400,
  height: 927,
  credit: "Lamiot / Wikimedia Commons",
  license: "CC BY-SA 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:TissusVietnam_0335.JPG"
}

const bandImage: ImageAsset = {
  src: "/images/home/band-ha-giang.jpg",
  alt: "Terraced hillsides and layered mountain ridges stretching into the haze in Hà Giang province, northern Vietnam",
  width: 2000,
  height: 1335,
  credit: "Benjamin Smith / Wikimedia Commons",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Hà_Giang_province_landscape.jpg"
}

const domainHistoryImage: ImageAsset = {
  src: "/images/home/domain-history-plain-of-jars.jpg",
  alt: "Large ancient stone jars on a dry grassy plain at Site 1 of the Plain of Jars in Laos",
  width: 1600,
  height: 1059,
  credit: "Jakub Hałun / Wikimedia Commons",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:20171115_Plain_of_Jars_Laos_2506_DxO.jpg"
}

const domainTimelineImage: ImageAsset = {
  src: "/images/home/domain-timeline-ma-pi-leng-pass.jpg",
  alt: "Misty mountain ridges above a road cut into the steep slopes at Mã Pí Lèng Pass, Hà Giang province, Vietnam, photographed on colour film",
  width: 2400,
  height: 1611,
  credit: "Khánh Hmoong / Wikimedia Commons",
  license: "CC BY 2.0",
  licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Mountain_road_at_Mã_Pí_Lèng_Pass,_Hà_Giang_Province,_Vietnam.jpg"
}

const domainCultureImage: ImageAsset = {
  src: "/images/home/domain-culture-bac-ha-market.jpg",
  alt: "Women in brightly coloured, patterned traditional dress, several holding umbrellas, gathered on market day in Bắc Hà, northern Vietnam",
  width: 2000,
  height: 1324,
  credit: "Peter Olshevsky / Wikimedia Commons",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Bac_Ha_market_day,_Vietnam.jpg"
}

const domainClansImage: ImageAsset = {
  src: "/images/home/domain-clans-oudomxay-village.jpg",
  alt: "Wooden houses with metal roofs, one raised on posts, beside a dirt path in a Hmong village in Oudomxay Province, Laos",
  width: 2000,
  height: 1333,
  credit: "Gerd Eichmann / Wikimedia Commons",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Oudomxay-Xong_Ya-16-gje.jpg"
}

const domainPlacesImage: ImageAsset = {
  src: "/images/home/domain-places-giang-chu-phin.jpg",
  alt: "Steep green mountain valley with a forested hollow and winding paths near Giàng Chu Phìn in Mèo Vạc district, Hà Giang province, Vietnam",
  width: 2000,
  height: 1335,
  credit: "Benjamin Smith / Wikimedia Commons",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Giàng_Chu_Phìn_-_01.jpg"
}

const culture0Image: ImageAsset = {
  src: "/images/home/culture-0-pleated-skirt.jpg",
  alt: "Close-up of a finely pleated Hmong skirt with white and indigo stripes above red and blue patterned panels, on display at the Vietnam Museum of Ethnology in Hanoi",
  width: 1600,
  height: 1066,
  credit: "Daderot / Wikimedia Commons",
  license: "CC0",
  licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Skirt,_Hmong_-_Vietnam_Museum_of_Ethnology_-_Hanoi,_Vietnam_-_DSC03034.JPG"
}

const culture1Image: ImageAsset = {
  src: "/images/home/culture-1-lusheng.jpg",
  alt: "A lusheng from Guangxi, a mouth organ made of bamboo pipes set in a long wooden wind chamber, displayed at the Cultural Palace of Nationalities in Beijing",
  width: 1050,
  height: 1400,
  credit: "Yumeto / Wikimedia Commons",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:20211226_Lusheng_in_the_Cultural_Palace_of_Nationalities.jpg"
}

const culture2Image: ImageAsset = {
  src: "/images/home/culture-2-hmong-feast.jpg",
  alt: "Plates of rice, boiled meat, cooked greens and other dishes laid out on a wooden table for a Hmong feast",
  width: 2000,
  height: 1500,
  credit: "joaquin uy / Wikimedia Commons",
  license: "CC BY 2.0",
  licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Hmong_cuisine_-_feast_in_Jim_Xoix_closeup.jpg"
}

const culture3Image: ImageAsset = {
  src: "/images/home/culture-3-hmong-hoa-collar.jpg",
  alt: "Close-up of the embroidered collar of a 1950 Hmong Hoa costume from Lào Cai, with red bands of circular sun-like motifs and white sawtooth borders on black cloth, at the Vietnamese Women's Museum in Hanoi",
  width: 1600,
  height: 1066,
  credit: "Daderot / Wikimedia Commons",
  license: "CC0",
  licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Costume,_Hmong_Hoa,_Lao_Cai,_1950,_view_6,_gown_and_apron_in_industrial_cotton,_skirt_in_three_panels_of_help,_trimmed_in_batik_patterns_-_Vietnamese_Women's_Museum_-_Hanoi,_Vietnam_-_DSC03772.JPG"
}

export const homeMock = (): HomeData => ({
  hero: {
    title: 'Placeholder hero title',
    subtitle: 'Placeholder subtitle introducing the Hmong people, their history and culture.',
    image: heroImage
  },
  intro: {
    body: 'Placeholder introduction. This text is dummy content that will be replaced by respectful, sourced material from the API.',
    image: introImage
  },
  band: {
    image: bandImage,
    quote: 'Placeholder quote. Dummy text standing in for a respectful, sourced statement from the API.'
  },
  domains: [
    { key: 'history', to: '/history', icon: 'lucide:scroll-text', count: 12, image: domainHistoryImage },
    { key: 'timeline', to: '/timeline', icon: 'lucide:git-commit-horizontal', count: 24, image: domainTimelineImage },
    { key: 'culture', to: '/culture', icon: 'lucide:landmark', count: 18, image: domainCultureImage },
    { key: 'people', to: '/people', icon: 'lucide:users', count: 30 },
    { key: 'clans', to: '/clans', icon: 'lucide:network', count: 18, image: domainClansImage },
    { key: 'population', to: '/population', icon: 'lucide:chart-column', count: 6 },
    { key: 'places', to: '/places', icon: 'lucide:map-pin', count: 15, image: domainPlacesImage }
  ],
  events: [
    { slug: 'placeholder-event-a', title: 'Placeholder Event A', dateLabel: 'Placeholder era', year: 1000, category: 'Placeholder', summary: 'Dummy summary for a timeline event.' },
    { slug: 'placeholder-event-b', title: 'Placeholder Event B', dateLabel: 'Placeholder era', year: 1500, category: 'Placeholder', summary: 'Dummy summary for a timeline event.' },
    { slug: 'placeholder-event-c', title: 'Placeholder Event C', dateLabel: 'Placeholder era', year: 1800, category: 'Placeholder', summary: 'Dummy summary for a timeline event.' },
    { slug: 'placeholder-event-d', title: 'Placeholder Event D', dateLabel: 'Placeholder era', year: 1975, category: 'Placeholder', summary: 'Dummy summary for a timeline event.' }
  ],
  people: [
    { slug: 'placeholder-person-a', name: 'Placeholder Person A', field: 'Placeholder field', lifespan: '0000–0000', summary: 'Dummy profile summary.' },
    { slug: 'placeholder-person-b', name: 'Placeholder Person B', field: 'Placeholder field', lifespan: '0000–0000', summary: 'Dummy profile summary.' },
    { slug: 'placeholder-person-c', name: 'Placeholder Person C', field: 'Placeholder field', lifespan: '0000–0000', summary: 'Dummy profile summary.' },
    { slug: 'placeholder-person-d', name: 'Placeholder Person D', field: 'Placeholder field', lifespan: '0000–0000', summary: 'Dummy profile summary.' }
  ],
  population: {
    globalEstimate: 6000000,
    year: 2020,
    source: SOURCE,
    figures: [
      { country: 'China', countryCode: 'CN', estimate: 3000000, year: 2020, source: SOURCE },
      { country: 'Laos', countryCode: 'LA', estimate: 600000, year: 2020, source: SOURCE },
      { country: 'Vietnam', countryCode: 'VN', estimate: 1000000, year: 2020, source: SOURCE },
      { country: 'United States', countryCode: 'US', estimate: 300000, year: 2020, source: SOURCE },
      { country: 'Thailand', countryCode: 'TH', estimate: 200000, year: 2020, source: SOURCE },
      { country: 'France', countryCode: 'FR', estimate: 20000, year: 2020, source: SOURCE }
    ]
  },
  culture: [
    { slug: 'placeholder-topic-a', category: 'Placeholder', title: 'Placeholder Topic A', summary: 'Dummy summary for a culture topic.', icon: 'lucide:shirt', image: culture0Image },
    { slug: 'placeholder-topic-b', category: 'Placeholder', title: 'Placeholder Topic B', summary: 'Dummy summary for a culture topic.', icon: 'lucide:music', image: culture1Image },
    { slug: 'placeholder-topic-c', category: 'Placeholder', title: 'Placeholder Topic C', summary: 'Dummy summary for a culture topic.', icon: 'lucide:utensils', image: culture2Image },
    { slug: 'placeholder-topic-d', category: 'Placeholder', title: 'Placeholder Topic D', summary: 'Dummy summary for a culture topic.', icon: 'lucide:book-open', image: culture3Image }
  ]
})
