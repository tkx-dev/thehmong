// SAMPLE DATA: stands in for the API response until the API exists.
// Unlike the home placeholders, these facts were checked against the cited
// sources (December 2026), but the text has not had editorial or community
// review. Review it before publishing; never treat this file as the source of truth.
import type {
  HistoryArticle,
  HistoryEraSummary,
  HistoryOverview,
  ImageAsset,
  SourceRef
} from '~/types/content'

// ---------------------------------------------------------------------------
// Sources
// ---------------------------------------------------------------------------

const S = {
  britannica: { id: 'britannica', title: 'Hmong', publisher: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/topic/Hmong' },
  ucdavis: { id: 'ucdavis', title: 'The Origin of the Hmong in China', publisher: 'California Model Curriculum, UC Davis', url: 'https://camodelcurricula.ucdavis.edu/node/671' },
  ratliff: { id: 'ratliff', title: 'Hmong-Mien Language History', author: 'Martha Ratliff', publisher: 'Pacific Linguistics', year: '2010' },
  yang: {
    id: 'yang',
    title: 'Genomic Insights Into the Unique Demographic History and Genetic Structure of Five Hmong-Mien-Speaking Miao and Yao Populations in Southwest China',
    author: 'Yang et al.',
    publisher: 'Frontiers in Ecology and Evolution',
    year: '2022',
    url: 'https://www.frontiersin.org/articles/10.3389/fevo.2022.849195'
  },
  wikiMiao: { id: 'wiki-miao', title: 'Miao people', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Miao_people' },
  wikiHmong: { id: 'wiki-hmong', title: 'Hmong people', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Hmong_people' },
  sutton: { id: 'sutton', title: 'Ethnic Revolt in the Qing Empire: The "Miao Uprising" of 1795–1797 Reexamined', author: 'Donald S. Sutton', publisher: 'Asia Major', year: '2003' },
  jenks: { id: 'jenks', title: 'Insurgency and Social Disorder in Guizhou: The "Miao" Rebellion, 1854–1873', author: 'Robert D. Jenks', publisher: 'University of Hawaiʻi Press', year: '1994' },
  wikiMiao1854: { id: 'wiki-miao-1854', title: 'Miao Rebellion (1854–1873)', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Miao_Rebellion_(1854%E2%80%931873)' },
  lee: { id: 'lee', title: 'Dreams of the Hmong Kingdom: The Quest for Legitimation in French Indochina, 1850–1960', author: 'Mai Na M. Lee', publisher: 'University of Wisconsin Press', year: '2015' },
  wikiPaChay: { id: 'wiki-pa-chay', title: 'Vue Pa Chay\'s revolt', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Vue_Pa_Chay%27s_revolt' },
  jras: {
    id: 'jras',
    title: 'Is This Pa Chay Vue? A Study in Three Frames',
    publisher: 'Journal of the Royal Asiatic Society',
    year: '2020',
    url: 'https://www.cambridge.org/core/journals/journal-of-the-royal-asiatic-society/article/is-this-pa-chay-vue-a-study-in-three-frames/6249A1D5507E3823D1F5C0E7AA88A1F5'
  },
  wikiTouby: { id: 'wiki-touby', title: 'Touby Lyfoung', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Touby_Lyfoung' },
  ciaAirOps: { id: 'cia-air-ops', title: 'CIA Air Operations in Laos, 1955–1974', publisher: 'Central Intelligence Agency, Center for the Study of Intelligence', url: 'https://www.cia.gov/resources/csi/static/CIA-Air-Ops-Laos.pdf' },
  afMuseum: { id: 'af-museum', title: 'US and Hmong Exodus', publisher: 'National Museum of the U.S. Air Force', url: 'https://www.nationalmuseum.af.mil/Visit/Museum-Exhibits/Fact-Sheets/Display/Article/3404655/us-and-hmong-exodus/' },
  fox9: { id: 'fox9', title: 'Hmong SGU veterans still fighting 50 years after the end of the Secret War', publisher: 'FOX 9', url: 'https://www.fox9.com/doc-9/secret-war-hmong-minnesota' },
  houseReport: { id: 'house-report', title: 'House Report 106-563 on H.R. 371, the Hmong Veterans\' Naturalization Act', publisher: 'U.S. Congress', year: '2000', url: 'https://www.congress.gov/106/crpt/hrpt563/CRPT-106hrpt563.pdf' },
  wikiBanVinai: { id: 'wiki-ban-vinai', title: 'Ban Vinai Refugee Camp', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Ban_Vinai_Refugee_Camp' },
  long: { id: 'long', title: 'Ban Vinai: The Refugee Camp', author: 'Lynellyn D. Long', publisher: 'Columbia University Press', year: '1993' },
  unhcrWtk: { id: 'unhcr-wtk', title: 'Resettling Hmong Refugees From Wat Tham Krabok', publisher: 'UNHCR Refworld', url: 'https://webarchive.archive.unhcr.org/20230608072504oe_/https://www.refworld.org/docid/47a6eeaa0.html' },
  wikiWtk: { id: 'wiki-wtk', title: 'Wat Tham Krabok', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Wat_Tham_Krabok' },
  wikiCacao: { id: 'wiki-cacao', title: 'Cacao, French Guiana', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Cacao,_French_Guiana' },
  laoCensus: { id: 'lao-census', title: 'Results of the Population and Housing Census 2015', publisher: 'Lao Statistics Bureau' },
  nhanDan: { id: 'nhan-dan', title: 'The Hmong ethnic group', publisher: 'Nhân Dân', url: 'https://special.nhandan.vn/hmong-ethnic-group/index.html' },
  pew: { id: 'pew', title: 'Hmong in the U.S. fact sheet', publisher: 'Pew Research Center', url: 'https://www.pewresearch.org/race-and-ethnicity/fact-sheet/asian-americans-hmong-in-the-u-s/' },
  pl106207: { id: 'pl-106-207', title: 'Public Law 106-207: Hmong Veterans\' Naturalization Act of 2000', publisher: 'U.S. Government Publishing Office', year: '2000', url: 'https://www.govinfo.gov/app/details/PLAW-106publ207' }
} satisfies Record<string, SourceRef>

// ---------------------------------------------------------------------------
// Images (reused from /public/images/home; real images will come from the API)
// ---------------------------------------------------------------------------

const img = {
  lusheng: {
    src: '/images/home/culture-1-lusheng.jpg',
    alt: 'A lusheng from Guangxi, a mouth organ made of bamboo pipes set in a long wooden wind chamber, displayed at the Cultural Palace of Nationalities in Beijing',
    width: 1050,
    height: 1400
  },
  maPiLeng: {
    src: '/images/home/domain-timeline-ma-pi-leng-pass.jpg',
    alt: 'Misty mountain ridges above a road cut into the steep slopes at Mã Pí Lèng Pass, Hà Giang province, Vietnam, near the border with China',
    width: 2400,
    height: 1611
  },
  haGiang: {
    src: '/images/home/band-ha-giang.jpg',
    alt: 'Terraced hillsides and layered mountain ridges stretching into the haze in Hà Giang province, northern Vietnam',
    width: 2000,
    height: 1335
  },
  plainOfJars: {
    src: '/images/home/domain-history-plain-of-jars.jpg',
    alt: 'Large ancient stone jars on a dry grassy plain at Site 1 of the Plain of Jars, Xiangkhouang Province, Laos',
    width: 1600,
    height: 1059
  },
  embroidery: {
    src: '/images/home/intro-hmong-embroidery.jpg',
    alt: 'Close-up of an old embroidered textile with dense orange and yellow cross-stitch and lilac-grey star motifs, edged with red stripes and indigo bands printed with a batik triangle pattern, described by the photographer as Hmong work from Vietnam',
    width: 1400,
    height: 927
  },
  feast: {
    src: '/images/home/culture-2-hmong-feast.jpg',
    alt: 'Plates of rice, boiled meat, cooked greens and other dishes laid out on a wooden table for a Hmong feast',
    width: 2000,
    height: 1500
  }
} satisfies Record<string, ImageAsset>

// ---------------------------------------------------------------------------
// Articles, oldest first
// ---------------------------------------------------------------------------

type ArticleBody = Omit<HistoryArticle, 'order' | 'total' | 'prev' | 'next'>

const UPDATED = '2026-12-06'

const CONFLICT_NOTE = 'This chapter covers war, loss of life and displacement that many Hmong families lived through. Figures for deaths and refugees are estimates and differ between sources; we give ranges and say where each comes from.'

const articles: ArticleBody[] = [
  {
    slug: 'origins-in-china',
    title: 'Origins in China',
    period: 'Ancient times to the 1700s',
    summary: 'Oral tradition, legend and modern research on where the Hmong come from, and how the Hmong relate to the people China calls Miao.',
    image: img.lusheng,
    lead: 'The Hmong trace their roots to China. Oral tradition tells of a homeland far to the north; linguistics and genetics point to deep roots in the south. This chapter sets out what each kind of evidence says, and where it is uncertain.',
    facts: [
      { label: 'Language family', value: 'Hmong-Mien' },
      { label: 'Earliest homeland', value: 'Southern China (debated)' },
      { label: 'Official category in China', value: 'Miao, one of 56 recognised ethnic groups' },
      { label: 'Miao population in China', value: 'About 11.07 million (2020 census, all Miao groups)' }
    ],
    sections: [
      {
        id: 'oral-tradition',
        heading: 'What oral tradition says',
        paragraphs: [
          {
            text: 'Hmong oral histories, and many older written accounts, place an early homeland in the basin of the Yellow River in central China, from which the ancestors of the Hmong are said to have moved gradually south.',
            cites: ['britannica', 'wiki-hmong']
          },
          {
            text: 'Chinese records and some Miao traditions also name Chiyou, a legendary leader said to have been defeated by the Yellow Emperor, as an ancestor of the Miao. These stories matter as heritage, but they are legend: no direct evidence ties them to the ancestors of today\'s Hmong.',
            cites: ['ucdavis', 'wiki-hmong']
          }
        ]
      },
      {
        id: 'evidence',
        heading: 'What language and genetics suggest',
        paragraphs: [
          {
            text: 'Hmong belongs to the Hmong-Mien language family. Linguists who reconstruct the ancestor of these languages place its speakers in southern China, not on the northern plains.',
            cites: ['ratliff']
          },
          {
            text: 'A 2022 genomic study of Miao and Yao communities in Guizhou found that most of their ancestry is shared with indigenous populations of southern East Asia, with a smaller share related to early farmers of the Yellow River. The authors read this as a sign of contact and mixing over a long period, not of a single northern origin.',
            cites: ['yang']
          }
        ]
      },
      {
        id: 'hmong-and-miao',
        heading: 'Hmong and Miao',
        paragraphs: [
          {
            text: 'In China the Hmong are counted within the Miao, one of the country\'s officially recognised ethnic groups. The category was formalised after 1949 and also includes peoples such as the Hmu and the Qo Xiong, who speak related but distinct languages. Miao and Hmong are therefore not the same thing: most Hmong are Miao in Chinese terms, but most Miao are not Hmong.',
            cites: ['wiki-miao']
          },
          {
            text: 'Outside China, Hmong people generally call themselves Hmong (or Mong). The older outside name "Meo", once common in Laos, Thailand and Vietnam, is regarded by many Hmong as derogatory.',
            cites: ['wiki-hmong']
          }
        ]
      }
    ],
    sources: [S.britannica, S.wikiHmong, S.ucdavis, S.ratliff, S.yang, S.wikiMiao],
    updatedAt: UPDATED
  },
  {
    slug: 'conflict-and-migration-south',
    title: 'Conflict and migration south',
    period: '1700s–1800s',
    summary: 'Under the Qing dynasty, pressure on the southern uplands led to major uprisings, and Hmong families began moving south into Vietnam, Laos and Thailand.',
    image: img.maPiLeng,
    lead: 'In the 18th and 19th centuries the Qing state tightened its hold on the mountains of southwest China. Two large uprisings followed, and over the same period many Hmong families moved south across the mountains into mainland Southeast Asia.',
    facts: [
      { label: 'Major uprisings', value: '1795–1806 and 1854–1873' },
      { label: 'Main regions', value: 'Guizhou, Hunan and Yunnan' },
      { label: 'Migration routes', value: 'South into northern Vietnam, Laos, Thailand and Myanmar' }
    ],
    sections: [
      {
        id: 'qing-pressure',
        heading: 'Pressure on the uplands',
        paragraphs: [
          {
            text: 'From the early 18th century, the Qing dynasty replaced many hereditary local chiefs in the southwest with officials appointed by the state, and opened upland areas to Han Chinese settlers. Disputes over land, taxes and authority grew in communities the Chinese state labelled Miao.',
            cites: ['sutton', 'jenks']
          }
        ]
      },
      {
        id: 'uprisings',
        heading: 'The great uprisings',
        paragraphs: [
          {
            text: 'An uprising that began in 1795 on the borders of Hunan and Guizhou was put down by Qing armies; fighting in the region continued until about 1806.',
            cites: ['sutton']
          },
          {
            text: 'A far larger rebellion broke out in Guizhou in 1854 and lasted until 1873. Historian Robert Jenks estimates that Miao made up less than half of those taking part: it was a revolt of many groups against a state in crisis, and it left large parts of Guizhou depopulated.',
            cites: ['jenks', 'wiki-miao-1854']
          }
        ]
      },
      {
        id: 'moving-south',
        heading: 'Moving south',
        paragraphs: [
          {
            text: 'Over the same period, Hmong families and clan groups moved south into the mountains of what are now northern Vietnam and Laos, and later into northern Thailand and Myanmar. Sources tie this movement to the upheavals in China, though historians do not agree on exact dates or numbers; some movement began well before the uprisings.',
            cites: ['britannica', 'wiki-hmong']
          },
          {
            text: 'This was not a single exodus but a long series of moves, often by a few households at a time. New settlements were usually made at high elevations, where families farmed rice and maize in shifting fields.',
            cites: ['britannica']
          }
        ]
      }
    ],
    sources: [S.sutton, S.jenks, S.wikiMiao1854, S.britannica, S.wikiHmong],
    updatedAt: UPDATED
  },
  {
    slug: 'life-under-french-rule',
    title: 'Life under French rule',
    period: '1890s–1954',
    summary: 'Hmong highland communities under French colonial rule in Laos and Tonkin, the 1918–1921 revolt led by Vue Pa Chay, and the rise of new Hmong leaders.',
    image: img.haGiang,
    lead: 'By the end of the 19th century, the mountains where many Hmong had settled were part of French Indochina. Colonial taxes and labour demands led to one of the largest uprisings against French rule in the region, and later to new roles for Hmong leaders.',
    facts: [
      { label: 'Revolt led by Vue Pa Chay', value: '1918–1921' },
      { label: 'Area affected', value: 'About 40,000 km², by French estimates' },
      { label: 'Touby Lyfoung named tasseng of Nong Het', value: '1939' }
    ],
    sections: [
      {
        id: 'highland-life',
        heading: 'Highland life under colonial rule',
        paragraphs: [
          {
            text: 'French authorities governed the highlands of Tonkin and Laos largely through local intermediaries. For Hmong villages this meant taxes, forced labour and officials from other groups standing between them and the colonial state, a source of lasting grievance.',
            cites: ['lee']
          }
        ]
      },
      {
        id: 'pa-chay',
        heading: 'The revolt of Vue Pa Chay',
        paragraphs: [
          {
            text: 'From 1918 to 1921, Hmong communities in the borderlands of Tonkin and Laos rose against French taxation and abuses. Their leader, Vue Pa Chay, was regarded by followers as receiving guidance from heaven; French officials called the uprising the "Guerre du Fou", the Madman\'s War.',
            cites: ['wiki-pa-chay', 'lee']
          },
          {
            text: 'French reports described the revolt spreading over roughly 40,000 square kilometres in 1919. It weakened as village leaders came to terms with the French, and by early 1921 the last groups had submitted. Pa Chay was killed in 1921.',
            cites: ['wiki-pa-chay']
          },
          {
            text: 'A photograph long said to show Pa Chay has been questioned by historians, who note that no confirmed image of him is known.',
            cites: ['jras']
          }
        ]
      },
      {
        id: 'new-leaders',
        heading: 'New leaders, divided paths',
        paragraphs: [
          {
            text: 'In the following decades, French officials gave Hmong leaders more administrative roles. In 1939 Touby Lyfoung was chosen as tasseng (sub-district chief) of Nong Het in Xiangkhouang Province, a post his rival Faydang Lobliayao had expected to receive.',
            cites: ['wiki-touby', 'lee']
          },
          {
            text: 'Touby went on to work with the French and the Royal Lao Government, while Faydang joined the anti-colonial movement that became the Pathet Lao. This split meant that, in the wars to come, Hmong would fight on both sides.',
            cites: ['wiki-touby', 'lee']
          }
        ]
      }
    ],
    sources: [S.lee, S.wikiPaChay, S.jras, S.wikiTouby],
    updatedAt: UPDATED
  },
  {
    slug: 'secret-war-in-laos',
    title: 'The Secret War in Laos',
    period: '1961–1975',
    summary: 'During the war in Laos, the CIA recruited and armed Hmong fighters under General Vang Pao. The war cost tens of thousands of Hmong lives.',
    image: img.plainOfJars,
    lead: 'As civil war spread across Laos and the war in Vietnam grew, the United States backed a Hmong-led army in northern Laos. The operation was never officially acknowledged at the time, which is why it is remembered as the Secret War.',
    note: CONFLICT_NOTE,
    facts: [
      { label: 'Period', value: '1961–1975' },
      { label: 'Main base', value: 'Long Tieng, Xiangkhouang Province' },
      { label: 'Hmong military deaths', value: 'About 30,000–40,000 (estimates vary)' },
      { label: 'Vang Pao evacuated', value: '14 May 1975' }
    ],
    sections: [
      {
        id: 'recruitment',
        heading: 'A secret army',
        paragraphs: [
          {
            text: 'In 1961 the CIA began recruiting, arming and supplying Hmong fighters in northern Laos under Vang Pao, a Hmong officer in the Royal Lao Army. The CIA\'s own history describes its operations in Laos as the largest paramilitary effort it had ever undertaken.',
            cites: ['cia-air-ops']
          },
          {
            text: 'Hmong did not all stand on one side. Other Hmong, including followers of Faydang Lobliayao, fought with the Pathet Lao.',
            cites: ['wiki-touby']
          }
        ]
      },
      {
        id: 'long-tieng',
        heading: 'Long Tieng',
        paragraphs: [
          {
            text: 'The valley base of Long Tieng became the centre of the operation, with an airstrip, headquarters and a large population of soldiers\' families and refugees. Hmong units fought North Vietnamese and Pathet Lao forces around the Plain of Jars, and helped rescue downed American airmen.',
            cites: ['af-museum', 'cia-air-ops']
          }
        ]
      },
      {
        id: 'cost',
        heading: 'The cost of the war',
        paragraphs: [
          {
            text: 'The human cost was very high. Commonly cited estimates put Hmong military deaths at around 30,000 to 40,000, with many more wounded. Civilian losses are harder to count, and published estimates differ widely. Whole villages were displaced, many of them more than once.',
            cites: ['fox9']
          }
        ]
      },
      {
        id: 'may-1975',
        heading: 'May 1975',
        paragraphs: [
          {
            text: 'After the 1973 ceasefire, American support wound down, and in 1975 the Pathet Lao took power. On 14 May 1975 Vang Pao was flown out of Long Tieng. Only a few thousand people could be evacuated by air; thousands more who were left behind set out on foot towards the Mekong River and Thailand.',
            cites: ['af-museum']
          }
        ]
      }
    ],
    sources: [S.ciaAirOps, S.afMuseum, S.fox9, S.wikiTouby],
    updatedAt: UPDATED
  },
  {
    slug: 'exodus-and-refugee-camps',
    title: 'Exodus and the refugee camps',
    period: '1975–2005',
    summary: 'Hmong families crossed the Mekong into Thailand, lived for years in camps such as Ban Vinai, and were resettled in the United States, France and elsewhere.',
    image: img.embroidery,
    lead: 'After 1975, tens of thousands of Hmong fled Laos for Thailand. For many, the refugee camps became home for years, and for some for decades, before resettlement abroad.',
    note: CONFLICT_NOTE,
    facts: [
      { label: 'Ban Vinai camp', value: 'December 1975 – 1992' },
      { label: 'Ban Vinai at its peak', value: 'About 45,000 people (mid-1980s)' },
      { label: 'Laotian Hmong admitted to the U.S. as refugees', value: '130,000–150,000 by 2000 (estimate)' },
      { label: 'Wat Tham Krabok resettlement', value: '2004–2005' }
    ],
    sections: [
      {
        id: 'crossing',
        heading: 'Crossing the Mekong',
        paragraphs: [
          {
            text: 'The new government in Laos treated Hmong who had fought alongside the United States as enemies; many were persecuted or imprisoned. Families walked for weeks through the forest to reach the Mekong, and crossed into Thailand by boat, on rafts or by swimming. Many died on the way from drowning, hunger, disease or attack.',
            cites: ['house-report', 'af-museum']
          }
        ]
      },
      {
        id: 'ban-vinai',
        heading: 'Ban Vinai',
        paragraphs: [
          {
            text: 'Ban Vinai, in Loei Province, opened in December 1975 with about 12,000 refugees. Arrivals rose sharply after 1979, and by the mid-1980s it held about 45,000 people, most of them Hmong, which made it one of the largest Hmong communities anywhere at the time. Thailand closed the camp at the end of 1992.',
            cites: ['wiki-ban-vinai', 'long']
          }
        ]
      },
      {
        id: 'resettlement',
        heading: 'Resettlement',
        paragraphs: [
          {
            text: 'From the late 1970s, Hmong refugees were resettled in the United States, France, Australia, Canada and other countries. A 2000 report of the U.S. House of Representatives estimated that between 130,000 and 150,000 Laotian Hmong had entered the United States as refugees since 1975.',
            cites: ['house-report']
          },
          {
            text: 'In French Guiana, Hmong refugees founded the farming village of Cacao in 1977, followed by Javouhey in 1978.',
            cites: ['wiki-cacao']
          }
        ]
      },
      {
        id: 'wat-tham-krabok',
        heading: 'Wat Tham Krabok',
        paragraphs: [
          {
            text: 'After the official camps closed, thousands of Hmong lived on the grounds of Wat Tham Krabok, a Buddhist temple in Saraburi Province. In 2003–2004 the United States agreed to resettle them; more than 15,000 registered, the first families left in July 2004, and the settlement was closed in 2005.',
            cites: ['unhcr-wtk', 'wiki-wtk']
          }
        ]
      }
    ],
    sources: [S.houseReport, S.afMuseum, S.wikiBanVinai, S.long, S.wikiCacao, S.unhcrWtk, S.wikiWtk],
    updatedAt: UPDATED
  },
  {
    slug: 'diaspora-today',
    title: 'The Hmong diaspora today',
    period: '1975–present',
    summary: 'Most Hmong still live in Asia, while communities in the United States, France, French Guiana and Australia keep language, clan and tradition alive.',
    image: img.feast,
    lead: 'Today Hmong people live on four continents. Most live in China, Vietnam, Laos and Thailand; the largest community outside Asia is in the United States.',
    facts: [
      { label: 'Vietnam (2019)', value: '1,393,547 Hmong' },
      { label: 'Laos (2015 census)', value: '595,028 Hmong, 9.2% of the population' },
      { label: 'United States (2023)', value: 'About 360,000, alone or in combination' },
      { label: 'France', value: 'About 15,000 (estimate)' }
    ],
    sections: [
      {
        id: 'in-asia',
        heading: 'In Asia',
        paragraphs: [
          {
            text: 'Laos\'s 2015 census counted 595,028 Hmong, 9.2% of the population and the country\'s third-largest ethnic group. A 2019 survey of ethnic minorities in Vietnam, carried out with the national census, counted 1,393,547 Hmong.',
            cites: ['lao-census', 'nhan-dan']
          },
          {
            text: 'China\'s 2020 census counted about 11.07 million Miao. That figure covers all Miao groups, so it cannot be read as a count of Hmong alone. Thailand and Myanmar also have Hmong communities, but reliable recent counts are harder to find.',
            cites: ['wiki-miao']
          }
        ]
      },
      {
        id: 'beyond-asia',
        heading: 'Beyond Asia',
        paragraphs: [
          {
            text: 'In 2023 about 360,000 people in the United States identified as Hmong, alone or in combination with another group, according to Pew Research Center estimates.',
            cites: ['pew']
          },
          {
            text: 'Other communities include about 15,000 people in metropolitan France, a few thousand in French Guiana, and 3,438 people counted in Australia\'s 2011 census. These figures are older or rougher estimates and should be read as approximate.',
            cites: ['wiki-hmong', 'wiki-cacao']
          }
        ]
      },
      {
        id: 'recognition',
        heading: 'Recognition',
        paragraphs: [
          {
            text: 'On 26 May 2000, the Hmong Veterans\' Naturalization Act became law in the United States. It let qualifying veterans of the Secret War, and their spouses and widows, apply for citizenship without taking the English-language part of the test.',
            cites: ['pl-106-207']
          }
        ]
      }
    ],
    sources: [S.laoCensus, S.nhanDan, S.wikiMiao, S.pew, S.wikiHmong, S.wikiCacao, S.pl106207],
    updatedAt: UPDATED
  }
]

// ---------------------------------------------------------------------------
// Mock endpoints
// ---------------------------------------------------------------------------

function toSummary(article: ArticleBody, index: number): HistoryEraSummary {
  const { slug, title, period, summary, image } = article
  return { slug, order: index + 1, title, period, summary, image }
}

export const historyOverviewMock = (): HistoryOverview => ({
  lead: 'The Hmong are a people with roots in southern China whose communities spread across the mountains of mainland Southeast Asia and, after 1975, around the world. Their history is told here in six chapters, from early origins to the diaspora today. Every chapter lists its sources, and where historians disagree, we say so.',
  eras: articles.map(toSummary)
})

export const historyArticleMock = (slug: string): HistoryArticle | null => {
  const index = articles.findIndex(a => a.slug === slug)
  if (index === -1) return null
  const article = articles[index]!
  const prev = articles[index - 1]
  const next = articles[index + 1]
  return {
    ...article,
    order: index + 1,
    total: articles.length,
    prev: prev && { slug: prev.slug, title: prev.title },
    next: next && { slug: next.slug, title: next.title }
  }
}
