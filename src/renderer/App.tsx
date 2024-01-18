// const { shell } = require('electron')
import { MemoryRouter as Router, Routes, Route } from 'react-router-dom';
import bulbi from '../../assets/bulbi.svg';
import './App.css';
import BulbiTable from './BulbiTable';

// Sample JSON data
const jsonData: object[] = [
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "MODEL",
      "localDescription": {
        "fr": {
          "description": "<p>Dot\u00e9e de plusieurs hame\u00e7ons r\u00e9partis en couronne, la turlutte fait partie des nombreux mod\u00e8les de leurres de p\u00eache existants. Ces app\u00e2ts artificiels servent \u00e0 attirer diverses esp\u00e8ces de poissons, comme les carnassiers ou les poissons blancs, en imitant la forme et les mouvements de leurs proies habituelles. Si vous d\u00e9sirez p\u00eacher la seiche et le calamar en mer, la turlutte est le leurre id\u00e9al. Plomb\u00e9es ou de surface, d\u00e9couvrez d\u00e8s maintenant tous nos mod\u00e8les de turluttes seiche et calamar, et optimisez vos chances de les attraper en nombre !</p>",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "281"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "67"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "314"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "174"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "802dc1cc-7c4d-402c-880a-b5a5f8124de8",
    "htcArticleId": "5b57aa22-3657-45e6-9376-5e04b453dcaf",
    "id": "77e90b36-d4cc-4277-bad6-e0538201676d",
    "itemIds": [
      "344982",
      "X8334499",
      "325952",
      "X8334500",
      "325931",
      "333147",
      "X8510875",
      "X8510876",
      "325922",
      "X8592266",
      "X8334503",
      "X8510877",
      "325923",
      "X8590287",
      "X8334504",
      "X8590288",
      "X8592268",
      "X8334505",
      "325815",
      "X8592269",
      "X8334506",
      "X8590256",
      "X8353438",
      "X8353439",
      "338184",
      "X8568385",
      "X8568387",
      "X8568388",
      "X8625445",
      "345000",
      "X8592270",
      "X8625446",
      "344991",
      "X8334497",
      "344981",
      "X8334498",
      "325951"
    ],
    "name": "Turluttes seiche et calamar",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "77e90b36-d4cc-4277-bad6-e0538201676d",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "",
          "follow": true,
          "h1": "Turluttes seiche et calamar",
          "index": true,
          "metaDescription": "D\u00e9couvrez notre s\u00e9lection de turluttes pour p\u00eacher la seiche et le calamar.",
          "metaTitle": "Turluttes seiche et calamar | P\u00eache en mer | Decathlon"
        }
      }
    },
    "translations": [
      {
        "label": "Turluttes seiche et calamar",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "MODEL",
      "localDescription": {
        "fr": {
          "description": "",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SPORT",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sport"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SIZE",
        "preselectedValues": [
        ],
        "sortType": "ALPHABETICAL",
        "value": "size"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "403"
      },
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "735"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "378"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "9"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "38"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "484"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "589"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "COLOR",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "color"
      }
    ],
    "hierarchicalParentId": "b716c2de-2211-4731-a796-b4e6b9d49c7e",
    "htcArticleId": null,
    "id": "77f24f70-3dc9-424b-b632-11529adb0ca8",
    "itemIds": [
      "514f9fb4-f7ae-46d5-b61c-08948a28889b",
      "2d5c3cde-736a-474b-b7c7-522b31beccee",
      "36d03d52-208f-4999-9292-403437f94815",
      "bef9303c-5238-41bd-9264-ed6e74a36000",
      "8198036c-7060-4cd9-8225-39d5f5f4683a",
      "b951949e-4888-48ba-8c1d-09421d270fb2",
      "314677",
      "339856",
      "314688",
      "e0b805d7-ff88-4e59-ab6e-8acc0eb5cb0b",
      "118679"
    ],
    "name": "Toutes les marques",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "77f24f70-3dc9-424b-b632-11529adb0ca8",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "marques-chaussures-de-running-femme",
          "follow": true,
          "h1": "Marques chaussures de running femme",
          "index": true,
          "metaDescription": "",
          "metaTitle": "Marques chaussures de running femme | Decathlon"
        }
      }
    },
    "translations": [
      {
        "label": "Toutes les marques",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "PRODUCT",
      "localDescription": {
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRODUCT_NATURE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "product_nature"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "GENDER",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "gender"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "COLOR",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "color"
      }
    ],
    "hierarchicalParentId": "62e384c2-4cb8-48d9-acf0-19867b589efc",
    "htcArticleId": null,
    "id": "77f59910-e5fa-4e21-9893-8b111433baa0",
    "itemIds": [
      "161592"
    ],
    "name": "+70\u20ac offerts en carte cadeau",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "77f59910-e5fa-4e21-9893-8b111433baa0",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "sport-6-70euros",
          "follow": true,
          "h1": "",
          "index": false,
          "metaDescription": "",
          "metaTitle": ""
        }
      }
    },
    "translations": [
      {
        "label": "+70\u20ac offerts en carte cadeau",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "PRODUCT",
      "localDescription": {
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRODUCT_NATURE",
        "preselectedValues": [
        ],
        "sortType": "ALPHABETICAL",
        "value": "product_nature"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SIZE",
        "preselectedValues": [
        ],
        "sortType": "ALPHABETICAL",
        "value": "size"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SPORT",
        "preselectedValues": [
        ],
        "sortType": "ALPHABETICAL",
        "value": "sport"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "ALPHABETICAL",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "35134d61-0c52-4e14-8380-569c386c3402",
    "htcArticleId": null,
    "id": "77f6bc05-9e82-4a65-a161-f9599d3e1a4c",
    "itemIds": [
      "X8770055",
      "334444",
      "b4af664a-464e-4e6b-b082-16520a328b76",
      "X8650761",
      "156124",
      "334797",
      "347425",
      "4951",
      "303206",
      "126645",
      "1652",
      "306936",
      "312722",
      "312678",
      "330851",
      "332952",
      "332897",
      "334624",
      "1973",
      "332953",
      "b0b3d7ae-f11a-4938-9f3b-6ae181170db5",
      "302914",
      "312705",
      "133726",
      "332914",
      "171852",
      "133727",
      "164319",
      "330906",
      "330907",
      "89b8c28c-8777-4fa9-87de-846465866169",
      "328071",
      "14137",
      "X866566",
      "X8832590",
      "171908",
      "308100",
      "329044",
      "X8659881",
      "337031",
      "X8746165",
      "X8764272",
      "X8744033",
      "X8744286",
      "X8385082",
      "X8659257",
      "X8744991",
      "cfc8e65a-746e-4389-ada4-0752bc7f6060",
      "324088",
      "326014",
      "308139",
      "301781",
      "X8744554",
      "325443",
      "X8814855",
      "147452",
      "302366",
      "327303",
      "156991",
      "330241",
      "167155",
      "310452",
      "X8763113",
      "301531",
      "303973"
    ],
    "name": "Chaussures",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "77f6bc05-9e82-4a65-a161-f9599d3e1a4c",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "chaussures-le-sport-pour-elle-chaussures",
          "follow": true,
          "h1": "",
          "index": true,
          "metaDescription": "",
          "metaTitle": ""
        }
      }
    },
    "translations": [
      {
        "label": "Chaussures",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "PRODUCT",
      "localDescription": {
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRODUCT_NATURE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "product_nature"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "GENDER",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "gender"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "COLOR",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "color"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SIZE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "size"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "af4cf826-b85b-4bda-902d-d424c8670d9f",
    "htcArticleId": null,
    "id": "77fe2312-87c8-414b-83fe-66a82a38f83c",
    "itemIds": [
      "100398",
      "330244",
      "145734",
      "100427",
      "331605",
      "300806",
      "306292",
      "X8557272",
      "X866501",
      "305054",
      "303295",
      "304100",
      "325430",
      "179571",
      "145152",
      "309118",
      "169143",
      "305016",
      "326610"
    ],
    "name": "Un cadeau responsable",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "77fe2312-87c8-414b-83fe-66a82a38f83c",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "idees-cadeaux-saint-valentin-pour-les-deux-un-cadeau-responsable-idee-cadeau",
          "follow": true,
          "h1": "",
          "index": true,
          "metaDescription": "",
          "metaTitle": ""
        }
      }
    },
    "translations": [
      {
        "label": "Un cadeau responsable",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "MODEL",
      "localDescription": {
        "fr": {
          "description": "Affinez visuellement votre silhouette avec un maillot de bain gainant : soyez \u00e0 l\u2019aise \u00e0 la plage et dans vos s\u00e9ances d'aquagym avec les maillots de bain 1 pi\u00e8ce gainant.",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SPORT",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sport"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SIZE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "size"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "COLOR",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "color"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "f5718466-d29d-4489-a0cb-9560f15d4541",
    "htcArticleId": "4a05a288-3a1b-4a7f-8efc-3452681c6fb2",
    "id": "7808f069-f4bd-439b-b1b6-76b661ec221a",
    "itemIds": [
      "305019",
      "304558",
      "114347",
      "141045",
      "145779",
      "12207",
      "13705",
      "313066",
      "3670",
      "323497"
    ],
    "name": "Maillots de bain gainant",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": null,
      "localSeoSettings": {
      }
    },
    "translations": [
      {
        "label": "Maillots de bain gainant",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "MODEL",
      "localDescription": {
        "fr": {
          "description": "<p>La carpe est un poisson d\u2019eau douce que l\u2019on retrouve ais\u00e9ment dans divers plans d\u2019eau comme les lacs, les \u00e9tangs, les fleuves et les rivi\u00e8res. Relativement facile \u00e0 rep\u00e9rer, elle figure donc parmi les esp\u00e8ces les plus recherch\u00e9es par les amateurs de p\u00eache, notamment en France. Cette pratique implique le port d\u2019une tenue adapt\u00e9e, compos\u00e9e de v\u00eatements pratiques et confortables. C\u2019est pourquoi nous vous proposons une large s\u00e9lection de t-shirts p\u00eache de la carpe ; unis ou \u00e0 imprim\u00e9s, ils sont disponibles \u00e0 des prix particuli\u00e8rement attractifs.</p>",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRODUCT_NATURE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "product_nature"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "19f984f8-701e-460a-8493-7f988b56de40",
    "htcArticleId": null,
    "id": "780d3c63-4bb8-408d-9b81-af6422611db5",
    "itemIds": [
      "0f1611eb-acf2-4be9-a3dd-2c569524cf82",
      "afc67b52-c0cd-44c6-b4f7-c23ab4629027",
      "ab68d1e1-34f4-4be7-af6e-d2899eb29a75",
      "c6ee11c4-590b-47dd-9ece-17df5692520a",
      "10641",
      "29bf93e5-a69b-4e84-af2e-0b5aff22615e",
      "X8868010",
      "309331",
      "f30d547c-aa22-448b-9afd-ea7bd35954e3",
      "33e984e4-1714-4cdc-8925-0532b77ee925",
      "333970",
      "d8915b58-2157-4c90-b1bf-6fa2dc5da00c"
    ],
    "name": "T-shirts",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "780d3c63-4bb8-408d-9b81-af6422611db5",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "",
          "follow": true,
          "h1": "T-shirts p\u00eache de la carpe",
          "index": true,
          "metaDescription": "D\u00e9couvrez nos t-shirts pour carpiste, t-shirt camo, t-shirt kaki, t-shirt de p\u00eache, etc.",
          "metaTitle": "T-shirts | P\u00eache de la carpe | Decathlon"
        }
      }
    },
    "translations": [
      {
        "label": "T-shirts de p\u00eache",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "MODEL",
      "localDescription": {
        "fr": {
          "description": "<p>Vous pratiquez la course \u00e0 pied et cherchez \u00e0 vous \u00e9quiper avec ce qu\u2019il y a de meilleur ? D\u00e9couvrez ici notre s\u00e9lection running Adidas. Pens\u00e9e pour les sportifs de tous niveaux, cette derni\u00e8re vous assure de trouver des chaussures adapt\u00e9es \u00e0 vos besoins, que vous couriez ponctuellement ou r\u00e9guli\u00e8rement. Avec des produits de la marque Adidas,\u00a0 vous vous assurez de profiter d\u2019une qualit\u00e9 ind\u00e9niable, qui saura vous donner envie d\u2019y retourner. Nous vous pr\u00e9sentons ici une multitude de mod\u00e8les parmi lesquels choisir, afin de vous \u00e9quiper comme un professionnel !</p>",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRODUCT_NATURE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "product_nature"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "GENDER",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "gender"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "COLOR",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "color"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SIZE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "size"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "403b1a4f-86f9-4fe2-82c3-ecc4b8077075",
    "htcArticleId": null,
    "id": "78181762-c0d6-423a-b632-781fcce5d360",
    "itemIds": [
      "1b006516-7cf1-4236-afe7-944c8360e04b",
      "513bb684-400a-44f6-849f-87d302ce64fa",
      "514f9fb4-f7ae-46d5-b61c-08948a28889b",
      "314666",
      "f8752b79-893c-48a2-9025-e338384056cb",
      "2d5c3cde-736a-474b-b7c7-522b31beccee",
      "36d03d52-208f-4999-9292-403437f94815",
      "bef9303c-5238-41bd-9264-ed6e74a36000",
      "b951949e-4888-48ba-8c1d-09421d270fb2",
      "2adf7547-3554-41b2-97da-deab3b2b7201",
      "1da0a623-b873-4f59-b113-d48cbcb1d9b7",
      "15ace106-2ca9-4eaa-9219-8e6e59397783",
      "X8743248",
      "f0d9fe4e-8c6b-4154-834c-fb5cd4ccdb75",
      "908d371b-9f1f-4b45-9eda-17701a571e43",
      "aea0160f-93d7-42aa-9e96-eed499852362",
      "900208b4-09d8-43f7-b9d6-a1f0c0482f37",
      "804071de-a6d4-4e3e-b4b9-83b695a451ce",
      "13e868d7-8764-4b5e-a18f-dc44b420a65d",
      "0fc9572d-2db0-4dac-9fdf-f7b4317357ca",
      "74c8235b-afdb-474f-ab2e-dc54e3e728ec",
      "8cea6cdc-6bc7-49a9-8fec-124995386d29",
      "ffed9a28-5f0e-4cb4-bb5e-33db2cdb63fd",
      "fbe7c243-f45e-4e1a-a2e0-5e3d413784dc",
      "b56c1947-d15f-44ad-b5ff-a22b1841db11",
      "1ebd66d6-2a80-45b3-93c7-c41ad071a148",
      "7e164c3f-0c3a-4414-abdc-02f1d76d8ac5",
      "068f345f-35c4-4c0f-b47e-cc2b86d2978f",
      "be71eaa1-0ef4-4a3d-8490-723e5cbd3f43",
      "b3ae685f-d760-454c-9a8c-b6fdcb52c915",
      "5831f9f2-e394-4429-8d7c-bed745bcee13",
      "X8745019",
      "350471",
      "07548e6c-3b09-4db4-94f2-f97d2d17cc05",
      "a07ce673-a62b-4cd7-947f-803b1d526a47",
      "6e868eb2-d21e-4e90-924f-6e7e2a5472d9",
      "433b66d4-d669-46af-8b65-bc78cf30082a",
      "bbb56412-ee1e-4fa8-b824-c1fa03196fc0",
      "e4cb1f77-1c36-4eb0-a0d7-4f0cdd71bcd9",
      "fcd5f104-50b8-4d64-a4e6-756ec1b571df",
      "07d52dfe-d03a-44e1-890c-77fce20d5473",
      "a3c9fc3d-7446-4f5b-9b1a-38aa4d785d64",
      "82089243-bf21-473f-86f0-7c2056ca661c",
      "db0435ad-4dd2-48c0-bf3e-ac50cf2ae541",
      "f76f1f19-9604-4ad4-a5a8-a96550ec3774",
      "62ad6d82-7fae-47f4-8f20-cad69be4b6f1",
      "252de9c1-403c-46a5-8fd7-6a6b54ac2769",
      "da930b40-cb9a-46b5-9344-534d9a6335f8",
      "a7891650-78d9-4e7e-b26f-8e7071f2441e",
      "dce154e3-aa5a-4c98-a3ee-498340851066",
      "dc11f03f-66e4-4cb3-a5d1-930b2f445b07",
      "93257fab-1d30-4d06-8b6b-0cec3cdad4a6",
      "913ac23f-19a4-47e7-aed0-977127265f95",
      "1a90dc5d-925b-4f2e-ba35-80e24a5682aa",
      "576cef22-1e44-4fe3-bdc5-178c87174ef7",
      "0732e4de-ca98-4a0c-a26a-1d13adb67185",
      "45751a79-03dd-43e8-b1af-c81f3b6b6f32",
      "b3dea695-4230-4a09-8109-8efa56781a9c",
      "56ae3481-03ee-4f29-938f-87f7ed6e0a59",
      "d591314e-1275-4f4e-a075-f291d34c94a5",
      "014a3566-4982-4680-926e-0d2b4418a278",
      "5f4c3d1f-74cf-48d3-817d-85aaa409e702",
      "321c1a8f-5306-4805-aa51-d73a45fab690",
      "7c7363a4-d970-47c4-8d9d-4776243b5946",
      "cab58ad2-c76c-45b7-8478-894d9c023a1f",
      "d88170e7-ce3d-4287-a2a8-011578fe4302",
      "ccf97161-6b2b-4dc5-b1d4-b8cdebb21938",
      "ffddefb6-1324-4ce3-bffe-9e024e31d606",
      "c42f0c11-7658-4704-8047-468b132e5bb2",
      "8ea5b010-ad69-453e-8874-786f520831f4",
      "830faa15-ffad-49a3-84b4-5526770026fc",
      "610781c5-505d-42b8-a3bc-b849f51f3ad3",
      "6b530dc9-4de7-471d-99e5-ed351492007b",
      "343332",
      "7d0cd5a4-4b14-486e-8eb2-b941e9dd20f7",
      "45f766b7-a367-4087-8564-effdaf00f1da",
      "e7b7db91-6d13-440e-a18a-fbcc81834737",
      "ad7cf9ed-f070-4ad1-8ebd-f89bd873a063",
      "37862913-1c54-415f-8175-94b108e0edb5",
      "27e8ce1f-914d-44d3-b9f0-e69d6c4ce5ad",
      "8e43ff45-0184-49a3-a55b-2d54ed629c15",
      "e19404d3-ceca-46e0-9cb9-889b17023a61",
      "b00c66eb-6c86-4342-b8f6-b797550cb3dc",
      "d19eb15a-c0b5-4740-b97e-4c6f322b27ba",
      "f77f250d-1ffd-46ff-a9be-0878d459fa63",
      "e017e95d-3e20-4eda-b055-b72767e0fafa",
      "6af29495-12a5-4266-95a0-5f12b455465c",
      "4555ed9f-f158-4fcd-b25b-b60ffad26196",
      "9c77c9e4-28c2-4cd3-ba6c-0d34e9cc308f",
      "09c53c5f-6b0e-4f3f-b573-029494558a7e",
      "177fce5a-18ad-4f91-8af9-39d2097c3b56",
      "efd8461a-cee7-45d5-988f-b6cb8eb5f418",
      "af2d7c0e-5a51-4478-81cf-2b812db6c06e",
      "0089a133-5d6f-4d9c-acd5-5ab5084def5d",
      "44564ecd-7504-4869-b931-acea71961900",
      "992c5e01-0bf7-427b-a7f7-ad7242a0beb3",
      "165fd0a2-de45-482b-bcc2-8580ec3104c9",
      "d67d56cc-6e6c-4caa-aed3-958f128faecf",
      "5283ddf7-c706-42a1-a35d-a60b19b80021",
      "517f6df0-b7b5-4321-8b87-12799e3bb632",
      "d788c7c3-6ef7-46f1-b2ab-b835a24f4d25",
      "dae9c660-e2f9-42eb-b5a1-5c4a2a998713",
      "7a8c4b03-ab31-4ae3-9dae-087a12739932",
      "b88d96bb-70b8-4a8d-a5f6-f3648106078c",
      "0d77b942-7d9f-4c5f-af17-deebe68a18fd",
      "673d934e-4ba6-4908-9c59-171a7ed610b5",
      "55875b15-fb58-4f71-aec1-6f55a18f59ae",
      "364b2592-d567-4e33-a333-4f54b4872216",
      "c9b3fd95-800b-4ad9-b8e1-a84d7682f792",
      "63d8c5c6-f8be-425b-8549-f15d9804b749",
      "c9c6d03b-ba7b-4c73-92d3-629275d41871",
      "846bafe6-42f0-4f74-b070-8c6e66aadc8b",
      "89fca217-4689-4555-b391-eb11f2b0bb11",
      "55b0fba9-90c3-47ae-911b-9eebfb05cd52",
      "07839e96-6453-4f05-9a53-15bfa07a8fd6",
      "4434d836-0a62-401d-b685-3b3b087aa7a3",
      "60a182f8-5568-4562-9d2f-9a75b3160c99",
      "5e40ddcc-3ff4-4f10-9363-9212ddeb46ad",
      "7ab6278f-8689-4a7f-90ef-eccf600ba24a",
      "5e8c08da-c5e2-4b2b-be66-eca2abb9ec77",
      "dd373e5a-a2de-4635-a61f-c446c8bcbdf2",
      "9101615c-c95d-4d1e-b64e-6806ac75fb67",
      "c4ef289e-1bd2-407e-84dc-ccacf6b4c8a5",
      "64e121ba-b2d7-4089-a802-c30e06f55465",
      "df3cd6c3-a25b-4768-ab87-4739b59f3033",
      "7c1bf92c-dae5-43b0-9c05-772b5e66585a",
      "86c08b68-213a-4515-b104-716fb230c4fc",
      "717a9586-2801-468a-8c70-41712bff9632",
      "X8379732",
      "09388aa8-74ea-4f01-91f9-a8ff08f6cec6",
      "6315bc1a-3309-407e-b416-e37c7a455ac7",
      "2d3ba40d-4d31-4acb-9704-5f14787f30ea",
      "5c0218fb-a665-4b76-b4e5-66eca9879638",
      "78493d2e-4575-4c69-85a6-3388d94abce8",
      "72c910da-ed28-4b1e-b73f-c361b3d8bb3b",
      "e8cd6bab-9de6-4548-b30b-e97984f08cf9",
      "d0831ce9-a09b-4ab1-9ece-7e0a83101435",
      "a55c6faf-f752-40ce-bbcc-97a4617ab30c",
      "0ad8cb87-02a5-4186-9dbe-f976d525b10b",
      "d3123f94-f77c-49c5-a3cd-e84dcf784070",
      "c721285e-a745-4799-a8c7-44e0ed307e13",
      "f64669e3-7685-46cb-9e63-d3884c992cc6",
      "df42639a-4dc1-48c1-91b7-3c9915bc1c6d",
      "c8413a01-48ac-4233-beb8-8576d031fb21",
      "ec1b75a1-a5f1-4863-8ac0-28781dbb0196",
      "3cc2fa15-e436-47d3-8fd0-3eb7bd395e75",
      "036c46d2-3b68-454d-ba8e-c2d2fb03d940",
      "d8299938-b5c5-4b03-8b02-44ce7d3d4c2d",
      "9b463e5e-a6c9-4c65-b9f1-6e135b408276",
      "9fc0f4a2-2170-4da1-96a4-26b7ae2f79da",
      "ec61205b-7580-400d-9788-4027d34ce2c8",
      "d0812ee9-333c-40a5-bdac-3b577ff2610b",
      "0b44cab4-9391-44f3-a9ae-97551c23e6ec",
      "b2a4c5c6-c856-4f10-968f-c5bbfcb8ef69",
      "c489482f-cd3a-4595-9102-d663135edfdd",
      "8f68ac6c-548e-404e-b6e2-b66878197d0f",
      "a27bf032-f418-4844-879a-cb3e9e44f849",
      "6b767e60-b8be-4c2f-a8c7-f957ef6a53c3",
      "5b692c26-7ca8-4bfb-a618-93c98f0aef78",
      "959df405-b110-442e-9518-75978944f163",
      "683a9a9b-78df-4668-a4af-5d858213431a",
      "91d4236b-7470-4d61-891a-978b1b5883a2",
      "03e5b6b3-a123-41aa-91ca-8579d04e9462",
      "85057ea8-ae41-4d5d-8fa7-d8543329519c",
      "9fdd6fe8-3129-4743-af1b-969669f67fd2",
      "baa20240-3fee-4bf9-a4ac-05a07a749756",
      "082e23ad-e9c6-4880-8452-3dcc71b922bf",
      "125c2fcd-8538-4b66-9a99-4de8bae1f562",
      "9b280b12-43c6-4e39-a6dd-aa86691a4475",
      "c7cf8904-3655-49ba-bd63-848831489a52",
      "e5887173-7b68-4dc5-a173-3675d9eaf5d5",
      "97dc431e-c8af-43b5-9f7c-e0f0eed5cd7b",
      "aebf4654-c484-4b54-a98e-da349106bb45",
      "20126807-1263-40f7-82c2-75c7ca2abbd8",
      "799d2ada-f10c-458c-8711-0ed2829ed268",
      "c2fdee3d-823b-44d1-b968-bd9ba420f4d2",
      "0f87ff04-4a5e-4f1b-8957-22e8b98cf127",
      "4176a8bd-a927-4867-b729-af896846ff0f",
      "cd92554a-5eb8-44e1-be93-bf6752236d33",
      "497ca423-05f6-4e5c-9e0f-42764d442ee9",
      "e64bcd39-f977-4776-b9ab-7a689d8db21b",
      "X8393020",
      "f7c986e2-5903-457d-aeb0-e9434da03913",
      "b36d10d4-3217-46db-bfdc-73105cc1a84a",
      "4ca0ba9a-cfef-4a59-8165-47fc62f79773",
      "347425",
      "7b8e4e66-a014-4c08-85c6-dba30dda3830",
      "f656bff2-2212-4aa6-a439-06272277d111",
      "339934",
      "8e3b1cf8-f09d-4713-b2a4-a3790f9dbe73",
      "fa1703df-8e47-4615-b03a-e4811293d48f",
      "0b8a3d22-dfec-4bdd-872e-437f1ef82305",
      "X8659606",
      "f1a50250-0281-46ce-ab5e-854a19d126e0",
      "ab3ecafd-87bb-40e7-bdea-22f938857dee",
      "eacbb4dd-3975-4b02-bf7b-95995496c44c",
      "3d73cfe7-da2f-40f0-897c-c8de8cf27d42",
      "a46f8cbf-4766-467e-a60b-55b09102ba69",
      "1bc93d57-7af5-4366-a401-d4a18c1ec417",
      "01657762-4bde-4f2a-b5f7-5ad5c18fb48e",
      "854b41bd-e5b1-45e8-a36f-1426cd2a1d72",
      "339869",
      "b1972748-b55e-4ce4-97da-5946678bf25d",
      "f7a95b41-1260-4f4d-9e40-ae2fc5cc2239",
      "9d90f6d3-d281-4350-8348-1e187c92bcd0",
      "16d2ea1d-dfcd-4c95-8ccc-b21f0b12c1eb",
      "1e6d9a07-0874-42ab-a6d9-2829fa42c1f3",
      "ee860797-e440-4d92-bcb4-f0e8e1e29359",
      "0b8af8eb-d174-4c18-b1ea-d42aedf24a88",
      "33577a9b-5594-48df-81c8-fc1f0233f76a",
      "6a3c62cb-46cb-4586-8574-2e2e22de8da6",
      "58ae66ad-d1ed-4e49-8489-960e9d05f890",
      "93e776b5-7834-4c77-bf10-9681ae5ab2bf",
      "f3ade21e-f641-4aeb-a9ce-7935d1dbb47d",
      "16bb32ca-3257-4470-8154-ef4817cff5cf",
      "ec7808d1-95de-493d-a69a-09b33799f428",
      "6f1d6975-c02f-4158-89b8-1fdef5db069f",
      "4b0be815-41e7-413b-98c5-71741b89491b",
      "1d2870d9-5fc9-4642-9035-7122b84ded51",
      "c0fcf8e5-c243-4e83-82e8-b880160b32ab",
      "08089a55-c9f4-4056-80a8-2c0b68422450",
      "78d384dc-821e-4d02-b643-aa8e89cb9a3d",
      "d9707fa2-4284-453b-9281-5f67272436c7",
      "5a77a531-f7d6-488c-8622-322690d1476b",
      "856ae1f4-74c1-46dc-93da-e922673ffbeb",
      "30f64763-dbfb-4cd6-a4d5-7911c66f60e8",
      "33b3ab8c-f6b3-4a8c-87d6-e635b59f70b5",
      "55622ed7-37dc-477f-8d4a-04c24a1a8cc2",
      "adc02e4c-c48f-4656-9aea-e9f089702291",
      "d5342364-4e53-4a33-8bd9-1e9ffd61b19b",
      "bf82a638-2928-462c-ae7d-62ebb1d9d1e0",
      "d8532817-2f2c-4cb1-9a5a-0e9f034b8c12",
      "5da53f2f-a1fd-43b5-865a-afa4aac64f89",
      "5f33c42c-5e82-4348-b29e-6d8dbcd08a35",
      "6ff13b76-e240-4637-be08-7d324589b649",
      "d3a419cf-3880-4c9e-b33f-be504cf20c4c",
      "44b3d1f4-5c90-44f7-8901-a0c25ee75bed",
      "f18017fc-0f3a-4722-b5a9-4e2bbfdd1e7f",
      "e38d7893-e457-4ecf-b3a9-ac343e3b552a",
      "2d16613e-4238-431f-bf54-c5b071d4c9d4",
      "X8379689",
      "d8712be1-d6af-463d-a943-b533fa7c2a7a",
      "ecd9c886-e10a-4df0-9088-640cf0c9b93a",
      "2ef4c218-cf63-4297-a035-fe13b254df8f",
      "cbb46dc9-1dc2-41dd-b213-1cb2ddb37c38",
      "ebf5d254-2397-4040-a183-2e62ece6ca98",
      "e847046f-2dcc-4edd-b6a4-237e321cdbac",
      "40f76956-b1f8-422b-a916-7eb1780f83f8",
      "76d8d135-12eb-421d-b116-b893df5771e8",
      "451636cc-dbdd-417a-bd32-fc5e3e463b89",
      "c5a7fbac-31a4-4de3-b1fb-de28f2370113",
      "0a4426cc-7100-4db5-a737-0f06e8e44ec2",
      "fe06b000-0804-43be-a27b-7161833415bb",
      "e41745d6-b62f-4a38-931a-533d1f6c339b",
      "58d414c7-cba0-4877-acc8-b8888a3833c8",
      "018aef2a-5df4-44c6-a946-2982b1528623",
      "f678f67f-4a5e-4bee-8cf3-da07e4656607",
      "7cd3d247-830f-441b-ae9f-a1697c89bdaf",
      "13c83dee-234d-427c-9393-58f48a965b4e",
      "19a6060f-096a-4b64-bf63-a4680417fec7",
      "e2d2540c-9ded-42c5-8ed1-67c51312efa3",
      "2a502e77-d0be-40fe-8d59-4f4b6d8e201a",
      "f342c6fd-5cd5-4b44-89f1-6f0cbe8a1f32",
      "ad4c421c-1fd8-4259-bce4-7e43a4da392f",
      "60b27a7a-8c87-46dc-a519-a36e4450898d",
      "a01f12e7-474a-4b24-ba46-898ee64e04a9",
      "a46585d9-ef95-43de-9213-178f8c5ef92f",
      "7faeb22a-ee36-42cc-b2ad-618630ef57e4",
      "ec4a64db-9b72-44fc-a4e8-638981bd6d23",
      "X8380030",
      "55540542-c5b8-475a-a319-f5a09462f33d",
      "e0a73e3e-3141-40e7-a0d4-f717306f6627",
      "50f17bcf-389e-414c-85bb-03d2c2b2c22c",
      "f6bab62c-c232-4111-8709-3e424fc29780",
      "e54282d1-56f6-4fbb-a06a-721b358417a7",
      "f55bb42d-031e-4b53-bbf0-d8cfedebef14",
      "5fadfd04-1e1d-4ecc-95af-1e44236c3994",
      "064c4318-ccad-43ea-bfe5-cb12a38cc61d",
      "8f353a5c-f544-4d3a-b66e-a599c6b0b4be",
      "f368544e-ae94-4c9d-a2db-ea58150f42bb",
      "2986d31c-841c-4770-a872-680b9bbe4f5c",
      "16f5649d-e750-464a-ba8a-8191520a878e",
      "70f3ea39-a180-4e6d-bac3-2017ea31c887",
      "1f9e82d5-1e25-4586-846d-10f210d01476",
      "bff6868a-3cca-448e-98bb-f08f529536c6",
      "dfc843a3-40eb-43d0-a1f9-5c1afe8fcedb",
      "15757929-e897-4a1a-abd5-91fbe964020e",
      "23adb626-9351-47ff-a06d-cc1f1dbadae7",
      "c4a96635-a797-4d88-bdec-a05ede4f7b53",
      "0bc1a4d0-2556-4f1b-871c-749b0ae8fad4",
      "c07d9976-acee-498a-b35c-d2a28331c3a5",
      "fa72da20-f556-456b-be21-32b4bc1d0c43",
      "cfbf5ad2-9952-43da-840d-f23534c7089a",
      "5e89156c-b46d-4631-b764-9f9d72ef1111",
      "04b3f9ca-62ea-4f4e-8cc8-8fe69463e59d",
      "72b628ed-158d-4f2d-8ba5-4c8861f42740",
      "ac0a64d2-5f85-4228-a357-400f0a1c8bbe",
      "a6f95789-6923-467b-8c4e-e9a0d23143da",
      "6a495894-7a66-4195-a299-3416cc2c7aa7",
      "ee8939b6-20fa-47b3-90b6-a0fabb6a7ba9",
      "de962bb6-5726-47ed-8f40-dfa424d18f30",
      "8a576f31-7e03-4205-a0af-16b5e46cd17b",
      "ce000eb7-f5f1-4182-888b-09bf582c5657",
      "f9068cfc-c788-4992-8742-c41f7c601307",
      "2cd943b6-d64d-4dd4-91fe-c470ffe92997",
      "74fc46de-f66f-4ddf-8daa-687d3fb210e4",
      "be011323-f22d-447b-97f3-5481a07960b9",
      "b237469d-edd2-4927-ba48-df2888a07f13",
      "4bf14c68-ab8b-4ae0-bda8-de31f97d0fb2",
      "f166707e-2188-403b-813b-4f6ed9b94e2a",
      "49e0c952-295c-4863-ad2b-d7aaa892d71b",
      "89d7a4cb-ea7d-4adc-9f15-6cb3af63b6a8",
      "2082b8a7-d567-40fe-8ab4-9c75ebbca71f",
      "13cdcecd-8a3d-4a1b-8d15-a1c3ffda92a4",
      "34431894-e8ab-42a0-9458-cd15e267266e",
      "4716356d-0013-4d0f-a616-3d842c26dd87",
      "5f39b415-c18f-4608-a17b-5d3fea1046bf",
      "09688fa3-db66-40f0-b677-c646da0695d4",
      "ff08a479-3020-4949-b581-1c7c24551499",
      "341883",
      "e3379074-e357-4510-8a1a-cafabcff8d22",
      "5dd58691-7953-4849-b731-db5d2bb2a490",
      "8c8aa734-088c-4586-b8c1-12c3532681bf",
      "1556a33a-fcd8-4cd0-aa6f-09e396a79124",
      "3dc3061a-7ba7-4e14-af3c-1fc48af8832d",
      "df784c3e-1315-4f43-9c10-015089058322",
      "a92d8da3-69aa-4c9c-b037-dbb437e4c975",
      "04c47cfb-85c9-49e1-afe3-502a23facba7",
      "4a9e5253-44e6-4ae6-bda0-7d42e79d3f91",
      "d4d3877f-66eb-4235-a48f-01be6df3cd0d",
      "2099eaac-402f-4104-a51f-c4b2a6b39c5c",
      "60a9ff1e-03f5-42f9-aa01-d56fd60c5be1",
      "054d9989-3231-4b3e-a843-6263ed561635",
      "de243cbf-b632-422e-a79a-22d7de7da6c9",
      "7227b6c4-b39f-4590-bc39-962962f472df",
      "d751e23b-6cc8-4c25-ba17-055d544627c6",
      "d6bafc65-8a82-4b0e-9f26-d6a91397f36f",
      "7bd5cfb3-2572-4c91-8ffd-eb06d32cbbf9",
      "740c6a97-1cb7-4038-be50-be940849ca16",
      "72e96451-2d1d-4988-92a8-40988ae97081",
      "b07bd2bf-3c0e-4df4-9db5-95ff082c0228",
      "daf0d6fd-f5fc-4420-9969-0b0a2881b618",
      "c8e880d2-911e-43e3-aea2-a909ea378d84",
      "b6f5caac-92d7-40d2-9572-af58e7b7319e",
      "59e8c38a-c52f-41f7-883a-8d25e8e58adb",
      "5f50d89e-e2e0-4dcf-9dd2-09c8efb51ab5",
      "e22aa10d-9af0-4ff8-a92d-6883f6e7df60",
      "cb202bde-4a0d-4e40-98a0-7d829f7eb359",
      "24bc129d-dca0-4166-bf95-d9b7798b9f57",
      "ca965826-c6ad-4e6a-b32a-fe563ce3e22b",
      "2e3fb37e-021b-47cf-98e1-28b37d38b087",
      "644349b3-0fcc-4ee3-ad20-43414c52ddbb",
      "1877a8e4-844d-49db-90d8-d7e311e09458",
      "a0c19498-678b-4017-979c-79844a4f5da2",
      "23925301-d88a-41b4-a880-f918c7f50dc9",
      "f21275bc-b8b9-4e54-ac53-ed5e37fbd5a5",
      "20936af9-356a-4ef5-b5e7-c07f76935928",
      "de333fa6-b0fd-4a09-8fc8-b7756bcf686e",
      "b2c8a3a8-8110-4043-820f-7584d00954e9",
      "347416",
      "44835f19-c93b-4a8d-9482-a7284f872269",
      "182799e1-074e-4a17-a348-2d403f594f6e",
      "28974ea1-7d18-403c-b0f2-7f5842c77c5e",
      "cf24f647-69e4-44dc-94f2-bd42ad5e2b57",
      "e9717c49-dc87-482f-a62b-cdb04171b9f8",
      "b55bb690-81a7-464d-8223-d041a8b53066",
      "75da87a4-402b-4e21-81b8-648baac7df03",
      "8f187ed4-b450-49c3-9d47-95f3c8c39cfd",
      "334d359b-af95-4b8d-9542-fb95f4669848",
      "43d6d2ee-7af0-4b9c-a936-8872d0a73695",
      "5301be71-0054-435e-a4ed-5597e5d661f5",
      "9c9aadef-74e7-46d8-adaa-d8ab6f3527ec",
      "944ec6ce-187a-4e13-9c87-dcfd32567e98",
      "d8a7f2fb-73c3-4ef1-8178-554a509746e9",
      "faced5d0-8953-4c79-8307-fb66e752b276",
      "8685438a-6f97-4664-a5b6-cbe08442a004",
      "0b27fb5c-5f41-4782-9357-86813fcf1862",
      "53d52f7e-fc99-4e8b-ab9c-9295ac4a9236",
      "1a5a9595-e276-4a56-a4f1-fc6b7519f10b",
      "d592b60d-2b80-490a-8ce9-2cbbcda69fc2",
      "7eb09b89-5e68-427c-a42a-4d2ba7fff635",
      "9ac2aba1-d6e6-448c-bb58-f3f78fccf0bc",
      "d8ebadd0-1673-4fd3-8c88-a1d4c1b03d02",
      "34a9ea92-a4b2-493d-bc4e-84f9a7949f19",
      "84c40f2c-6ef9-4866-9ca6-abae2f284f73",
      "860a0bfc-d90e-4c1b-bcdc-875225f67459",
      "5dbf93a8-e502-476b-83e9-c109e2fa34f8",
      "6ab2170f-3f73-4d47-9bc8-9817e41bacaa",
      "ea591cdb-087f-4685-b97d-8de70a402ef8",
      "bd93dd74-a2d7-404a-b320-952b00d815e6",
      "de9f0a5f-b8d8-4f07-a385-46ecc3e17010",
      "e197f6e2-e8ef-4989-9dd3-93d2b5903a27",
      "2bcbbbf6-a86d-48fb-b403-1d25c6e06c97",
      "b8bd88f3-af03-44e4-aa74-1d7120310826",
      "bb6a0a26-d32b-4bb1-856d-7a2e4ab9c5fd",
      "b7a59ad7-456a-4781-a3a0-ac4aeb4bcda7",
      "e15b3c54-8ebb-4645-8545-61fd06af09b9",
      "facec427-790e-483b-bbbc-fafe6d967ebe",
      "2cbdf6bd-607e-4da7-b47d-fedf7c46243b",
      "36ce5b94-9b02-41f0-a95c-cba6c1d26fef",
      "6c761d09-9f4f-4d01-a896-110d9aceea59",
      "f51d2288-9fc4-44eb-adf7-e2ad72681616",
      "341f185f-b393-413f-9d30-47593e99fc14",
      "7f25b562-eab5-4015-adc5-ad6a5bc76e09",
      "9f2b54ee-c8a1-48a7-ac16-d66f3b51c044",
      "c34d2022-e06b-4ea0-b7b4-f27766118ac2",
      "8d3bd76a-25b1-420f-a69e-5a806bff4c8c",
      "189ff0b4-ff93-413c-89fa-adea00ddd2c3",
      "08ce3471-efe1-48cf-aae6-b018bb4ef7ed",
      "592cd999-c65b-4cce-8268-03c21791bdb5",
      "5d6544c2-586d-468b-b2a1-622b595d10c1",
      "73c3f50d-1a23-4e57-b627-edb3e499a9c8",
      "931723e6-28f2-4be7-9f3c-20e5d755cd98",
      "f21e6d56-11d9-4d70-a319-2cb8c15a170d",
      "050a6f1d-7298-416f-9694-eec5f81394e4",
      "7ce7ed41-7159-4fed-a6b0-17c0f99648a4",
      "a4d32966-ae3b-4bf9-9294-47c2f9b781c1",
      "2bb9bcc5-9b1a-4d9a-97de-c2991e5b0e05",
      "7b0f031d-19fa-4289-8115-9a14b1bf445e",
      "089e674b-c232-4263-9535-c5f03b2fd821",
      "b183057d-cc18-441d-9ebd-79ba850f36f9",
      "bb7ccae8-ab7d-44df-8a55-679f39c29a3d",
      "504b7d21-615a-4244-a305-395157fabc3b",
      "c3210302-3dae-409b-b6ab-f451391d675f",
      "c4d4c613-0692-4454-abfc-5897522c6e7e",
      "1d3d6602-4ecb-4397-b368-c4e5b454175a",
      "06e0f731-d983-476f-a3ee-2edf2553eb11",
      "343226",
      "e5930abd-aa66-495d-b490-245baa5c9833",
      "d4caaec4-cccb-4b0c-971c-eb92995de8a8",
      "faae2976-32bc-4b3c-be3b-d93399c5c3ea",
      "65fcb2e8-b1bb-48a2-b8d8-93e00d2cecde",
      "8fcd0c95-6ec1-4a62-8701-8da19662719d",
      "X8766957",
      "47b7891e-0b62-4bc2-8e33-8210821dcf6b",
      "4153c66f-e122-46ac-98be-f5aab04e0d4b",
      "42a21e6e-8e8d-4d7b-a347-3a6558bb66b7",
      "48302ae5-08f8-4ad0-ab1f-521611b978cd",
      "d524a5c0-50f3-4a8f-b1dd-439965abe431",
      "503b4c13-0b7c-4b6f-8d28-c48c2af86b1c",
      "ed5ec037-92af-4161-87b1-7b5201f0dc39",
      "0c86be52-5734-408d-ad7e-50db20314aeb",
      "a1f82d82-a906-4143-aa59-9ba0d02394ea",
      "6393961b-6697-489d-929b-0654f4410c8e",
      "1ed31d00-0afb-44b5-a3a1-f37c658f2952",
      "0c356633-5d42-48b5-a3ab-d554a210c913",
      "692aaecf-1484-4adc-92d8-e7c07d75d7d2",
      "5241e5b3-4ab5-4190-a6a1-a99ba6bba0d9",
      "78ae0561-118f-46ac-b753-d5f1f848d020",
      "d80779a3-4365-42c7-b3e6-b1ee862d5ba8",
      "bb9bce60-d5e0-47e0-9ee3-6895cd837d77",
      "44b3caae-7dec-46cf-af99-436b339812a2",
      "4641ed0e-4d4b-4412-a1b5-961365d61343",
      "9c6b0fff-61ac-44ac-8a31-f85e87e057d0",
      "f6b4b661-5b9c-4bae-a114-1001b90fb809",
      "663f30c8-90fa-42d3-bb92-c57323f67248",
      "7a954eae-0ec2-4d4a-a144-75b703b43183",
      "073d0d96-4866-4d27-b213-fd08c45d29a1",
      "078dd7b5-8a53-4f05-b145-fb8764ddfe1e",
      "6f2e2a0e-bfac-4fd3-8034-1cfbd6c6637c",
      "b9f40fed-9c78-4711-a0b2-f328180745b2",
      "1410f4b0-1c17-4397-bcf3-497ce66c12ee",
      "5a651d20-b197-4128-afee-f44948d6332a",
      "a687b513-830d-4f02-aab8-76eabb6c01bf",
      "bb6ed406-f5f8-4d40-b44d-9865659f32d2",
      "63907e16-6f56-4bea-a0fc-277ab6389bdd",
      "554e20b4-aef0-412c-ab23-a3e83dafe1fe",
      "998a618d-c95a-4874-ae24-d00310c00133",
      "e249f047-3c86-4592-ba60-9652a945cf74",
      "d49d9d79-46d6-4f9c-8143-96ef70deb8ed",
      "eddf0827-2490-4d88-9ffe-7afa52c58594",
      "e150bf87-e55a-430d-9c7e-0257a933e0c8",
      "830529af-3638-46f3-9d1d-bab0a8a4d1e1",
      "8f1a1505-9eb1-4eff-93b3-c95f898a8db8",
      "86b02108-8d89-40f4-b310-645150ea464f",
      "eb582065-2e92-458f-b87d-fb1f4d99a3a6",
      "58ec8165-40af-4dc5-9573-18bdde4b307e",
      "a3b656fe-19e4-4144-b1d7-c80ad4c60c10",
      "e2d863bf-de59-4132-95af-a714739483df",
      "343821",
      "92d7fc26-08b9-4925-92e9-4ea41b241589",
      "1ff5ecbc-64e7-4f31-a5e7-6020426477e9",
      "3ec9d072-7813-49bd-b403-89b1d79b3d8b",
      "6f8ff399-81c0-4f6b-b862-9852180575f4",
      "a9368049-a2c6-4e5d-8ec7-638403a65369",
      "b39c2623-14fa-4a78-9de7-a5830aeabdd8",
      "6dd129dc-97a4-46a4-a3ac-8d8937741832",
      "b6c067ec-f8b1-4e1f-8ad1-abc6d53b1355",
      "f5e01041-3ccc-46fb-b228-2c8400932a56",
      "0b92baf5-5c3c-4a23-9d93-601e852fed36",
      "fce62c88-2965-436c-8eeb-91b795124b1c",
      "90505957-61e6-4668-8c55-17db2b12abf0",
      "ea79d139-b2e6-41e1-adc7-15a057bbcbe4",
      "55ea3253-41fd-4d57-af4a-a2a13a28f954",
      "343986",
      "bb283465-04b7-47e0-8267-b90bebb2981a",
      "f2953a18-ae69-4c0d-83fc-600fef52f8ae",
      "596356ea-6a06-421c-8d1f-7079ba44b0bc",
      "c7322656-c004-404c-a09f-f5f4987a319d",
      "2e68c704-4b46-4462-a854-b5948c13ce27",
      "b57200f6-5138-4709-ad64-09c9117cfd2f",
      "d41d89ba-ca6d-4ce5-973f-25590f1467cb",
      "a866b177-ab2a-4584-9470-a0d1cce70fac",
      "e804b983-f82a-4233-90c4-454ca767f3c6",
      "9e82c402-194f-4303-9a5d-e406ef711804",
      "6c3c56d3-7e0a-4d49-b9de-9b1c877cf0f0",
      "a9389b8b-df39-4f27-a2f6-18504603b37f",
      "d6f7a8aa-67ec-4726-a795-c4681ba48f4d",
      "7bba9eb3-f774-4b5f-9601-7ebb43dd4f6b",
      "b1081190-25d4-4289-8c85-9b7d1f41d296",
      "642b878b-680d-4d77-9371-451f21c5f30d",
      "8b20fcac-99dd-4231-9c93-daff0400dc28",
      "af92a6ee-3109-459d-ba8c-198acfc2185b",
      "e095cfd3-3dea-4f5b-abff-2aab367893c0",
      "332337",
      "1e2ad1f7-f8ca-4955-975a-c228f97d5229",
      "d9685e07-a10d-45fe-a8eb-5de235abd532",
      "5f5a7a48-3db7-4787-be17-c5aadbf95713",
      "X8766958",
      "99822a2a-57a3-41c7-a681-5ed74719efa0",
      "9f25c5a4-cf76-4f36-8ddf-6a8405948b82",
      "be76e3ea-7b71-452d-b7be-f5e6d93b3860",
      "5a9b8132-ebd3-4deb-b6e5-d158c7108033",
      "295919bc-68e4-4db1-9dbe-cb672017cb5c",
      "4deebd4b-923f-45cf-9ff9-e71506528150",
      "8d80f836-e04b-4a84-8910-01a44ac2ac8b",
      "X8393112",
      "ab069a9c-303a-4a27-8c16-c578c9843f74",
      "f6487fbe-5bd4-4780-9243-c9c9a70ba83a",
      "ee9e4142-2a33-4d6d-9b2e-180eaf472fd7",
      "be2980bf-dada-4087-ab34-264bf86ac7fc",
      "3da87d0a-54a1-4fdb-95b4-1c61b08835d3",
      "053d4787-d014-4ed4-8e50-26a0c991e72b",
      "02084bf0-61b5-46da-a919-9edd58de8758",
      "0a93473d-dd30-4c07-bb52-5c27c6c4a5dc",
      "1b1541f3-88cd-498d-bc5d-068ca8f58c48",
      "443e9bfa-8a3c-48e5-9645-361f9e5f8412",
      "b0c2b9bd-bd0e-483d-937d-baff0fc9108f",
      "91d7b369-56a0-4cf6-b0b4-a27b24414682",
      "7bae55fb-c777-4c35-88c1-6b1bfa3a58ce",
      "f52427a8-5282-4aed-ad90-e0e06c621ae3",
      "824d368f-90a7-436e-9b49-08b6dc844ba3",
      "6b1aedc8-22ed-4367-8822-9e4b1b65667a",
      "62d97915-a69c-47fb-b73b-21280d60fabf",
      "5c5d1424-035d-4f72-886c-7a46ae97c3b9",
      "e37ff63e-0b23-49c6-927c-8595ea4779d0",
      "3c5e2707-c7c2-47be-8557-8882821c43a1",
      "e1eb59bb-6940-45b5-b7d5-7f52ea896754",
      "6c68b1d9-8601-426f-88aa-938b014ced4e",
      "dff03b62-6070-4882-bd55-8621c7d835ed",
      "58357d6e-616d-49d8-bd40-749b95d38da7",
      "ce82f038-a31c-4dfc-a5ff-752296559fec",
      "35254bb4-d712-4142-9cc8-d6e52fa10a68",
      "cade67ff-042d-4a2a-a46f-357f54be6fdd",
      "66f4747e-e671-4220-b1aa-74b3db1f526c",
      "666cdc10-31ea-4bdf-b950-18032a755599",
      "667cc58a-9d34-458d-8634-a7f85c3baa91",
      "6d46db65-d5cf-477c-8028-3d2edfac7c9a",
      "fd09853d-1cf2-4488-8595-c93f67ad30ca",
      "8d4611c0-7c16-405f-a4df-e3bd5caf1673",
      "f3534302-6c12-4c52-a463-f05c55c64973",
      "e1ac8650-91a7-4c47-936c-8208398c9091",
      "d29e5629-6ec7-430a-b548-9a02add2a565",
      "fe245650-5d31-4c5a-8911-23e9f94f3940",
      "1eb342de-edfc-4dc9-8eff-e20338a06656",
      "b04d9eef-36b2-4e67-995f-758669f48569",
      "8f56dd84-2a40-4b8f-9112-2be31d8bdc09",
      "63e8a71f-8477-448e-9398-1411109379a6",
      "ae9e8f86-4814-4593-904d-78658e69567c",
      "997f7f55-bd08-4b18-835c-22ab5580a691",
      "8c8f2b07-4ff9-4068-873f-bf8022b922ea",
      "7ff96f85-eec4-4370-bdab-4f47f53f8301",
      "64a64ca0-9b50-490b-b66e-751f37117f32",
      "b8fbd184-4264-4925-996c-e96654fb6212",
      "feffd6b1-43f6-4673-8aee-69f40cb1931d",
      "c246f756-b8a4-4de1-b473-78b063b45ec3",
      "9976a6de-8cb1-4a3e-90af-f810d09262a7",
      "6a9fc7fb-f5cc-455a-9be5-27546afb84c5",
      "426afe92-c9ac-4e5d-9d2b-c4008ddfea85",
      "c8ba2a51-23df-4118-acac-65c7e973a1b9",
      "d6559842-0a71-4710-ad46-58331bea6f16",
      "bcb23a1f-aa7f-4615-b1df-1a835161ea5c",
      "2f4922df-497a-47fd-bc34-4679c9abf0a7",
      "99a38c19-5d2f-49c6-8a29-765a6e9d0090",
      "dd6d3482-9cef-4914-9ae6-0a3b51017542",
      "ff62793b-8d01-41d6-8ffa-1a2f3caef031",
      "022377d5-ad63-4572-873c-a3e0dbafb76f",
      "a615dbd7-0f6c-4499-a792-180013ed8806",
      "7d86a3da-30cc-47f6-b8c2-176aea2e6ce3",
      "c6efe8af-5512-4ccc-a2a2-fa3c26d7db3a",
      "e3541551-1047-4a39-8d3c-dca0fe5878e8",
      "1baeb308-9d4f-4953-9e84-d88f69d51cc5",
      "907e33ce-5475-4f6c-8b96-20259ae79eeb",
      "64d61a14-aabd-4116-bc01-04cc35cf8ed3",
      "3c1c907d-43a9-46e9-b145-653eb9738b69",
      "695a4e7e-f7cd-4540-b866-9f23aa6ae2fc",
      "5b51fa7a-7613-4897-8253-0427c94cd97c",
      "X8766959",
      "ec44d4ec-a51f-4bad-a2e6-d52d8e8da801",
      "553b7e6b-faf6-4c64-a504-800ce8194c97",
      "68db8b45-43cd-4ec0-ac27-902fa15ab917",
      "c6e9b194-79fc-4a4d-bf4c-0fe159e7cde6",
      "7be79a55-d0e1-49c0-bbeb-d3dfac611c15",
      "0d375e22-f5ed-4a0d-b20c-f15b28cce896",
      "d48e0a31-9be9-4c4a-842b-14114e3798b2",
      "220887ea-e346-4bf3-a752-d0fa829b3d3c",
      "3811362f-8300-4c4e-b494-619669426681",
      "734a0f12-1808-4c92-b1d9-3c41fbaa1438",
      "82a4d941-7352-4b5e-bc06-0f0a442be711",
      "7cd0808e-c950-4abd-9600-438ae4ca4c04",
      "8a244311-4932-4605-b465-e9a99cbe231a",
      "1af5775b-3d49-4546-9a3b-4e3fcd60bdad",
      "6aef40ae-e1ce-4a03-bd10-5ac64df3f4f5",
      "02b751b2-bb06-45d4-b466-1b4f6077669f",
      "32a420a4-e8ca-4745-8798-fd1ae789d089",
      "e92a5a52-5e0c-4e60-a174-5f3853aa1a72",
      "f88eb5ea-7290-432a-a427-4002e9cd7de9",
      "339818",
      "2cad5344-f7bd-4011-9024-1159230bd277",
      "3d43481a-2e0b-4b78-924a-882a8873a698",
      "f819b037-b891-4c1d-93ae-60715d56a77b",
      "1f88d714-807b-47c7-bb5b-1594374a9916",
      "80144e02-7ead-485e-b9dc-789f61f51dcd",
      "7dac54c7-ebbb-49a1-bdce-9c9fcf44aca6",
      "da95e48b-3a47-4ef1-9326-4b9533304ac7",
      "9b26df3f-9870-411e-938a-3bdf6b16378a",
      "917615f3-539b-4439-ba2a-cac026501ad8",
      "350522",
      "bdd80ff0-bac3-4cb6-9854-6a3c702a095d",
      "80f626de-00cb-460d-988c-8d9d23bb3d59",
      "3929c110-7a55-4987-b255-ed1832e664c2",
      "f1d0074d-4410-422c-9491-5ad532a0fff7",
      "e125e553-e5c2-4fd0-a50b-123fb1e98f6b",
      "8a7b5f11-924c-47ce-8f3e-29b92620ae67",
      "1131856d-c3e5-4425-b0f5-034abf127989",
      "1361aa73-936f-455a-bcd3-460f28877148",
      "350434",
      "9f11f227-9f91-4046-ba0b-77594635aed9",
      "1df037fa-268f-4f3d-a027-12960982e5fc",
      "593afae5-41cd-4e24-b77c-ac985b677b62",
      "64d4b27c-82ce-4928-bbc0-ccc3684166d0",
      "41ddf56e-1873-4462-8366-96f1eaa0c707",
      "34a52593-993f-470b-a36b-cac3b8510a22",
      "ca0feb16-eb8c-4368-b70a-101a5df013c7",
      "8039ff56-8679-4a73-bd71-0fae1f876c22",
      "e81f32a5-4d4a-4a3e-9f8c-202950aa9627",
      "f487ec1e-3596-4b45-9de6-c288e98e5f3f",
      "7f9ff9df-ec25-47c8-946a-3622e261f39f",
      "6e536dcc-892e-426b-841d-19ee912e64e9",
      "9cea9392-3dbf-4b4e-8986-449801011ab4",
      "c582d3d0-fc95-4daf-b4cb-b72f4520ff9f",
      "b1dbc652-c3b7-4b7d-8e85-ee2d46a0bc60",
      "597b596a-9720-498e-a936-61979cd331fd",
      "42dd7615-61af-461d-8dd5-a180a6dcff2d",
      "1bd4eda3-cd7c-4d28-bff1-db8dd8815e2f",
      "e8b29616-5e64-4482-8239-df519522b47a",
      "ae710c7e-5f9e-4423-9651-2a33547bf6e9",
      "74ba48e7-d944-45dc-9e09-491b6d146ad1",
      "9e72c30e-92ea-4bd9-9b08-12a894cbc296",
      "dfb9bbd6-2261-442c-aeb0-7efe59950946",
      "e7496181-feb0-4875-bbf7-30f7596e5392",
      "7ea3e890-171a-4753-9561-96dec5ce5f17",
      "f7c8a6c1-a71e-46c5-8775-1db56eab9015",
      "1dd2e8c3-948d-47ea-890b-990cd1e31b65",
      "4dba220c-bee7-4cea-b48f-3a6918470dbb",
      "a3b36cb1-ad33-4a9a-bf03-c03069f1c9e4",
      "7a5a8678-25e7-4155-af61-51787aa29e28",
      "3d1efaea-43d2-4ac7-a771-e516065350a4",
      "2e7f1e1d-36d2-4878-b5ae-bb11a58a8628",
      "8e9ed5a0-5986-4560-b369-0dd95c86c568",
      "b4838f4c-43d0-4c61-bf11-49b2ba2e9114",
      "4b10c9a5-c531-42b9-b892-e703f5a5d61a",
      "27dc2037-b927-4868-93e6-5f45a39015cf",
      "c625f44e-92fe-44cf-abaf-887be384d716",
      "cefad585-461a-4db6-9320-dd6bfa546178",
      "bcae924e-8091-4a2f-91da-bc5251069720",
      "f1f1141b-0b5e-49eb-b43f-ba8e4abcb70c",
      "72e9f0e4-19e5-43f3-b620-43ff77754da1",
      "88c96927-111e-4cc6-b7b9-a1e70db908b4",
      "8a9558c7-3f25-46a3-85eb-65e2c392375c",
      "94fa4b7f-c292-49e4-b292-eae729a95bb9",
      "c7b089bd-b07b-4b31-870d-6a7bbe7c5e8e",
      "6f73ee79-9219-4ad2-b1b8-74395bf53899",
      "93b03955-f4c4-4e7b-b769-dc73b33fb106",
      "79bb4361-89e5-41e8-b392-b19a2665db42",
      "61b658f0-f97d-47dd-88a9-fbdf47485ce2",
      "8a463f0b-2b20-45d0-908f-db9a5dffcaf0",
      "21a88cc4-1148-4744-832c-caa54bf36094",
      "74f7edb7-b57f-44c4-b4b1-82e1e1e92c66",
      "9e2a69a3-a7b0-42be-95df-9f1bbb22b9be",
      "4384daf0-219e-406d-b338-6d99ac249a68",
      "73f60294-6050-42f9-8475-b09a0e5c4d0c",
      "a8628672-9381-45a6-9c2e-f8a0eb25a973",
      "0a3908f8-954a-4c1d-9e70-b1c54e002d64",
      "b52fb4e8-8260-4b43-bdc8-6f7146fea1db",
      "2c492310-ce4f-4def-8da3-f84160a07d4a",
      "dcc2bb74-36cd-469f-a633-f89dcae44473",
      "9421e9ff-a8cb-4bc3-a8e3-04777b36a95a",
      "f02a9791-10fa-4ddf-8120-9a45f2ced65c",
      "5a185a3e-9a88-4196-a357-ba5b33a1dbca",
      "55aa7df1-59f3-4dc7-982b-42c0a32fe0e4",
      "668f9c77-d9e2-4dc5-bed1-491bc00075ec",
      "cce335df-9945-4ab1-a45f-c615aefe4ba7",
      "172fa2d4-9ba1-4f65-afb9-cfc8b2d6a711",
      "274f2c71-a430-45ec-80d1-36ec26043f43",
      "555a8c85-1a19-4a86-a6ef-af4844ba7bbe",
      "fe2a4f89-7b96-45d1-bce1-faa4e6eb0b65",
      "dd96ed8a-5b2c-4f9b-a66c-c33109905e8a",
      "3e812d4a-d0da-43c5-aad0-727ab586a184",
      "bb5e3a9b-1524-4699-a08d-c2f5f484f916",
      "71d61e6e-7310-4b14-99c9-5a15f82fd3d8",
      "9d7fe316-3316-418d-8cbf-8afe420bd1bc",
      "a8bd0028-f94a-4291-837a-25a9c0bbc300",
      "fd0796dc-011a-4583-b041-fdd170d5a003",
      "38cf5036-1e71-444b-a550-cb0a7e3aab04",
      "46ef5108-2551-4a68-82e2-213aa1669e7f",
      "b9e89e6f-16a8-49cd-85a0-00bc5a899461",
      "63e913bf-a27b-498d-b971-d24e5e20df42",
      "ff4bfe80-15bf-4458-b8a8-2a1777e5f578",
      "38e856e3-fb4b-405a-bd73-12a5cf053ab8",
      "6f05d24d-36eb-4319-8a7a-324d773375b6",
      "d1cf3a26-80e8-4755-9b2f-eb36a3ba6374",
      "350435",
      "d38652d7-7647-466f-be23-1327914f2e50",
      "e275fa88-f433-4349-896a-03129592b26e",
      "300aeba6-ca2d-43be-8fd8-de177652a413",
      "4beea402-55c3-4b78-b0e0-95f9e9ae9dc0",
      "00bb66f2-2456-47ee-a70e-908b7b2e9ffa",
      "1821b5de-fac5-42ee-ac0c-cf1f27fb92dd",
      "de0f3725-817e-43bd-834f-10f368c58ca3",
      "2742d65e-e421-49ba-b4c0-ae60eb10a4ed",
      "2d370f94-a5f5-45a4-b592-60a5c32c6abd",
      "20bc7e61-c603-4dc4-b9c0-4d412ff803ad",
      "5d4378c9-e088-49b0-b97f-9aea3296a76a",
      "f9fc7601-aa2d-4bc0-aeba-edba1b396322",
      "8e83f8ae-962d-4f81-8cd2-52781cacfca9",
      "9b41c212-0f1d-49ee-999b-ed69153697a9",
      "b6d008ab-40fc-4c1f-b2ca-3040fb510deb",
      "a97662bd-52ba-4539-9d18-119f2e418ed4",
      "65e29ab2-31d5-458f-b67d-adf96c4f159e",
      "72139eb2-0243-4a15-a5db-aca6f37e9bc9",
      "75cc05a7-9e04-447d-b300-72a3dc001f13",
      "852003fe-9307-4fa9-aa2f-306360d8eca1",
      "45fecb0a-5bac-410d-be91-9b36328aaa30",
      "f880dcd5-70fb-4d88-8754-2a36193f15bb",
      "8451cd1c-f018-4063-a431-47d55547bbc2",
      "6558e8c2-52f9-4e06-b742-1af0ceb42653",
      "d1ca55ba-1022-4f48-ba30-2dbc30ae785c",
      "c65153a5-57c8-4ad6-90e2-98ef14dec0b4",
      "8f886af7-520c-4ee8-a33f-e306ce38d976",
      "d78b0ca7-f603-41cd-b21f-43e931f0ed57",
      "4aadd7cb-7cb8-4c13-8b2a-c2831ca458ec",
      "9c52fe34-0aca-41ba-b1c9-efc09bc1a456",
      "f28072f8-f5ad-4d6c-baeb-6969c365485d",
      "81db5967-0a4a-4416-908c-da50eb06779e",
      "03a84fcd-4087-439c-b322-47c5a16ad398",
      "2df0ad05-b5a4-43bf-a223-fbba471977b5",
      "478477ff-ffd7-4cfc-8b81-7d1e0174d008",
      "e7e0ae28-e550-4f20-af16-8ebab34fa569",
      "15c6b17c-b6d3-4776-9e8a-62bb27b46472",
      "b9a22e78-95f5-4e39-a6fa-bcd359fab6c0",
      "1295f3b0-31f8-430f-9bda-5c02ab97d4e7",
      "fa0440b0-ddeb-47e5-9f27-283541a349ed",
      "38d00c90-27c6-4c05-98b8-435131ac30b0",
      "645b183f-ad0b-4cfa-ab27-14432252bcc7",
      "c429a684-a5a3-42aa-bf38-b1d0dd005060",
      "d7159656-ba19-4a6d-b045-b704f1a518a0",
      "dc809c0f-8009-4c0e-a1f5-097bd3f2f75b",
      "a1aca4dc-efde-4526-85d4-5ec75f72f20b",
      "730a4ed6-a0f3-4160-ac54-894b11fd037e",
      "f1f6d962-d9ed-474a-a276-5cbcf48701b5",
      "6813d9ef-574d-4714-aec7-c0cf133740dd",
      "3e5b6549-b206-4405-8c9d-0cbb0a084b0b",
      "75d47f42-e0df-4489-b40f-e3aeb42c5f50",
      "ff421789-ef38-4813-888c-7755e30b32f5",
      "7b676520-2547-480e-a848-816586665e45",
      "b9e9abbd-4e8f-4601-8f1a-66d79a4bfcc1",
      "9e185674-fb28-4592-81eb-ae45ae7de86b",
      "00f84d74-a246-4dc9-8667-685b83523e95",
      "6f26663a-2916-44e7-a4d9-69f47073d32e",
      "7839847f-be11-4a8a-a16d-46d4f625eaaa",
      "c0cc6ad3-298f-42bc-b6d8-0b88be173f4e",
      "aa5bd34a-9353-476c-bc95-148b8862d3f2",
      "ed9d5d5e-5f36-4303-b499-e1890605545a",
      "138e7557-ea98-4ad0-80f0-49f7f9386bbe",
      "0d8dfbfd-3462-4bb8-a463-772df0a2517e",
      "5d8877bd-d757-47ed-9948-f46c2c8845ab",
      "b56ed610-99e1-49c3-b5d2-34c5b249bece",
      "2db16ad0-4308-4ace-b0ce-7e4d254d41f0",
      "fec0ad31-77e3-49fd-a6dd-f71b132d59bc",
      "7b4ba688-2c10-4e8f-a577-8df5d71dc48e",
      "0829e356-918f-4bc9-bd25-df9c9bdd74cb",
      "34198d77-4df1-490c-807d-6aa42a785a45",
      "401087a8-f1ae-42a4-b3e8-2368c580f475",
      "0c52a467-02c9-4d8f-ab8d-9f7ed8843124",
      "054dc1ea-b9a6-4839-a121-af6021260d59",
      "08d74573-636b-42f3-abdc-c118909b9343",
      "e7f92cab-a210-442d-a5a7-315674e22e41",
      "90003029-f305-4451-8ec5-6bb1b20b49dd",
      "fc73bc01-9a42-44e5-8836-d9e797df51ad",
      "da0b5c99-e01e-45c7-a417-9880908a1f24",
      "09e0fca2-4850-4782-9c63-b84967791b67",
      "8dd4cacb-9a11-4d28-9aea-0edfffdbef5e",
      "034fa537-7700-4f58-b292-f75faa26e098",
      "bb2d7458-425a-42b6-aa5a-98d673c263ac",
      "b5cbc12a-408d-4b27-bfc2-414cfb9dd4dc",
      "3c90ced8-e9b3-4d37-9859-95a3704602c8",
      "ac7b4d44-c84c-4fd1-92b9-abe05838ec5d",
      "eb788d18-6390-4757-b66c-848ce6de233a",
      "09854834-d967-49ee-b625-93a7abb0208a",
      "36ce0b46-9979-4904-9352-2e06f709943e",
      "dfb965be-4a1d-4245-8833-d419af24f644",
      "8dfc68c0-222b-405f-8a8c-1b6c57c1d927",
      "20beb16f-46d2-41f8-bf3f-846f2cd61fda",
      "963b820e-0b17-4f90-a168-4be52d920ab7",
      "61dd2f3e-d2c0-4433-9eb3-e3f018c91fb8",
      "264abf89-6305-4633-8ebc-9224a655af9e",
      "0aea50d5-0605-4f3e-8877-b96c312c9717",
      "fe629a9e-b0d9-4a21-89ed-6bb8ad5693f7",
      "153e8671-86fb-4cf2-b5a2-e48859311806",
      "dbee0658-2fa8-4877-8ecc-916500834f3e",
      "df60b117-2a7f-4b49-929d-7d642c6da58a",
      "bca442a4-667d-439b-a8b8-31661c7d5e8a",
      "020954dc-439b-41e7-a811-fc506b799b01",
      "463309a4-eb4a-4de0-b1c6-9d78743dd51b",
      "55bd6da0-9d40-492a-8b7c-2185fcf4502c",
      "7ba34afe-b9cd-4b53-ba3e-5bd1ed423ff9",
      "186e7bb9-98e0-4adf-9979-d03c3982025e",
      "62907167-b9f7-41db-8b30-1bd1d6ff4fc0",
      "db0fefe3-c4f0-4d59-8005-c4fbe4e0c4e7",
      "92fc62c6-0833-49c7-bb9c-b76d517e2b77",
      "343605",
      "21188d95-ff45-465c-9ea9-a3fa0d433c77",
      "d032dfe9-b81a-4a86-b6da-4f82428f8114",
      "93f9ae33-2acb-4f07-95ed-dc645f219bb4",
      "ac7c3d4e-b36e-452e-adc9-609ddf09ec3c",
      "a546577c-1b56-4f3d-9d6e-503f7afd7692",
      "ced98c4c-a10b-4630-9fdb-b60684ecbb3e",
      "bac86500-a452-40e1-883d-1fe0bd2a3100",
      "88351f4c-6b96-496d-8baf-1b656cbebf37",
      "2c11cae0-a3bb-48ca-b27f-8f44a92fbdce",
      "0056525c-48c2-406f-9ca1-b627bdbe3a3e",
      "d7f91b7d-378f-4193-aa29-886c306f7e54",
      "bcd09b58-6980-4de9-a845-a1008b33df69",
      "b19a26cc-ec5d-46db-97d7-b0deda4b34d5",
      "1c7824d4-c21b-4c9f-ad56-546cc41b9612",
      "9ddf8a41-fe6f-4b4a-8147-c8cd785d3355",
      "460a2ce3-a4a0-4313-90d9-ea1cf9d091fe",
      "56ac2980-62fe-4652-83c2-bd9cb28c1546",
      "86db0048-5926-4df3-8352-1b7b5b64b2b7",
      "ac1dbefa-d2c0-4b33-984a-98d7c71aba71",
      "e837f671-a512-4da9-ab4d-d4468fbfb35f",
      "059a7e7c-329c-487b-881a-a37421cabb99",
      "c4178f61-f787-4ae0-9bd7-0bcda18e247b",
      "03a1c5e8-9fd8-40b7-b3ac-cb4d1d36ae8c",
      "cbaadeae-eb45-420f-aebb-8870b2f04521",
      "91ebf795-0753-4bb4-8554-40db633265b5",
      "06b3462f-673a-4b52-bef0-d0b43675c595",
      "5d9a4f17-e96a-4783-b481-7de549330a0c",
      "c750a5b7-b9c3-48d0-b283-77945199a19e",
      "f3efe1db-0259-4d0b-b354-58e2089a617a",
      "8956b655-adee-4265-b171-34fde05b2f90",
      "4d571da2-b776-4843-a859-1b310aad09d7",
      "871ea956-b8d8-4724-b74f-75c982236c7d",
      "5792d249-e8f3-4d3e-a9b3-3ca73b480669",
      "4aa6b1cc-d2a5-4c3d-9462-753633c63682",
      "26e55a57-5d6a-4636-a678-0fc1a5b14e60",
      "3b2442db-99f3-4c01-926b-c7998072c901",
      "ac8c357f-629d-40a9-b37d-7d733b3d1dee",
      "f04cea6e-d9d3-4236-a7f7-c41036920d4c",
      "69cd44d3-a03a-4481-937d-580dab0956cb",
      "1e4fbae1-eb54-4a3d-9f40-e602f6aebeb7",
      "85bcbf9a-a9aa-43d6-8eba-be7e076b5bef",
      "d5fae170-c5d5-4be9-8cbe-f8ba6408f127",
      "f4871910-0120-4dcc-ab1c-a0bd30da35f0",
      "0740b5c6-ea69-469b-9374-8aea58bcd84b",
      "53279a45-4d4e-4882-b6bf-b1880a09277a",
      "e0929b66-2d59-4be6-8483-8039377c4473",
      "6a471edc-ba3b-427b-bdc0-185da94cf65d",
      "8c66931f-3b67-4762-9256-da94b05de61e",
      "243ce500-d9c9-4656-bdd1-4458a260d213",
      "4a8442ea-adcb-4c78-b4fb-4621b7a09978",
      "3be3587f-5eb5-4d84-8b71-34734b6990a1",
      "e99ca8ed-6977-45ae-a2f7-cd38f1c18240",
      "3c8ad7c7-63f6-4ff8-a6c5-fc77e009317a",
      "8bd188fd-1ced-41da-8eef-bc04904120ce",
      "b94b74f5-8f2f-4808-b1ad-06ff9c0dfd75",
      "4ab1da69-dcbd-4e35-b523-024f0679bf2a",
      "67e89cdd-48ff-4d4a-9dff-1b855614c240",
      "e4fc90ab-276b-4f58-91b6-7d7b2a7c16a6",
      "a678c23e-3896-4b85-a158-5f04b925048a",
      "fa6f8790-6aab-4565-942c-7473c94b3d1c",
      "86b5da43-1b6b-43b9-8e82-6a1bcbcbecf8",
      "d910af06-c9ec-430f-9eb7-e55f5d87e0a1",
      "62dae806-319f-45be-a79f-30a21b30ea8b",
      "48f9da12-a284-4679-8934-253f747fb5f1",
      "324f1f03-eb68-4e1f-a80f-3dad8b39e3a6",
      "23e1ae16-519a-4ef0-96c1-54e67027cea9",
      "0d9221ce-ec73-4457-b778-1fe69c5c76f3",
      "3cd01474-0b9f-4f57-8b71-aa5d630aed45",
      "577caf8d-8513-4648-a919-44d8512c3864",
      "9d4e7944-9d35-4685-95e9-997b93eff082",
      "639a2ca2-9db7-456e-958e-a4504ee62c50",
      "09e679cd-5347-494d-84b9-ccc05ee94065",
      "4f689536-9d54-4297-9be3-6f3d77f60a71",
      "8c5bc646-1932-408f-912b-3faf44def197",
      "730d2892-5402-43f6-a5bf-67ea5f154cbf",
      "7f478296-0fb7-4714-be05-9f66e7821f88",
      "a5af1eab-72df-461b-b073-97c263b9da3e",
      "3af48300-8ff5-46fb-aca1-9c1ac41f2479",
      "ffd1ebf5-6d6b-4579-985b-5fd8631d5aa4",
      "2833f3f1-e38a-4afb-92e8-ed50adfd6c53",
      "2747111d-ee2c-420f-8a96-7ad5e02507bd",
      "0ed91cca-c22b-4b07-a157-f9a171964d68",
      "5ccc91d3-d130-41f8-88ab-2a14b265bef3",
      "0e0d8fa2-f1b9-4ceb-8181-b76002db6de2",
      "1de03c45-7e82-4def-958f-a6da67d38f6b",
      "c2e70fbc-7d8e-4b2b-a6c1-06533a8dd227",
      "93ce7b92-6c6b-4155-a65e-4fddf0c299cc",
      "2973fda1-683b-4ffb-9639-343199f0b9ed",
      "2973e0bb-f4b1-4277-9606-6ea1bf0ae450",
      "0200fb4a-bd8c-47ca-a296-f71aa157858a",
      "9c5bbd38-e47c-49d7-9b27-5ec0e93f6f9b",
      "9965170d-8894-45a9-b24e-85437c173702",
      "4dfe143c-241b-4349-b633-a549f019c31a",
      "be3ba987-0221-48a4-b6a7-d6991c7ed40c",
      "78600093-2bee-496e-af16-9109cd05dd2f",
      "84b3798f-6674-4d34-a1fd-cfc7dc429590",
      "2b04f138-959d-4b64-bf39-59bf61767d73",
      "a4bdc909-90e3-4799-b65b-5f2e34baadd6",
      "6dd1a0e0-1c5c-4bd3-ad3e-29c904d8b736",
      "e43abad6-8568-4e80-9356-c8991391db55",
      "c7caf32f-dee8-4c9b-8241-be09fb42c82a",
      "c4be54ba-d519-421b-8aa9-fd7170149fbd",
      "5217e845-9af1-42fb-a5f3-c015db369422",
      "e521775d-0542-400a-87d7-f06623ef207a",
      "7cf022dd-5d46-407a-a380-5b4553f41918",
      "49b79c78-3214-4cec-bf41-11ca9b833381",
      "fbc7465e-c43f-4823-ac1a-c63a24ae686f",
      "8c9079c8-ad33-4f2b-9b15-b3590a4678c9",
      "98b04ce5-5d1c-4064-9936-e1ad5a64ce6c",
      "36eb55bc-fcc2-4502-bc40-1e5190b3ade9",
      "680e177e-1e10-4ffa-a478-cfa6833ed4ae",
      "972c9344-18cd-4fe7-801f-6c488d624393",
      "14e7a2f7-9af0-4eab-9865-904320f63b97",
      "6375a374-a1a6-46a5-a06b-cacb3de2fcf8",
      "9d5a571d-e8c1-437f-80da-d7dd59df326d",
      "932b6f27-e89b-4a3f-a4db-799cd24b9daf",
      "4c09cfb7-4a3d-4fb5-9772-e99a4b2c6fab",
      "77b0b93b-761e-443f-9544-4ec900eaa0cc",
      "c0e9e493-8809-4dd1-a620-4e624e48f4e4",
      "e1b13d1a-3177-42d7-ae1d-a011caa9128d",
      "5de2f013-7d31-4e84-a136-5665eb5f1468",
      "6450c40f-4728-4135-af1b-1a1e394d675d",
      "817eaf6f-b5b3-45cc-bf25-910d4a55cbcc",
      "3dc3cb4e-d5e3-4aed-97e6-bcdd3762a29b",
      "4ccd98d0-e37a-4acb-b1b7-6b707912a888",
      "05b91153-4f7b-4ce4-acf6-253862c61803",
      "08868a80-1d94-4119-b167-ad198820762f",
      "7d072071-d622-401e-ba3d-fa7692e8406d",
      "159a8550-4406-4d08-bd57-db241a2b2c07",
      "3070bd96-7fa4-4686-94bd-5f80690ce989",
      "76bdaeed-c944-4437-a853-3d17f3186de9",
      "a5ae4c18-bbe5-4aff-bcba-262013b84757",
      "a0b93589-2de0-4e19-a49e-2b0562b66ee5",
      "7e3165f9-8405-46e7-9ecd-9f7dcfb5e9ce",
      "d8bf2fd1-d8f7-40dc-841f-7802b29adcd6",
      "dd16cae8-843e-48a9-8001-d5fe52dcc644",
      "0f87587c-5911-454b-94cc-5cf3c6a61b46",
      "6e252e41-f0ea-40af-90f1-e752e9c5b09e",
      "8cfbd225-794a-488d-8c68-47abe6166934",
      "478b8459-b78c-4611-8604-f09f1841f4a5",
      "ea792a90-083c-45f4-9c8b-033b5db7b274",
      "0568ca10-a7ab-4d65-9de6-7561c2e100b8",
      "d3828a3b-51ed-4132-a6b0-c9fadc736f4c",
      "e87aa111-8cc3-43b4-8019-d1a44c5dfc6b",
      "746260ae-560f-4d9d-b832-9bf4b5559311",
      "ad469c20-2500-4a3b-ac07-a4e79bde9f1b",
      "8faa8df8-4636-4a30-809e-823238f13d58",
      "91082e30-d740-47bd-96a9-7053f2c2c50e",
      "37fb371e-4f3b-4af0-9d64-35f4b498b4a3",
      "3bc6a4a5-48e0-4b78-aeed-b5692f700cb0",
      "d17c1226-6d71-417f-871c-87d0ce4f5484",
      "038539d2-b23e-4a37-8e01-dbee0752486f",
      "92fa02fd-ef37-4cdd-862b-3a3df05bbc15",
      "c700e690-250d-42a2-afb7-95b0fc8893a1",
      "fe533b07-63bc-43ba-8703-c3628b480dd0",
      "d7da576d-f0c1-40fb-9d20-6b687daad29d",
      "301e9062-0f75-4746-a955-5110186a2bd5",
      "0d0ce598-5373-4ba5-9b6e-38993bf42951",
      "68083aee-b99c-4894-99b9-616660a427ed",
      "3900ed8e-8875-49f9-8793-2408d5b07e78",
      "8aecad61-073b-4d6c-9150-482da90f46f2",
      "4814ae3e-ce6f-4557-97f7-a90c0f99b7a7",
      "bd7d7155-d106-48c0-a58c-bd01dd337ac9",
      "d08ed440-d422-4b50-a4c5-c00b4335f6bd",
      "341858",
      "39a8c8ea-bfa1-4f40-a53d-83b37ff9082d",
      "9b18b418-d050-4514-a8fe-c576e1068473",
      "3576c324-357d-4124-91ed-b91cc3537b96",
      "34be5baa-a093-4fe8-b51a-985723852653",
      "2b3913fd-06d7-47d5-82f6-eb201bbf7e28",
      "5d94ba84-e54c-40ff-953e-e798ca4342e0",
      "327b623b-ba59-4f7e-81c7-f74beedb6b41",
      "e575c9af-e442-4af4-9aee-44e58d8f178d",
      "7672ac79-3fe3-4ef3-9da8-869421670fcf",
      "849e4380-48bd-4fb7-9b23-9b2e900fdbe3",
      "1d30bea1-9a2e-48a9-893e-890a08042e09",
      "4ea21827-0a24-44e5-97b0-980f47aa2f88",
      "3beecf05-d371-4266-87ca-7ebcc04f6daa",
      "7d97edbb-4a6d-49e4-bdfa-ad7eb220858a",
      "0b5b4530-77b7-40ee-af10-68d8627d2817",
      "431261e8-1fad-479d-bd35-c4cb56d2eb7f",
      "d0e98018-072a-48d0-bcde-d4ca5059a7e6",
      "46f44b89-2481-418b-9ece-3fd5e31b7c21",
      "22775ea9-b62d-44ec-979c-fa08f62e35e0",
      "28bbce4e-b193-4f46-aeed-52bb6cb651d4",
      "aa719f33-5b71-43cc-9c46-031ef6a27c1e",
      "cf04e0c6-7b07-4639-a0bb-0b4335c8c417",
      "44a8538e-a3a0-4d30-b24b-3170fa133db8",
      "ee2132be-6bf6-4302-9747-dbdf978b6642",
      "5ef92569-ff2c-44f2-b96b-47555001358a",
      "403809eb-e67e-4bc2-8e25-b71be4f25280",
      "626d767b-96ee-4269-b7da-1d84cc3f8935",
      "686372c2-72a5-474c-9eb1-e2e7038be5db",
      "150548de-6cc8-4a4e-8661-593e243eee4d",
      "e7406c29-2d29-4284-9280-6364f399023b",
      "4823ac54-4974-431b-a29f-1550c4f0ed84",
      "33509438-853c-4f74-a9ef-b9cc3f4464fe",
      "46838fe6-8d85-4689-8c38-943f40595a7b",
      "64cd4f18-ac18-4fd1-86f9-d78f3ebc21fa",
      "835658be-9bed-4f44-831b-3bf3b0355257",
      "8499453d-ba3a-49d1-b34d-0c40669d4157",
      "b0e6f4ce-41eb-4bbc-b68f-bad83a723aed",
      "6e313406-30ce-4828-bd0f-efc822a2d0c4",
      "9019d2f5-025a-4387-bb4b-e7ded77fe508",
      "X8393107",
      "23695abe-a652-4962-9d4d-e418ec074508",
      "c3b2110d-7888-45cf-a0f5-83c8f4c5708a",
      "396d482e-ed0d-4331-8ce0-2437a97e2398",
      "5182116e-e286-486b-9cd6-9b65a056fb9b",
      "aa3e72aa-a78f-4d2d-9555-5acc1bfff62a",
      "6c86a453-253d-4a46-9c6e-df9dd1f02968",
      "3801d4f1-06da-4324-9905-f7bfe28a0314",
      "bc3eb367-8098-43d2-b5be-5442d4a72500",
      "77aa36ac-050b-47af-b2da-73040f505bbf",
      "2e0ef7d0-4ee2-4dcb-a705-04e3cc3d9e12",
      "5aa4bc86-d343-4b0f-b2e6-7f2994ed5a95",
      "f679e05a-9e24-4e2e-86fe-fd35f626e318",
      "d82b7ae8-f318-4f28-8bfb-c9cf0f2712a8",
      "a444c107-cd8a-4625-97b3-6d292dfdd622",
      "37f6f5cb-adce-4017-89ef-3a4e7d0d302c",
      "d8d87b94-2bc7-4879-bdc8-4f3fd353c4a0",
      "ec2e0c82-743e-43dc-b9a3-6594828d8c73",
      "b3b98137-c97e-4033-a260-b2107e94f7e5",
      "7711c96d-4302-45cf-a141-7b12b74b7d1f",
      "a2ce2747-3e50-4b39-aa38-188a40a2246e",
      "512a8414-0115-4704-a443-dd80441eafff",
      "7aea007c-a703-4587-bb04-654b427e9612",
      "5b1b7359-8f7f-4639-b23e-48399b3ac98f",
      "51c31363-f1d1-4059-9387-aa358c43f9b5",
      "657b85d3-4b87-4541-ad4c-5434e942f92d",
      "366f3bed-4732-4526-8cc9-853da367ec9c",
      "8362ad58-9a1b-4ddd-be90-6e2a901e814d",
      "0b603ba1-64ed-4969-90ac-ba465782263a",
      "d113e12f-7381-4d83-a9a8-10e746fe0268",
      "c0002d48-e3cb-4d8f-aa12-076cd0050bce",
      "1009d3a1-d774-4b01-a485-cadefc8cad5a",
      "5527c9f6-9be8-4078-81b8-aae1ff283473",
      "9f4201d8-a247-47b2-abfd-1d0e85033964",
      "4b7f6dde-32f2-48ec-91b6-2434b1ab3698",
      "12fa0a16-1915-4bc6-ad06-8967c4726bb6",
      "71662858-39bd-4c67-9ef1-0f531c180979",
      "85cc48b4-859c-4f29-9d1c-ed2f659241ea",
      "2f86eccb-07c7-4e32-8760-c6ccd9998133",
      "754ff582-dd1c-420a-baee-5020f729f5c8",
      "X8808370",
      "d60b1d0b-1a43-4e81-ba0a-0b9e640c51d1",
      "17671737-0530-4856-87c1-c86135b0e192",
      "5611b731-d3b2-40b0-8860-1a64c195fde6",
      "2e062a84-8e0d-4c43-818f-8499dd45f91c",
      "53b61c02-2bb0-4884-a8a3-dd1bb21d06a4",
      "a11e95b9-65cd-40f3-84e3-2d2e9ec38591",
      "c253c76b-0107-4b48-948f-d6655d8d971e",
      "ad0b6ad5-2951-4849-a6fd-5c9c63aaefc5",
      "bae3b2f8-2c39-495a-954c-b2a533a7cdf9",
      "d7c3ee51-7c13-4411-aa09-cffe3c5a6a83",
      "fe7ac1b6-2342-40db-9818-6760096a6344",
      "799f02ca-b0a7-4df1-b5e4-d09e1e6edcf4",
      "9550802d-5ae8-487c-99ab-40760f9c8239",
      "2cc2c623-4e37-42a4-ab73-5cb202576b7b",
      "d2bee6f7-0225-4989-8bfb-b8aee88503b3",
      "dabb985c-cbe7-43ed-87e3-d3bb39fcd8fb",
      "776ecdc8-348c-4b96-928b-9e763e31059d",
      "0a21b65c-07eb-42d9-a719-9962aabe889c",
      "f45e6531-c13f-4fb1-96e0-0025b7860f7d",
      "87895cfc-6d0b-4fc2-8b6d-9361dcf3d759",
      "8141a05c-fab5-408f-b49b-1bc6757905d3",
      "5cc18afd-b94d-4739-b6d2-02a0f619d32c",
      "39713a1a-2d45-4142-883d-e242124957ae",
      "64920a54-b079-4dec-bf38-109ce2bd60fd",
      "be85a88f-1906-4865-92bb-b731f79066a1",
      "24717bf6-f030-4d1e-9561-47540d8b236d",
      "43fd6641-9e59-4280-9d24-14aede100e96",
      "c7e79a66-f190-49fb-b0fa-8812ccd31f03",
      "16ae48f3-f9ad-4c70-877d-912ec208626d",
      "40d9efe5-8468-4325-ad61-c12a6d66a747",
      "efff5e9c-9a2e-491a-b294-a44a63e2bba9",
      "06c429e5-ba90-44d6-a7f5-7142d8dba1d1",
      "e8320878-5c61-4bc4-8585-d9eab40b1078",
      "3e13951b-011d-48da-8d69-e7f608096264",
      "175bf599-a1a2-4572-b8b0-b6a88a8d06e2",
      "5c4be113-f462-4bba-b5cb-05f599359b1c",
      "e3eeb0ec-8ccf-45c0-95d6-f6353229e1fb",
      "c741f74c-47de-4fb3-9112-e6cf18a890e1",
      "d88af1fa-1c23-44f8-9d55-50e695c37cc4",
      "97c91989-44d3-4338-b4fc-20322f847575",
      "46ea6a86-55d2-4878-9057-c47c2a1900c6",
      "6f1a0f09-c0f0-472f-9c13-e9cf9c7ad101",
      "596e86cf-c239-4982-96dc-47e738794ddb",
      "608f994d-b599-4a17-b58c-a3ae195911b2",
      "7de9c7e2-5117-41d5-863b-d575d046bb3a",
      "a9f49b62-63f4-40ae-aca6-cfc8e7cb4e9b",
      "595b2827-6a82-41f4-85ae-3426adad2dd2",
      "0d43a6e0-c645-438f-b7c3-df117736b03e",
      "e1d0c6b5-ebbb-41e3-83e5-c456583380fd",
      "f6b18309-0461-425a-b85e-08dca2dbba3b",
      "c190e144-16c2-46d0-9677-387882c14ccd",
      "cca79c69-078c-47e4-82f1-1473976eb10c",
      "31322bdc-cb25-43ba-9074-d1753aecc78e",
      "4220cae9-b379-4842-8d87-5bf8e7eb31f4",
      "13ffd785-3a81-415d-a2d0-bb5885719111",
      "88e2f1d5-e33d-4fa2-8340-968d27738f97",
      "7da96cee-7dfb-4b03-9bb7-e3794fd5e8f0",
      "1b29b929-b1d8-4202-a988-4570a5f6362b",
      "edb10376-393c-48cb-8d8b-888de28a2cf8",
      "edc11799-01a1-4729-b94d-aebc8dc40049",
      "c8bc3f12-f954-4ba7-b454-b5b1278ee4dc",
      "54a3d418-6a48-484c-b1fb-5ea357c83d35",
      "b9ce001b-1e1e-4b8c-abcc-12a198bd5457",
      "ecb47915-aadf-4d4e-b682-5f8c209d32bd",
      "2ed57731-b1f4-4193-a937-62d681481014",
      "134e3773-43cf-4aba-af2c-6a17b9284194",
      "41dc873c-e5f7-422b-a1ea-a3e14944ddec",
      "2c999f94-d8de-46a7-ba23-a76908b2e1b6",
      "669868c5-f52d-40fe-86f2-ca34d8609358",
      "3189dc84-ad01-42ea-be3e-77f522e21fbc",
      "a6e73512-633b-4820-89a2-9c51c54fb7ff",
      "33d088e8-1466-4774-bdf5-3c96d21e6d16",
      "f357f92e-3fdc-468f-92b8-f0f4c87731ca",
      "0ce2f45b-d020-4f4f-a068-870d5edc7608",
      "a62694cc-7f65-4d1f-a1ac-b68a94311d7b",
      "X8808371",
      "a374fc29-c0e3-453e-9b03-575d26cbf2d2",
      "febd442e-9f9e-45ae-80d5-fcd7010d115f",
      "fde04c14-e40d-4b69-83ea-3a2d664a31a1",
      "2d9989c1-c320-4eb9-afaf-ffb4f76934a6",
      "6fc1c5cc-8723-41b3-884d-d989813342f8",
      "e167503a-61c9-4ef0-9f48-a1a3eb206d3f",
      "d196244a-a5d9-408f-8789-b799d0959351",
      "779a7671-ee24-45b5-81ca-756773c9ae73",
      "3cbde425-b202-4ec8-a860-718cc75f7c6f",
      "87531a9e-3a91-4c83-99c5-ee17379ef2cc",
      "e85dca87-8d57-4eec-891e-e1e914dbe3f9",
      "335ef52c-b184-40b7-8f73-fe2ac1562f6f",
      "7343f2bf-de9b-4726-a890-b1b86d2700fa",
      "28f17b5a-2e10-4961-8426-d413d4515c8c",
      "c71f5a48-da3e-4d67-a442-e349bd5bb64a",
      "d0fae0e5-4b85-4227-a273-8862fce82eab",
      "37ef87e7-ce36-4d12-89b5-be1179c6c2a9",
      "975aadf7-f69b-4a4f-8fb4-b70ace7de724",
      "bb17a188-2b0a-47e2-9c7a-d7f654f56d30",
      "2eb01d21-19e5-4089-9066-4b3396bdda79",
      "2e9ed6af-dd85-4018-826d-4454d8b3e714",
      "68365b79-984f-4790-84e0-16d515aad2a0",
      "b740baa5-c7e5-4f8c-9d4c-73ae2e1a8aca",
      "ce065ba7-6dbc-4294-a6d8-5d039256ddc8",
      "23bcf40e-f692-4fe8-9b2e-86f506edd956",
      "03f50fc1-e8cf-4dc4-9cc9-70c05b8c2b75",
      "91ec9cda-08d7-4356-ba06-efb9f79dd0c3",
      "83e54dbb-e65c-4d9d-830d-2f5f86b5c376",
      "c223bb32-fdc7-4409-ba24-b8796bda1943",
      "70e92402-fe7a-40eb-8a27-9ba2d421169e",
      "a3f35112-65b0-4b1d-9f37-fb632680c859",
      "3eb39bc5-a00a-4df0-b442-44700b853c8e",
      "c8589ca8-f4b7-4f9c-a7e8-3e5c3dea2a08",
      "5d49213c-2d25-4c68-81f3-789b0a13f915",
      "419c6fb9-6748-4668-beb9-130d65fe9e82",
      "a22802c5-5124-4c08-8efd-91f3fb0f7b1c",
      "8453b571-4ee0-41a4-aa5a-86300c3bb2c4",
      "56a1fbdd-64c2-4150-a188-41cc4113a5b7",
      "2b884a3c-017d-49b1-a40e-a478e1a6f982",
      "6a427f88-cb62-4c3c-85ee-04eaac4b5487",
      "06d77f37-e58b-439b-8620-2b3ec01d7e21",
      "b15ac8ed-6c5c-498e-8888-77718d253ef2",
      "cf4fbbc4-1a45-4fa0-b8b8-4fea35ab12a2",
      "1e768dc5-bf13-4e2d-8149-704df9c1a257",
      "f3b3cadf-37a3-414d-bb19-ee16b5a482fa",
      "d1973b1d-b4e2-47ca-aac7-61afb6932457",
      "b45dbe2f-316e-4585-98e3-fe557c7074c3",
      "50bcd7c1-66a8-4e99-b8e2-3de7ecd847cd",
      "e88a5ba1-5458-4f58-8fcb-ede404feec87",
      "561ce5da-16ee-4e1e-9769-114fcb9be306",
      "d9cf9ed0-fbf2-48af-8921-a45f82cf9840",
      "6bd406c8-2a04-409e-8905-08f38b8c84cd",
      "9005d608-82ee-49ba-ae40-2ab10eb7e7b5",
      "30d5e831-2401-46e9-a21e-d7ecab04714d",
      "f560c497-da9f-4ebb-8e2a-77b0b8a3b578",
      "7be2f663-e659-42e2-86d0-7ee1a7090dd3",
      "4f92a911-4b35-4af0-be8b-aa8aaccee40d",
      "d67ffdd4-c785-4595-862c-bee81146bf28",
      "85367a9d-0f2a-4ae7-abc0-fa54806682de",
      "f20f41c5-58f5-4f32-995a-823a40678937",
      "a7a0ecbf-9fce-4128-a5e3-9623f2023e90",
      "5a46f370-cc32-4be0-9d68-1ed02373dc2c",
      "2beb7bc3-8b79-4c03-a0be-5ff7f12da1ad",
      "e5ff392b-412b-4d2c-b83d-98561aa591ed",
      "cd8a9ef1-f545-4fcc-abb5-42ea0f6944d0",
      "2923fcd4-33ac-4a19-9f7a-6970e1284b56",
      "43622a86-e0d6-4917-8b7b-0bf9c1c5306a",
      "cf0de81d-47a5-4f22-9cf2-3220ee36f6fb",
      "abb23303-4b2c-4393-8b97-8ab334209fbd",
      "72d8012d-72f2-4624-8bdb-3141e00bdb89",
      "6591a0ab-c9e4-4c70-a48d-ff23b89f3684",
      "b18c6843-1fbb-407f-b523-eadae3d09e2d",
      "b163c632-f9e0-431a-97e9-846dd3a32745",
      "2165c96f-05dc-4800-b507-c4e689984204",
      "ad8737ce-cd33-4729-90a8-26a9a70492fb",
      "af115738-6bca-454c-8576-60a1f2d6600f",
      "7d6b9e5c-e662-4d60-b935-7a8095ce24b7",
      "28c59cd7-f3ec-4fd0-b311-fe213cbfe390",
      "4f3ad986-3ac8-43c6-ad86-c67d79c5083d",
      "af041146-e1c1-4ca6-9c8c-0989a67ecfec",
      "3c55a2d2-4dcc-4294-b557-4f24172adf44",
      "4d7f1923-3066-4c4f-96d2-53ba75f41ed4",
      "b19cd062-bea0-4a42-8549-c13167705cdf",
      "9c03182a-e882-47bc-81c8-af117512c0c4",
      "ed5ee454-9915-4339-911b-e7a972286aad",
      "970e54c5-d6ed-4e81-b510-6b464e4c88d9",
      "d28b542f-4cfa-474e-8a99-92e97bc71baf",
      "4cb681a8-5885-403f-a961-af81749cb716",
      "4c3a175e-d0b4-4068-baaf-b1a74c5bffca",
      "96a2a454-b3bb-4508-bd1c-ecd4cc31a829",
      "039ebeb9-716d-485a-896e-edea6429c572",
      "e2839826-486e-4e18-8872-3e1267477b90",
      "5262b997-8940-4f17-a05b-195bdb6d0a5d",
      "82863136-325c-419f-9711-f5c142119004",
      "0f07ca1a-a7b5-446f-9cab-a4cf8d434758",
      "145ad851-42c6-4c7c-9fcd-68c57e0c9557",
      "c75b2659-749b-47c2-a330-0feb71655980",
      "798b862d-e4e3-4a0c-966a-67e8286bb256",
      "b53cfe05-bedc-45d7-9b09-46cb01028517",
      "93fbcd1c-48e8-48b4-9664-3f7938821718",
      "4bcc8186-a55d-4e17-aac4-3081b51f2ba9",
      "0a2f8fa8-cb37-4264-a6f9-b3d8337221b6",
      "824cd624-59f3-4a89-9bcd-2ac12b7c2029",
      "5111bd11-5e5f-4696-b21f-71a1a21b63d2",
      "de4ec535-ad50-4fee-bca0-d98f1059dd97",
      "2a28386e-a904-4730-a9d6-86d62749ae6c",
      "d910ea67-8216-4013-bdba-094e726be36f",
      "30f2c268-a46e-4e3f-9766-bb26394ba845",
      "5de3cf69-88b3-42c5-b768-bd1422c7b051",
      "140f1257-7dc0-4be5-b9f3-6cafb9583e1e",
      "74fb816d-c49b-4610-a6c2-8deb48670e9a",
      "daeb9918-dc04-434f-b31a-2b3676b939d5",
      "ff8f3f86-c0c9-405b-95b3-341b7adbee62",
      "a52ef2b4-7b11-4cac-968d-9a8e51a62228",
      "a6a6692e-641b-4a59-a904-a9a5e5714a05",
      "014a0c3c-13d5-421e-a985-979c0cfafc55",
      "665c9060-ce97-4d1d-937a-b43e4ed2686a",
      "659132c9-69c6-4bfa-9c08-3dda6f500d0d",
      "6e031b39-45ba-4b54-8e2f-7d2a8338ca54",
      "1cb3fc6c-8c93-4827-b5be-b4af058482de",
      "f9a1cf5a-5946-4aba-a9c8-284b92a94662",
      "12d233c0-99e2-4867-8ea2-c7de729371d8",
      "83a2e07d-ff22-46e0-9a1d-2ff8d924f908",
      "42c8aaf0-e315-444e-90a2-f0ff0f009531",
      "59c88e43-ab6d-4367-ad72-c794beebb72d",
      "f64e5012-2845-45ed-a1ef-947683f53f3e",
      "e3bab2b1-eab6-4506-aae1-7c262770a2a9",
      "19c145e5-7ded-4b9e-8cc5-35af01bef034",
      "2a4fb854-43ed-458c-9494-279d81a14759",
      "55ccdd3a-b9be-4b36-8f0e-edb5ff913137",
      "406bb307-c594-4f33-b8a6-dda38615b44b",
      "318e6781-5ec2-48b7-8aa5-c13741047a7f",
      "cad2957a-d5d6-45b1-adc7-68570e759dbf",
      "5e9b9cb3-f709-4791-8e6b-fa2b7872e166",
      "f11b4081-f804-4f80-93a7-f99f0f9817cb",
      "01cf05d7-8e21-437a-ac97-609bedd71a3d",
      "9b04e472-abb6-4f53-8f3e-cd410e4f2a09",
      "8a223af8-ae92-4939-9852-a53c37eac311",
      "ffe48506-219a-4d67-84c9-7fae53b1d6c6",
      "2f423d45-5c8b-434b-9c14-f089a90381bf",
      "47d79562-77e7-4db0-9ac0-c8f8a672562d",
      "4d7570b2-9314-43fc-a375-dedbbae1ee76",
      "648327a2-3340-43c4-bc56-f48981b72f52",
      "803eafe9-7981-410e-b214-423f05676e79",
      "c8146292-8378-4334-bd3c-fbfe4fd2f968",
      "3a17abb0-a37b-4a17-87e6-f69468a9a1a2",
      "05184366-f1d5-4ea5-97fe-7680ec17ca87",
      "4e05ff7b-3a7e-401b-a0db-d8f565dea6c5",
      "057aabac-8f8a-4776-a283-58af5730abb8",
      "d97ca77f-a099-45ec-a99c-355c31cd2949",
      "e7ee17c8-4b69-44e5-85c7-20f866eac281",
      "7d7a45d4-bb0e-4eec-9831-f38de8413554",
      "c53cd3f5-b29e-4238-b519-7d50e1579dac",
      "3f95b7ec-2d4d-4394-a511-bda0c8bbeb28",
      "39d20a7a-35b3-4bd8-9b9d-affe4832e56d",
      "bc90b29c-0367-4a27-958a-6efd9eb40218",
      "637e0484-187f-458d-9c16-b407a0145fee",
      "db4e4cf3-7d8f-46f9-8a78-8988d93abab3",
      "ec9bd872-22df-4b34-ba5a-aafe5089cb30",
      "925d3258-7d60-40a9-9318-a69dc62ee228",
      "899a0615-6a15-4141-b4c4-4d9d12d490d5",
      "76eb3899-22f2-4727-b4de-f1e7e5815c4e",
      "a8e63660-d436-4da0-a00d-71f4bcd704ab",
      "02ee943b-f2b5-45ce-aae7-76ed80dcb18e",
      "c9daec8f-0ae4-4d78-9c1e-535080682a94",
      "2a262190-ea18-407c-b901-646577ba9468",
      "0ab3ad1a-92c9-42e1-8319-54d0847e82a4",
      "facdd543-b9bc-4587-82a7-f601e516bf34",
      "03d0fd00-88bf-4aa0-8d4a-96583e26ba6d",
      "5512d0cb-ab47-4f3c-ad47-65a9ebdaa09d",
      "cbb5d41a-559c-4c7a-bd1e-8132dcc6b837",
      "5ac99386-a4a0-4682-b954-3fbb34afc09d",
      "4c73336d-dc46-446f-9663-bd374fe7bd0e",
      "fe7dc226-8080-4018-a3a6-eb9df46908cf",
      "11c39d38-1fc6-42da-a2dc-5a46cb205c0c",
      "4a2a9f9d-08ce-4b3d-99a2-f3cad2a166e3",
      "510f0091-48cf-44d9-a5fa-d3862d987609",
      "922b18ee-c7b5-41f5-b3dd-f542c425734b",
      "d877bef9-0c36-40e0-9473-d800b6d72a78",
      "889bb002-8aaa-4027-beb6-513c68c507b0",
      "79c35272-311d-4631-97ef-babead6411e7",
      "4ada0943-47f1-4aa6-8a0e-5c75b402d270",
      "69a6c3c8-4996-4890-92a9-0f47ae068d61",
      "5bbfbb87-1450-40e4-afa4-225fbe0122c8",
      "ea8ea126-1fc7-4748-ba08-34d2cf92d224",
      "f096466c-d5c1-4c2c-879f-13cf3a2a4248",
      "811ef402-d130-49bc-a0bc-c5b2bbae2156",
      "f6d7b3b6-acc0-413e-9500-ab4e12bf8fca",
      "74fadb2e-db84-4a8f-aab0-9e9b6504b827",
      "09c1dca3-f4b2-45d9-b3d4-2890a16e52a8",
      "1167b2d4-e6d2-4bc4-858d-32adb59fa2ae",
      "329a008e-3c18-4b35-b8bc-f8905c1582bf",
      "13391082-82aa-452d-b10b-643784478580",
      "5af4942a-3318-46c1-a399-84ec9eb7c39b",
      "76dbb8a7-3470-4d6e-98ec-1bddd59a783f",
      "ea48fcf2-7555-4555-85d9-a066ea84ba5d",
      "1cdd455b-fb80-44e3-8d23-a19eba34969b",
      "238cb952-b530-4600-995e-f737f136d7b9",
      "fb787316-82bc-4359-a9d3-37cdf3a48dfe",
      "76dc06fe-35b6-4e1f-81e5-6871b50b3128",
      "a2df2fe7-54ba-41e2-9108-8b3e48a5141d",
      "4173650e-7a40-45cf-8461-611a127c04ba",
      "9e162d71-5b3e-4709-8288-9385063bb302",
      "dc86f899-b9a5-46a4-9c10-42e6b26daa4f",
      "d120ad71-34e8-46a3-bf7c-7747d1792227",
      "0c8d5249-ea2d-4358-bfda-1ca4b6123477",
      "700540fa-b11e-4db9-a05c-7a862d228aa1",
      "add8683b-01b5-49df-985d-a4d5b5b990eb",
      "1b0d0874-6f3d-4e17-85ef-d30573f4333b",
      "e3e5f1ca-cf78-4655-801a-de8aabc8d743",
      "f082c587-67b1-457d-bd8b-cc6bb2d16bd7",
      "b21dca51-cf85-4152-a118-a85d499d81bb",
      "9962e2b3-28cf-4eb0-9a50-e006f21bb039",
      "a3462596-c806-4bd1-912c-cbf3b611c76f",
      "5e6a7060-af84-447f-b4f0-f2d2670baeec",
      "08cdfcca-0d66-4bcb-99bf-591fdfc5c6c9",
      "c8ef1656-8929-4c98-a1ee-d7062564fd05",
      "76b4f292-8a3e-4dd0-b91f-bd1f8954f355",
      "db84f226-126c-4c48-ac98-a085a6f2b964",
      "cdf22146-df8c-45a8-ad4f-24986dabbb84",
      "02a447de-fc9d-4d01-82de-d0aad1d0e6b5",
      "4bba5db7-9d31-4665-9ba5-50b9619ba0cb",
      "c0fefd19-552c-40fe-be56-2696da70f32f",
      "5dd72c62-6da1-48a6-a634-e61bab7f968e",
      "94fa23ec-d9ac-4619-bcc0-62431dd119f9",
      "89174465-9aa1-43b3-8444-e7b57557d294",
      "7dc8433d-3cee-48b9-8345-028b576bae4e",
      "fa627985-ea0f-40c3-a6ec-66949b2a0143",
      "4a065d1a-f59b-4f1c-a035-39f55d10a68c",
      "66714a37-b7a4-4805-80a3-cb88035bc2f6",
      "08185aab-6475-416b-a17d-9a087cad4922",
      "8075dcbb-2933-4e98-a0c5-59e64f180665",
      "e7036213-9c84-4e8f-9e47-9ce391e0e1d0",
      "0ae873f4-b4ed-4ec2-acf1-362a7578fe5e",
      "1c17fd13-b25e-4962-a039-834ab6b289ba",
      "f56d9bc0-e65d-45f8-8276-52a9ed85a388",
      "21d5561c-c837-4837-815f-f2d4a309cbe7",
      "3ed68b55-3f0e-435c-92d0-46ea854af0b2",
      "94eebbbe-15d6-47aa-85c5-b19dfeed83bc",
      "9f5a9f3f-fbb2-4057-a74c-35d54a6140e8",
      "cb4b24f0-ced7-4b6d-863d-249466c2211e",
      "a41da4ea-618a-4d05-a290-aa39cbf57654",
      "21582d9d-49a4-465c-a6e3-df4078e54eea",
      "d8e8a1c2-0294-4138-b74c-5280e44f201f",
      "0dd789fc-79e0-4a2e-b0a7-1111611d98c2",
      "6ab05b07-9e8d-44f2-ad2f-fb2bf8cc17ce",
      "156d8405-d1e4-4631-bc0f-3956d8e6d53f",
      "3e327a40-1fdd-4254-ab79-8fa91990e7da",
      "a05e55a2-3f21-4583-b541-328e1ec8f612",
      "2edffcd1-e358-4173-89b9-a42b67c90e3e",
      "7064f3d4-9d24-46e3-8d4d-bacf8104d8bd",
      "6c984856-5879-4ef1-9036-2aa4efda8868",
      "b3b1c40f-79e8-4c2c-94bc-22921efd8a17",
      "3412ade4-2b12-404e-a3fb-8f6e57ce9c14",
      "36ed4711-6f28-4d1a-97cb-aa693b8d75ce",
      "11be2544-7a05-4574-b438-8f13e71a4246",
      "f1512a1b-8875-4d4d-a42f-03a72b89bdbd",
      "113c1826-cd99-44aa-888e-7e688ad8c9cc",
      "8222033d-a26e-4826-bd70-4936ff8c1740",
      "8de8ddae-b368-4928-8605-cdaf933b9c87",
      "d28c9813-fcae-4183-808c-276651ff3598",
      "8e6c5af0-988c-4549-ad6b-c4369427ee87",
      "a131c439-521e-4665-862b-9cc9c02bfcd3",
      "7a76f9b6-21bd-4e01-9da0-46925694f8aa",
      "1859889d-dedd-4bed-99f3-0ff6c5e478a4",
      "74b28cdd-b8e0-449c-9cf0-7f177bd3d976",
      "a30ad1e9-17a6-464f-b8af-df932d0a5ecb",
      "33bae235-d598-4940-b4fb-77466adbdf3e",
      "787ab33f-4d76-49dd-8b22-ad53a4ac4e5c",
      "259fe976-7250-4f93-8ad4-31da6f9e8b2a",
      "18c15701-c6c7-47fc-a336-3705e20d75f2",
      "28ab7163-f786-4b38-bd24-dfc889246097",
      "ae952142-a236-4622-a722-e0ec8a42ecf3",
      "43f797d5-cb4c-4433-b874-de655c7adb40",
      "7dc672ec-6dfc-49d2-bf44-40acc0fa99d1",
      "086bdfb2-a9e2-44e8-bf7c-0bda39f68719",
      "276d1dde-c462-42d3-a8ca-228f5d2e68f2",
      "161af831-12e7-4c99-b8fc-4190aa7994f7",
      "22c6f6a3-3508-4203-a512-93c4867739f0",
      "321e36fd-5de8-4345-9ab1-03c78917470d",
      "be77a3be-f401-45e2-8ed9-20ddb4461747",
      "f7047787-3f8c-4da3-80b9-a70039eb854e",
      "50a2ba74-2f0c-4fae-b673-4a969c6c3638",
      "ab0b94c0-df52-48ec-b524-a1c86b9329d9",
      "e7e6d6ee-5238-4e83-a88c-b2fdda6561e3",
      "12aba67e-d4f3-43e8-a2ed-6c8750855238",
      "5d0d70d5-201f-44b3-acc9-013b94035ddd",
      "ea42961d-fea0-4c60-8f43-bde3db424adc",
      "1685343b-7f66-4fe5-b7d2-79c4bc0e7a61",
      "58d18d09-504a-4b80-a50b-5fcac235e4ae",
      "f69b6464-b861-4e4f-a8f5-6331eaea5001",
      "0a95fbff-30f5-450e-9570-208719dcf785",
      "188ccda4-ba46-4c07-a4b4-d368ba120fc6",
      "13619409-4945-46bd-bd37-0391d4e6171f",
      "0cc0158a-b590-4ce9-80d4-1a12e884b324",
      "ce544151-a64b-4768-bc1b-be1ba4abb1c3",
      "8ba6faf9-b0c8-4cc5-9967-63d7c6a4322d",
      "f5280e7b-a401-4da0-a569-3eb99157f7b6",
      "4b7acdbd-4eec-416d-ad62-116c3f11e36a",
      "e543f598-fe09-437a-aaed-691bf47ff5f8",
      "0a7c1dfa-55da-43c3-bd65-179ce81e9e4f",
      "78a4e9fd-a9a2-4388-88ed-81a3e5158184",
      "3b0ad015-4c29-49b4-b7ef-3a5e838be338",
      "7639a613-9517-42cc-8996-7af370e2f36c",
      "7150286b-3213-42f9-b233-31480bc5e74f",
      "e78fe34e-2583-45bd-9c2a-4fbfa5317005",
      "d28ca249-d4d2-4884-93d2-af6a9104ad70",
      "b5354937-2576-4d10-a772-d2c4ba867ae6",
      "329bc3c4-0e9c-4298-aa02-cd179c745df5",
      "f39c529b-9fa2-4f24-a22a-d03f207809b9",
      "cbc90b69-2b02-49ed-9a70-75766de3d05f",
      "b26d9f80-ea88-49ab-82e2-8e3fc46a9f46",
      "X8809464",
      "9f62f90b-b9ad-4db3-9d18-e7e8859dfc37",
      "4d635798-3c7b-49ab-86dc-ac16c6aed39a",
      "c3057331-c4d4-49fa-9a1a-b1be82a22ee0",
      "db138416-d221-464b-8b45-4757252dcdeb",
      "cb59eba4-5f73-4d3d-85f0-77817853e48b",
      "9eac6497-b029-477d-8a58-08090e0e46fa",
      "371530f8-549f-47b5-9b2a-704605b88b19",
      "c2e499a2-ca63-4dd9-a98b-6734b647a1a2",
      "f575a14c-7b6c-435f-9c6e-8bfbeda4d189",
      "353f3f44-bd3d-4764-a17e-0a8a06071e20",
      "3a5a6ed1-1147-4f94-a581-f67c04dcc00b",
      "c1aca14e-9f99-4d12-a34f-5483789c08b5",
      "94b3c21b-c625-4622-b0cf-39f492dfc1d1",
      "5613cc83-2d80-462e-8e69-93498b6dceba",
      "47286702-4ce8-4946-aac9-a01d1f6433de",
      "a48b2bf9-d85f-4271-9e3d-67fe5e5b8eb3",
      "da60975e-be8f-42d2-91e5-508c17ef6fea",
      "194cc99b-712a-44e1-96d1-2fc8e4577b41",
      "f9dab765-6225-4cc6-b1f2-077d480b29e9",
      "e9bb3150-6701-4cbf-8ac5-05251679bcca",
      "892f13e1-8b10-4155-8634-9e4d3882f20b",
      "76a985eb-8d34-460a-aaf3-c06b3d9468aa",
      "95a7f798-6e2a-407d-ac91-015692c4641e",
      "4d5d891d-81b8-4950-9f2f-980f4cb38dd1",
      "a8d897ab-318a-4b99-8889-d805964b5156",
      "26d8fe5e-4800-44e5-8f77-0440567c0571",
      "6adf7227-e2b0-454c-94b2-b8ea8d0f9708",
      "26056d9a-acf6-43a4-b846-faae12f3b49d",
      "9c64ccfe-c5c8-4063-a554-7b4436d63927",
      "431d0b57-a4f1-45a1-a4ce-ed7629033de9",
      "1653a82f-d93d-4464-89f8-c901be75e050",
      "74f0e7af-1a06-406b-a5c9-50835daf2685",
      "6fe4c35a-e931-4cc4-9028-fd3255c8c105",
      "e682efb0-aae7-4bdf-99df-80b548e21ff0",
      "ed289f5f-cd26-446b-9f34-4dc22fab4731",
      "3d3eac0a-dde6-4603-a33a-598d3f8cd904",
      "49801917-109a-4e6d-991c-f7c4cc5b000a",
      "48ab95f3-4589-47a5-a96e-4bea0dbf275c",
      "c6eed38f-9622-42af-b7eb-9ad0c92b4c37",
      "38cdb9cc-b5bf-4f8c-9151-0f3c7f28704b",
      "72445acd-d02a-4836-9ab4-121b0b823183",
      "ebd8c80e-f7f5-4914-af83-16b9776b0c0c",
      "794fadd3-ba9b-4e20-bcb4-3b9ca3a15881",
      "cbfa8b34-2a45-4bb5-b8e4-5c34e5bbb01d",
      "3de31245-4259-4f14-9947-42ffd4840c03",
      "146c5f7e-9967-428f-980a-87b83dd82906",
      "ddfd92f6-c394-49dd-9288-33c2eb4990ef",
      "e425b7a1-9321-480f-a2b3-b35d6c96550a",
      "ab5c27b3-0414-4a79-bf57-99147e135a9d",
      "2f9e82a2-c979-4c44-9634-6eb649d0f3e1",
      "ed68846d-7bdc-4647-a45c-00409508a371",
      "6b2ed083-9b01-40e2-bd5b-d5d55f6c93de",
      "84c69b0b-582e-4020-b107-9730e5e9c805",
      "2c03627d-6fac-40f8-b348-f633d401fbe5",
      "e5422a0a-da90-48a5-b629-ba62fecef65c",
      "4418e0e4-dc91-4af0-8d1d-eb09a61f87ee",
      "2d9a9724-1794-4b09-94eb-0a5feedc1081",
      "8f425589-9766-4661-a990-a07bff4b1849",
      "3bb2e661-8def-4dae-92b0-099b12a5a25c",
      "5ccac6b1-5776-4e2d-a6f9-3b5365c182c8",
      "af702aa6-1190-49f3-996b-16f138db62d5",
      "af776743-8e20-4ead-a8a8-8933df25338d",
      "dd6b0a16-b22a-4960-8d70-59e37d87f959",
      "6a1866b8-b9c4-4ab8-9b51-1b54f08211aa",
      "e92836e8-4011-4672-9f62-f2093a817e11",
      "a83aa174-39ad-4a9e-b339-82047591b6cb",
      "43345190-ee86-4b50-a518-d596406be26b",
      "8c92c411-cff3-4d44-aa06-eba9a0e5b793",
      "96ec4352-0143-46da-8f0f-cdc447192de6",
      "6f8c35cb-6834-4b74-89c0-29c3697ea3df",
      "fd0609cd-4aa6-4d8e-99ed-7c77e36f3ff1",
      "52f3e404-e458-4b8a-a6b1-4c3695375cc7",
      "4aa4ae9d-d950-44a0-85db-a14311d4ceec",
      "f2316932-e983-4dc1-8ea5-6c84fcb68578",
      "61ef96cf-bd7d-400c-b36f-a08af58fea06",
      "9a242502-4b88-4305-acdd-6a0ba3275c7d",
      "4bd21900-4bb4-429b-bf96-bb218d98bc85",
      "X8808596",
      "15bf612d-f70c-44b4-ae67-b77558752ff2",
      "77ee5cf5-33b4-4309-b39a-c249625c9dc2",
      "5254c50c-e3c8-4b7e-a058-1b913ade793c",
      "b8fd105a-7295-4b9e-99cb-9112ec1e0158",
      "ca26295e-acca-4f45-8ca6-a1a3edcae4a9",
      "69a37f9c-90be-4788-83a0-7f96e235767b",
      "419d9344-cef5-4094-a208-e36e8603b1b8",
      "c63ade01-6777-4acc-a0ec-51a2c6c71162",
      "7d4397b8-9412-40f6-91c0-6b6e88a18dd4",
      "7b9fe053-c419-45b6-a057-da517a3fb6ea",
      "154b1823-2c2e-4bbb-9fee-84fab4757061",
      "9bfc2e81-1ba5-496a-a37b-1022efe2cfdf",
      "1fbb1b97-a41b-48dd-b176-988bbd9cf2fa",
      "80e714c7-0b09-4345-95f5-d3e200245042",
      "b0474231-6d4c-4919-a5ba-69c58aa93ebb",
      "fbce6cd0-1f21-493d-8f03-52ba41d63101",
      "c2c34175-eb3a-42ef-baab-787eee5752b8",
      "0bca226b-1f0c-4a5f-ac83-e611580ff7ac",
      "ece2c44e-94b0-49b7-98a9-9ecad1489fcf",
      "9ec226ca-1d49-4944-b84e-752ed6633bcc",
      "5fbc081e-c1cf-4cf4-9171-5e50a6c7f826",
      "28a3b5e9-ba7d-475e-8c60-8f0fbb2fd805",
      "81786d41-af46-40ad-b123-eb706967788b",
      "6f63c516-20f8-4245-a973-120026c17865",
      "ce40905a-6a75-4152-a81c-af5c8302ba60",
      "1f3405f7-1148-4106-ab42-eb361af13608",
      "04a8efb8-e68d-4299-918f-284f1a63cd65",
      "89a3673a-7d7e-4313-b331-5f3dd1269807",
      "c065fc53-3509-4bc3-b176-87693e3346d4",
      "d5c7194f-963c-4565-b30c-dc2dce72aec5",
      "f56a254b-b4ac-4708-ba25-960dd026397b",
      "3817e2b7-b3fb-4bf0-9316-b9b2a5e4b980",
      "9c1fdcd5-66d7-48b7-b9f9-1b041eda65df",
      "c220aa96-2b46-4d34-9606-139fab7ddd6e",
      "60dd3db1-78ca-4655-9343-54fbb0e44e05",
      "06b99a9c-6d88-4b2a-aab6-bb796aa64406",
      "600fcc43-a817-49aa-bc5f-7d92849d4c2c",
      "65329759-de74-4ea3-a614-1f993b7bf29c",
      "fd4bd386-5f36-4909-a583-fd7f5baf069b",
      "7d0beddb-d204-43fa-a80a-8f4034a71e12",
      "a411b985-27a6-40cf-9a8f-1004086bc4e9",
      "2f046b90-520b-415d-8404-d5e32092b2c7",
      "1ee7e975-a839-4825-9ede-486ade2f06f9",
      "d3ce3e1a-c7b1-4e36-9414-98de08dc0027",
      "0fe8c5b0-391b-4f37-83f0-d516dd15acc6",
      "23ca3c6d-1262-4666-8ad4-c9ac430ff01c",
      "cf4cc173-b069-4de1-9243-c4e4f63cfd05",
      "ce966288-68b2-4867-a5b8-aebd89f02692",
      "dc073105-fb77-4a10-818b-102d5e09d633",
      "4e63e7cb-7bd7-4f83-8959-8b21c9d9a402",
      "68e7052e-2964-43b7-ab2c-1d08714d2ce8",
      "c6fc2a04-9976-406c-99b1-61ddaec72179",
      "889695e5-8f0e-4c85-998e-361a410efa4a",
      "45e6ad8b-0928-4b59-b40d-24a499d20a02",
      "3a28ec74-56ce-41bf-8505-1e491d1fc91a",
      "bf426b5c-f437-43c7-8d9d-1de96645d9f5",
      "349a852c-dc32-4cb2-abc0-0ea142df24ef",
      "ae7c55d6-5f49-452f-8885-352df892e873",
      "54879b4d-27e3-4d1a-a484-9fc63b730b88",
      "fba3a947-7124-466a-8c0c-eefc0d7da911",
      "10bc9efa-e9ba-40e7-983f-76d741dfa2dd",
      "b0b6975d-a550-4865-97b9-aa07e8d8a865",
      "f2c30a98-b543-4ddd-a626-c5d55f061ba7",
      "40a626c0-a004-4570-a05b-7f66b492f045",
      "34996276-4f3a-4d94-b929-14ee671b173b",
      "4481a06e-a9e3-4cd6-b113-740522db74c8",
      "72cea846-9614-4a36-a98f-01a062089fc5",
      "da7a1e4d-9eca-4e72-9540-f067c8fa28da",
      "d61d70fa-c928-4628-b037-2d83e202ef36",
      "e88009fa-a38b-497d-a31d-5406bb9e0ed1",
      "a424d546-a256-434d-87da-ed9eee24b0a0",
      "677387e8-31c0-4ebc-9808-83b5839896ed",
      "30821ac1-3b98-467c-9dab-0e1c1ee67f5d",
      "f1d9dfdc-81b3-4157-a5eb-92c1f93f88cd",
      "847425f6-6534-4b85-8790-cf5553bc0a98",
      "e0f34d4d-6939-490d-8e59-554b2585a186",
      "e254e372-d5f7-4d55-a7dc-a844b3c030f9",
      "36dcee87-0847-4c16-9358-7a940045c12d",
      "84fb9e6d-c777-4f97-bf49-2a73768b3382",
      "b9063c30-3f78-489f-81b9-19286622733e",
      "79f567eb-ce39-4a85-b324-09c78e7b0462",
      "f02c94c3-8b5d-4c15-a317-cfac84812cbb",
      "3efc2d11-ef09-4ad4-8a88-409e2aba45a2",
      "10cb2f10-a1a4-4cbf-859c-51ff9c997093",
      "3810a7f5-0a87-4fc3-99c4-48ddc001c208",
      "fde91d6b-48c4-448e-8a32-77bab83517c8",
      "5c9d9a27-b4c4-4dfa-a49c-baf818f15cd5",
      "X8808597",
      "7c8e5083-1aad-4a81-927d-1a705f7742dc",
      "18ce5e80-22af-4e28-98ad-79c8dccd0292",
      "407b92d1-7651-4ef2-87bd-6871e9cd045e",
      "e615495d-03f0-40c0-8d6c-e2fa3e7011d8",
      "b9bbe86f-1033-4841-a557-8f7ca1a85aff",
      "6aca9421-7deb-4d29-9ad5-19b3b8a35275",
      "0cecfe41-ecec-43bd-b0e3-517a58728232",
      "a2d65e2a-2c67-4f35-88ba-48de51fb6f23",
      "d93f0a27-3e6f-4140-b515-88edd72799ca",
      "cd6e8872-995a-4e8f-83ea-25496f091b82",
      "595d30e8-6ffd-48d0-960b-bfbb3fe9c412",
      "b8cd9a71-9bec-4f3c-85d8-cb5416d47026",
      "243df805-36f5-44f6-a3a5-bac34d16aac0",
      "26c43fae-0049-4bb0-8909-37878c67f0bc",
      "c3f2d2ce-5a0f-4f4c-b492-51a98b60b827",
      "05dbbe8b-271b-4ed6-b0c3-f802948d93ba",
      "d4b9b78a-4c47-4b88-a79e-43a1c745c454",
      "6e8290ae-dfbf-4e73-b6bf-95ced5e56623",
      "c1b34db3-9c96-413e-aabd-894a8db549fa",
      "4d3ec9e5-8762-497a-ba20-bfe903dd271e",
      "1181d0f3-ffcb-49f5-83f0-0e231d064c2e",
      "3e588de8-d825-482e-a401-3dcffe4d4d88",
      "262d387e-7d03-48ac-afb1-2af7c1fdc27d",
      "bd0c5d19-c9e9-48f5-a19f-ab2232df5d8b",
      "a28e56a4-33bf-466a-a079-d83d8640d8a7",
      "45fbb99a-f9de-4001-9690-eff226310b12",
      "8d8c20fd-0d8e-4357-a41d-b02d4e12340c",
      "1d23b658-b78c-42a9-9de9-af795d1adf8a",
      "65f17f7c-dd1b-4372-90a5-eb4341b21327",
      "3ffa6869-a289-4305-927c-9b5950405f42",
      "82a65a4f-916c-458a-af51-638f3c026ea7",
      "e0ab7043-91ab-4e0e-9c16-a5b27fc6ff9d",
      "de0e6195-d307-47bd-867d-d05b6fdeeb61",
      "7073de38-3ada-4c09-a2c8-07b07e2c6476",
      "b65a6971-215e-4c54-9637-82ccc7d17fd2",
      "adda6d90-1c81-4808-bd2e-8a86b5386a80",
      "0bdb9d82-fe6f-4d1d-b911-73c7331dfc67",
      "2884e6c1-c266-4e38-95f7-0af348831194",
      "cbe6e61c-4f9e-426f-b4d0-10651d246ad4",
      "d72c4979-af21-4771-aba3-6e111ad5f415",
      "cd501c28-4a44-470b-95ed-c05a59a78bc8",
      "da5ba8d6-04ad-485e-bbd2-41c9827e518b",
      "68206000-8bcf-4715-85b6-c027df96d1e7",
      "0af3ab72-0100-4cde-bc34-f6cc6a9347d8",
      "1d8e2306-0e39-4684-86f9-d76e0ce9265b",
      "94dbe637-f940-4e6c-93cf-328ab0919cfa",
      "3ccd2ef4-ef01-4739-b66e-d2796281172d",
      "58d03029-16b8-4091-9aa8-e5f77b4711a8",
      "6f5462a6-4c2f-437c-b61d-6f09f1f9f78b",
      "768079d5-1ba4-403a-a55a-e1976098a3e3",
      "fc791ebc-dbeb-495f-9e4c-b673dfe2eb58",
      "055fc1ff-030f-4cb2-a54d-1f6ac52a57f0",
      "4ec6e8ff-d158-4cd8-b15c-5e19eb39fe8d",
      "f0296f2c-a52b-4d8f-b056-1ab2486bdfbf",
      "1eb0bb6d-3907-4a84-86ac-6eee146c15ae",
      "3ffda7e5-219e-4be7-b1df-c473d4ec8566",
      "7a25891f-f936-4a61-83d4-2fd7f9c75396",
      "b89c4355-fb1a-472e-81ee-b543f0f7d208",
      "ecec33de-965e-4d59-9552-77c618b0bd97",
      "f5e87d42-e88e-481d-9e9e-defa8bbd4113",
      "8b0d430a-4358-413a-bde5-7466eb89ac3d",
      "25c12d42-a502-456f-af28-4c095dbb190c",
      "fd816155-c368-4dda-9c1c-3a5205224eab",
      "f544fa02-c38e-49a9-979f-d81f93062726",
      "85bc585f-a6a2-432a-ac63-fa36ad63c19e",
      "8cb8713f-34c5-46d4-aaa0-800736285909",
      "f0345aaf-b4dd-4407-a818-4b89060c2b19",
      "6d0b8017-446c-4915-be93-d27b32bd9225",
      "d94478de-319b-4e36-a632-ae7869738448",
      "6dbf5c93-74ee-4edd-8050-51cd89a27f50",
      "f4fbab81-f4e3-4baf-bbfa-f1b335d72cb4",
      "66bd4ff5-8543-4a45-826e-e1f4fdada0fd",
      "8599f58a-07d3-45c2-ac29-094b5fda1318",
      "9f7abe43-1744-4f1f-986a-2d224696b742",
      "28c6af97-c9b9-411c-9a3d-6c55dcc3bf2a",
      "ca528f67-70d3-40a4-b967-073a186e22f6",
      "cccecc96-eaad-4155-a4fa-d4a34b1dfd04",
      "a2c6f7f8-3395-41cf-b558-c45e81196883",
      "d7f8d237-4e27-4657-8aec-ad5e59c3259e",
      "83641064-f0fd-4927-8d5e-be193dc83725",
      "a1632fce-8a8a-4fae-8d9d-8bf48ad26a8b",
      "337a0d7f-ce70-41e2-999b-cc7c91653364",
      "c7aed5ef-0cbc-4e37-983c-5f19d7db6aad",
      "de5cb890-2081-48af-9d53-d9849f9619f2",
      "0e69ab89-5aa8-4a8d-a027-6636740e2599",
      "a83df42f-1159-4af4-9b99-ba6da1d375c5",
      "02abb1ef-a563-452b-b7ff-6bb87d8c95ee",
      "0bd56e9b-1603-4cca-999d-674493bb21af",
      "36cca5e4-4639-4305-b637-a60244531eef",
      "dc80bd5a-c939-440a-95a5-82957cddc050",
      "3f0e3ef7-49fc-470c-a317-8323927d339d",
      "a3ea59fb-7248-4cde-95f2-46d02bbd0ad0",
      "79028831-9d10-46bc-ad57-c5f1065495dd",
      "2333be36-cde2-4f21-b11c-238cb7414f94",
      "f3708bf1-8e1d-4a12-8959-5edd03ca8414",
      "be385a92-b252-4836-8a4e-635e91b12a48",
      "d4cdba8e-65c4-4da7-911a-ba8fc78a7b0d",
      "5e16b27e-7ffc-4875-8df7-678622f7d08d",
      "25e08216-33b1-43d5-9c1d-d7c9305422db",
      "cca6a226-c712-482b-95c5-9bba46a0e4f7",
      "bf908c22-6643-4601-bddd-abbf0abb38f7",
      "047cd8ff-071a-4803-8406-63c652ca2c39",
      "05667471-96f2-4b2a-8aed-118001c8d99b",
      "6d5a5f4a-9496-4315-90f5-b9009ef170a1",
      "49e95941-fe5f-4bb4-aa7b-9c1a8d6ee7c1",
      "939e23cb-2af8-4797-a6d6-d056508c6f3e",
      "0d32614c-6b88-467d-915f-136f6884dc6d",
      "c6487736-38b8-4b5c-9e7b-b5bca369d182",
      "1e801a31-3332-460b-8b3c-7d704f315e70",
      "1dbcddd9-7186-4201-af7f-112931a68655",
      "dfc7a2dd-c1e7-4669-ac55-9f0aac2f482d",
      "24762811-75e9-403c-94ad-5e31df39e0f6",
      "564dbe75-e904-4ab1-84f3-4ca70b8b4ca8",
      "25586e37-b108-45ee-ba2c-829d97fe7589",
      "99afe7a4-22dc-40f8-b7de-0d5b093c9044",
      "3f4d66b6-4f72-43c6-9d66-9707e1ba10a5",
      "80a760d1-2c80-4b97-bf68-5ff697174df3",
      "e0689cc4-5f23-4c80-ae04-00b2b6968f4d",
      "ffb90f01-ca03-487d-91f1-3cf10b84bfd0",
      "87e24b1b-89f6-436f-a279-759978c624f0",
      "5b210844-a298-4f9e-8b37-684b2536847e",
      "92792b08-e6d3-45e8-9acb-9836fd2e1101",
      "bcdb73be-ab60-45e1-87dc-a5af4ee827ee",
      "47afa4fc-4cce-4e37-b47d-228972d1586a",
      "1be42c7e-dff2-40fb-a2ca-89275c727eeb",
      "7ecd8a6c-b09f-447b-8f91-60011159d060",
      "c7bb39a1-75d9-424e-88a9-2adeb3e67f49",
      "14667bb8-75a4-4b06-9d5b-c36ca225ac1c",
      "18befa33-bf63-4d4f-8986-38a3deea9df4",
      "372cd842-8303-492f-b239-b0c242e6b05c",
      "4d43799d-d4f3-4a16-b53c-e2ac45f3ea5b",
      "4dc1268d-777e-49a2-af38-2da1adb6fad8",
      "4925720e-84c2-4c02-b478-2ce25cd275e6",
      "2853d164-0eb3-49f5-b367-b090fe80944f",
      "10171884-aac8-4a5e-a475-366e7473439d",
      "d17137d5-0853-4a65-b1f5-3b951f6d5cb6",
      "b4d4d967-fff6-44bf-9181-5459bf7d816b",
      "6c62d2db-ded8-4652-9b49-3e9fe904f783",
      "b297b0f8-f1fb-4c44-9801-213aa488b89a",
      "a78041e2-596e-4743-8da5-c7ca5adc2aab",
      "f8f0703f-5fbe-41d2-a22b-d39ce672efb2",
      "816fdb9a-ec25-419b-8ebd-94c79a47164d",
      "e425070b-9044-46d2-9411-af350038c23c",
      "f427619c-9d3f-44aa-bfd6-fd595ec5ed9f",
      "8416b4d4-1be3-4f48-8fe9-571abfe083bb",
      "47de991b-2ce9-40d7-a579-6e1780264e8a",
      "e8dee42f-d13e-45ab-9df3-08ce70f954eb",
      "8fb17c3a-0947-4ded-bda8-054908feba14",
      "4b20f645-1256-4d62-91ff-636334a4fa95",
      "9efc233c-9456-4958-8686-2750f6ef6373",
      "151c8320-dde6-4086-8721-6f4fe16ae2a5",
      "14191ff6-977d-4030-9081-ca4d96b73cc9",
      "X8368191",
      "9d9dbfbc-da72-4141-9e8c-4796960cc3d2",
      "2312c496-1fd8-4bd0-b1e5-667291331451",
      "e78b21fe-1a3b-40df-be87-aa2bb95628c2",
      "ba188f77-3d45-4b3c-8893-c654cce2ef7e",
      "3074ae0a-5b92-4c55-83f3-0bd4177f4c75",
      "e78d00f3-0e96-4dcc-a121-7b14e708dba5",
      "d24bce35-ce5c-4aa5-bd42-f224ba06056a",
      "bae84e7f-2dbc-42ab-ad83-2662f50f60b7",
      "a732eaa9-d031-45b3-bf29-95e27cdea009",
      "5c65286f-20ea-4e92-a667-61077d79ef49",
      "de491b96-6ed0-4e6d-b7b0-8ee018f302b3",
      "fd11061a-4e98-4f8e-a4f1-7e3a0a64bd24",
      "48e8e3cc-359c-45ec-bb94-ad024558e311",
      "01a47179-f195-4eca-b007-8cdb61b49b2d",
      "3cdc3b70-f0c5-447a-bd71-f79ff5549ee8",
      "3f2de48b-427e-4427-ac11-5f74271306af",
      "1ec235f5-d139-480b-bba1-2789fd25824a",
      "6cedf64c-5627-41c4-82c8-fce28052f217",
      "f9295990-a256-47ed-8315-f998ae7ae048",
      "fd33a304-32f7-4d76-87eb-13f216fb34c1",
      "fb740ef8-2b69-41f5-8a98-13566238b2d4",
      "c0dc6144-410e-4cf4-b01c-ce796d57ea3f",
      "e33d1e16-32da-47b2-bbf7-0e88810ed415",
      "4f753cf8-8405-489a-8333-da81f198562d",
      "de2d07b6-1b2f-41e6-9eee-2a6a490a6066",
      "ce014da6-5369-402d-bb42-ee5e35727d26",
      "1b85d966-550e-4181-9958-6c68a15e29fd",
      "6cad31a8-c781-42b5-b08d-f71fadec5730",
      "7cd8370e-ebeb-4429-8376-3b1c18d7df7c",
      "df325751-1e75-4a90-9ad5-837fe5677218",
      "ad80feaa-272e-41cd-aef4-7d5e761fb613",
      "ccd36f9a-35bb-47f4-ba49-fe2bfdde384d",
      "88521a66-19d3-458b-ba47-0af0b1fc5e21",
      "6e320216-6401-4bc7-ba5e-baed33e56a0c",
      "d4720488-13b4-4984-bf28-937fe754636b",
      "0c71b300-5568-40a9-9a42-5138579d2b7d",
      "9ef13f57-d17e-4e2e-90c5-5633cd4b1f37",
      "f6e0656a-3ff7-4b78-923f-70e4562b6592",
      "24a37a1f-4be9-4429-b00a-f66599049f51",
      "752de9a2-ee70-4d4b-8b71-efd5965879e0",
      "7bf7e55e-a275-4a92-b5ac-ee745b62267d",
      "b662394a-ecd2-43e5-9d26-57ca834c02c5",
      "X8659593",
      "512c2570-0892-4158-b8e8-ba2c3436d61a",
      "bbdcd451-0302-4f68-832f-b5721e284721",
      "fe2af6e5-b93d-4ff0-aa76-15025f6d389a",
      "9a70dfed-8848-445d-b1a7-90b87140515c",
      "fde72f1f-7a59-4a7d-aea3-db32d80b7813",
      "9ce51a6d-646a-43aa-944c-cb9e9a488255",
      "a8b41141-9863-4a47-8f61-832d41f05c13",
      "a7ab182a-2657-4fbe-bde1-97ae71d84b9b",
      "fdbe383a-6463-4f11-9ef7-5c28cda8ef93",
      "0282c8ee-24e8-4e91-adaa-3375ec0f4016",
      "cf750582-ea47-4ea1-a2e2-f441e03a317f",
      "622ca6c5-f599-4ebc-9b4f-f2b999a4d8c2",
      "75078d67-de51-4a36-be0d-3ff93434baee",
      "35b31131-92b5-4319-8b80-ec14e8765c7a",
      "690da70b-3d20-4d95-a4f8-16b6d736e7da",
      "ec10ecd3-4b61-40ae-85e5-7edc97823681",
      "b91ed3f8-a920-44f8-86c0-e816ca04eb67",
      "58186294-7024-47cb-ac06-da7c2ad3257b",
      "36f885fe-1026-4e46-b9bd-9a02ad5937a9",
      "7f2b1fe5-b8f1-434d-a95d-e6f838d7ca1b",
      "f43b8efe-716d-4710-ae82-4b8143368d72",
      "2a776907-7eae-41a0-be57-4ab6ee0642ce",
      "2ed1ea0c-571a-498d-bcfa-00f8ae2f94db",
      "58073cf0-429d-4072-94b5-38ef7b99abdc",
      "9d039a36-a927-4b73-9c0e-5dafef0c93e1",
      "14493c96-b52b-464b-a59d-3e5fb3ce080d",
      "e73912ff-7498-4d55-bf19-472c97ffa9f0",
      "4c0ab3a1-2fc3-4254-a6c9-8221bd10358b",
      "318003f0-bcd1-43a9-ba50-9cdcc4eaacf1",
      "34eb3068-9fb6-4de8-889c-5d0d5e9083fa",
      "cacb83f2-d735-4e7c-ac09-5ab8245932f3",
      "c55cc1ee-3194-4e11-b3b4-374ee8f19415",
      "a7f0e4e6-d792-4d5c-9c2d-329f73b64315",
      "cdc3d541-8374-48d7-a2f3-8aaaa829ce8d",
      "82bb00bf-c44c-4eb2-9abb-780e0f23d544",
      "5e97cc8f-5dbe-4f5f-a714-e4883d55e74c",
      "1ba32981-bbb5-4a26-8299-2c71bf75bd10",
      "597e6ebd-d530-48cc-b465-b0f86676d354",
      "3140e7e6-034b-4e31-9664-ae517836b663",
      "6c0fe5fa-6afa-42d7-9378-207125a7f91d",
      "cbf338d2-f23a-4434-8e4c-d6c69ea5a4e8",
      "881c53df-0de4-46c5-a937-2761c4ee6762",
      "d9bf2232-9ccb-46a9-af9f-e6138ce0bfc4",
      "17b62f60-1836-43a4-9900-77e4953e08cc",
      "859233d6-afe5-44c7-b17a-cbf1fb93c5c8",
      "bce4de4e-6c62-4728-b8a0-0491a27434e2",
      "96b206ae-f3ba-4a26-a70c-b7d55ea26bd3",
      "f7f6bd2c-2bee-47bf-bf41-774536f6fa84",
      "e44662af-1862-41e7-8aee-30b52fb0f598",
      "e4a110a7-3712-48f2-a204-0d221b0e461a",
      "741cb629-904a-425c-94c0-8542dd8f5965",
      "76ef5510-7702-4027-a6ca-5a98ea7ecfe8",
      "ca3edb5b-7bf6-4890-b472-8054f15715aa",
      "4bd3d246-652b-487c-9901-dd97bd233539",
      "af9b6ca5-1b9a-4a22-ae62-f3836c572a5b",
      "cee01523-f11c-41c7-abcc-2795bab99b0a",
      "6386f35b-64be-40c7-82b4-9afae8e0ab51",
      "b59860d0-071a-4378-b774-043e429bcad0",
      "5b734fba-756e-40c6-8784-4eeeaf21c47f",
      "dd421c18-4fa9-41e1-bc6e-2ee0e9ccfddd",
      "01e19720-5463-4f01-8d70-ffcf4081aa58",
      "1d108ed5-c932-49de-8d17-28bcc8df17be",
      "4987eaf0-cc95-4ced-a4cc-2a1dff8339f0",
      "ee0e555a-afb8-4243-aa4c-cafa06be7700",
      "f6731b92-c1bb-4b9f-9620-0c071556edf6",
      "99cab3e0-3fd8-4609-8960-4e98de32a7f3",
      "693cbe2f-ae34-426b-a826-fb27d59ccd05",
      "8ad15a8d-62b4-4ef5-b64f-b7264f278eba",
      "3a73e103-84df-44b3-b08f-d059affdb214",
      "f9035019-5484-4c23-9161-8c9030d0f534",
      "03f40d40-3a42-47da-8475-aae1fd7a9a76",
      "81249a39-acee-48b0-ae05-196d8dd2f628",
      "e3a1d470-0267-4b7f-8de4-c96dfd154bfb",
      "4c835dc2-806f-4cb1-b7f4-500d9422d4de",
      "e93dc5ee-bfb1-4161-9b2b-a42b12783dfc",
      "b04469e1-43fe-4568-8b6f-00b19f63add6",
      "e445cbb1-e339-4326-b0ae-5805b05e9ce0",
      "2ad8f121-70da-4cab-8f5a-d1e8d3dd81ef",
      "bcdc9e8b-d6ee-46a9-b37a-92b6a1ca02a7",
      "488a882e-4044-417d-98fd-6a0e142c595b",
      "3dcb39a1-c2df-45ad-bf83-0e0b09c3f2e5",
      "e4289f29-93a4-4ae9-942a-160fa882c747",
      "ec1e557f-66ac-4808-89ad-fc7bf08014bd",
      "8f01c95a-b296-4f82-9cc4-29a4f9e0505c",
      "1b421a99-2a92-433c-8d70-ca097d87ae20",
      "05471e2e-5f2d-4a4d-8afd-6b2c86ef9353",
      "1de15c59-f109-46d6-ad9d-0aabe0898140",
      "19407199-7b55-4f6f-8c24-1c7ce761e7b3",
      "7b0dc139-2aa4-4b72-88f1-f1cc3e836e33",
      "ecdfb4e4-dd4f-442a-b25b-31e31711ddcf",
      "0d324cec-7d66-4b42-a41d-3b2a2f9f8028",
      "6d938d44-8db9-4ae6-b424-9d683841758f",
      "bbb7d8ec-acdc-45bc-a7be-9039c1c0bdd1",
      "acbfe03b-e112-4689-8a40-4ab26af0a4bb",
      "6097c54c-4851-44f8-9b26-bf04fe6e39ea",
      "a02931b6-e177-4e87-b7e3-8682484e9768",
      "d0cfc97e-ba84-4b7d-8697-6fb3c156dda0",
      "5fd8bd16-cfdc-40df-80f7-1a9391ad2f20",
      "cc2dfd41-e613-479a-a5c9-ce9c0c4a300b",
      "517c9a73-69ad-447e-8594-32398b391fb2",
      "87c44ee9-3c88-4bae-a895-dcb5ba947fa8",
      "1fd7b3d3-006c-4b1e-a74f-7fbf528aa4c8",
      "02ec0488-5d81-486b-a9c7-55480c8548ec",
      "299ff864-ce24-4f40-bf59-8c3fe3b120b9",
      "f62d298c-7c57-4fc5-a42f-fe0a5398adad",
      "96774523-90a7-43f1-9844-6124e3eb155b",
      "fcc9b155-7eef-4133-9ce2-c2c1ca730ea2",
      "f44f1290-4c44-4d03-919c-9bc48022469a",
      "4c9603be-31cb-4549-80cb-0c5fd5bc3c5a",
      "08452c53-a6da-4195-92bc-03728eae46ee",
      "01757217-e2d1-4751-b513-5cd26e6b7b48",
      "10990cef-df31-4c9b-8605-5685a69c9e16",
      "7d25b5e5-2388-4a9e-9771-0beab2770d3d",
      "a9939b58-8f09-4e83-b225-0d9c64ab8364",
      "2411851f-84ee-4580-9a60-6519f4437f04",
      "862d8f35-e878-4cb9-9014-890285742b3d",
      "21a43f31-8905-4bcc-a6d1-7015b2121121",
      "c3205d45-a70a-4dae-83de-faa5109f43d1",
      "06193f87-e31c-42ef-8f3a-0abf39eae34b",
      "9c23bead-a67c-4559-bfdd-f28c9b8099c0",
      "8953ff32-d53a-4083-af93-5d25a2ea3f8e",
      "d37bc155-101e-46ba-ba7f-cbb658a0623a",
      "a7e98d73-d1f2-4ed3-8671-057b8f9f9d44",
      "7856da21-916e-4eed-b31d-e8bb01bcf20c",
      "6696dc52-7e02-45db-9c24-9e07db28c65f",
      "f2a438e7-1d17-4f7c-abfd-ac97cdd3941a",
      "f34b1a43-bf1a-4580-9d0b-b99d8ec448bc",
      "02db7ea8-a684-482e-8bd4-2c30a4baa7a1",
      "bac38a19-f622-41a8-a58a-b787206a34d6",
      "ffd4cd76-0e3e-40da-96fd-3a2aabbc5e12",
      "101e29c4-cdd6-4ad7-9b33-6c6609a11a4f",
      "347481",
      "7afbf6bf-5969-438e-8612-d30c61339e6d",
      "cc5d9228-1d14-40c4-b7aa-ff80a387da56",
      "be51b23f-a5e1-43f5-bea2-dd6a2c781351",
      "9ccf734e-8c47-4a41-be7e-f4e7136dbc34",
      "dcee98ce-e428-4548-a858-3213c8eceec0",
      "03e0fa6b-6c60-4eeb-850d-dd88ad8d3594",
      "5fdfabc8-8b92-4740-b513-126afeeb0ab0",
      "68bbe752-217a-45c0-876e-58bcf28d48b1",
      "971b92dd-aa64-49e6-a37a-09b5331159e8",
      "7744a703-7fbe-4d87-85c2-b4e5eba3d68b",
      "ea2198e1-1940-4bf6-ab40-6985744f37ef",
      "99765875-6dcb-49fe-9be3-c59bc33c18b7",
      "c3ed23c7-0941-43ff-a85c-679997d6ce8d",
      "a2eb27fc-8b9f-4e1b-8411-34199f43dfcd",
      "526fc6e5-7669-4fc7-b9d9-2c63ddf6cfc1",
      "e36ce909-f1e2-4a65-a973-07417aed473b",
      "029519fa-471e-4baa-a88c-31edbd10de35",
      "f03feb7a-d0ff-4082-a29d-b8a6b037849e",
      "5bc56762-e48b-4e55-82d5-7211c5b63b86",
      "a6dc2bf0-eeca-4452-a225-5f61fed4d8c2",
      "8de72caa-3997-46d1-be15-b464a82bdcb0",
      "3bf10ce0-ee43-42f4-bfc6-b560e5efc273",
      "8eecd998-a429-4152-ad26-17ca1abb2937",
      "e9c51c86-d712-4af8-8bad-3fd81a3b6014",
      "656b658d-a9f3-4b7e-844d-e07a79ea1499",
      "f8b65074-1ad1-4bce-ac2e-a05fe2cb98f6",
      "b4c0c31a-bc81-46d7-91b7-a51a842d41fa",
      "d0a816b8-4392-4bc0-b905-e9d818497b0c",
      "4e0ee95f-69b1-46cb-bcb1-673dc9af1232",
      "6f787edc-9d61-459a-9a6f-1e48d21308ec",
      "9ec1cdae-31f8-4d71-8ecd-ebbd8b5d05c2",
      "cbc5d0b6-f84f-4714-a7ea-45bc155376b5",
      "8facee48-26ca-4b63-ae8a-a990fd07af8f",
      "bd800d77-2152-4a45-b021-cc1e5c5127de",
      "2569dc22-6ab8-403b-afd7-104f3f6a7d04",
      "3245a1a4-e924-4b1d-9cdd-39b41b9edb99",
      "6f179f18-f3ba-466a-abab-0beb28d31748",
      "104d9370-6803-47ed-a742-9cfb5eaa58d7",
      "fa980b5e-8ce0-4818-9b0a-4160616b5524",
      "58eb5ee6-795e-4538-afa2-642553e1bf8a",
      "41c0dc03-4920-417d-b5c7-7f6363f3a776",
      "09488ac2-6d09-4223-bbf4-7e946006454b",
      "ee0288fc-c097-4e44-9fed-55d23d876b0d",
      "461b0e39-6087-4896-93d8-03b6900680be",
      "a888066b-fa37-4160-9597-8a0a16dfeb3e",
      "9fd6bafa-dcad-4cd5-9d8d-a6bcd0e10339",
      "821332e9-9ab8-465f-a813-3e0f76ae3da1",
      "67d2f206-540b-4c51-aa52-a55aa8345ac8",
      "ecf54eba-2d26-4ade-924f-d5adc7a2165d",
      "ff75be8a-cdb9-4319-b8b2-e42114f93047",
      "705b09f9-a227-435a-a171-95476145531b",
      "156aea3f-ad34-4480-b503-62768c07f950",
      "0cee4f20-fb36-48d5-aa6e-7b11b87b4dc4",
      "f7059ce5-a463-4434-90e5-2f9ea2998d77",
      "6fdd8b84-5c91-49a6-9cf1-eed7f40bf5dd",
      "b4c6a0ed-9e33-4681-82ae-6d4e014af60f",
      "dd3bdf84-1aa1-4d74-a0c2-c69f32e5d3fc",
      "16445474-875b-4364-b3aa-9c4cd16c48ed",
      "c5bf0de0-c6ae-480e-a16d-8812b6282ec3",
      "f4bcd043-d4c5-4348-95ef-f8deafdf2a2b",
      "2e996887-677b-44ff-814f-5855f6e99bf0",
      "d2818cc1-90fa-4b54-98e6-e1c6f2391491",
      "5e018a2c-17f8-476a-b5d7-fd0e4606e74c",
      "c8ad37e2-bed2-4cbc-90a0-3a495a12a5bc",
      "5c640188-0319-42f2-a40a-5970d1b7a353",
      "4d3c30ee-5301-4b52-94bc-b65dc5a6d31b",
      "80ea5d20-91e5-4d63-ae93-c38cf58d8386",
      "57c6c0b3-8002-4be9-b14b-4021c9ad3129",
      "60f32ccd-c826-4af9-bfe4-66364e8b30c2",
      "21c57e35-0eb3-4a46-9508-b05599266445",
      "16425691-8479-4115-b093-8c636c09c3f9",
      "d6304992-efd9-4b78-a513-19f3ab524a19",
      "513dd81e-d412-4403-a736-dbda03f0b68f",
      "fdcd0948-ded5-462f-9cbe-66c81b0d41ca",
      "225aebf5-8184-4017-8120-462f64111dcf",
      "b09218e2-3487-4fb1-8804-cad6d3157499",
      "5319f2e2-a795-48f2-91dc-bc3a887755be",
      "749bc833-b1f2-407e-972f-a9f94860a833",
      "9f1f037f-1654-4bd5-b53d-9f07d92ed412",
      "e4913c74-8042-4024-95a4-c5aa90fe3369",
      "49c7e29c-5d8f-47ef-8976-59a0d4113e5a",
      "9b345a1c-c01f-4c20-8cea-f32d63f7eedc",
      "e2c4e9a0-2bae-4fb4-b3f2-2ca2d576f008",
      "c9432f82-564b-43f8-a977-89a6460d95cf",
      "5a27a694-db2a-48d6-9386-775a9906098c",
      "6603882d-223f-4257-b33a-3bdb63b4393f",
      "15911877-e0ff-4e35-9d72-ad6fea02818a",
      "322ab3b9-11d5-4d0a-bd5b-4c14b1d6ecd4",
      "93df1618-aebb-416c-978c-2d6941da5834",
      "47e95f3c-1251-4cf3-b6d7-dced1e1ea23d",
      "74c3ec76-ac4d-48c8-8e6a-5b9af967f29c",
      "314d576b-894a-4600-9184-462a50b33bc3",
      "79a477db-40b5-4cb7-86f6-0ff6c9a98909",
      "1fb3456a-f9e9-428b-a900-1cb1cf94c1b2",
      "597c7212-29cc-474e-8123-fe69f2d54790",
      "5d78b9f9-df54-415a-9b8f-146aa2dd0905",
      "538e7a58-3d8f-4d65-8654-446c32375981",
      "82e995cf-cd9b-4329-b7c7-fd69689207d9",
      "79c46b56-ca5e-4310-8306-b6e0af713e92",
      "ca2e5c5f-cfc6-46f0-9097-3802d955d175",
      "a63dc5cb-4100-44d0-aeb6-0c973bc02e7a",
      "6f84f04c-facb-45f1-a2fb-642705ddd7b5",
      "b97c09e3-c9dd-4e09-a62d-f79b6a0c6c84",
      "22ef9b79-ae74-4a83-93be-195226d5da8c",
      "f576e3e4-b706-414c-9b46-328a8bb8caab",
      "e427f0d0-747c-47e9-a346-f441e79f83b1",
      "7b6f555e-f3fb-42e7-a7c7-c8f0e291336b",
      "3baefeda-9649-4e15-9996-01e2699d8692",
      "e9715ad5-80c0-45ef-97df-d264db34b73c",
      "92396e31-d4d7-4de4-ab05-c3e9dc9757f9",
      "aa1d9073-8ac7-4d8e-bea7-da438f090f35",
      "7edc6edb-4528-4905-b68b-ff743cd532ea",
      "8d023cd9-9fde-4a6f-9d2a-8ad3d8d5a6ec",
      "3578167c-65a0-4cd6-a2a4-37cd0568659c",
      "c562b113-b533-4a46-876e-00f9fd7a57f4",
      "cd183b41-86a2-4ecf-bec5-4e89a49da87d",
      "8ceae66b-20e8-4909-b3aa-d0ff927f8a7b",
      "aa5f442e-3104-4eb4-a2ad-408a0e73d753",
      "59088abc-f2a0-496d-bd27-cfb287bbacfc",
      "9992be4b-7e22-44b0-98ad-96207984e848",
      "dd3e3cfa-bba7-4039-8e33-205e62cf964f",
      "f4bd9b46-3f59-49c1-a238-2816967daffc",
      "02512840-51fc-426f-ac24-9ac8030cc524",
      "c1851a47-a005-4493-8dec-6eb06b939a3f",
      "12de190a-08ab-43f7-ae51-630afd24526a",
      "X8379690",
      "75927f13-1ada-4959-8ca8-8cd11cc06643",
      "f308e668-4af4-4314-a5e3-2257798fbdb9",
      "8889e4e4-46f2-4e1a-aa2e-45a8fde92f94",
      "ddd19e13-07fc-4684-a45b-581d44d045ee",
      "88a0fe6d-1c4d-4be3-ba03-2e4fb57f2065",
      "5f6b5c55-eaf5-489a-8f6e-171444b8a8f9",
      "d0c467ac-b327-4b2e-bce1-5b28993e8a7c",
      "fb16d7ab-8acf-4837-91a5-b81b563194a3",
      "8e8ea152-df9c-493f-8378-606b44f6a7d9",
      "9bd3c17a-c118-41c6-86a3-3652ac6de574",
      "efedee9f-d396-4f8d-9b31-c16f8f24b059",
      "76106b8b-9b8b-45db-a402-aecce836e6ce",
      "9178a002-0d7f-4074-8123-a949b2bed7f5",
      "981a607c-7627-4225-bcb4-4c5394cd4acf",
      "f252f668-5846-4379-a53f-f063fb87ac59",
      "b3f11131-54b4-4376-99e7-a16ec897cac6",
      "36e0c052-6682-4396-8f8c-0aee6e3508c0",
      "b1e8f757-d674-40a3-a206-8cde2a53ad76",
      "f37407c5-0211-433a-bcd7-01275075ca56",
      "72ba64f2-4720-449c-b44d-cd04a58639b2",
      "d5c6345d-f492-449a-85c0-74f2d982582d",
      "c6320aa7-eb54-4803-9433-603107876dcf",
      "24463833-94fb-4ffd-8f1b-b668c0ad6cbd",
      "512c8f66-009a-46af-bc46-49df3bd0f5d4",
      "afa50695-a8a2-4bf9-9045-3164ff2e4dda",
      "247c11f8-a667-460d-9f3f-355f9cb690d4",
      "bc131df3-af9a-48e9-8c92-df5746681f4e",
      "437d747a-25ad-4c41-8522-656b30e8a45c",
      "75f31cee-d0fa-4d47-8a81-9caa2e07d672",
      "b82ed7ee-5341-48ed-99e1-3407093b9218",
      "3e77daa8-908e-4816-aeb6-4f3b15442662",
      "20ab715e-3b91-47bb-8fbb-481ec2e03e52",
      "daf4fef4-1f10-4e4c-97dc-c581294c1f51",
      "d65b436e-fe3e-4530-b2a3-5d15afcea60b",
      "15f87def-575b-418d-9d36-377d3e4adaea",
      "b1bb93d7-09d5-47fb-ad5e-3fc73f419a9e",
      "5c5bbe4c-d42b-4162-bbdd-ae0b6d826160",
      "c28232b6-4c0c-4fd0-a85c-a498bbbe45b2",
      "2f408250-461b-44b4-ae3a-d76981635594",
      "871f2678-1e9b-4114-b7aa-46b7bf161a13",
      "c1af1569-29cd-4f69-9ea6-34242125435d",
      "2459e83e-39f4-436b-a53e-a5c462128ed2",
      "5cfed324-a088-4ad2-b85d-0fb124a1cf82",
      "6bc64a8d-0ca8-49d7-9c31-36c9dcabd52c",
      "db8c8926-052f-4b30-8a44-ece71e9524bb",
      "293832a4-be2e-404e-a88f-aaf442193f24",
      "f99a152b-3974-4b02-b8bb-8668b4f2c954",
      "e91530ac-bb74-454d-9343-79520337e3e8",
      "e9362e4b-8d6c-479e-9569-eb1142dd21f6",
      "a10ff5ff-f827-4fdb-9ae1-24fe9fb3d0b6",
      "3fbad3a1-5cef-4b60-8517-18e8edee9497",
      "f2b312bd-b0ef-4e22-9cfb-91d7c5753049",
      "97ca9c62-b7e2-4f7c-b824-68f5667ca106",
      "780a65ea-df90-4822-b49d-b3e1b68c4787",
      "07a0b02e-ac6a-4365-8cb5-ebc40bc97e6a",
      "5c012ce9-14d7-4d89-b261-713557f3a80c",
      "4793cba5-e910-48fb-97a2-535f2133fedb",
      "9efc7588-21fe-464c-b018-2634638e39cb",
      "ad948a8e-4ed4-4571-bfbd-5ac43a9aad72",
      "91f0549b-08f8-4e33-bd69-2eefa34957a1",
      "5f8501ab-5e1f-49ac-872f-79871d35ba16",
      "94ae5c24-c63c-4cc5-9fc3-652bc4386b80",
      "c4429de0-dd11-4cc5-b3f0-7f79bab2cf7b",
      "ad54fd5e-124f-4437-a37d-ceb4b89c3e1b",
      "9b839121-cb74-4b78-976e-7ca5f4d6b967",
      "6dce2b6e-f967-4d92-ae7c-6092c444cd11",
      "e55e22b1-86a3-4c1b-b0e2-63a198fde2ec",
      "de149f73-14b1-49f8-a658-16a90a5be6a4",
      "95a5a22d-3fd1-4b25-8334-1fb867c9f049",
      "30dd66d1-f2a0-4e71-b422-ecebf2f068ca",
      "2bd4f65e-c8a0-4b81-ba88-2b7cb553a8f7",
      "fb5392b1-474a-48d2-906a-cfb8a0353b86",
      "c5e9342b-1f9a-4740-9d6e-35bacc648124",
      "8af66067-1293-493a-b38d-2099c11f72e3",
      "1bbe6ff2-d74a-438f-a71b-f9c186268822",
      "e91b02aa-2b41-4155-b32b-836e193e01ca",
      "fd7ccb2c-50aa-4c77-94cc-65276b2832f7",
      "cd14129d-54b6-4828-8e46-042ff0764a1d",
      "671f234f-393b-4709-87b4-c4b3f691ee55",
      "90864d08-19d9-40f0-a57e-d2bc35964a9c",
      "50e796ae-9a81-4aff-a8b6-a12ececf66bd",
      "4f871b12-d6cb-475e-9c85-524eb139a779",
      "eaf31c1d-38dc-4ac3-b144-d652f446b1d7",
      "c0967443-3e08-4c3a-8375-662e72514861",
      "a910d739-010e-48e6-93e2-61f2615c3ae8",
      "830088c3-c3fc-43c1-b9f1-dedcdd261a40",
      "1d8e2355-b602-4a73-abb1-53f226c13f28",
      "fdd35cb7-ad66-4cf8-a3c2-d8b859668f4d",
      "efe0ebad-da55-4932-803b-b261360df3ec",
      "6203014e-88c0-4c14-a580-bb6ade2c2d99",
      "X8599493",
      "28b25e27-ce32-4d09-9a45-ce332359d16a",
      "c8e917bb-5e0f-47df-bd62-3008287e5aae",
      "89ffaf84-4a04-47ad-a41e-9a53e354582e",
      "677efea9-934b-44ed-8446-fbc5284ca602",
      "0439f74d-8c8e-4175-89ca-1659dd531521",
      "6bb3bfc5-ea5e-46f4-9c6b-077020c1f222",
      "1b1289e7-7482-463c-9621-84cc7b6d0d6b",
      "b8416a62-0188-48cf-b2d9-b7f6f9750767",
      "4cf65067-6263-42d3-b4fb-79842904598c",
      "bd78f1c1-b7fa-4561-a85f-31bd5232d79c",
      "b6cba0a0-b0d6-4681-9b2b-00d84cc893c7",
      "3c73ac3d-0734-46bf-8642-4ca1c317ab46",
      "b918f0ff-3262-47eb-bf2a-0bfb38c461dd",
      "2cbb512c-81d8-41d1-b6e5-e6bf543ef43a",
      "33d05242-0434-4985-adc9-b5d248b5a865",
      "93a662bc-78f9-4d30-a726-d714fb1f9cfc",
      "38fd1e1c-d4ab-4fd1-a920-9df69ffb0d55",
      "ae6fe0c8-be6f-4669-846c-d3c798a5ba07",
      "8037c937-2262-4a14-a926-bf62097bb702",
      "69d552af-59bd-41f4-9476-e89f1d15abaa",
      "3e509fd3-ccbe-4896-8f12-5e6c0eca42a4",
      "bd8ded16-e31e-4044-9933-c2ce2e0706ea",
      "ba816d5f-7dda-4ccc-bb9b-742837ba8f3e",
      "a6167c2d-58c6-4df2-85a1-466a46595f26",
      "d47fbf51-3bde-49d7-a5f7-b9d59c19bc84",
      "38580e3a-f9b4-4205-b9e6-aeaef70dfc8f",
      "4e9183f7-f8f2-454d-9f16-d99e9e40fd51",
      "34a953a4-679f-42d5-aaf0-35e42677b8f4",
      "aab2e795-c73c-4d58-a990-4ea379b5bb37",
      "f45e1304-e264-47e7-a106-b01ba1a456cb",
      "71fcd966-aa19-432f-ab8a-dec2ba799445",
      "b9c54ee8-05bb-47a8-859e-da655dc647cc",
      "ba8663c2-288c-434c-97cc-c2b3d1391154",
      "c710fc1f-1ecd-4d3a-8a41-84327c2f93eb",
      "1575562b-b007-4f1c-ac55-42938506eacf",
      "364a8d86-69d6-425a-911d-5579043dcb44",
      "ec435631-ce2e-4206-8f7c-09dd91ba3c81",
      "7ad3bc8f-d51e-4439-91ca-d29e2652c0dc",
      "811cf64a-fb9a-4107-85d8-644b22ecc8bf",
      "bfefe8ef-f27b-416f-9ab1-a531754e7404",
      "5ddd55fb-da30-4f0d-a2c7-4e3afc67304b",
      "X8743253",
      "11cd4650-9a11-4e14-9f0d-09e688dc5360",
      "932d1c37-1090-41ed-9b4b-4676bc1ae49a",
      "316ec146-74f3-43a0-a96f-1b53255e31bc",
      "34ebb998-7c6d-4f78-b3b5-cd6c60f13375",
      "219b7b5c-92b9-4d58-8f97-2c5c98ee2204",
      "339894",
      "cd82f2e1-818b-4a94-86d7-949e67259e62",
      "c9ada3dd-a1a3-4142-91dd-785b0d3e61cb",
      "3357e34c-53d8-4e9a-94e6-9ecdfbbf98b6",
      "377ec8be-ddcf-43f4-9479-7c579e5c0182",
      "f5b34a9b-72e9-48ee-85c1-86561fcd8d70",
      "X8745134",
      "a08a83b9-80c2-4e2d-864f-02d1d0095ce7",
      "362b235e-0533-4c45-b938-c828a119af7f",
      "4b3efeb3-daeb-4965-a694-bdd572c1af2a",
      "44ba3fab-0dec-48e7-a7b6-76af5079e782",
      "a4f067e1-fe69-4863-982b-742aeaea5551",
      "8f787a0a-8da9-4dce-81b1-e2937483e198",
      "8ea85822-e350-40ab-ba67-4cb07205ad87",
      "f168e552-167c-461f-a763-d0663ce0638a",
      "803167e9-2bb5-4342-8df8-8cc59fbdac49",
      "d3bf8bdd-1eea-49c8-a223-4b4f44a208d0",
      "a70c7a4b-545e-4467-8186-6c8f9557acbe",
      "fa5b3329-f1e0-4b26-bb38-5d057e13732f",
      "83050521-421b-4040-9c32-791f6a9cb9b5",
      "d19de418-a9b8-45df-84b4-39ba1acf129e",
      "22aa81aa-2d87-4edb-83ac-b2c8fcfba86a",
      "0438b2c2-ea11-44ef-a360-3afc5b164c8e",
      "cae88f7b-c401-4f95-ba56-65f291ea3f57",
      "f5b730c5-f770-46fd-9db3-e7dea0878d88",
      "e80df8a0-fcdc-4720-a0a9-3d45bc275012",
      "9bb729ae-02da-4b99-8d12-e54a7e0236ed",
      "dd34034e-8e64-427e-b0a7-82384585dab0",
      "260fb802-019f-4310-be9f-ea5c8664d8e3",
      "c593cb15-af93-4277-a01c-0b75545245cc",
      "572e5c7d-623f-4113-9fa7-e6e20798b407",
      "3b137e79-a566-444c-8a99-e7b4c41250c9",
      "7cf2e67b-18a3-4069-9bf4-a8eb2afa0f69",
      "48f5faf5-3cc9-4866-af62-486fd82f1038",
      "49f3b684-5857-4452-9543-9eb9d552f0cc",
      "5dd7e6e0-3716-42d1-84f7-b68237e9ffcd",
      "fc3401b9-d70f-476c-bc16-58d2de6ced16",
      "089d7944-6c43-4ca7-ae2e-a0acfb275fbb",
      "952088ca-3a82-4d3c-867d-904678b835cf",
      "9f3f2bfa-02d3-4dcd-af24-f602e6e38a51",
      "abdc4cbb-6703-4ea8-b43a-322c289c28de",
      "X8599494",
      "982a47c7-f85d-4bae-a9a0-d4ec96b71ea8",
      "5757c52b-26c7-4d61-87f9-4870d44d194b",
      "cc6af639-b40c-4f24-b148-9db0db2b28f6",
      "32397e51-2aa4-4149-99de-6810a041a2f4",
      "da3f0238-179b-4d73-b947-7ca0455f1f31",
      "11dc6446-74f2-451a-a561-e190f7c28634",
      "f197a99d-1d3f-4b30-be2d-b94c1ffcb61c",
      "8c8c7954-d29d-43f4-8f4d-0b748e14d871",
      "57955e43-7c35-4861-90e5-2516f4083701",
      "28c7d34e-89ba-47a0-8d22-2306c54bced5",
      "faab3bf1-d7c2-41b4-867c-11910d4dd5c7",
      "d6a80f9b-c32e-4c27-85d9-9cea4c468db2",
      "1b957405-1856-4c42-a700-f8dd914b4e2e",
      "1c8a4529-a064-403b-b902-fd6cb7bc355d",
      "e0fb716d-6af2-4684-b74e-ce1f6f146ba5",
      "X8743561",
      "24cbdb97-9c43-4a42-89ea-cd2d4c6286ea",
      "93aaa08f-2e28-4c1a-b1d5-a5afb7fea045",
      "c7b57bab-3775-422d-bbb9-8a27cec46b36",
      "95270d84-3965-4738-a60f-dacd72dd4f39",
      "cfd0b1dd-b137-4a45-851b-eda41e94eec2",
      "2df82ae9-e1ac-4033-9281-2c5388b66050",
      "b61d7741-ebae-4172-b425-c3b6a0b5d1bd",
      "3df7ee46-173a-4e86-afee-00e5ba3c5722",
      "b864b6bb-3748-451b-a971-66b686e91f77",
      "02938139-568a-43e4-9435-f9cc07377a3d",
      "e9144e58-1e23-4e83-90c2-b468747dda59",
      "7a7d7722-0367-42f5-ae9d-6b514c4e3951",
      "75e5735e-cdc9-47e1-8332-4afa097008b3",
      "87f8e7fe-968d-4016-b45a-7aa1a753334e",
      "47ed3304-07a7-4ce1-8bde-89e4384fdcfb",
      "01429682-b8a5-42f7-94ec-9f0ce20e1080",
      "2a59ee58-732b-407d-af8b-39f1426285f5",
      "aa5035d6-54c5-4563-a1bc-8fd34497edc9",
      "c9fd62db-d702-40ae-8c28-7981f632b9d6",
      "9dc6e147-ea43-41b7-a919-4e6fc48a5353",
      "ba4a40e3-f1ce-4d08-8164-9f16a1e94175",
      "a9cb895b-59bb-489c-82dd-17097244fa67",
      "6a40cd7d-3772-4bcc-8403-4d5a895880ec",
      "f8b59846-2587-4131-94cc-fb7a6bbb939d",
      "e2acbff2-5981-4cad-8ce4-9d0379d24018",
      "52608031-60b0-4557-b8bd-aeea293e3e77",
      "8860c99f-c2ac-4a3a-b77f-0f68b2190d2f",
      "eb0c7309-2368-4789-92ec-876042d28f9b",
      "52e48e2b-1e49-459e-ad40-ae7dc33d50b2",
      "dcf81892-ad77-4081-8441-518253825228",
      "bef15190-6a21-424d-bd73-f695fe03c3b8",
      "89dcc6fd-abfe-4bbe-af8a-46bf36e772a2",
      "247dd3e7-4c16-485d-834a-5db9e9f446f0",
      "b2a599b3-d28a-4d15-943f-f103c8b423bc",
      "0d87101f-af46-4a6b-baf7-68d3ff353332",
      "4859f80e-67a3-4258-8ec6-3f38a32aab37",
      "b1f8874a-8ca4-419d-831b-4748f219ce0c",
      "79784ad4-e253-4408-a391-9a2615648266",
      "42f69969-eae6-401b-8769-84db75d12229",
      "e2e0cc25-21c7-4077-8dbe-e3a8dd731743",
      "a3753972-c9a2-4c66-9c2d-fd671b0b9d5f",
      "b46e648e-8fe2-4edb-832e-02eaff4a9227",
      "a56914bb-fc85-41ff-9306-e0bd2b46f3b4",
      "716f3050-594d-4ef0-9118-e45d47cf227d",
      "eb1119c5-69d8-4d97-aaf2-d44a7e486aed",
      "3118b436-2f48-4519-8bcc-3b123429f82b",
      "4ae34ddf-bb71-411a-a3dc-5a7718ef5041",
      "b2a2413f-cb8b-446e-976c-b61482c29ebe",
      "9684b737-6e63-4627-9f31-fe67557a95c6",
      "09aaf6d3-40ed-4736-989f-cb66d5c3680b",
      "32531015-e7b3-4b99-a55b-d7d03d9e7183",
      "f0e764d2-5f88-4cc2-b4e0-fbe56250f84b",
      "82ea4db5-e812-43d5-bea5-21f6a890fede",
      "01c6426d-1300-4250-9cf4-f9446c0ce2ea",
      "9fd79874-7ba0-4cc2-afb8-e05a4b73493c",
      "f6cadf21-2e23-4fed-8d5a-2031fffd8dcd",
      "72130c0e-5252-4884-9c75-7bba3c5fd870",
      "dbfd84d5-5b35-4268-bafa-1d99c975594d",
      "c215831e-7c5d-479a-afb0-39afc6c0430b",
      "14868ce5-85c8-4680-b6af-88770ff34b98",
      "23e2d3e8-4c88-40c8-aaa8-38f44eb6837d",
      "99f4318f-cffc-4629-bf76-6850edc0cae9",
      "fa23fca8-aa16-4911-930f-a08554a7f56a",
      "eb29401d-7ab4-4d40-8f7f-d1d21a1d37b5",
      "d2a940a5-f5b1-4e45-b117-d0634bd86078",
      "bd88ecd7-55dc-422b-8d2c-cdb44d0b4731",
      "4ee7d46a-ee56-4d4c-99ad-5a4fad530d5d",
      "5c1666bc-9f3d-4991-8a7c-0c397849e46e",
      "1f6daab8-45fb-49dd-ba75-92567a34fde9",
      "d710fb45-ec68-4e1a-bd23-e1dae80623f1",
      "fc0045b7-bc71-4b39-98b1-5d6edd76e43d",
      "fb984af6-3698-452e-8b2d-f6df5ea6ffb8",
      "ec659f04-01c7-4b0b-850f-a1647171fdd9",
      "a2fddc4d-5036-4035-b2b6-b9ea67bc127b",
      "X8599495",
      "43b364d1-8539-4276-b9e8-103a13f07570",
      "49f73d73-bddf-4ccb-9fe9-b6e58edfd5f1",
      "1983ab72-6ce1-4af6-8fd5-145d78532ee8",
      "4f557b4b-1a16-479f-b9ea-6d2a409eb30b",
      "1597f2de-b6d7-45f7-b28c-3523a4cff7d6",
      "42e92678-cd9e-4ad6-97b9-7177be2dc638",
      "d69366af-4094-4db6-b776-63296d205303",
      "b3d90588-5a8a-45a0-8e20-b0c470920a75",
      "d0ec2a82-402d-409d-a8c6-fa0255f4245a",
      "600ac597-cc48-461f-805e-ee6a81a0e82a",
      "83308e6e-9ad5-4d6b-959d-8502b7824a2b",
      "5041d123-cf15-4098-8cb5-587113928c73",
      "f5511d04-d2ce-4d56-834a-a3b0922438ee",
      "d6c964f4-692a-4f05-971d-5ab8c0d8dbf8",
      "a2757c80-3916-4fba-9bbd-dde75cb6c826",
      "84b8edc5-0534-4a83-b818-ab9ace59da07",
      "X8765694",
      "64912355-43f4-4c14-a186-29e4c6baa3e8",
      "1adea5b2-6312-4ef1-9a40-bfa97cbcdc48",
      "1cbe3514-ba54-4adf-b530-275b3c2452cb",
      "X8743562",
      "75f37b77-c590-40c1-93cc-c982ee9eb41a",
      "347441",
      "25483158-96bf-4aa9-a409-e91d12448ea7",
      "aa2c058e-ebfa-4272-9ab5-07e167139ec4",
      "ececdb3f-1a85-4b2f-abbf-c05675c86642",
      "f655b55a-b0e6-4f88-a2a8-22f987b7fb10",
      "e38aab91-cafc-430d-9c98-7c0d4b3028e1",
      "a0dcfe71-109a-4876-a939-38839055b65a",
      "017a30c7-b3ed-4693-b291-0b13da3bda87",
      "460a5cc9-eb90-4350-8418-91b81341360b",
      "483c391c-6f85-4f56-8782-e83c36629db8",
      "3b0af603-3520-4cdd-9303-0b1475790f8d",
      "39d1440f-aabc-4ade-b1f1-ccd4b5c96a84",
      "7df7481b-b1a2-4b3f-a42e-0ebdf423f482",
      "34814cd2-e940-4be4-bcfd-49bdb659b725",
      "55dc0111-9c43-4004-a805-32fab86b03bd",
      "49dc77ff-d5d5-42a6-b082-4d62b687c630",
      "3db1fc35-130d-447d-b360-c52a7415456d",
      "9a46e9a1-b201-4cd7-9df4-d9bda2f04dd8",
      "d5da3d5f-ea7b-48f3-8237-8ae185bcba4b",
      "3ff9ddf8-ec4a-4a9a-a5cf-79001e4c315c",
      "a61dee58-04f6-43ab-bb31-53d3fbb2d7a8",
      "e8a2ecdb-17a5-4380-89c1-ccc074542f3d",
      "a919a18c-2713-400f-bc2d-0af34081f05a",
      "98e1a354-0b81-4278-b279-ca0eaac6e959",
      "3723ff0b-a8ba-41df-beca-545e800f5c2d",
      "f93a649c-9a82-4668-95c1-7b00bbee46e3",
      "f44d5146-ec59-496b-9b8c-8ef2df1d1b28",
      "b8b10afe-384d-461d-8eca-a9bf3785d504",
      "1bb411a8-6380-4bb7-9de3-33f55bc37f3e",
      "9f53a011-90be-496a-98e1-0511862318e1",
      "f635d414-6dd4-4b35-8e37-72dc5346b3f1",
      "416456f0-d4cf-4327-afdd-04970d3043a9",
      "39ef36ea-9243-4646-8361-644f400242d8",
      "2267980c-0640-4322-816b-a79b8ff7066c",
      "2d1da349-7427-4be4-9fd8-2994d0a45846",
      "b2353fbb-555b-4e2d-8878-8118b544851c",
      "9154662c-6801-4bfb-99b8-06129c08f110",
      "af196732-6ef5-487d-b9b0-71672b16f953",
      "064afa9c-a1dd-4e9b-b223-8cb4541fcaea",
      "ad721f4d-91d8-4ade-94fc-0f2defa3bfb2",
      "44b8723e-a1d8-4da0-b330-c2d62a2373ba",
      "c5d5593b-6209-482f-8893-30ab4a3c242b",
      "3e74ae34-cde9-48fa-bdde-f5f875bdc7d0",
      "1c0bfca1-3c05-4fd6-9345-e6bc681e89f4",
      "c8869741-a72f-44f1-bb21-4ae994f05858",
      "88afc6c1-e2bd-42b7-a004-44e213a203bd",
      "cd85a28c-ef7c-47fd-9f65-feb07f726416",
      "d2d58760-3129-4bcf-bf6e-e6194f85e9c2",
      "ee6ee5ae-f477-4c18-9a40-8a1359003801",
      "33e0d065-10b3-481a-941c-893aa41a7565",
      "0fdf0687-4b5d-4b3b-a6a7-d2d1273a26a9",
      "aae5c7d9-2df1-4ba6-89bc-2d1c2f93558e",
      "2f959b8c-ee99-4e95-b34c-674492c54355",
      "c902af1a-77e2-4f86-8ea2-ed70f18ad88b",
      "899c3b57-358e-45f6-99ef-f5c850b2740c",
      "bb599a76-e69d-4018-9a4d-fb9c6152a6b1",
      "72a77eec-0065-4942-beea-5bc2a93b9352",
      "5e5091c9-bc7c-45d0-8504-9f69bfd23be8",
      "91345335-eede-4e96-b5fd-8650f0ab0597",
      "58ea9aae-8b09-4be0-b2bc-e5d4ca19ddc9",
      "0ad27af0-0e33-42bc-8d23-6572ffc73441",
      "fb441f93-cba3-4307-91b4-0cf95f88974e",
      "ffc8df79-a970-4ef5-8be4-8b101c14e983",
      "4129bb63-9712-48f7-970a-7630338283be",
      "51a3cdaa-656b-43d6-9974-99ee31539f72",
      "f1f319fa-86d4-44ef-a8f8-850b611d4c7b",
      "86f5b7ed-2c55-410a-acef-675c88c76279",
      "17da250a-ed44-4c64-ba54-2a90b1ce7eb2",
      "4eeba685-2be8-48f3-9da2-c852343fbfdd",
      "6c626c49-7782-450c-ac7e-ac98d0dc55e0",
      "166c4d47-975f-43e0-ba75-668ed28f0d51",
      "5383a316-0310-4de0-89ea-66d0b48b7a31",
      "e6755fc3-28cb-4635-9d84-8a0569fb729e",
      "fc39ecf4-0b5f-4ae0-b83f-ed9a40234ef2",
      "c3ac1ee7-3ba0-4eed-b1d2-5d5348326995",
      "7a5e150e-2c52-49b2-93af-3d898294cb94",
      "3af97a3b-7fab-406f-b2d1-ea24715e9f3a",
      "X8599496",
      "X8766960",
      "c68d1820-edd2-4cb3-81c3-fd5c98de25ed",
      "0d4c263e-7b8e-410a-96b7-937956cad3a6",
      "a8a666d9-9d53-4560-a35b-5575cba8b028",
      "74c982eb-688d-4bc9-85fd-96b26d1b70b4",
      "8e887166-daf8-4d09-9140-f6f9b6452779",
      "317724d6-23fe-4b1c-a62a-a132587d0a64",
      "7554e1aa-5425-4870-a81b-ceb8ac9032e5",
      "ba5d57fa-0d1c-4642-bb33-d7249f827464",
      "30eb4841-8200-4daf-9db2-a2c456322b3b",
      "dce13590-6fa7-45e7-999a-8859fdf30ef5",
      "7ed30c16-8f20-456c-8cea-5d52812fcba5",
      "465037a9-9cd2-4969-9f0a-62319acad049",
      "e5c933fd-d190-4ac4-8e87-d78e999ff3d4",
      "edca7ae0-4a9c-4af4-ab4b-a1925cec5c4f",
      "4028fda1-6cec-4994-8ad0-035485a871ea",
      "c1eacbb1-4e2e-412a-b57f-331fd59dd342",
      "385b3c68-16fe-4a01-bd51-76ff9f86efab",
      "8c009412-044f-4128-a3db-d9a26bf06552",
      "7bb7413b-a9ee-4a7f-93a1-57cad70a4ccf",
      "e9c8073c-0608-4e3f-81b2-4f8927df01a5",
      "9af19ca3-7b5f-45fa-b9ad-1e59bc2fb309",
      "8a2323ce-1fe6-4b4f-a65e-e796b7e61578",
      "0ddfeb90-9664-49ae-bcef-860daebcfb1d",
      "b7f0e2bd-92a0-400e-820e-444f1cda14f6",
      "1722bfbc-50b8-4760-87f2-1ff0b9b9d63d",
      "b9524604-48f1-4b93-8585-fa087f754fac",
      "X8659612",
      "68447b7b-7543-49f7-bbc7-a63784216e74",
      "893b755b-7dd0-4566-84dd-a2e434bbfca9",
      "8f17eb4e-d0a5-41c7-a62c-9f94c8b67820",
      "a74eff93-9be5-4927-a576-e0d108bdf36e",
      "e83a780c-2b11-4124-a348-ef39f7f5c8d7",
      "b5352bfe-eb9d-46b0-813e-cfc70e393b94",
      "10393419-c99b-446f-9850-cac1488f8ce4",
      "d99b2f5e-32ee-4c72-83d3-09d229f2632e",
      "6cbf235f-7bac-4ef5-bb17-a8bdc564dd59",
      "df7a12fa-4f26-49de-8b25-36955effbe55",
      "ac66bd0a-c5da-4d30-8e39-a0f2dfdc8724",
      "5e60ca0c-cb36-44f3-856a-d02245455d02",
      "dbe9d1ff-3d5d-4e5b-869f-2c531eb8c3df",
      "1d4684c8-1591-4634-af89-bf9ebf452f4a",
      "1cf35d10-aaf9-4c5a-b600-4d290db4e44d",
      "da5dea03-e6d5-4cf5-bab6-5056d1207999",
      "25397677-687d-4e1e-bd75-7ae8488557ba",
      "6c8faeb5-cfc4-47e3-bd49-50e7b46fb7f7",
      "ae29502d-be99-4b9a-b566-7dba9d73e755",
      "aac56f2c-372c-419b-9edd-fbf68db03794",
      "dd0f0ff8-c750-4deb-84fa-f402d5b83587",
      "dbdf16b6-9b24-4d68-b38a-cd51678e7bcd",
      "c4fbe520-37d5-4089-a7b4-2b8844ecc799",
      "742dd8fe-9864-4be4-8673-4f3f49dd8d21",
      "787ba25e-c2c2-4562-81fe-1e692b100751",
      "3b33bb1a-8916-42b8-8b45-b6127792766d",
      "X8834886",
      "1da11877-f745-4590-b0d6-27efa9b121bc",
      "cc6aadae-49ed-4ac8-9910-d9af4a064cf6",
      "bf509d13-24d9-47af-9caf-29c05fa09c2c",
      "36811787-c6e2-4e83-a942-64720b7b5f32",
      "b62f2471-452b-4540-86eb-94a030c0efe8",
      "f989e400-63c7-4cce-bd14-1dec7959fd7a",
      "e92fa551-d8a9-4612-9ba8-987501c96000",
      "495145fd-b082-4c3e-91f7-4ef1eb7da81a",
      "5f49f666-18e8-4204-918b-78135ec20917",
      "8673ac7c-174d-461f-a2af-7fd90ac9ab53",
      "6de2f2f1-fc7a-439b-b2a9-d4d2ea5dac18",
      "6fa29e0c-862f-4c62-8ee8-85cc072187bd",
      "5141ef1b-e8c8-489b-9e4a-68d070157233",
      "0afd5a5e-deb1-4eb2-bce3-115744f67357",
      "3356e629-aa8b-4fb8-a81d-fd9a8b08eb83",
      "f1d5281b-4bce-4c26-a5ad-818b037ac364",
      "da28828f-c4c0-49dc-9b45-ac6cb3438ce1",
      "cb617153-021f-4d28-8af7-f71f1ac12d3c",
      "4ff6a89a-dd1a-46cf-8b14-82c7d44b867a",
      "b3e3e405-7ffd-47d5-a3f8-e25c8eb5e771",
      "7b8d5002-316d-4c34-ad2d-9d430c6c7f67",
      "80f6d1cf-656e-463d-be7f-ee2e8eec29d1",
      "ff51d5d8-c227-46b6-a886-91d898cb5417",
      "f269ffa3-0560-4c7e-bf1f-515f6597675a",
      "94dffaf5-a726-4999-aa1b-a1de74f8e3b0",
      "d8fb647e-d6ba-4fcd-9f7d-4c608a2e044d",
      "2844f8dc-4a56-4072-86e0-6164e085925a",
      "c91785ea-2310-4da5-88b9-9d0111ce7ddd",
      "e87b0587-b470-4f9b-b2f2-973d22691d24",
      "b1c166ef-df2a-4d05-8a39-993329c3be1a",
      "524df51a-9d2f-4b46-820f-1c8dc086e095",
      "07cae054-784e-4d46-a135-b76e94a2a474",
      "22f21be9-182c-44b3-9132-89a2b2a1a537",
      "bd3b5d9d-985d-4ebd-8b85-6e4d668869c5",
      "95fce8c3-f516-4243-a8ed-cb2caee2a130",
      "8a04b410-1245-4007-9c12-e29a00e32602",
      "b34c462d-c342-4efd-a0dd-07f04e49466d",
      "4e6925c9-2a83-4fcc-afdd-9f7d20fb03c9",
      "79f008fb-5e18-4b50-acc0-f2f8e10a3f51",
      "85e9617a-ef7a-4b86-9165-b7441b93c6f0",
      "076159b2-cefc-47f0-8477-5de0725ed3bc",
      "d5072add-3f98-4d5e-bdc9-baee127bb755",
      "2bfc9a5e-eb51-4080-afa4-f5ca96aa8fda",
      "3892132b-b0d1-4cc4-b283-04e3ebd967b0",
      "343241",
      "1af8bcd1-87a7-4f60-8876-0089531933d2",
      "f383f47c-2605-4d0f-a6c4-ae94b033b405",
      "0daf50bb-abcf-4242-a0a8-b0dc5e0ece25",
      "336b65cb-29eb-4ce9-8861-fd446a362b2e",
      "ba25a6de-62d4-468a-a02e-4d035855c995",
      "c0391f5a-00ab-4d3e-8f2c-b766382a31dd",
      "99f8693c-5038-44d1-8c58-cf7df907c101",
      "1c6b1809-5729-4e21-8971-7ceeee0448f5",
      "5e53b773-45b3-4f16-8d13-5d92b390ca92",
      "2bb85c77-daf9-446d-94bc-c3a2a06722b8",
      "2703dba3-de73-4f44-87c1-fa09a57da09b",
      "4751f369-73c2-4e74-a4b5-77735ce4da61",
      "86ffdfb4-3d6d-4011-a553-98b295245091",
      "b5a40b4d-1ef3-4831-866c-ce040f9c8f8c",
      "344022",
      "ac4ad3b4-0848-45f1-8f0c-7a329793f223",
      "395a8a8d-56ba-467a-ada2-c6e200d3b672",
      "3feeb424-5fdb-4c3b-82bc-2dd4fc799208",
      "767d80c3-1867-448d-9b6e-ad015b48949f",
      "8ae8edf4-f4e5-4fd0-903d-defef77adc02",
      "cd2759cd-e051-4485-9bca-1078b802b0db",
      "01c6e9dd-a7ed-4c97-a9a7-fca4d5ea216f",
      "1fe0ade1-de5a-403f-a1c3-67bcc9a8d37f",
      "030ba306-4700-48c9-81e6-c751027d05aa",
      "308a2f7a-fe4b-4277-beb2-3258476a449e",
      "b3248ab7-7d6b-4482-8961-b5810d0fcbe8",
      "b82c82b3-2b82-4ab1-8ec0-adb2062ab680",
      "cc83f215-72cf-440d-bf9e-a43696d0f7eb",
      "5bd464e1-d16d-426d-b6c4-119228932fec",
      "b88c50d7-bf62-431e-aeae-f6c50024e54d",
      "e6aaf942-ad7b-4501-8de0-be64379feef3",
      "244cf29e-aacd-49dc-9147-ee23a68a6b79",
      "f3db621b-8ec6-4660-8546-e7dd76e251f5",
      "cbd25918-bd34-499f-b37a-8650a99f45e8",
      "fc7bcc0d-0105-40e5-9653-81e206013c71",
      "ebd7ac83-0edb-453a-88a4-5143e0334831",
      "43d073e2-71f0-4de1-8ec8-a9392a50acf0",
      "ce89a526-f7ba-4c49-9dcd-6a476efd5b25",
      "8a693dc2-0f53-4db7-8714-9a99fe29b205",
      "e2b8de8a-7473-4846-a4d8-981e588da7e8",
      "dab20750-68dc-4669-a176-aa4e59e4b305",
      "744ce7c6-6699-41fe-a6da-6abdb4a41cba",
      "9120492b-cc71-4543-8cbf-51da6ea01e3d",
      "97350752-c017-4a06-8c04-d5e810ab4eb6",
      "f467d63e-0c67-41ae-b71a-28b05a6810ce",
      "94df2e1f-1299-4f58-aa51-c19df866fea8",
      "fad23c33-badb-44d9-94d2-400e0777e3f6",
      "d7ad8f6c-45d0-4f2b-8c68-070709dd95b4",
      "fe435184-c6ea-4451-8eed-da3bdb3b876e",
      "a766053c-4b62-4562-b7e2-efbce303e510",
      "b3538d2d-752a-41c5-a3d9-1d42bf3e1ceb",
      "298ab3e5-e1a9-4ed3-9991-d4e9ab37ee00",
      "213e9cb0-f3bd-4f1c-aa4c-c90827c45bc1",
      "7fd37bf2-a081-4157-8cf6-191cd8442ef2",
      "612f0780-9e89-4a06-bdf7-825aeb9c7e79",
      "7e489964-a7f8-4012-9924-3933f27ed59c",
      "a5a7c76f-065a-4bd8-9bbc-48628bd6dba1",
      "2b0f0213-f5d4-4056-a666-77bf8b889fa1",
      "abe0ad64-b692-4699-8220-bfa0c17c2537",
      "418920b1-f56d-4b47-9b2a-ba0081b04dcd",
      "61cacc64-0b17-47ed-ab7a-6a6e6abb6548",
      "af60f535-4862-4817-a5a5-7bba72eb9f30",
      "6e54ce9c-7e0f-4ef9-991f-ce982b18aeda",
      "f3f53435-6ace-422c-8654-8381eed8b246",
      "c213ee3f-d126-43cc-a7bd-ac4c8e87d91c",
      "31b50084-4391-444d-85ee-0a5fe9917927",
      "5bfbbc1f-83b1-4be2-a363-43f737794fc8",
      "15022485-2da4-476e-9be7-fe9198320f95",
      "192d51e5-3037-4cf0-a1b0-b018364eaab7",
      "693bc0c9-50b4-4558-81df-939277bbaa93",
      "578d0393-f941-4949-9e22-de89d9252ea9",
      "bc18be68-31fd-47f0-861a-3c2d65ee798c",
      "e63302ff-a6ec-4222-9fd4-f83a289a444c",
      "aba10c0a-8138-41aa-857c-3c837f984163",
      "6cb7646e-d8c0-4b32-b83d-373004dad095",
      "89895d1c-8bd7-4fd9-8095-c8582a300c8f",
      "7d4ce1b8-1aef-49fc-a36e-d4909cb10bec",
      "bb105bfe-cf48-4060-a78e-29a19fbd7789",
      "4a2a0beb-c2ee-4e76-8f47-840e858a456a",
      "f57ed17a-5150-4c85-8ed9-6b81bdfdc137",
      "530d69e9-568e-4341-9cbd-adc4703eb9eb",
      "8d8073b0-150e-4d22-b481-9491a7733e8e",
      "bca3a999-ef06-4fbc-a3fd-060ed35457f2",
      "f7a0b0fa-3e4b-4458-81d1-67c68bb5109a",
      "6dfe21d1-b757-4e70-937b-022f9aeae03e",
      "53e95bc7-5d46-4502-b1ef-55da76d67cc2",
      "4fc6a71e-0a9c-4c94-ab86-e87f48f33a20",
      "c0f231b9-816f-4cca-a213-1ffee1bd6157",
      "48baab0d-5e87-4af6-a07c-b123d9fefe6f",
      "bbfab17d-e3d3-42b8-ac5e-8893a5b39815",
      "ebe048e6-a522-49ca-a02f-26604ca30d24",
      "efa95fd6-ef4d-4e15-a558-41d503573e5e",
      "4e64ad1e-4b6d-4968-aeb7-e3c60e0c3a4c",
      "07ddf4cd-d295-4fb5-8f1f-e17540cd959f",
      "6a5b56ae-3d20-42e3-9f78-40fec9024ee3",
      "85bf7061-a555-4939-a583-5ea3beec0174",
      "bb7458c5-d600-4930-a13f-3e09b8d1b43b",
      "e0fefcfc-1408-4b04-b5c2-33daea304850",
      "089e63e5-a194-4b72-bb9d-620053ccba3d",
      "2154d78b-be80-4a7c-bb7b-86293e723ed1",
      "06caf638-6f62-4692-a765-55f533f4e334",
      "8790b631-7bf6-4fea-ad22-c6ca2bfbd6a9",
      "537a9180-1ab3-4131-95d7-90296375ac23",
      "87ec0a06-25ca-4ef8-8291-cfddb1343b92",
      "1848f176-7cc8-40df-bc54-2d376ca98291",
      "d3fa16d3-fe47-4766-94b5-90d820c9f3ce",
      "77de2c5b-a35e-4cc5-a47b-c9a69ad6d828",
      "ca683990-cfb0-4ec4-bca8-64f646139c7d",
      "ffba393f-6c42-469f-9d46-43f7766f9e05",
      "ce820eef-8767-4e91-a2e9-fc560863aeac",
      "97309414-c295-4071-8265-f7976dd2f395",
      "778bba21-0d93-4bb0-a1f5-f521fced6785",
      "c8334259-e32e-4f72-86f8-af08675e613f",
      "4bb92e71-eaa5-407b-847f-4f8a1ca03d0d",
      "264b3084-7cbd-4efe-b0df-6570b2ed10ea",
      "44f0f26a-0826-474c-a1b3-0d11ebe3fa21",
      "71961fd7-d8ec-4eee-acde-d311baf2f770",
      "0b57fc41-2f32-4b67-aa63-5c476c91ca20",
      "b9a30556-12be-49a5-bace-aaf3067a6335",
      "1a8a0cff-5c92-4d55-97ef-f207472f6522",
      "0de999c0-1aee-407d-9a2d-0ad9092de076",
      "63bdce6c-3384-4716-8822-78201ed00325",
      "285f2b93-6c48-44e5-91be-3c8c2449173e",
      "23af89f3-96bb-4399-8d50-1e2718d15ef9",
      "cfdfb2d4-f974-4cd3-b2f3-7132f4aab8f2",
      "25827159-aff3-478d-b6db-4d825d2055df",
      "ba7771c3-1ed3-46fd-b582-591bc0454755",
      "b7810047-5031-4769-a007-935db04bf448",
      "746442c9-b748-4bb0-a46d-cf139470d823",
      "X8354001",
      "7ce6e772-9b6d-4baa-ae58-aa929038abd3",
      "a79ffea3-89e9-40eb-b671-cbf7c3839ae7",
      "8f82441a-09e7-4dfe-b6ae-0de2811742d1",
      "14d6c6cf-2120-4e49-ac68-ab9fd6d4c101",
      "6aea0929-4601-400b-9c6c-3992cea6d2d4",
      "0c63cfab-61ff-4418-b3b1-ec14f05b4fb7",
      "4dece072-408a-493b-8996-442b8bfdcb58",
      "1529065b-b002-4df3-8493-6dcf5d9bd63b",
      "261b2222-4c33-4cde-874c-5e7cced7905d",
      "f85d0937-59f9-4286-a668-618b7e2e85aa",
      "e4d06610-3b8f-40dc-a7d8-6d41a7d0cf23",
      "b49af5ad-668d-4fa4-bc47-653d3ce9b293",
      "4afa18d8-9c43-4f99-9685-9c35a498a1cb",
      "5d64a77e-4daf-48c9-a35b-637b7f218b19",
      "fadd9d88-7d5b-4a4c-99af-4bcc846551b9",
      "240fdb13-be21-4a10-8683-63668a1acf63",
      "f28048f5-2417-4619-aa69-eb78b48a62c7",
      "4ed6fa76-3261-49eb-84ac-d3c3d656bfbd",
      "75f4fdc7-3b03-4263-9ccb-42052a4b9956",
      "343331",
      "9ff981c4-0ae8-411c-89b0-1c61b2806b80",
      "09bb9bb3-ed3b-427a-93da-3dd7c35be26a",
      "c2e32eb7-f40f-4929-a815-43b8c824b2a2",
      "9bb59530-5cc0-473e-8ba3-249f88384590",
      "5132ef42-1297-4c4a-b34b-d89853367291",
      "3ef2e34f-7a36-4fae-9d85-6055d865d997",
      "06e873c2-7f12-4304-97cc-7e6194c0b7aa",
      "2caeca6b-aec4-48ef-a684-f2be8aa7a664",
      "ce5231ae-258b-464c-a8bf-38c6eef4387a",
      "b6efdc9d-6d05-489d-8354-2a0f9d5da1d3",
      "eee37931-4a13-4aba-977f-18b3a4f833bf",
      "9e5de144-0889-49fe-be3b-cfc7c0b133ea",
      "b82024d1-ed33-45bf-abe7-d9ef2dd6ce6c",
      "f07d88b7-71b4-4009-b089-adc81996ad9b",
      "4953be83-71ba-461a-acfe-1a69b157bbce",
      "90bb1218-5a33-43d7-a566-2e2caed68370",
      "bba52ad3-1c9c-47df-86b1-59d2db9756ce",
      "b9861179-d368-4469-9088-69fc144d2172",
      "6c911442-3fa4-4cea-afe4-16b9b7a82be5",
      "fbec51d4-4633-4ba0-a33d-3827c387f592",
      "f23fe5be-da21-4b76-8282-cf0ad162891c",
      "01ca5015-dfa6-4ca3-a213-f99535a3e8e9",
      "fd69ec90-543f-426e-bccf-d2a33b26a5e0",
      "b01cad27-6bd8-4bf6-9211-95a4f6e93a0a",
      "67da1179-95ae-4a3e-8055-db354d3b23a9",
      "c5c7bd6e-c933-4e75-8ac6-4ba8e34f1029",
      "9b708465-0068-4780-b86a-db174778c2c6",
      "6c46d296-4581-4d1f-acd3-2026fa61583c",
      "2d92b074-2322-4358-9021-68de696b7ace",
      "f892c7fa-a59d-42a4-ba8b-ba919407d3b6",
      "a2900109-f486-44ee-83c7-5a7cd2bde63b"
    ],
    "name": "Adidas",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "78181762-c0d6-423a-b632-781fcce5d360",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "",
          "follow": true,
          "h1": "S\u00e9lection running Adidas",
          "index": true,
          "metaDescription": "",
          "metaTitle": "Adidas | Running, Trail | Decathlon"
        }
      }
    },
    "translations": [
      {
        "label": "Adidas",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "PRODUCT",
      "localDescription": {
        "fr": {
          "description": "",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "375"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "1228a1fe-7d60-41fa-9012-676ed48f0f5a",
    "htcArticleId": null,
    "id": "781f8253-585b-4aee-b947-d4f400667ffc",
    "itemIds": [
      "7dcb00b8-c25c-48a1-bbac-39657dad2e78",
      "3c66052c-10a0-4be3-985a-0d640ba56357",
      "27515c0b-c0c5-4309-96bd-8438202f3b0c",
      "2f06a254-2efe-4a34-b755-f994bd9513cd",
      "9c4d2845-1fc2-4555-b3b1-8e77bbc26a61",
      "d7d9c94e-fd9b-4ea2-92ee-731b995c188e",
      "cbe067e0-cd7a-44d9-84c9-6721de0f8443",
      "100441",
      "X8310178",
      "118965",
      "5007496b-6515-425a-99af-83018860250c",
      "2302c0ac-6c63-4b74-a414-5105af4708d7",
      "35a008f5-f61c-4f8a-8536-bc2dfa30a006",
      "acb52711-fd91-4462-b091-267bc45503ae",
      "85eff677-f310-4d9e-8e50-4bf07e3f001c",
      "75081f9e-5e73-468e-8dfd-1cedc54d5d43",
      "X8310168",
      "X8310179",
      "b638c0a9-3a45-4e5b-bd41-d7910fe057af",
      "d8485311-f241-4a8c-9aab-a6eda29a9012",
      "b6a4eea3-8ba6-400b-81c6-1a8501729116",
      "db97d2d3-877f-49fe-a9a1-39089de11d58",
      "7bdda23a-d5e5-4322-8a42-05f0b5639ea7",
      "c8eb5067-1d1e-4312-8551-23dd1e112771",
      "10ed8756-eae0-419e-85dc-ce27500e747a",
      "e7e96163-3aef-4ebe-b549-e5066c6bb6e9",
      "ea823652-98df-4467-abaf-b18f115926e2",
      "ff6e05fd-d32d-4871-8840-6412f209dcda",
      "4720c4bd-1280-4cbb-be3a-63df8007ea3c",
      "ec8b8948-c2e9-4dc3-a1c8-50c66efb25ac",
      "99a92f22-1a46-4fb8-bf14-aebe3ca59996",
      "c5475da1-4992-4bb6-8830-a4b5f56e2db4",
      "aa650cc4-f381-4e4b-b3cc-ae2856b65c5a",
      "d45eb319-accc-4346-b5d2-46ca3e0c19ee",
      "f0576b88-65c9-4f7f-9ab6-d5064b7de285",
      "c4925c7e-8c8f-422c-8131-a541646abc37",
      "5c932776-3391-40f4-8b36-5db11fe227f4",
      "b952c492-983a-47eb-93a2-8f4fa343e552",
      "3aac9de6-5451-4252-bc23-8d733d44afea",
      "f59fed72-2ba2-4943-b1b0-46cf59dbb8e1",
      "a771363b-d2b5-4afe-b060-88eb6214efad",
      "3659dede-ed02-42ce-81bc-99f076eff872",
      "f3c5919f-3442-4166-b267-30158fbd3ed6",
      "d2a09ce9-16e6-41bf-9e67-a9fbd37d9fd4",
      "e73b6c1c-7c42-4b2b-ade9-6cd8b1b8e5d7",
      "4b6dca3c-8759-4b74-8caf-73ee77e8d08b",
      "d58f181f-8f8b-47f3-a570-2e82f6f5371b",
      "f746665f-b8e4-463f-9418-611bfc462419",
      "9f94891a-c38e-40a7-8ee9-7019a9dabd68",
      "43a6267b-bae4-4628-a5a4-afec2fdd4f9a",
      "fca7166a-c26f-4658-b7d5-eff6279e1553",
      "58ef9476-c130-46a9-8c50-2107e53cb09e",
      "a8f2425f-27d9-4cac-b955-e7305174e278",
      "bc0605fa-6258-4536-b2c7-7ddf348a3703",
      "0b7b301d-c7be-49b8-8776-376ce176bb92",
      "2e7259ab-21e5-4ca3-ac80-d5bb1483b099",
      "61e05cbf-00f2-4d0a-a599-2dc5ae5391a2",
      "3c6cd4a4-67b7-40fc-89b9-9de5ec03e88f",
      "X8310979",
      "fe510718-ee3a-4d63-aa52-3d753951c781",
      "da55d8f1-df30-4e89-b63d-cb45c5b431da",
      "6b96b582-4a35-47aa-8a5a-a0e8ae95de0a",
      "d926d89a-0ed2-41c1-a237-1102dea44a86",
      "f2be0bbf-1e12-4a51-917e-fe392c19b329",
      "993e161a-53c4-4adb-8fc3-39546f4f7522",
      "b3642a6a-4291-42a1-ac89-259a0be65113",
      "525512b7-f771-4388-9660-787c1aacfb98",
      "100429",
      "175ef437-f33b-4b74-ac2d-93aa4bcc7c0c",
      "dea8fc2b-2ee1-41e5-82f0-52353c21e178",
      "4d36ddc3-56ea-4472-8d80-214f8ee3b7c0",
      "6425a2a0-e4f9-491b-9324-adcd6bd835e1",
      "ec56f414-431f-4e0e-88be-370c66bcc876",
      "a9573985-ada0-4ad4-8132-312b18a0c912",
      "15651f91-665d-4607-9b23-69541daba6dd",
      "bc60478c-75b5-460b-9ae3-684cf8d42cd5",
      "051f8d39-427b-47db-a308-abef430ad730",
      "a37530f0-2a6b-420f-bb10-4894413c35d1",
      "5d8fd09e-0bcc-480b-b3f4-906533f98efb",
      "4c231dd3-788c-41e0-a7ad-d33d10444af1",
      "9f431283-b5ae-470d-a292-cb91a87e58f5",
      "cf031256-7d12-414d-ab2e-d252787e5676",
      "a4423b3b-0949-4e91-84cc-9798e57a4859",
      "a2af97f5-5217-4bf7-8e8f-31d38aabc820",
      "5d914f99-e4a6-4a62-abad-d5d1cdab8d9a",
      "cccde6f0-cded-43c3-bca6-ebe7a7142cff",
      "2dbc9a07-a352-4ef9-bffc-d6aa59013411",
      "063e9ebb-f4e7-4d68-8a21-2b60f32be619",
      "5cd50f7e-634a-48b7-8542-d6276060d011",
      "c770eac9-cb38-4389-9a94-1cb712958f59",
      "5b1e9a85-00f1-4b41-8e16-8fb18ee04fe8",
      "c7bfe361-e6c7-480e-acd8-01fe9f99e21f",
      "2c4815f0-c2a4-4139-aa79-de7fecb271c8",
      "342819",
      "b6b008e3-089d-40b4-9912-c87a01265d8b",
      "274b8cb8-4553-4c68-ae45-333e2985c07b",
      "7820052b-dae8-4c00-beab-9c1cd95eb3b0",
      "94bfefa4-522c-4d19-a4ad-0f479aa0f59c",
      "014185ba-2cb9-49c9-9e7b-58c79141c012",
      "94c3a3da-c197-4f94-8527-7d4390f42734",
      "6261523f-5586-4db5-a186-2940da25127e",
      "27ab94f6-35d0-465c-8b2d-944ba51a73a1",
      "36450f53-51b1-4ff4-9f15-5e71ca715d25",
      "98d4031a-ab08-42ae-9bac-37fbce10ee10",
      "1389e451-4f68-432c-aae8-ce15c353cf13",
      "15021a15-e040-450f-90c8-bd71bdf1712a",
      "bf6f0b4f-62ef-479f-a2b2-36802415cb18",
      "96d941fd-398b-4995-a8d3-6275e5e961dd",
      "a305fe2b-e3c3-463f-aa83-e70010b023b1",
      "5b98ac6a-8b4f-4d07-af8e-7093f49976a0",
      "b8927250-8d3f-4bc7-93b5-b6d9726a1503",
      "e5da3fff-58ba-4780-b3e2-40263a3de1e0",
      "340fa112-1a58-4200-96ef-57dc8349a37a",
      "2d67ff58-308c-4684-b7d6-bb23e6c9b5c5",
      "1f2c4be9-8f3f-4a90-9c6f-2104c01d5e5c",
      "6f473b7b-34f1-4a9a-bfc1-f1f9b2cf67eb",
      "a971c8ee-d0e0-4354-bca6-c7e7dfa0bd24",
      "e34a55e2-a6d1-44d9-a07c-27d89e2c2890",
      "1b34ea47-c68d-4ead-9a22-0e4ffefe51e9",
      "6caa476d-974b-429c-b808-13e2a8167b45",
      "d9fc76d3-44d1-41c8-b811-c5f999c44a78",
      "a6f56633-6c68-4986-8256-4969a6f3f2ef",
      "bad0a736-a15b-4b89-8d4e-5dbfa8a12553",
      "02484455-e4ef-45cc-ba2e-6155770db6e1",
      "327b6589-46dc-4422-82e7-df38ae96199a",
      "eb39c747-2cbb-4471-a3b3-3da9f4258de4",
      "9d439cb9-5641-43ad-baf8-ccd4aae8be4e",
      "e361250c-c64c-4986-8d3b-f5efbe8fa0bb",
      "abcb82e0-a1e9-4a2d-81cc-8aa9bf432705",
      "4f2cac42-c563-4cb2-9ba0-a3b85c0bcbb6",
      "b67d12d1-f661-468d-80e5-a025b8aa7db9",
      "43086e8f-2f3b-4cb8-a685-c754b1b0da0e",
      "X8310190",
      "fe3039d0-85a8-490d-a647-84d5c45ac147",
      "1838a06f-f63a-487a-b631-c3ffeb2a2ace",
      "05bb10b1-9673-4b27-9b5d-c2fc1260bea9",
      "f634ef82-a6ef-4fa2-b5bc-29acd35295cd",
      "b3ba9952-e1ab-48d3-a7fc-0be8319638b4",
      "6afc78f3-f29b-46a1-a509-d84f4ce17777",
      "0daf740d-8b69-4667-898f-ffd9a92bbd08",
      "f7141773-3b0b-404d-982e-800d3cdc2918",
      "c452ef6c-5653-4fe3-9a75-685ed5c93f0e",
      "18451ac7-3d5a-4395-8c89-4c94d33a6c06",
      "8f0f30c1-1589-4c4c-a4b9-82d56d47cc64",
      "X8310192",
      "c6b511b6-1c7f-4e00-8571-94d8c6153332",
      "ad4c729b-b84b-402b-89a6-5dc6da7bf040",
      "6e272bb0-ea60-4f79-bb5e-a108723b0e46",
      "3b571c9f-d445-4672-b162-d7511df097fd",
      "X8310171",
      "2aaeae44-ad44-4a53-aeb4-6acfdfaaab21",
      "X8310193",
      "6db33cd0-265c-4660-8a89-58e179294fa5",
      "76798511-8ecc-4435-a243-9d4882f16559",
      "bbb37ec8-4caf-436f-848b-5b0928c64259",
      "ac42ac2c-4418-482e-a54f-d982156e3130",
      "0759d3f0-a44f-4524-bbe5-3066c05630cc",
      "4f3d81ea-f021-4430-a685-f08f3769c68f",
      "X8243094",
      "X8310183",
      "1aac0a4a-e5ed-4821-8036-8e73ca9099a5",
      "4bffc6aa-baba-413d-b88b-b7c8fc6b92ca",
      "05e6206e-d90d-4e69-b4d8-86481122dde6",
      "a9a66aa4-14a5-481c-9edc-dd206d478e11",
      "X8310173",
      "758d1abc-c16a-4928-a13b-a726f6531699",
      "aec79700-6c4b-492c-83c5-182461b94660",
      "0b2071fa-abd7-43cd-9afa-91ed053c6558",
      "411f7103-4bec-491b-953f-e4aec98a4ba3",
      "eb6fdfba-e90e-4bf0-9c4c-0ef5ede22604",
      "680bbf73-5707-44bd-aeeb-ffc3fa3e1b79",
      "01528bd2-894c-434e-b51b-3cae8ef11a7e",
      "b412036a-fae3-42a1-87dd-4c8c071b0e8f",
      "98d98e25-8a37-4d82-bcc1-a16878b41f6f",
      "dd4f3685-40c0-40d1-86a9-f5c28a925e4d",
      "301a56e6-d0f8-4906-b7c5-048821f71df6",
      "32b12c29-be87-4efd-8291-3ccd7f0e0996",
      "7e13c975-54e2-4444-aaa3-cfb4b5dacfb1",
      "03fd17c8-dc59-43ba-9912-85bc40b22e8b",
      "464c94a6-87ea-4541-a507-75bc11af058c",
      "1054",
      "a8197681-5864-4ac8-b37c-8d0231719435",
      "ea466863-d151-47b5-8e54-2fdf57ac2217",
      "X8311650",
      "c999b0d1-ccc2-43ba-855b-00f3f90ceed9",
      "56e60bc5-1fe2-4c5a-a02d-996aad7d4b18",
      "8deb042a-c368-4cd6-8d8f-1ecbc1fbfca4",
      "343a43ce-f757-4cae-9633-98f1053a11d2",
      "b8ca3c7a-fa39-4e6d-be60-a5c4a40c4ca7",
      "ea0db70b-fc23-4e0e-a0f1-efbb70d3b0ad",
      "8d1947af-5e8d-4216-b1ee-fc41aa1e4c6d",
      "X8311651",
      "5f0dd21c-14a2-4588-8ae1-41af430c62f8",
      "63448c32-b781-46a8-8597-ec2a77ab6363",
      "95733912-2b7d-40f8-bc99-6bdda1576e69"
    ],
    "name": "Pi\u00e8ces d\u00e9tach\u00e9es Outils multifonctions",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": null,
      "localSeoSettings": {
      }
    },
    "translations": [
      {
        "label": "Pi\u00e8ces d\u00e9tach\u00e9es Outils multifonctions",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "PRODUCT",
      "localDescription": {
        "fr": {
          "description": "Retrouvez notre s\u00e9lection de poissons nageurs pour p\u00eacher les black bass",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "67"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "645"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "609"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "644"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "174"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "9abd7851-cc67-4dd3-b627-53ca9d83248b",
    "htcArticleId": "7e7d2252-721a-4120-b29f-40bdc1266625",
    "id": "782a273a-a00d-4a05-9737-1062d7590245",
    "itemIds": [
      "327822",
      "X8744524",
      "312466",
      "312500",
      "327812",
      "312445",
      "X8744525",
      "312501",
      "327814",
      "X8744527",
      "327749",
      "X8744528",
      "327739",
      "332568",
      "312504",
      "327805",
      "327729",
      "332635",
      "332658",
      "X8627099",
      "312493",
      "327783",
      "312483",
      "327784",
      "327785",
      "X8058362",
      "327786",
      "X8744521",
      "327820",
      "X8744522",
      "312453",
      "327821",
      "X8744523",
      "312465"
    ],
    "name": "Poissons nageurs blackbass",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "782a273a-a00d-4a05-9737-1062d7590245",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "",
          "follow": true,
          "h1": "Poissons nageurs black bass",
          "index": true,
          "metaDescription": "Retrouvez notre s\u00e9lection de poissons nageurs pour p\u00eacher les black bass",
          "metaTitle": "Poissons nageurs black bass | P\u00eache | Decathlon"
        }
      }
    },
    "translations": [
      {
        "label": "Poissons nageurs blackbass",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "PRODUCT",
      "localDescription": {
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRODUCT_NATURE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "product_nature"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "GENDER",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "gender"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "COLOR",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "color"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SIZE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "size"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "901fad2b-8507-4eb3-892f-1b42cc80d7c7",
    "htcArticleId": null,
    "id": "783aa7ea-da01-4551-9245-fa023f2e0641",
    "itemIds": [
      "161592"
    ],
    "name": "+30\u20ac offerts en carte cadeau",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "783aa7ea-da01-4551-9245-fa023f2e0641",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "sport-3-30euros",
          "follow": true,
          "h1": "",
          "index": false,
          "metaDescription": "",
          "metaTitle": ""
        }
      }
    },
    "translations": [
      {
        "label": "+30\u20ac offerts en carte cadeau",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "MODEL",
      "localDescription": {
        "fr": {
          "description": "<p>Un entra\u00eenement intensif est inscrit sur votre agenda ? Une comp\u00e9tition sportive approche \u00e0 grands pas ? Dans ces deux situations, votre r\u00e9serve d\u2019\u00e9nergie doit \u00eatre optimale puisque vous devrez fournir des efforts de plusieurs heures pour arriver au bout de chacun de ces d\u00e9fis. Pour atteindre vos objectifs, nous vous conseillons de consommer une pr\u00e9paration \u00e9nerg\u00e9tique Decathlon. Aussi gourmande qu\u2019efficace, la pr\u00e9paration \u00e9nerg\u00e9tique est une aide pr\u00e9cieuse dans ces moments-l\u00e0. G\u00e2teaux, cr\u00e8mes, barres\u2026 il y en a vraiment pour tous les go\u00fbts. D\u00e9couvrez-les vite avec Decathlon !</p>",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRODUCT_NATURE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "product_nature"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "428"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "FLAVOR",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "flavor"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SIZE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "size"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SPORT_GROUP",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sport_group"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "10"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "1539"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "7"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "1540"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "1111"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "1542"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "370"
      }
    ],
    "hierarchicalParentId": "29148473-e5aa-43cf-a281-2b3d70f8012f",
    "htcArticleId": null,
    "id": "784253ff-73ce-4850-a06f-8dc0f689b492",
    "itemIds": [
      "188552",
      "bb0db7b1-a766-47f8-8378-b0d0bb7bb42a",
      "9b72f470-361a-4e8e-99da-449914f3b6ae",
      "188553",
      "a95b629d-a761-4f11-a50a-3f8ff0796bde",
      "e0f01ff6-d551-488f-ad73-d613cff59ee5",
      "172f4523-2e72-456b-bb48-8954f9860f16",
      "7a4ef0b6-da4f-4504-a936-7f589a7ceb8d",
      "X8762854",
      "326836",
      "d8608ff1-f379-4a15-9389-cc5507852b26",
      "X8762857",
      "6fc01e0d-7eea-4c2f-b5e3-3e860fe66e17",
      "c7356ddf-614c-4951-bb16-41b17902e31d",
      "632b23e5-ba89-4ab6-9ada-d67fb29fc037",
      "1f5e1c6b-81e1-4d23-9e2f-789a60744176",
      "89a6e151-8a20-45a8-a35b-acc844b8cb1c",
      "9803f880-0c16-49be-8c39-02fc4c30c528",
      "75f3c796-1123-4ed2-aab7-4b6ae0fe942a",
      "a7f3a53c-64b1-4902-89a9-ddd2e309ab16",
      "2eb36063-53d1-442a-925e-cf16f3f7a800",
      "f1c999af-d2f2-4277-bb5c-787ba6ddf409",
      "4cc60de9-2d4a-4155-9312-d4bb150adf56",
      "f260b404-dfe6-4344-a088-24948195f210",
      "ada55cd6-8b44-4c8c-a548-606e908084d8",
      "3a952255-8ae3-44d4-a0d9-e2be522d8320",
      "ef7a73bb-223d-4adc-9bb6-bb6ea5efd257",
      "b324cc44-b49a-4b0b-a384-044a860b60d7",
      "277ed6a6-71dc-4b92-8b41-e77ce4cbc015",
      "b67897ca-bd21-445b-8ea2-38f337c7095b",
      "9d8655e2-6cd0-4155-9865-b526265e94da"
    ],
    "name": "Pr\u00e9paration \u00e9nerg\u00e9tique",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "784253ff-73ce-4850-a06f-8dc0f689b492",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "",
          "follow": true,
          "h1": "Pr\u00e9paration \u00e9nerg\u00e9tique",
          "index": true,
          "metaDescription": "Pr\u00e9paration \u00e9nerg\u00e9tique, pour vous pr\u00e9parer \u00e0 l'effort avant le sport, g\u00e2teaux et cr\u00e8me \u00e9nerg\u00e9tiques pour le petit d\u00e9jeuner du sportif, \u00e0 partir de 6\u20ac\u2705 Notre offre sur decathlon.fr\u2705",
          "metaTitle": "Pr\u00e9paration \u00e9nerg\u00e9tique - petit d\u00e9jeuner du sportif | DECATHLON"
        }
      }
    },
    "translations": [
      {
        "label": "Pr\u00e9paration \u00e9nerg\u00e9tique",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "PRODUCT",
      "localDescription": {
        "fr": {
          "description": "D\u00e9couvrez toutes nos pi\u00e8ces d\u00e9tach\u00e9es pour votre tente de toit.",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
    ],
    "hierarchicalParentId": "931881d5-0302-4f85-b950-fc1dc4016af6",
    "htcArticleId": null,
    "id": "785cbbe8-af79-4cac-8df8-08e4b0f52d2b",
    "itemIds": [
      "342881",
      "345853",
      "333700",
      "335829",
      "336003"
    ],
    "name": "Pi\u00e8ce d\u00e9tach\u00e9e tente de toit",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "785cbbe8-af79-4cac-8df8-08e4b0f52d2b",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "piece-detachee-tente-de-toit",
          "follow": true,
          "h1": "Toute notre gamme de pi\u00e8ces d\u00e9tach\u00e9es pour tente de toit",
          "index": true,
          "metaDescription": "\u2713 Toutes nos pi\u00e8ces d\u00e9tach\u00e9es pour tente de toit au meilleur prix. \u27bd Livraison \u00e0 domicile en 48h et gratuite en magasin !",
          "metaTitle": "Pi\u00e8ce D\u00e9tach\u00e9e Tente De Toit | Decathlon"
        }
      }
    },
    "translations": [
      {
        "label": "Pi\u00e8ce d\u00e9tach\u00e9e tente de toit",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "PRODUCT",
      "localDescription": {
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRODUCT_NATURE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "product_nature"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "GENDER",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "gender"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SPORT",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sport"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SIZE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "size"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "COLOR",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "color"
      }
    ],
    "hierarchicalParentId": "b7d3aa3e-7950-4d8a-9c32-c8ca0289d559",
    "htcArticleId": null,
    "id": "7862ba4b-d2a1-450f-b9d3-a8e3f13eec16",
    "itemIds": [
      "329539",
      "176034",
      "304900",
      "331058",
      "175991",
      "182174",
      "182175",
      "8617",
      "305903",
      "182176",
      "170472",
      "305915",
      "2da26908-3640-4318-b5cf-b5fb6822b405",
      "88684bc9-9c10-4ab3-b3cf-e8102037b443",
      "15800",
      "329582",
      "310171",
      "88bf5ea1-94d5-4cc2-8aba-ace33a8c3e0b",
      "329567",
      "182091",
      "182092",
      "325367",
      "329525",
      "0a1bcb6b-6e51-4443-92c6-216690a98114"
    ],
    "name": "Collants",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "7862ba4b-d2a1-450f-b9d3-a8e3f13eec16",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "",
          "follow": true,
          "h1": "Collants enfant",
          "index": true,
          "metaDescription": "",
          "metaTitle": "Collants Enfant | Decathlon"
        }
      }
    },
    "translations": [
      {
        "label": "Collants",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "MODEL",
      "localDescription": {
        "fr": {
          "description": "<p>Alors que b\u00e9b\u00e9 n\u2019est pas encore en \u00e2ge de dresser sa propre liste de cadeaux de No\u00ebl, c\u2019est donc au P\u00e8re-No\u00ebl de d\u00e9terminer ses souhaits. La lourde t\u00e2che qui lui incombe devrait toutefois \u00eatre simplifi\u00e9e par cette jolie s\u00e9lection d\u2019id\u00e9es cadeaux b\u00e9b\u00e9 cr\u00e9\u00e9e par Decathlon. Nos lutins de No\u00ebl ont en effet pris le temps de r\u00e9unir des jouets et accessoires qui permettront d\u2019accompagner les premiers apprentissages de b\u00e9b\u00e9 : tapis d\u2019\u00e9veil, planche d\u2019\u00e9quilibre, draisienne\u2026 De quoi lui mettre des \u00e9toiles dans les yeux le jour J !</p>",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRODUCT_NATURE",
        "preselectedValues": [
        ],
        "sortType": "ALPHABETICAL",
        "value": "product_nature"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SIZE",
        "preselectedValues": [
        ],
        "sortType": "ALPHABETICAL",
        "value": "size"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "COLOR",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "color"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "ALPHABETICAL",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SPORT_GROUP",
        "preselectedValues": [
        ],
        "sortType": "ALPHABETICAL",
        "value": "sport_group"
      }
    ],
    "hierarchicalParentId": "2240138a-ad1f-406b-8773-77ee34dd2ecd",
    "htcArticleId": "2a27cb2e-51bb-46ef-8c08-44d860f4d902",
    "id": "7871456e-b9d8-4aa1-8bd1-c04ee035a0c5",
    "itemIds": [
      "313203",
      "301269",
      "X8337899",
      "323522",
      "152232",
      "84b97849-d728-4ada-92b5-7f1c47497be7",
      "152233",
      "313109",
      "42a07b69-665a-4105-b7b1-269946d8d6f2",
      "324969",
      "337839",
      "1e7dbcc5-ddb1-49dc-9e61-1d2afa057ec8",
      "150477",
      "181971",
      "f65bada1-4638-448a-a78f-fd047ef311cb",
      "debf5090-72b2-4e86-8b3d-a2a095b80a19",
      "15620",
      "4693ca0c-1791-4d82-84e5-89951ce928ca",
      "8bda8728-09a6-45df-9cf6-6241ad593562",
      "307120",
      "307098",
      "307124",
      "696dd754-366f-4cf2-9d00-80bccd45ce96",
      "333097",
      "300471",
      "333098",
      "d6659c6e-456e-4968-ad65-ebedfe494573",
      "323485"
    ],
    "name": "Cadeaux de No\u00ebl b\u00e9b\u00e9",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": null,
      "localSeoSettings": {
      }
    },
    "translations": [
      {
        "label": "Cadeaux de No\u00ebl b\u00e9b\u00e9",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "MODEL",
      "localDescription": {
        "fr": {
          "description": "<p>En attendant l\u2019arriv\u00e9e du b\u00e9b\u00e9, nombreuses sont les femmes \u00e0 se tourner vers le yoga pr\u00e9-natal, en raison de ses nombreux bienfaits. Pour une pratique des plus agr\u00e9ables, nous vous invitons \u00e0 d\u00e9couvrir notre gamme de leggings de grossesse femme. Extensibles et souples, ceux-ci sauront vous accompagner tout au long de votre grossesse, en vous offrant un confort optimal, au fil des trimestres. Par ailleurs, ces leggings vous proposent un bandeau int\u00e9rieur, gr\u00e2ce auquel la ceinture abdominale est parfaitement maintenue lors de vos s\u00e9ances de yoga. </p>",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRODUCT_NATURE",
        "preselectedValues": [
        ],
        "sortType": "ALPHABETICAL",
        "value": "product_nature"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "ALPHABETICAL",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "395"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "24"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SIZE",
        "preselectedValues": [
        ],
        "sortType": "ALPHABETICAL",
        "value": "size"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "110"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "COLOR",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "color"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "213ceb05-897d-4d8b-a908-991f1c013ad1",
    "htcArticleId": "5e0286a8-f32a-473f-a660-d2f4f58b721b",
    "id": "788de61a-bc41-4fae-81b4-e6135cab40a3",
    "itemIds": [
      "308792",
      "309399",
      "329977",
      "308769"
    ],
    "name": "Leggings grossesse",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "788de61a-bc41-4fae-81b4-e6135cab40a3",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "",
          "follow": true,
          "h1": "Leggings de grossesse femme",
          "index": true,
          "metaDescription": "D\u00e9couvrez nos leggings adapt\u00e9s aux femmes enceintes pour un maximum de douceur et de confort.",
          "metaTitle": "Leggings De Grossesse Femme | Decathlon"
        }
      }
    },
    "translations": [
      {
        "label": "Leggings grossesse",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "PRODUCT",
      "localDescription": {
        "fr": {
          "description": "",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRODUCT_NATURE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "product_nature"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "GENDER",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "gender"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "COLOR",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "color"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SIZE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "size"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "85e67522-ef8e-4018-bbfa-53060fb436b0",
    "htcArticleId": null,
    "id": "788eedc8-fdf3-49c4-8dea-0644f9a6479f",
    "itemIds": [
      "9711"
    ],
    "name": "D\u00e9stockage femme",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": null,
      "localSeoSettings": {
      }
    },
    "translations": [
      {
        "label": "D\u00e9stockage femme",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "PRODUCT",
      "localDescription": {
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "560"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "6418c53c-21ba-47f9-aedb-e0c55fbbc89d",
    "htcArticleId": null,
    "id": "78b53bf8-bfb0-446d-a42f-2fc81436d328",
    "itemIds": [
      "689bd158-9e31-4a79-a39a-0eb162e683e7",
      "841ca61c-06c4-4cd2-b3b5-88b12bf5e87d",
      "06e2850f-8db0-489e-a022-4aaa854e68b2",
      "32815805-d9e4-4e5d-95ef-f25a559d2c07",
      "200453d5-cdbf-4535-8eeb-381f7290c088"
    ],
    "name": "Trainme",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "78b53bf8-bfb0-446d-a42f-2fc81436d328",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "",
          "follow": true,
          "h1": "Coach sportif trainme",
          "index": true,
          "metaDescription": "",
          "metaTitle": "Coach Sportif Trainme | Decathlon"
        }
      }
    },
    "translations": [
      {
        "label": "Trainme",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "PRODUCT",
      "localDescription": {
        "fr": {
          "description": "",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "GENDER",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "gender"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRODUCT_NATURE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "product_nature"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SIZE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "size"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "6"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "COLOR",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "color"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "brand"
      }
    ],
    "hierarchicalParentId": "1855eaf1-b3da-42dc-bb2c-c8f10e4ebcda",
    "htcArticleId": null,
    "id": "78c16eb2-df88-4860-986f-54ff857c2bab",
    "itemIds": [
      "e8025b4a-6ed8-4c4d-8b64-443267792c8c",
      "591bbdc4-85e5-4447-b393-4be3966964b9",
      "196454",
      "185333",
      "155941",
      "163454",
      "af92a6ee-3109-459d-ba8c-198acfc2185b",
      "172540",
      "312548",
      "185334",
      "e6bdf71c-701c-4337-a2d1-3f0da84be484",
      "502d27fd-0444-45b4-945c-5fc4430ae64c",
      "ddf6a3e5-22ed-4eb0-a924-da7f2dd6bf00",
      "72a04791-4907-48ed-9944-f85bf9205d0c",
      "27638a67-a933-4858-9895-604b365327bb",
      "4696e469-dd39-47cb-84c0-4128afeba6e7",
      "03bfef07-ddda-436b-85a1-18166e3a6ae1",
      "e1c90304-440c-4eab-b9f3-8d121c12f267",
      "ff5ccd70-f12d-479d-a70e-31b95a13e41e",
      "49345f22-4fe9-4aa8-aa6e-f7ed1226feea",
      "cd49e4e3-41e0-406b-9efb-21a1e8028c5b",
      "80d929eb-8b8f-408f-a41a-7bbc7324d0df",
      "a65b94e2-de67-4378-ae99-f1da5137aa0b"
    ],
    "name": "WOMEN'S BASKETBALL SOCKS",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "78c16eb2-df88-4860-986f-54ff857c2bab",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "",
          "follow": true,
          "h1": "\u00c9quipement de basketball femme Decathlon : chaussettes de basketball",
          "index": true,
          "metaDescription": "",
          "metaTitle": "\u00c9quipement de basketball femme Decathlon : chaussettes de basketball"
        }
      }
    },
    "translations": [
      {
        "label": "Chaussettes de basket femme",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "PRODUCT",
      "localDescription": {
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRODUCT_NATURE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "product_nature"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "GENDER",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "gender"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "COLOR",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "color"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SIZE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "size"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "e44d7332-1e37-42d8-9ec8-b40c094c375f",
    "htcArticleId": null,
    "id": "78cd4ef0-cdb5-4fd6-bff2-020620170804",
    "itemIds": [
      "161592"
    ],
    "name": "+120\u20ac offerts en carte cadeau",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "78cd4ef0-cdb5-4fd6-bff2-020620170804",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "sport-10-120euros",
          "follow": true,
          "h1": "",
          "index": false,
          "metaDescription": "",
          "metaTitle": ""
        }
      }
    },
    "translations": [
      {
        "label": "+120\u20ac offerts en carte cadeau",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "PRODUCT",
      "localDescription": {
        "fr": {
          "description": "",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRODUCT_NATURE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "product_nature"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "GENDER",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "gender"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "COLOR",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "color"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SIZE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "size"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "f760d556-84f3-41a1-bd8f-1229a80478dd",
    "htcArticleId": null,
    "id": "78d562b5-d17b-4400-8d19-9b53a2cc55ac",
    "itemIds": [
      "197091"
    ],
    "name": "Sacoche de nutrition v\u00e9lo",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "78d562b5-d17b-4400-8d19-9b53a2cc55ac",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "",
          "follow": true,
          "h1": "",
          "index": true,
          "metaDescription": "",
          "metaTitle": ""
        }
      }
    },
    "translations": [
      {
        "label": "Sacoche de nutrition v\u00e9lo",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "PRODUCT",
      "localDescription": {
        "fr": {
          "description": "Toutes nos luges pour enfant, au meilleur prix, pour leur faire d\u00e9couvrir leur premi\u00e8res sensations de glisse. ",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "3"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "COLOR",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "color"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "ace63440-85b3-4ced-a59c-cc92d7d36817",
    "htcArticleId": null,
    "id": "78d7b11e-944e-4052-9e9c-5199f5433808",
    "itemIds": [
      "c21074dc-d111-420e-bb3d-e6f7134c8e23",
      "305921",
      "00001b8f-93b0-44a2-8eac-14d40ab6897e",
      "311169",
      "d7437685-2019-44b0-a59b-0616d688a60f",
      "311148",
      "X8571452",
      "X8374432",
      "X8571453",
      "a345f1fd-fdf4-4303-a55c-b855aa613da2",
      "5257d2d6-4a58-4ae2-9481-4ee3bdf99d3b",
      "311138",
      "X8378405",
      "1b1a7ef1-a662-44a2-b583-2721ba1b79ad",
      "33e5cd1a-878e-49f2-b5ef-4ee0240f3057",
      "X8189843",
      "413e0a23-7794-4463-9490-4b5e8430e31b",
      "145439",
      "305918",
      "X8041127",
      "X8571449",
      "142505",
      "017437e7-b91b-45a5-91f3-5741517e07dc",
      "3beb25fd-b53b-492b-a9fd-532f3e722ce7",
      "2c913ad7-f10c-4165-abfe-47f291e7b8d9",
      "0ebf8cbf-b4c9-432e-a538-52bcb7adbb42",
      "1e0ff162-622e-473e-ab21-922eef63dbb0",
      "51f7fd61-2bc7-44ca-87f9-073f612fafb6",
      "X8583808",
      "X1819448",
      "308184",
      "3489aaf3-55ca-4c1f-b5cd-45ab95f36629",
      "59e62a1c-e9a4-4477-b6b1-32f847722f04",
      "eda8942e-442a-49d5-a195-be7afab3d68b",
      "e70f6c76-8547-480e-8368-df38269b7a18",
      "6f663ac0-edb3-467a-ab7f-ef605538b13b",
      "1596d422-c97d-4cd0-baac-937edfc9642b",
      "8bebe3e0-a123-41b4-8537-6f5b10889700",
      "34027770-02ec-4996-822a-233814f35a78",
      "a73498c7-1002-4b65-a4c4-7107d3f1976d",
      "15abeaac-4590-4c7b-8edc-80870bae4eac",
      "f64530a4-bf67-43c4-aeb4-a8e79d99d279",
      "4582",
      "cbf135c2-749f-439f-b864-1ddb3147ffdd",
      "2f4d9f0b-f00b-4534-a413-6a001d31996a",
      "675e14fd-7e5a-48a6-95cf-9e3e6689126a",
      "X8226675",
      "e30b3ac2-04e9-463b-a235-13dbc7a38053",
      "c230a6e7-f9f6-4399-aa37-87045dcd9ea6"
    ],
    "name": "Child sledges",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "78d7b11e-944e-4052-9e9c-5199f5433808",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "",
          "follow": true,
          "h1": "Luges enfant",
          "index": true,
          "metaDescription": "Toutes nos luges enfant pour s'amuser sur la neige. Echange et retour gratuits en magasin",
          "metaTitle": "Luges enfant | Decathlon"
        }
      }
    },
    "translations": [
      {
        "label": "Luges enfant",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "PRODUCT",
      "localDescription": {
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRODUCT_NATURE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "product_nature"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "GENDER",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "gender"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "COLOR",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "color"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SIZE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "size"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "c3fd7641-7c4d-401b-8d01-156b7a6a83d8",
    "htcArticleId": null,
    "id": "78e62cc7-afbd-4b6f-a511-22bf8442c71c",
    "itemIds": [
      "cfab309b-2166-4196-ae80-c2724d5ed5fb",
      "05173e18-1def-4873-858f-6c4eda6a03a3",
      "c5051cf1-3a3e-4782-a322-791e86463817",
      "f81a27b5-ea5d-4e4c-87f8-153634748885",
      "fb5adfc9-c18c-40a2-92b1-a5732346d5c3",
      "3aa0b828-c852-4761-a1b0-455f2aacb756",
      "90ef21a8-5be9-4ce8-9a99-07de1f72cf42",
      "b44fcdf2-1c0d-40fa-8218-da7d110fa04d",
      "83b22c08-450b-4316-9ecd-0469d09b8312",
      "306999",
      "727ad8f1-6f35-4d92-9021-48eb7ce69b0d",
      "c09f5e9b-6bd9-40fc-8bf9-18f1defc8802",
      "114ac8e6-5983-4499-8daf-c9cd10fdfd8c",
      "4dfc396d-6735-4a51-badd-f39981620dac",
      "143055",
      "0e2ed66a-8bca-4948-9748-fdf8d9b1e8c8",
      "6599e1ca-ec31-4d6a-b5b9-37ed089fb282",
      "59752dd6-a9f0-4738-a8e2-dc14cd802d7b",
      "301895",
      "8c53ba98-56d8-4346-89ea-5a2372a27c38",
      "312489",
      "e43dc414-8c7b-4f9d-bfc6-164a37ecda5a",
      "f05ffa30-28c9-4b44-b13c-5c22988f5379",
      "cf82040e-c9f5-413f-883e-b029dc482b7a",
      "a7bd666b-f98e-4c0c-8430-3a694ba981bf",
      "af5b62c0-4409-4607-a6f4-049db34ea955",
      "141692",
      "da8ae927-ac11-44bd-9b23-76e7f9026518",
      "70471568-4266-49d5-82fd-0762dc9e01c3",
      "9984553f-3970-43e4-8a45-c77faaafad02",
      "58cce172-c8eb-4fd6-b3cd-6a9f9ea0c52d",
      "d0e79549-6b41-4e76-ae50-3c9b998e57d6",
      "379baa5f-4684-4b11-9fea-ac79d88b081c",
      "daa9e3a1-6ac8-43b8-b834-d83c74b8c0d0",
      "de06679b-6e25-4947-ad18-fe375a618c2a",
      "125665",
      "00a1e590-703b-4723-8ffb-f9cdc9b05a0d",
      "336832",
      "311796",
      "0d8259fa-65a1-4d96-9b0b-681616075575",
      "302765",
      "311114",
      "310025",
      "767c8c5a-35d1-49e6-9b99-baa99a782ec1",
      "334259",
      "ca45021d-cdb4-4313-89fb-5881dbdaf6b8",
      "90955639-69bb-403a-be7f-a470cec42ecd",
      "2bd0cb47-f7ba-44fd-af94-3a685f5a208c",
      "4b50b963-9aa7-45b5-b6a2-495e16605e4d",
      "321fb0ec-711c-4c3f-8e1b-0b8af5644fe5",
      "146eb7ed-16b0-4f4b-8cf7-e46e680d26a4",
      "e74770bd-c0b1-4005-84e7-ec756a1bd31e",
      "177476",
      "1a78b0af-805f-4887-a1a7-4d790fbe8ba6",
      "4a2a61de-1811-4ebb-bf56-b475100f8bb8",
      "333984",
      "848a706d-20c9-43f3-b285-460a3d8e31fb",
      "3c0a2f64-48e5-4b72-94ba-6bec35804dff",
      "113225",
      "d7b48407-d236-42bd-9bdc-e90b4474dcb3",
      "9d020921-e22e-4bb6-8af0-4e90695713f5",
      "8ae82a24-4317-4da9-845c-da01df411d5a",
      "0abf455b-b56c-4114-b0d2-0edf1b1cbffc",
      "f5adfda1-0ed8-405b-9791-58de345947f3",
      "39688fd9-95c9-4f73-a7d0-79d8bbf23c7c",
      "164871",
      "084253a1-e2b8-4bbe-a29a-07f115082273",
      "91e5d672-6fa6-4c2f-84ff-c583f577a1ee",
      "b5e8605b-3924-4cb6-b237-2c07f656e4b9",
      "50928c8e-2ec7-4130-8d87-3c2b85a05eb5",
      "057a1f98-59ae-49e5-bcd3-1645677b179d",
      "4499b17c-7dcc-429d-bd60-1738cea85614",
      "ffaf95ac-8428-4089-a325-ea7707657032",
      "7640be89-411a-452f-9690-5f914c2a0eb6",
      "e939c431-436d-416f-a376-df60685de8e0",
      "a82b2de8-4da9-4f5d-bf23-53fc8008768a",
      "d7e3210c-d6bc-4560-b9e2-38e0d01bd77c",
      "6f248a0d-51df-4294-922d-edeb8796ae9a",
      "bb12236a-6919-4f33-92ba-756eaaf3c176",
      "991944f6-60af-426c-bab5-42000f089a7d",
      "44defc5b-5c15-47ed-bc50-e57b9af135b6",
      "7cf32c43-e96c-46e8-8112-d8fab915b668",
      "333402",
      "190171",
      "5e2fe0f4-0a99-44ac-8352-5a9491d0a99c",
      "5a74506a-2208-4d76-b01f-050e5571f15f",
      "25c22fbf-46f6-4121-9e56-ad04f95ebf7e",
      "2e5391cc-bc1a-4dc5-8162-6715c586827f",
      "118847",
      "728ee838-895b-45e2-a6b0-273f692e5e19",
      "312216",
      "186531",
      "26df9b72-6eca-482a-9d8e-c5be0eb7b032",
      "e7aa770a-5973-40cf-bc08-3b79d93e773f",
      "2f02f96b-e655-44fb-8d46-870c06c63307",
      "a2c0e3d5-2aef-4f04-9490-1517f4533b4b",
      "9b50333d-f822-4043-9a57-3382bc47352b",
      "1c536806-a6c0-4b3d-a0a3-801530931097",
      "8677bff6-1fff-46dd-a047-7b9305e01ee3",
      "fb5337ee-158f-4cc5-ae8c-81d5f40b88ea",
      "2d1f277e-ff03-4d26-840d-638aaf2a105e",
      "172091af-71b9-44ab-8f6f-ae06e56c0f2f",
      "903a26c6-1eb3-4347-9956-3d8b012ab6f3",
      "646a0868-4ea5-466b-9a41-95aedce12ed3",
      "827db4a5-a0db-4552-affe-6fea7b0f4595",
      "33c0e478-c142-4089-8997-b590b9baa9fc",
      "0ddf20f9-6750-42e0-a013-67e69d0baed2",
      "58f17bac-5a4c-4b4a-8320-4f3ff9c0ac83",
      "123248",
      "3ec790de-ca6b-4791-9e7c-c5ceedf785f2",
      "312998",
      "900c3c7e-8938-46d7-ae1e-de8d752ef0eb",
      "9002683d-3942-4104-86c1-a1ddb24b7242",
      "313329",
      "16696f8f-9cdd-4f64-aa06-3a7f56ca32ae",
      "ab792d75-7e4b-4230-b530-1be55c772c58",
      "67deed0b-ccba-4526-a5fa-20c1193edd0e",
      "567065a6-55b1-4e02-9b77-dfc6f7c84412",
      "179954",
      "e53f91c0-d2c4-4b47-a451-e800f41dd61e",
      "121764",
      "330533",
      "X8599637",
      "d0292fc1-84f8-4bae-bc25-92adf2539feb",
      "33c73ab0-5307-46ea-ad56-c545c4f65c75",
      "51406424-348d-4cdf-a111-c48bb8278748",
      "c5ef6676-7fa9-4525-b487-a484810b845f",
      "6def973f-bf42-444c-b622-6bdbea15df66",
      "7a355061-38fd-4270-bb12-4da30bb9d6e8",
      "faba4400-fcc6-48ff-9194-16d80e998653",
      "8f570378-1890-466b-ba70-446be3660043",
      "e5b5792e-4ed4-49e0-95ff-f6c92107a2fc",
      "49c24296-463f-446e-8614-f36651582a02",
      "7ac55140-280c-41b5-a1b3-bfd805d8de09",
      "fd422eab-c27e-416e-9598-ecce0e877dff",
      "fcd65be1-a49f-48b1-a276-513f7e6c771a",
      "346329",
      "11b1c908-7c82-4fa7-b837-b38400098bc4",
      "e4e8ffc4-fc38-4dc2-b5f1-e6be86e2de0d",
      "82ef096a-6144-489d-842f-d4154b25017d",
      "0ddac780-70ff-49df-8f0c-fea443d67de1",
      "X8189338",
      "2c0f44c3-2a60-49ae-a3a3-01ff2da71fc8",
      "121754",
      "145954",
      "142027",
      "ca41f516-e822-44e5-b989-1a8712c010c9",
      "1892e75e-f86c-442b-b275-dcc4708d9bbe",
      "d0b77d4d-6c74-44ce-98b9-04b2c2831614",
      "efca154c-ceaf-448f-86a9-803229c8fcf9",
      "809f942e-2f15-466a-a2cd-f01470eaf697",
      "2bb9d8a5-499a-42ec-9dd7-04842e56efb3",
      "b393dc10-17c6-4999-8471-32fce4047a7e",
      "171892",
      "f285f54f-e4ae-4010-8da5-8d177abf981f",
      "cf1efa5e-b836-46f5-a7e3-f765d60bb949",
      "26dd9c51-b460-4aff-b312-1630291f21a1",
      "bb597023-aa60-4c2b-a4c1-9b4ec189fb87",
      "f911786b-b4b6-4e47-b5af-ca372b2e53f3",
      "fed3d9ca-c402-4014-9458-6e9afc80677a",
      "bea3b4b3-f19f-481d-ac2f-5b15c25b7b8e",
      "84fcca34-1e93-4bc4-95d3-fdacacd482eb",
      "165601",
      "836ae130-186b-4311-b9d5-425cdf04ef45",
      "9cb63b07-48d2-4f77-ac64-720522ad145b",
      "164655",
      "a13ef6a2-5d3c-42f9-953f-8deb793ec8e4",
      "3147a9af-924b-43a6-abeb-9124e3b13754",
      "0daf1331-0a2e-4a86-82a0-c087e1e3de8a",
      "43ebd213-30df-4518-8da9-2df25bfe4f82",
      "3897d49f-626c-4a41-a36f-ea87457e54cb",
      "a249e82f-18e6-418d-9654-8fc533ba18c2",
      "6aae5b1c-466f-42b0-af1b-c5f9be4e8675",
      "b5385552-d0dd-4c69-b4e5-d94836fe123e",
      "ca3e53a6-08de-4a55-a88c-7eb559e57d55",
      "96dd3fda-0d63-4bb1-a778-7e499fac5bc9",
      "e47af8de-f854-4200-8f22-c6da2fc65769",
      "b5315182-a876-4057-99bf-71b84b6305fb",
      "373d0097-09d2-4d79-9418-4e5e5a33664b",
      "8445e02a-2d60-43a5-8ae4-9c79b9118699",
      "6f73ee79-9219-4ad2-b1b8-74395bf53899",
      "681ca608-0250-404b-83e3-52e55bab7691",
      "191033",
      "6db13e2a-a255-4a6d-9c3a-9173636ae26d",
      "6ca28265-3a4c-4974-a354-c140d40c78b0",
      "425122f9-70a9-4fe6-8a59-877c806eb4e6",
      "338661d9-9d16-4aa9-8d22-81794502a102",
      "e0a8b4cb-cab7-4ec4-8694-22ec82e281ee",
      "171156",
      "c599257e-1255-4b73-9f16-1f12f2765b98",
      "c21aec96-23f0-44a2-b27c-28f6ba1f8c6d",
      "141765",
      "8b1d5d09-53be-4175-b8cd-874c9173b264",
      "a8b18380-b4be-4494-885b-c44472efda6b",
      "4d7173cb-6e8f-4333-a997-7e61f8c15ace",
      "100900",
      "24ed5d4c-8ab5-43c7-9b5f-58bf06499784",
      "145846",
      "be704519-1bab-477f-bdff-48439c0714d2",
      "d122aeb7-2044-4273-b60f-40bf2c2159fb",
      "111757",
      "9135327b-9496-4d42-ac92-37e77887662e",
      "9ff4887a-2dce-4527-8283-23fba941a511",
      "9007a155-4965-4a73-8367-ef1766cdd70f",
      "9feaed12-8d7a-4343-8308-272daae52b47",
      "336927",
      "1c8dacb4-249e-4f2c-87e3-dce342089c1b",
      "146dacea-5dd8-44e1-98b8-d601e97b4c37",
      "8ed7d2c5-fdf3-4323-aa70-e02dfbe30fa0",
      "e2b26627-3173-4bb1-930d-97df33f017de",
      "789e8ac8-f2c5-41de-9734-abd01a6e42a3",
      "e1940c7e-1935-42e2-97f1-51c9515891ed",
      "b62d2d94-3842-4e04-b20e-68db42401bfc",
      "09bc216e-cb6f-453a-ad1b-3aa630e89e17",
      "7b38c41c-7f3f-47ee-80ff-c4120b691601",
      "b5dce7a2-7fba-4f88-9874-fc48354a5397",
      "eaadaae3-9075-4de9-878c-f189b4b637bc",
      "b0028f8f-b6cc-4822-a89d-7d037ae2e470",
      "100967",
      "144769",
      "682b9dc8-0105-46fb-a5e9-3946a83f7c09",
      "d1761063-dd90-45a7-8b40-593c210d4df6",
      "a68952d2-231a-409f-9289-68bab63cc1a8",
      "b3a7f489-27bd-46c5-9b18-1e97a74a26fc",
      "c2a2295e-7b6d-48a5-985d-a1cd82d2429c",
      "7d9e4778-c6cc-48fc-aa06-16fd85c4c105",
      "d0f13bbb-38d2-4943-a658-754df1cb99b4",
      "7aa10d5a-262f-4a7a-b5b5-b0a85d729f93",
      "fe752ae2-363a-48c3-ba12-215d72312ff8",
      "0b4683c5-c45a-44ad-97ac-2d6005c23776",
      "63a553eb-b810-4aea-86fd-acd2bbc7b4f6",
      "cb408658-0ce9-49a2-af66-1a3c26cfdf61",
      "472451a3-4520-4140-9c2d-44d59ffb6eb2",
      "7f4ccb33-00a6-40cd-8a33-1825e10ba7a1",
      "1778cae7-2a30-40b2-9d25-049e0490176f",
      "069b43aa-a1e8-497c-a3b4-c85929302d36",
      "0862384b-bf9e-4731-b5aa-c3358f6d3857",
      "ea31edca-69b3-4e1b-bcf7-2df961339154",
      "11843883-5950-4953-9ed4-fd88c6bcc788",
      "8687723d-09ec-4c0b-ace3-0c887f918e2b",
      "f1dc5ddf-ccf9-4858-9bcd-3df668a02f32",
      "decfa892-45b3-4164-995e-d3e99dcc028e",
      "da0adf5a-193d-4bbe-8bab-48a5526cb05f",
      "683e2913-0198-494f-9a8d-caae66a825b0",
      "adef485b-3d00-46cc-a9d2-f2586c01a1fc",
      "9082a520-145f-4e01-9f79-c39919376134",
      "8faa8df8-4636-4a30-809e-823238f13d58",
      "1ac6d644-2572-4ca2-82db-05b935e74c6b",
      "490d8f1d-1911-4ec5-91e8-5396fc02c83d",
      "06128c14-cddf-4651-99bd-d76ddcd2832f",
      "187e687d-3c41-4d17-a3be-d19ece7ded7c",
      "ba1ebbe5-8945-4c7c-a7d9-6f72125537f0",
      "71b3e314-7a57-4733-8ee9-55f8bf59b3e3",
      "9edf11ee-c9f3-47fd-8693-f66301ac6508",
      "15131",
      "8ea93057-ad71-4d44-bd2a-9288c4f2e158",
      "1e024569-3e05-4026-b40d-83b3ee5a34a6",
      "c6f43d17-806f-4add-9a0e-a35bed6910e0",
      "20954d37-83ea-43d4-8f87-a0884eabb344",
      "28bbce4e-b193-4f46-aeed-52bb6cb651d4",
      "X8394977",
      "20641d11-3102-4f9f-ae16-451578f846e1",
      "99f52192-73d6-46e7-b1dd-dfacd3fa0582",
      "9ad33e34-b546-44e5-a213-e2b0e4d64056",
      "1d543220-2b3b-4cb3-8dc6-37aa7b84f2ad",
      "40068386-1eab-431c-b525-a1ba3cc914d7",
      "250661fe-a321-4f05-ac03-cdef05fca76d",
      "3a6804bc-7880-499f-8a7e-630a1a61ef94",
      "df24fba0-4a4c-450f-be8f-fbc6af151f28",
      "50569b8e-95ee-4979-bf36-b5a87ba4d772",
      "c2d2b853-931e-46f3-b938-245cff8af1e7",
      "0c0f1c6e-4cb4-4ec1-bcae-0bfded7f08ad",
      "f4641238-35fb-4b6b-8419-1bddf073968f",
      "86c0f08a-96ec-44b7-b8c8-c65c38377040",
      "5c68c5c9-54d0-4d26-b03d-c25926498dbd",
      "557ee415-b214-4151-b35f-ecb11698d307",
      "3401acf4-d77d-42be-bcc7-64fbdf01d313",
      "74472164-1b63-4459-b768-d33172174556",
      "191335",
      "eedfed01-757d-4450-8cbe-0f9275600f6a",
      "d5ad855b-e5ea-4212-836b-f0e4773d8363",
      "b351edba-cacd-4997-9ce6-a510cd350035",
      "fc32555a-5e2b-4a6d-be86-3c2ff41df9a3",
      "59079df6-aafc-4d36-813d-60251b42f246",
      "cbc4a8b8-d2f7-4fb5-bc61-e2e487960926",
      "1a5b202d-2ddf-43ff-8925-95da9f4b0951",
      "f338a9f5-6afb-4db3-a6bd-bc6169629c8d",
      "7c97a497-16d3-4ed3-b162-be2b6d4c5259",
      "fbe9b860-41d9-4c92-8202-c015d08d7c97",
      "9f4bdf82-dd57-4e9c-aca1-a4330d8a3ae6",
      "c4ca7433-1009-4909-bad1-4cf155621909",
      "42124cdf-8a65-4a29-8967-0f184527be9f",
      "5fe6a029-a918-4819-b06b-1790c2afe556",
      "90ff4969-9405-4b27-9cac-abc6f9a130a4",
      "5535a18c-0577-4884-8cd8-9c50663021f9",
      "59b01e2b-1fcb-4cb1-a578-d78e687eb7da",
      "cf83a2b6-1e56-43ce-a8df-c7b588bfd3da",
      "eb9b2028-5c1c-4613-9052-9b8fdccfff82",
      "18bd7c16-3025-47fa-a9db-be177b00173d",
      "805a0791-bc17-44ad-95cf-6ef3a0283461",
      "b68ed784-f644-400e-b364-825ebc025861",
      "022e2bf1-4f4d-44e8-86c3-ad72297d81c2",
      "0fd13852-0f54-4e82-b5aa-84484e31efd9",
      "1e9601d8-b322-4bb9-a143-a4f2910c0f35",
      "586b80db-8705-4b7c-85fc-b9cdb3ce7734",
      "c4f2bc06-f2c3-4bf3-95fb-61afaed4d6eb",
      "848405f6-941f-429a-9a93-05b5d742904a",
      "6c18e22d-3cf4-4f5d-8b6a-6eff486e701c",
      "2607fe69-6e16-4c39-95a3-13ef78219c34",
      "32cd0c80-b660-404d-af91-26c8726eb55a",
      "5240af83-37ac-49d9-8044-233d53a26cf1",
      "191bcee5-ae75-4552-83bf-096b5ab28d09",
      "8e8788b5-0da0-4c4f-be02-2db5d8796cc1",
      "7266c52f-ba34-4548-9587-dd14a1b356fd",
      "4c7144f0-2787-4763-baa0-14436eceea97",
      "470181bd-d31d-4f36-a08a-b1f2b896b64f",
      "a5e06711-019e-4d94-871a-f1927e2c6376",
      "d8e53031-eee2-454c-8ea4-99f327645441",
      "15a5975f-0d28-4710-944e-4ba83e761fff",
      "f84009e8-4a9b-4f21-95f8-55d29a5fbce4",
      "de9dc6ad-e53c-4456-8373-f3193cad9784",
      "bc202d36-a6ef-4e6c-a9de-038da68d2be0",
      "68aa2f91-5448-444a-a118-13c0fb47dc88",
      "8faede49-4567-4f41-83a9-d64e9e389deb",
      "1f74eedf-2c7d-4a78-87cf-beb3af3dafda",
      "766dea5b-5a1f-4f59-a730-21cfad5057a5",
      "d6fd3829-3bf6-4b57-85f1-b962f6f68f19",
      "cd4d3795-da40-4e4f-8f50-ae72cd4049fa",
      "fb2791e7-ae8b-49f7-ac74-1b39b397c513",
      "45a10bda-63c8-4a7d-954a-3113351d5451",
      "4823296d-29ca-46b7-b3d3-71ab136405ad",
      "b0bfbe5e-8e91-47a0-ab54-e0f68f5640a8",
      "6692d71f-f8a7-4f10-8bbd-bb3801cea170",
      "54a3c240-e13d-43d1-90b6-7d7bbf5160eb",
      "ac612bb4-6470-41d9-855e-65e3a2b2264d",
      "65de57ac-3e0f-4d97-a02f-53c71086c419",
      "145dd61f-9e39-4863-9750-fe8817448ce5",
      "89584769-3300-470b-b1ac-ad3ef6093faa",
      "61dd76f4-4486-478f-9fa6-9798afdc80fc",
      "871ea38d-de9c-4e9e-b51f-6c3a4c30ccc0",
      "4954ba76-3ba5-4334-a8ec-058593ce80c2",
      "cf6cb910-29a2-43a1-97e8-fd5aa5e37c8c",
      "24139836-5113-4025-bbdb-140974e47f76",
      "d79a08c9-0010-4e0c-b262-ba87dddf6465",
      "0c222770-a5de-4797-87ef-588b5ef1b8c7",
      "cb67adda-e5cd-4144-887e-c238052ac9c6",
      "6145ac23-b24a-4c99-bca4-093814742644",
      "91e0def4-d29b-4240-a3ba-8068d22d484b",
      "279637f8-799a-46e6-a54d-3af6dd5a7cda",
      "970f9a7b-3a8b-4ede-ab5d-1c834592db82",
      "2bdd2aef-d38b-438c-88c2-baed0d3240ef",
      "23cd1338-fefb-4019-9a84-2d97bf1e26a7",
      "X8829065",
      "c2afcd6f-9417-4fcc-b0e9-8f15c95622a4",
      "a9438c01-2c2c-4fd6-8dc0-33fb2dae2dff",
      "80b2f83f-4cca-48f2-a0b6-73199ebcdf5e",
      "5f16a1d0-8aef-47e3-901c-8412c9cefa4d",
      "850ad751-ed43-4402-9576-a9f56d2306f4",
      "ee7ff95d-4491-42d3-891f-c7a1b2b514b8",
      "ea847545-085a-4e3c-af01-40e240fb5bae",
      "4456b32a-f505-470e-93c5-c18b66602e1c",
      "86d73a17-1135-4086-ad90-6b15e3f6bb32",
      "eb3094da-f150-46d6-b353-2121ea5558cf",
      "9444535a-a612-4605-8069-52b3a6ed794f",
      "c3eb2711-d56e-40ae-aa88-2f9c9a1277a9",
      "f321569f-bd84-4651-b10d-f27f708b5573",
      "e1a6f260-29d0-42b5-b3e5-ecbcdcd40494",
      "aadc3294-5681-447d-9d5d-f9a5bd87ce0e",
      "d14ad3aa-fca4-454d-a0b9-190d8a430856",
      "9e5ec2eb-eb69-4b80-a21d-edf0f52d0f29",
      "7d895038-c790-4522-8a5e-c9fe19739dbd",
      "ec380081-9bf3-4164-b6d8-ef1f83fc6a54",
      "1faa271c-975f-4778-af37-64525139e6f1",
      "356d417f-aba5-408d-a1b3-53a07e224c70",
      "d5b431df-157f-4e72-a086-7a2608e807d6",
      "389b55d0-3105-46bc-9465-a74bd956afc5",
      "f838ef19-bbe3-4e2b-bfaa-b31d6b09659c",
      "11f6bbdd-ecb5-4dcd-a25a-aa6bf071267a",
      "0502087c-ed0b-477a-a4e0-96335f7a6fc3",
      "6b09dafc-1bff-4f6c-96f1-b0c2ff530353",
      "dc3a7451-2da3-4040-b7d8-ef743788b1a0",
      "6c6a029e-9076-4c83-93da-cf979e2299cd",
      "e77c7513-5162-4009-8fb6-bf8d6cf97098",
      "ba08c913-1ff4-4486-8002-ed939a5c0101",
      "d05a3f95-776c-4775-9687-ff84b6eb936a",
      "f6f9d22e-1c1d-4884-98a3-8b5ec9e064f1",
      "a63e9526-afb1-4888-b425-836a41d8d827",
      "1e67cf08-77ab-49ac-bcd7-dbe86a8a5660",
      "df13b67d-2064-4d89-8220-5e6c875d1028",
      "09324e8d-d236-470d-8f75-676288a08b41",
      "57b2cd61-cf1f-4c7b-909f-073ef5503534",
      "7a8e60ba-7f5c-498d-93fc-2d39a80e2168",
      "f7070503-3547-4cac-9c03-046443ccb0ae",
      "1fc8cc23-8b53-4c81-9130-211ae085aeab",
      "1569e615-b155-4271-a241-2377bbf66d95",
      "5ef68f35-7c2d-4330-9a04-8ff230e2f079",
      "291e159a-0f3a-45fa-a48f-208a75d8b26a",
      "c1a0a45a-e0f6-48b1-97b4-2c38fd134d08",
      "eb3368a3-b835-4850-86c3-f6bc200aa8f7",
      "6fb71891-64ca-45e8-9398-7b0f9824885b",
      "0f890932-2428-42bc-a170-3e6bc71332a3",
      "0be06d01-b104-4378-b554-4e3806d2809b",
      "339072",
      "135550e2-ea88-4144-bf73-b13c76ce6849",
      "aae84052-0a43-4e86-a570-de9661d35a33",
      "1c1fe55e-dc5d-4878-9170-b59c594c14b4",
      "8749ac4e-12a3-41b1-acc4-66c21d600d49",
      "1624736e-ae67-4d99-84eb-36ba8684e7cc",
      "95ef9e31-d98b-43d5-b3bc-60de74ec272c",
      "ec1fa3d1-5284-488d-854b-5c43c0701ee2",
      "dd2be47a-8fd9-42b9-ad14-5b8309f0e61b",
      "b33a0a9d-b11f-47f8-b2ee-11923f70c555",
      "c3d373e7-4e05-4c51-bb3e-2114c15dcb38",
      "b661ef80-f29d-4c57-b1df-8dfeed004051",
      "7d79322b-e498-4666-8927-c0f5fbd46a1e",
      "b35d4f7c-8bf4-4763-b6db-b1c7844c5a16",
      "d84adb8d-60ce-440d-b6bf-09ffc1e17a83",
      "326181",
      "ecb27910-949f-4332-9fad-5bf4d7f7f3b4",
      "36994799-f1cb-45f4-9a68-7efd48a53e95",
      "339040",
      "03a5c563-f026-4caf-8425-7469195f96b2",
      "520b5753-f3b3-4816-8e0b-bd325ee14252",
      "fc791ebc-dbeb-495f-9e4c-b673dfe2eb58",
      "2ebf57b7-1dc8-48bd-a9ac-bfe151d40368",
      "5df58086-1868-466d-b63c-ec763f0bcfa8",
      "57ca9ba2-4adb-4676-a63c-9025ec14b792",
      "d7e53529-71fc-4816-9a33-21d85d9d474b",
      "0ffd2b25-56ac-4439-b46b-309b7bb06818",
      "ed493202-d1c3-40e9-87b2-751d2c493ff7",
      "595fe50e-b2b4-4cfb-bb3a-84c4c7f8757e",
      "572c30fc-af40-47dd-b099-f49b33804998",
      "50279212-aa9f-4186-8412-b66014d92115",
      "X8524292",
      "860fdbcb-429a-40d0-95bb-34872e71cd2a",
      "3018ee11-ca0c-4de5-949b-01af963beca6",
      "16b37540-b8fe-4288-8ff4-342b9f0d716a",
      "bba29521-66a9-4fb0-8688-35e08b67afef",
      "38acdda3-1754-4321-a5b1-5bcee9f2394d",
      "6e72dc43-b409-4a3d-89e5-06a193ecbd8b",
      "ee6f73d3-5636-4111-8a64-27dcf5a0b9e3",
      "8f71b47a-d6bb-4515-8b4d-77c6aa42a5e7",
      "307350",
      "493e1406-ceb4-4710-b593-867452dc7762",
      "65f9aa1a-d1dc-4ca0-93dc-569c2596401c",
      "04f48558-60cf-478e-907e-e520ce7a3a6b",
      "e20fabd0-6736-4f7b-a3de-3796a2c51094",
      "071e5219-f6e5-41be-887a-d85ec9dd04cc",
      "854fd6cc-b2ac-4cec-97ea-e92bc3a442c0",
      "424b821d-c80c-4443-8e78-cfdbf3009d70",
      "7ea97783-e67d-41c3-adf5-2b613a204213",
      "de2d07b6-1b2f-41e6-9eee-2a6a490a6066",
      "edef9de2-994d-41fd-844f-8ef7b30a4db2",
      "0789bc52-6694-4306-8710-e9b7d9110cb4",
      "301290",
      "dd8d34fd-45b6-4498-8058-8540080464a9",
      "4bb4172a-539d-4079-8438-b9caea52f4a1",
      "12cbd704-500c-4865-9f68-bbdd4bbcd5a9",
      "d6d40d9e-0aba-4890-b2ac-48a071ed686b",
      "28e2fbca-fe47-465c-96d8-7db7867acd33",
      "0682d3a1-5eaf-4bfa-86d3-026506f4d718",
      "308671",
      "25b3ef13-86da-4ede-9709-336e84d2a633",
      "45a62915-c0e3-4d73-8397-afda126eebc0",
      "308000",
      "a636e6eb-77af-4fa8-96c3-8ad274064101",
      "51552ff9-5c89-4ec4-9639-ed7fd6cae9a1",
      "23a360fb-2375-4052-9ade-30358c7da1c7",
      "8d6d9172-3954-4175-bc72-8785a467daab",
      "250d9834-286c-4851-ace3-2b0b42ace77d",
      "d9bf2232-9ccb-46a9-af9f-e6138ce0bfc4",
      "6c125e0e-eb49-4f83-a017-b9d4383e1d83",
      "2847ceea-8e1b-423b-bdd0-d187e5a24158",
      "88726b1e-fdcc-42e2-98d7-d629878d7ac4",
      "14c5a517-2a05-4ee9-ad17-0bb6f1e9ea30",
      "f2cc48c5-d394-446c-a2e9-8c1b15cb8ae3",
      "9103fa5b-22d9-4f47-b9db-3d62f246f047",
      "25453242-f9dc-44fb-a377-0b9e0b7dc87b",
      "2ef33e1f-9762-47b4-ad42-2285cd46c327",
      "0977e396-899a-465e-a98a-e4a3fdf1c388",
      "678636dc-eb68-4aca-839b-590698227f1f",
      "e93dc5ee-bfb1-4161-9b2b-a42b12783dfc",
      "ef0a6a1a-ae3c-45e7-8edd-49a458ad3b8b",
      "17f2d8f2-6ac9-4834-b9dc-5a0914358532",
      "303172",
      "53d136e1-4abd-4125-8ed6-a6752e98837a",
      "80df855d-7f05-43c6-8005-a2a55d836655",
      "e749d8b5-a418-4fea-8808-f8ee69aea268",
      "118097",
      "643c319e-96b8-4d92-a55e-b922c8ed2377",
      "309640",
      "b8f6aa29-69f1-47b3-9659-865bac426571",
      "71ea7919-6ea4-4d19-bc42-e0d632781553",
      "11941",
      "65072fd2-d85f-4713-85ad-834681582cbf",
      "6150",
      "2739efb6-a5ec-4e46-8bde-cff3584a2310",
      "dbf50296-6349-43da-b6cf-cad9ee605175",
      "a3043ce7-a60f-4bf6-a0f4-2caee01e90eb",
      "1cd54e14-2bc5-4726-9aea-a1bbbb6b0b5e",
      "f30c3f22-106d-48d5-b84c-d1f0a505e4cd",
      "fddd69cb-9a66-4c2f-9d86-d19d92510c48",
      "5c8ddae9-819a-4ac6-b783-79afb43037ce",
      "32ecd657-ffe0-4919-a743-d62a6d0a7e7a",
      "1297ef23-f9fb-4dfe-93a5-40506f759e0b",
      "54f9b91a-5860-41e2-8d82-d27f88da3043",
      "ba723ca7-7a6a-4896-a53d-0f150af59be1",
      "5b3a5458-c030-406e-96d9-147048b3ca61",
      "af58b050-8b8d-459b-8b42-6cdf362d9251",
      "a2dddbdb-1c96-46d6-be41-e9ea4d0e8dae",
      "c7c3f6f5-084e-4222-8819-8e98bf7ac02b",
      "ba9178a2-afbb-41b9-b7b9-495fa2fe60f1",
      "ab1c3921-069d-40de-b6b3-dd720a844c45",
      "578b337c-b715-4b41-a85a-d48068b53a38",
      "82675dba-24eb-489e-b785-db0d183fa68f",
      "a88471ec-27d5-4fac-9d0a-ba717d8a77fa",
      "8a1b4a1b-0237-426c-956a-c0fcfb5abff1",
      "c049c755-8f86-41e6-b3f2-d36e0c920a5f",
      "5581af81-b516-4d41-9633-ddd92ac0a09a",
      "8906f9b7-edde-4fcc-9ea1-6215870d69ea",
      "b9ca943f-0dcc-4566-857a-301d4f4bd2d4",
      "df7fbd10-4fa6-407d-8189-d460202f5149",
      "324470",
      "a77a757a-5dea-45ff-8661-0c45816bf45a",
      "300281",
      "07f0ce5f-dfa6-4391-b28d-0f59b4b3a510",
      "75c5f2b6-613e-4ada-9143-67e496a3ae43",
      "ace58b98-9197-4e0e-8a37-1c5567c07672",
      "617023c6-bc3a-431c-96bd-86b59f72d899",
      "ac1c48c3-a76c-4b3e-9a46-cce7055622af",
      "27aa268f-1a2e-4aaf-a985-94e52e9e8368",
      "313184",
      "9b0ae0ec-def9-47f0-b88d-589d0bfd8657",
      "6ec3406d-3735-4020-b30b-597d86c1b89d",
      "11c76682-1ef9-4939-836d-739f816e9634",
      "30b41055-0f65-4808-b6b2-39d5e3e0ef17",
      "5173",
      "80296fe0-be3e-493a-bc3c-73269e80c011",
      "f24152c9-ffaa-45eb-baf9-9b40a0357144",
      "f12ac8bb-e556-4e1a-8b71-25755cabcd5a",
      "cdcfd88f-d3ec-4aba-a20a-efeb61115342",
      "0b06c450-6a63-4619-a643-dd4557378d2e",
      "090c23ee-794e-4470-ad25-027802ec2d17",
      "82063200-4401-44b1-ad4d-9c7022fe2482",
      "51e76576-19b2-4770-8c2d-e47a73cdfe2b",
      "55aa5c3b-def1-4e9f-9e8f-23578973f6e8",
      "89e8f8d5-9223-4a76-97b6-56d81d2925a0",
      "bbd3eff3-4f10-40d2-bcbe-55f745bc5caf",
      "d0c76ef8-4c67-4c44-840f-abcb13ba1a81",
      "9ddc345b-03c4-40ca-b8ad-fbfdf84bf13b",
      "b250bd5d-790d-4b29-b9a4-49d6cfcab530",
      "09cc3012-91ba-4a67-92c1-a353171bfa99",
      "e48c5740-f416-43a0-b386-a60fe8e2a4b9",
      "87da4623-2f51-4cc6-a39e-da00a955cf4b",
      "308433",
      "b240152b-4f42-4804-be8e-5db059f2a4c4",
      "06c1560d-e1a6-46e5-8632-d61b84f1ebc8",
      "529c5173-446c-4e9f-93f3-d7df8af84268",
      "0e159a7c-e6d3-423f-b000-2e3d07df7520",
      "3c6cb527-51d8-4fb1-b20d-b269020f6f84",
      "789b613c-be21-4736-8cd1-a6b285d93cf7",
      "84d1ed6b-54bd-4dd2-af46-4f1dbed9333e",
      "c282e8db-76ae-47eb-aa7c-d328c8eda3d7",
      "65f897b1-82e4-48e6-bd0c-d8828d9aacdd",
      "7b7c2bfa-8772-4b50-84be-e0cd7e972c31",
      "38580e3a-f9b4-4205-b9e6-aeaef70dfc8f",
      "311151",
      "666cc6b3-d7ff-4f3c-9630-b6098e92983e",
      "82b717a1-eec7-45d8-aba5-14504849709b",
      "04dacf48-2775-4872-8d27-b47c2c042ecd",
      "5b3852f4-9b8b-4581-b69e-6405acc7d67b",
      "b8859675-d5a4-4a30-a1e5-5a18beb5a938",
      "8db9c34d-c3ed-4800-a1a3-21da796130e3",
      "a4253276-227b-4f9b-b755-3886d227db90",
      "327200",
      "60ade214-1024-4fc6-bff1-43254b062a0c",
      "347165",
      "25a4b99f-80b1-44da-b54a-6a635f38d066",
      "d087d11d-e721-4e70-b28b-99ec756d3cc9",
      "03dc97b7-3bf9-4601-9457-2de45a256b49",
      "4fed9555-a6cc-4b32-90b5-c745604de77e",
      "b599e8ff-ea77-4504-93d1-f2bae531151f",
      "2ab59e18-f19d-4ab0-9d54-9bbcba6d1fca",
      "10cee4e6-01b2-4f7e-81ec-45b09af62172",
      "429bacb8-1fa8-4819-9908-3cfb63b3604c",
      "afc3113d-cf6e-4b81-8dc8-df356f93f767",
      "a42739bf-b64a-4a97-abbd-fc2a15963337",
      "1fb56c87-485c-4326-96fb-70fb993d508f",
      "112b9710-2260-4d4d-872d-c386b06ccd6e",
      "326552",
      "463f3245-5c33-426e-8ab2-720b2ec774d3",
      "304662",
      "25edcb16-99f9-4e18-be9b-60eeb400f347",
      "ea77f0f1-0bc2-48f5-9074-721b796ca585",
      "316355a4-f91a-4aef-bbd2-27e363cb0ef2",
      "da800d68-3125-466b-91c1-60f726f717ad",
      "2a979631-3582-4751-9855-88aa6d944912",
      "d8b0d654-c916-4e82-bad9-ebc51e0d8d8a",
      "337266",
      "173080",
      "36c851d4-cd14-4caa-89ed-be08b2592818",
      "b29cce2b-73bb-443c-9188-a860af11ed75",
      "10603b3b-0d48-4c66-b1d7-29ebc8f6af89",
      "5ca1a59f-935c-42b4-8a1d-ca54d5b78c46",
      "329698",
      "15aee8d3-4709-4e37-b693-9cc4a2f1ad73",
      "176292",
      "25381ef4-7abd-4c2b-982b-0c104a813091",
      "bc4664fa-5706-4103-bc29-8fe2ecdb9364",
      "178151",
      "306169",
      "5198",
      "d925ad2a-7fea-46a3-adf6-9f65200581a4",
      "123371",
      "fc07fb6f-da69-4e5a-a04c-9e0665501dd1",
      "9814eca2-c2ab-423e-ac5a-3760ef91cdcc",
      "56b87b6a-e3a9-42ad-81ff-693008a71c84",
      "73dd93bd-eb61-4897-a76e-d14d3dfae29a",
      "ae2ad71f-d67e-49dc-8edc-c6c99acf385d",
      "d07e1bb8-4d21-4361-a631-6750c2e17f96",
      "190d56de-4d1c-44ea-8c58-b025f9687c99",
      "149156",
      "2f90da03-0b9c-4afb-b994-2628cccd1408",
      "ded9929c-6c05-471e-8b44-312b03b2beae",
      "325376",
      "2273",
      "304476",
      "302089",
      "329446",
      "ba8bfd35-03ef-4d16-b57a-c8f47dd1a7e1",
      "d255306b-f05d-49f9-ab7b-3f64d12d4105",
      "X8224363",
      "1cc39e3b-49ae-4af6-bcc8-5524b1e5effe",
      "5948b048-617a-4a4e-b943-f65064de4d27",
      "1bef3036-6975-4200-85df-97b43d5001e4",
      "974af6d1-965e-4934-86ef-0b154904b409",
      "01a783c7-5d7b-4b70-a11a-18b18227086b",
      "aac11489-6e35-40a9-9fc6-45efd3b0c083",
      "8702f7c6-5f2e-401d-b7f0-baced5538586",
      "d66e3190-4cdc-4e27-bb7d-a997f9ebef59",
      "6c5899d1-dee3-47f4-b08e-87623c7fb4d1",
      "85bd8c7c-a561-4891-be1f-b6de134fdc7a",
      "8ebdbc69-399f-40e1-b50b-b08d7820ccef",
      "2ff07ebb-c855-45c4-8dfa-ef2833695f22",
      "264acc53-958f-4ddb-b349-98a1032d6e6c",
      "4aea48f0-3994-4e70-9124-2093d7fd2b42",
      "04e6ca27-1af9-4afa-b0cc-30c8718b9ad4",
      "5970",
      "6ed28364-689b-4fc6-8ae0-9bcaa6c9410b",
      "6c8e944f-e499-4e16-94c1-cfb22abe04b1",
      "efabdbb1-e4b9-4c6c-a52f-940e478eb43a",
      "302035",
      "0bbc6f78-3b1e-43fe-8e91-ba88687ea368",
      "bb708a25-8f1a-4dc3-8132-74b565fa5ba8",
      "f5cf6299-f658-4a72-8482-781e6be99532",
      "0cd6d7cf-519a-48b7-be34-fa5f268ade90",
      "5f00fe8c-d67b-4bb2-a781-60a66d27e322",
      "d0f6258d-9e15-4348-bc94-a75738208db6",
      "2806b8dc-0e3a-4c3c-affe-3678df2fe3fb",
      "82efb455-bf28-40a0-bf96-71762ff67d39",
      "10fedbc1-f509-4b8a-9478-8ed7860a3ed3",
      "11948",
      "22f21be9-182c-44b3-9132-89a2b2a1a537",
      "adf46f8a-0d0a-4664-920b-d616df57218a",
      "b292b12b-e4f2-4e63-baf6-3637ceb39a6e",
      "112252",
      "8148",
      "7017591a-c9d6-420a-8970-4cbcb26de455",
      "333011",
      "fe6e46a4-df9f-4504-8284-04df5e271220",
      "af01970c-7748-430a-b4ec-7c0f5a963e8f",
      "0a90d1c4-e339-4ccf-9ae1-da9cf1b3459c",
      "31fe76d0-9479-4c2d-be59-79cbc7f1b715",
      "dc5ac595-4b6f-4f81-8c4c-90b8bd150340",
      "302267",
      "306986",
      "4d7fa73a-4317-4149-8896-76d49b63a5b4",
      "e27ac020-4a07-4f19-a6bd-d83e241128ba",
      "41af1280-8376-4656-9d3e-5c5f0edef5e8",
      "cc854a62-b84e-452f-a349-fc238e68e988",
      "23c59384-b2d9-44be-8e53-0f5226a53280",
      "8c5c4731-27a2-4fb5-8936-ca93b925838d",
      "33fcf833-51fd-40b9-a437-9891c790d395",
      "94542f08-6925-4e37-9e10-45823a0360db",
      "2bc0779b-f263-4de7-a0b7-de6c3fccf8e5",
      "82932439-22ff-4db9-acda-80efdd550397",
      "5d7895fa-4226-45ff-9541-209df0b11efa",
      "10629",
      "334750",
      "656cc5b0-708a-49da-8582-acf58be18747",
      "a40d19fc-4542-4947-b7cd-dc3c13bdd572",
      "b975cf0d-50a7-4ff3-b3e9-ed8ac87df3d6",
      "c9a84f1a-8bea-40e9-9fc4-c62b428928fa",
      "eb810dd8-4b60-4101-b092-a4357a17f002",
      "529cd193-1df5-433a-b2b8-9c47f670e319",
      "301234",
      "149159",
      "3a374ed6-650a-49a5-b724-83b97bd75afb",
      "302257",
      "24d56fd6-d871-4f75-8657-73ba6544b363",
      "bd7b61d5-4f2e-4b3b-9450-fe3c2106c564",
      "bdebc15f-e36d-475e-99e1-18f7e80f0dcd",
      "99786728-fe97-4de2-a88d-4ab531393e15",
      "1eacdc53-5684-412d-a186-e69756e70f5e",
      "8a8bd20b-b7a9-495f-b40e-aad1a7f5fc83",
      "05669a26-ff8f-48ba-8b38-2005c6a14688",
      "301960",
      "4ddf793f-e1a1-4d19-8dea-83d16b75ec0d",
      "311893",
      "448c7398-133a-4c49-bd35-959d5c3f0c64",
      "94ca72df-4d80-40ea-a1ab-7ed797127c75",
      "341076",
      "302730",
      "2d37b48b-1f69-4586-ac72-fa2ab208c2a3",
      "337864"
    ],
    "name": "T-shirts manches longues",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "78e62cc7-afbd-4b6f-a511-22bf8442c71c",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "femme-t-shirts-manches-longues",
          "follow": true,
          "h1": "",
          "index": true,
          "metaDescription": "",
          "metaTitle": ""
        }
      }
    },
    "translations": [
      {
        "label": "T-shirts manches longues",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
      "dc797639-f7a5-430e-9008-26071155b85f",
      "0071a73f-ed62-4746-b8e5-89919b67ebd9"
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "MODEL",
      "localDescription": {
        "fr": {
          "description": "",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "GENDER",
        "preselectedValues": [
        ],
        "sortType": "ALPHABETICAL",
        "value": "gender"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRODUCT_NATURE",
        "preselectedValues": [
        ],
        "sortType": "ALPHABETICAL",
        "value": "product_nature"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "11"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "COLOR",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "color"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SIZE",
        "preselectedValues": [
        ],
        "sortType": "ALPHABETICAL",
        "value": "size"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "6ba70d17-afe7-44f5-b3e3-7bf26be989c6",
    "htcArticleId": null,
    "id": "790263f2-a3b7-4c3b-87c9-816cba65b65b",
    "itemIds": [
    ],
    "name": "Vestes et coupe vent",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "790263f2-a3b7-4c3b-87c9-816cba65b65b",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "vestes-et-coupe-vent-trail-running",
          "follow": true,
          "h1": "vestes et coupe vent trail running",
          "index": true,
          "metaDescription": "",
          "metaTitle": "Vestes et coupe vent | Trail running | Decathlon"
        }
      }
    },
    "translations": [
      {
        "label": "Vestes et coupe vent",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "PRODUCT",
      "localDescription": {
        "fr": {
          "description": "",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "GENDER",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "gender"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "COLOR",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "color"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SIZE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "size"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "8e707409-766c-4dcf-b6c2-df92946edb29",
    "htcArticleId": null,
    "id": "790bb5a4-8a39-4af6-899c-5649ae41252d",
    "itemIds": [
      "X8387849",
      "X8754312",
      "X8754313"
    ],
    "name": "Sandales",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "790bb5a4-8a39-4af6-899c-5649ae41252d",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "",
          "follow": true,
          "h1": "Sandales Adidas",
          "index": true,
          "metaDescription": "Le meilleur des sandales Adidas est \u00e0 d\u00e9couvrir chez Decathlon. \u2705 Livraison gratuite \u00e0 partir de 29,99\u20ac \u2705 Paiement 3X CB \u2705 \u00c9changes et retours offerts",
          "metaTitle": "Sandales Adidas | Decathlon"
        }
      }
    },
    "translations": [
      {
        "label": "Sandales",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "PRODUCT",
      "localDescription": {
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRODUCT_NATURE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "product_nature"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "GENDER",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "gender"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "COLOR",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "color"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SIZE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "size"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "4f2a73fe-3d64-46a1-baea-29a78e5938d8",
    "htcArticleId": null,
    "id": "791cbd8c-3ba2-4c2b-8344-3aea18bca306",
    "itemIds": [
      "4312",
      "46b7d438-8970-4d72-8f0b-a5d1db1a9a6b",
      "153891",
      "a8b57dae-00b9-46cd-b5c3-46597a0a28c9",
      "ad3c4dd1-9a8e-4a08-b054-2b6c156b522f",
      "07baa55c-78fa-4d44-a31b-824db9d8f5af",
      "0d80bd03-858d-4f2e-89c1-e474f2b0ab52",
      "0d369648-4fb9-4d2f-be9e-c49e9f17da0a",
      "dd724ebe-7fef-462d-be95-0a1bcd3ea9cd",
      "79aa8cf9-1d79-4331-b714-9d5e307732fa",
      "503d8d54-3baa-475e-9cf5-a4b1d378ef5c",
      "27c0af3d-ae3d-490c-ae1f-540a038e4e88",
      "5712",
      "305517",
      "1fa1bd6c-1f65-4ce1-a465-3dbafb304aae",
      "b4b533b6-150a-4c68-b84c-4848c51f4800",
      "333941",
      "b708d49d-2be5-4e61-be17-2dacf19dfb13",
      "135105",
      "105966",
      "121961",
      "122863",
      "0bd0d5a6-d59c-4c9d-9d63-9d2251c3da0e",
      "8c528e6c-5dce-415c-9e7b-69b2f6725424",
      "009c42bd-40b1-4f14-b685-5787e8a9461d",
      "441f8fe4-5417-4bb9-8d24-0cff8a1c001c",
      "c8d324b6-77bc-4086-89ae-0b9caa7b42a2",
      "161572",
      "145634",
      "24f22074-f72a-4556-a4d5-301d4e8b960f",
      "323746",
      "a538e85f-3bbb-4df2-a91b-df6398346957",
      "160011",
      "d95d0f8b-3e28-4474-95c8-761732b815d4",
      "4eaedd8b-bbe6-4d86-add8-85872e99297b",
      "930fdab1-1788-4026-b991-7aec9eac65f0",
      "11f7b033-3e75-488c-be8e-aca801a16daa",
      "0ae2da19-3c7f-4f78-81ba-b853e61dc553",
      "05628d43-0f10-4c30-ba99-cc61862232f1",
      "6da1d02b-15fe-45b7-bd96-7e13b833000d",
      "14f49501-5c18-49cc-b63a-1c99b7a9ca7f",
      "b0024052-ee57-422b-9f34-5ef69b06d7cb",
      "332747",
      "310879",
      "54b21e91-57a3-48e8-9319-02c22739ffc3",
      "161796",
      "d6f1cb8f-0825-4c8d-8c9c-462174c4470b",
      "ac5c2ac8-aad2-416f-84c5-d219bf412609",
      "eb368712-0851-4dc0-bf02-75d02b44a17c",
      "161797",
      "7b845dcc-4274-4591-9b73-845eda3dc1e8",
      "e800a9d3-edda-4698-89f5-601a9803f566",
      "79a73845-eacc-48e0-8e8d-da2da1ce992c",
      "f6a14cc2-c7c8-41b4-94c5-d119821a9c9c",
      "70938d95-cc11-4f6d-8238-f06065b70fde",
      "9eafcb35-0d43-48a8-8b27-8e45b80715c4",
      "6598cb40-1c4a-419b-a414-47bbc10a7e2c",
      "fc28ea9e-831a-4c5e-9870-911e683553b9",
      "cdc754d7-b64f-4d4f-ab89-e9d85167608d",
      "3a5021f6-5fd9-4158-b2d0-3d517abc9ea3",
      "7d2c3197-db19-40ee-823c-89cc08d8dd8a",
      "8c734339-3b99-4997-8966-2106a528960a",
      "5042cc8b-2c61-4d8a-9c27-ce3733b3c7bc",
      "170722",
      "eb3b7ff4-2f3e-4147-acbb-2a7b46e9ef61",
      "32f2000f-1024-4130-8124-8511029d817b",
      "e680a13e-6305-495b-a889-f541b2af0834",
      "75763035-7961-463f-89e7-a0262adf9b55",
      "f3396232-21c0-4085-95ac-f8bd78927549",
      "c3fb989e-1777-414f-b4d8-ec3a2a8ec4fa",
      "5762ae11-95f1-4992-a9ee-cdf84df0bcdc",
      "b53405a1-1e51-4533-bad2-5e6be281eeed",
      "ced1ee41-06fe-4887-bd32-9c24c903db35",
      "51b1bcce-d70e-46fd-b3da-d7f6d0afbf76",
      "9b3a6d71-a707-4e6c-a730-2a54250e28b8",
      "298adb76-1b73-4bc4-aadb-58204d7741cc",
      "170724",
      "0da44458-2abf-47c4-8da4-747678d93f75",
      "f027fd36-0444-4c3b-bd3c-4b3853024118",
      "ff07bb43-9a6d-402e-ac2f-92c0296c4f60",
      "339cdd51-0f41-4a1a-9e49-2fe1c8d22c52",
      "7ef9a172-bb90-46e3-9ed7-6e14020fa59e",
      "46e1a38e-1aa6-49bd-97ad-d58855bb474b",
      "44f15e5f-24aa-42e1-bf34-11cff1fc362e",
      "60edbca6-811a-4f59-83fe-90a5d415fff5",
      "23ee1279-68b8-4de9-b931-0653f15c8be3",
      "3188131d-24d1-4d4c-b0d7-fc190c15ccc6",
      "0dd6af39-e61a-4f8d-aa3a-2a94a0e65d91",
      "8180",
      "209e9025-1591-4399-8969-1f8d63477b13",
      "b4d379ce-f79a-4ec2-980b-b776b0b89547",
      "725a4e11-ee4e-4573-8f22-ecbdfb9d0d67",
      "85b1169f-c1ea-4721-b832-aa6a0b3ff87f",
      "20e7d8e4-6bdf-4977-a392-e62bbfe12d2b",
      "a45582ef-3465-4438-8419-f3ecdd509fe5",
      "b80dd4d7-280c-4627-9854-24b0bc4e9a6a",
      "4bf34f23-3bab-42d2-9aee-210df457424c",
      "20173f4e-b57d-467c-84fb-85a4921a07a5",
      "43ce43d9-3637-498a-8acf-600fea940050",
      "73f6eb0f-e143-4dda-ba3b-aff2602c8716",
      "4371aeb6-504f-49f2-9137-4649914debf4",
      "52bb5fc9-63aa-41ff-b750-39749ecb464c",
      "308890",
      "86b7396c-f524-43b8-9af6-693060489b94",
      "d11577f7-120d-4b6c-a8be-b57f7a7408b8",
      "f96cfa9e-760f-40c7-b357-d76d0bd51d5d",
      "8208c2fe-cec6-4d92-9a04-102949b12ae9",
      "308275",
      "5972f4af-87c8-41dc-a90c-f9eb9deb995c",
      "9a80cdff-66f9-4664-81a2-419218f946bb",
      "ae870a19-fc7f-4a72-add2-e9f00da50ea5",
      "e3c29f8d-166a-40b7-92b1-97935431454e",
      "c06fb259-f2f1-4108-bef8-f1f4a03af19d",
      "68985801-295e-470f-b8bc-92e587e1245e",
      "eb271d59-9888-4470-8db3-12b1fa2e69cc",
      "5f695713-a041-433d-b5e4-4e80cfaa13e4",
      "a3a54f8f-3ddd-40e0-80fc-842c1eb917c5",
      "1cc6cd93-954c-4d71-a2c3-dfe9af331296",
      "982834a0-5b61-49f0-8987-983267c3a7a7",
      "aff9f8a9-544e-4eae-a371-e33eeb860430",
      "474bbd27-22e5-4fe1-804c-540061a3514e",
      "dfdbb9ab-9ff5-4bb3-9dd0-7447da032a49",
      "6106ed0a-987a-4553-8274-53c32fa0a625",
      "23ffb6dc-16f6-434b-bf9c-663c77415c55",
      "88289357-bd4c-4d88-aa3a-df87dcfa789c",
      "c8023c6a-b1ee-4043-845c-70a42e868c31",
      "93ea858c-24a4-4927-9992-75c5126f99fe",
      "2db46906-eb5e-422a-94cc-d4e404d182ca",
      "109445",
      "c03b98c8-a889-4f1a-85e4-adf01ac64e5a",
      "4f24358b-c0b0-4bf5-9981-b85016ad7b5c",
      "308897",
      "8737c3ec-fdef-4ae3-b0d1-8bcd12bd8323",
      "67cfd2c1-de1c-43c3-9c71-ef11fd0ef776",
      "d36ff63d-949b-4f24-8dce-4e721097167c",
      "74cfaa8f-30e1-4027-b924-a2a93c904751",
      "4081373f-fef9-4b90-9226-cf890fedf6e6",
      "168351",
      "a2e7b65c-e9cd-4ef4-a1a9-762acb223a82",
      "cc6751d7-7c1a-4f00-9a9b-59dacc00d3a8",
      "087e51d6-592b-4ff9-a1fd-e51705948898",
      "cba18bc6-0992-4ce8-a470-568036aaf8b1",
      "a96b313f-e4f4-4cff-9e2c-13a2db58f87d",
      "336344",
      "bade24ed-d908-4aaf-a0f6-65799b2c657c",
      "5882",
      "6c18b97a-acbb-49f4-9f29-f6be231e9c92",
      "ce15fecd-99e3-432f-a6d6-9011c200e6ce",
      "7ffcb842-d61d-449f-ae8c-fc65a35680ca",
      "14dfa2bb-c110-477b-989a-2860d8b162f5",
      "f61d18f0-c318-4abc-a200-10b9541e3a9f",
      "9744",
      "92e9c3c4-aa4f-439d-82a7-68a277885b08",
      "144098",
      "c0c1e53d-5c12-4d49-8717-a73975142953",
      "e402d6ad-dbf0-4da1-bd45-99f5b13967fe",
      "b3602793-e7d7-4acb-a9cb-41f7c558bc45",
      "313059",
      "1691746f-e0e9-434c-85a6-1697abff376f",
      "303159",
      "f1a79701-e625-4c86-9545-0495094eedf0",
      "958921f1-725d-4766-a271-046f4388b317",
      "314d9abe-ceff-40c8-a5eb-410c2a40f2cd",
      "2412e8b0-5878-439a-837e-3c154902209a",
      "6be9541b-dcc7-4f05-a9a3-0be7d4237942"
    ],
    "name": "Bermudas",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "791cbd8c-3ba2-4c2b-8344-3aea18bca306",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "bermudas-shorts-bermudas-homme-bermudas",
          "follow": true,
          "h1": "",
          "index": true,
          "metaDescription": "",
          "metaTitle": ""
        }
      }
    },
    "translations": [
      {
        "label": "Bermudas",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "PRODUCT",
      "localDescription": {
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRODUCT_NATURE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "product_nature"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "COLOR",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "color"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "227"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "91"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "56"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "150"
      }
    ],
    "hierarchicalParentId": "d4b88a4a-6db5-4ce3-99bf-bfb7278d830d",
    "htcArticleId": null,
    "id": "791ed855-80f3-44cb-bea3-af20ac10f1d1",
    "itemIds": [
      "bf74a0c5-72dc-4d31-95c8-5eca71433eac",
      "2cd7abc3-2aec-4575-943e-a53e1ec59223",
      "d9a4816b-8e1e-40e0-9d6f-06208d325d9c",
      "04c939dc-9bd6-49ee-9d88-c2890fb7d7b6",
      "cb8020e8-5c18-4369-b7dc-8d8c4fe2b0fa",
      "d3b722ea-f541-479f-8cdb-c26d0344ae01",
      "592dc093-d239-4c82-8557-9170696983fa",
      "6d8e1249-8887-416a-bf57-989d6fd80ada",
      "cb0e8c94-b111-4a91-b964-78eead410686",
      "42acd56b-6a52-40b8-805c-0c896cceb16c",
      "6b4397f6-5e3b-481d-b683-cd9b886107e7",
      "03e39529-754e-4c6e-96a6-3951321a4794",
      "300850",
      "518d8fe6-3123-461c-8f4c-174901a1b8a0",
      "3c4c7c43-5d39-43fa-a626-65313bc4404e",
      "201432",
      "200596",
      "87685cbb-aa68-4212-9184-2b37447837f5",
      "69613394-1d3c-45ce-bc34-209ecdcd6399",
      "a9e128a5-08bd-4fbc-813c-6eb156699108",
      "c61a8236-c39c-440e-b0a0-587b6083ebac",
      "3c0934ad-de4f-45ec-986c-1b5554416690",
      "ccacac5a-9baa-4e6b-b3ef-b48b4d684346",
      "3450a576-e49b-4548-ad5b-e0869876a175",
      "ed32d868-5b56-46cd-b9ae-59af05d766d6",
      "9d5436b0-b0e4-4cdd-be5f-5d65d99917fe",
      "afd006dc-ae0c-4f6f-8e3c-1bf513d2a097",
      "b37d2cf4-e9c6-45f1-945f-8034a4ad2691",
      "587cb54a-39db-418b-8534-91d62c8702d5",
      "62938baa-6498-4959-8717-d463c22f8aef",
      "28aca2ce-bb2b-44f6-a0a8-448b7d2e2499",
      "60aa0f26-934e-483f-a72b-10f0853631dd",
      "8f86ad4f-4a65-40da-a4af-37593d080725",
      "ce4e967f-c319-44cf-9a95-2f5ea9a3389a",
      "201433",
      "3e158add-5bea-4dda-add6-99aad94cff7f",
      "82ef8f4c-1a9c-4028-b50f-2680a428670d",
      "3a824cfe-3feb-4beb-bd43-b737ee6a975d",
      "de9a2505-3963-406d-9232-dd343f854c12",
      "2c9f311c-76ec-4006-9f5b-96c70098efa9",
      "f7d0a1cc-f901-4a98-a23b-fc6ac4a5f017",
      "a13abd9f-6102-40cf-a2e0-0927c706af79",
      "7cadd827-41cc-47aa-ac7c-c308cba9a5fe",
      "944f4fac-dd14-4f0f-9b21-ecb737947fcf",
      "30d14cf6-8ceb-4c5c-9f85-3eece62d7c2a",
      "d1f3ef2b-8a17-40bd-a4c6-8617394e186b",
      "a1543073-0235-4016-841c-2ad61054fe9f",
      "2c661c07-e8a5-417e-b1a3-6e495b9d815e",
      "45eeca01-1ae6-4eb9-833f-5b831ca275ff",
      "c8065477-abe7-40e1-af14-bbb644901c42",
      "8de1604b-3d69-4c3e-b163-0e5bb902dfae",
      "35a680c2-fca2-4a36-9b54-d0633594718b",
      "f1e88728-a656-42f8-bf38-aa3d647c7f59",
      "a912cd33-8d81-42c4-b225-eea0645e05a0",
      "X8620842",
      "17022029-881e-45fa-9cd1-1a46f4c1b514",
      "badd8b55-67f9-4e94-b59a-f2f0e335197e",
      "ffbd4476-6b92-4865-a02b-a8e3f40cde83",
      "bfe3ece3-ce62-4d5e-8bc3-56101bb14c5b",
      "8d691d5d-4d68-436b-b26f-2fcc382013dc",
      "4e68e67f-9467-4b7e-ba98-07c096f482e9",
      "23-KE-5000",
      "325701",
      "9efcff2a-6384-4b1a-8ede-55ef07aa7c10",
      "c46d625a-2efe-401b-831a-ed30e465c4f6",
      "cb89d7c7-9d88-46b4-96cc-b9105da74f79",
      "38f529aa-a71b-498c-9ba7-ef654bae6a33",
      "db7fd965-d505-4b97-ad3a-52ff02e2155a",
      "7b172b6c-f526-4a37-a2f9-f564e6cb35fb",
      "de99fa93-c59d-4aba-a422-77ff706f38be",
      "3ef454d6-c962-4c92-bfcb-5784efa8db9d",
      "39518635-7b15-4258-bfc8-e60dc572a557",
      "1fc5621a-0621-4391-9f23-189a14e96a94",
      "9bd6a0ac-0aef-415d-9726-1f50e1af8831",
      "a2f2fa55-8e27-4afe-98e5-dfc48d163e9c",
      "b863a466-e2c7-4308-b93b-b32e4362e35e",
      "532599b4-1fb0-43ae-904c-8de2d8190e9e",
      "a874e6a6-e1c8-42ab-89e4-302bdad2f9d4",
      "ac1d42a2-c6c9-4d4c-bca1-205b42874fcc",
      "599e106a-7c8a-4646-9c93-15b726c3016f",
      "bd966f0e-a8f9-4834-ac20-7aaa45befb60",
      "a69ece9b-0cea-445e-8bf5-fd91a8a9ecf2",
      "3b432b56-8920-499f-9986-7290ec89fb02",
      "30149dce-aeda-4863-9c03-a1e850b4002e",
      "3fb8d2cf-cddf-4671-9dd7-ef4b1309265e",
      "5ebed165-e771-474d-85b1-8c2a118bb94c",
      "0f0ac443-a864-4b09-b848-e74ee162b837",
      "bfb320a3-f9af-41ed-8652-d0131e1fb55a",
      "7e50b302-4e05-4fe1-8b33-ad8768bddc27",
      "2def2bae-1aae-4e90-8f23-7fa64bf15e8c",
      "8e54ba5b-fa7d-40ea-802f-df7a60057279",
      "8fdc804a-172f-4395-8215-b82a2009a24f",
      "795a5bac-bb95-4f59-8f91-f89639c8228a",
      "173bf2c2-8ac1-42fd-985a-273b9fcf7e19",
      "120036",
      "d778ba0c-7129-4d0a-b3cc-895adf75cf21",
      "23-KE-3000",
      "079a8570-13c6-4737-8cd9-12fccc542ddb",
      "b1b3a923-df2b-4c52-bad0-203d476bb2e3",
      "158316",
      "8c5add73-adc1-4f29-9281-accc3f175e3c",
      "9e04b34e-4f04-48b0-9f2e-46065bbfca65",
      "138725",
      "b819a8f8-572c-4819-9be4-0424101b1a0f",
      "193373",
      "b7d64210-a9a3-49d1-a98f-5059954a69d7",
      "c0c7654d-a895-4618-8a57-044725dbb3a1",
      "9f0d9fef-259c-4c0c-b4a9-9579d46dd553",
      "a79ecccf-de06-46c1-a66c-aa3af43f0824",
      "bd5d8af9-03bd-41bc-8904-f33f410fa112",
      "2f37dd4b-87c5-4fd4-bb3c-f62d10dcb16e",
      "a1b3aaca-ec08-48ac-81a9-beb0c5879e8a",
      "26030f95-e931-4657-8c13-ca8c150060dd",
      "8a714014-dc8f-45a2-9024-8e888baf81ce",
      "f5b37aa9-037b-452b-9351-df896701cbd6",
      "549c23d0-0a62-4cd8-8a89-046c79ef8baf",
      "1b3a72ee-6c6e-4d6b-9854-0eb0bc97e81e",
      "ede4bed1-7285-433e-b8f0-964136b718d9",
      "9f6594b7-fe29-4666-ab5c-b1d33f815d25",
      "X8620845",
      "7e69965d-db8d-42f2-90ee-e81d9af54941",
      "300844",
      "0dec2a40-2355-4a68-a6cb-26e055bb2793",
      "8ea0b293-62e8-4527-92d8-51e2a3c4d8a6",
      "df8d4d1a-c790-491d-ad2c-82b07a61ed2d",
      "1b31b0d2-17fc-4848-8197-8502b990fd01",
      "0f759944-b41d-41de-9e1d-1cbb01893237",
      "355179ed-f205-4aa7-a6de-4d100c87956c",
      "66d1f336-1091-40fa-b143-42f64afa4499",
      "b71a8d28-4325-4fdb-a9e9-24a3d3f4090b",
      "80062eb1-a8a5-4975-9785-fba51b66e9d7",
      "61312b4e-3e14-43e7-8230-30470cd16aea",
      "ef9c12a9-1bf6-45e1-8fe3-7aeefa3ed708",
      "392a1a06-2086-40a7-8452-1fc495a73801",
      "e88e11b2-b2eb-4370-87f0-c8e0d1207a10",
      "a93250a4-f0a7-4264-92e2-f6bd107f12f0",
      "804bc155-b529-46f5-9736-5d0c453bfb8f",
      "e3cbd82a-2b40-4e14-9359-b0648f6974b4",
      "91460340-2aa1-40df-8106-671678880d0b",
      "5a83d4bc-c6c1-406b-8c6c-a693b2e73cfd",
      "e80c4583-c70e-445b-82dc-055b1d30bd1f",
      "77c0b153-9a6e-4f23-aceb-ee5c2e7baeed",
      "c4c568f3-60a8-495c-b3a5-bc6f39b5840a",
      "77c3455b-6a0c-47e8-a245-3b0a1fd25e6e",
      "514f9d89-5dd8-468d-8670-de7044b053a3",
      "c3477759-a2c4-420f-ab9f-0a52f424fe8f",
      "1db9b3a6-4517-4c32-b0fe-021362c818ff",
      "7553b4db-88a6-48bc-886c-a18328b0b329",
      "c4897f47-1020-440b-b986-1bc26dceab3d",
      "5e12bb01-f9a1-4fde-a487-9cc0599ccf8f",
      "158318",
      "87e30846-4591-41de-a5d5-880c783ca81e",
      "a24fb2c0-f8b7-4129-a9e3-b17a0e9c6360",
      "839785d1-6ef8-4568-a838-4adb40f628bb",
      "09fc6b92-3ed6-4543-bff2-25be883dca93",
      "28ee6951-fff7-40d2-b383-b7416fe3b2b6",
      "0faeab18-b6ed-47d2-a720-1d962189f550",
      "335528",
      "38622159-4a97-4c00-928b-9decbfd48628",
      "4d80c294-2a98-45ee-b12a-10a6536085a7",
      "b5a2fa30-1c7c-4ea9-a055-378778fc3f71",
      "fecc0a8d-473d-433d-afa3-2f7f5fa3c69e",
      "e6c1e2d7-446a-4f53-875b-0200f6219fb2",
      "160375",
      "fd81ef92-dc84-494c-8339-e04784a42d5d",
      "283f293c-fc3a-4e29-af00-fd04fc6c3611",
      "28872162-de70-4d2d-9dd3-c487ab799b85",
      "7da76383-3c14-4c0c-9360-7ae92abbbddf",
      "0cc9039a-6946-4a0e-9411-f808bc2462a9",
      "9c38f63e-e12d-4ad8-960f-dd6e46b56833",
      "145614",
      "bd3c1f4e-725a-4d8b-97b7-1cbb84beed65",
      "a4409d04-d452-4f95-8c33-d4ba19fa4258",
      "158319",
      "fa57d426-f67e-4db8-b185-40a2ee031db9",
      "23ad46c8-8d9e-4cc8-bcc0-f766d14d7634",
      "e634b07e-3975-46e5-8b7a-2468a805f3c5",
      "81134733-a9dc-4ab5-8c70-7301c3526c9f",
      "30dae623-7801-4cf6-a4d7-aab54926b390",
      "67026c59-0071-454d-9a71-c457147fd926",
      "760a6f19-ec04-4c72-958c-a1cd778e6953",
      "cc7ece42-d698-457a-8438-9250c37c83a7",
      "3a49c3a1-e231-4fdc-b2cb-19a9e6a725a5",
      "7334f8b5-bfc6-4de4-94df-b10a6408d09b",
      "8b6a5749-cfd8-49a3-86ed-23f2429e75a5",
      "d1c83b35-85f9-434e-871d-c7c40185dd48",
      "cee97b8c-d3ff-4dc8-9917-8539de742fb9",
      "0d64f494-946f-450e-9fa3-a8ddd6e0620a",
      "1cd6ff4e-91f0-420c-84ab-52706c358e6e",
      "99790556-b306-48fc-b1f3-a8b39660c028",
      "cf09ac8f-ee65-4a71-b64e-ba6d98d4fb2c",
      "2d4c3d02-4fdb-4791-a928-5d73be528e5d",
      "d9edcabc-bd0b-494a-8f04-8c001b2fe938",
      "0ca370dd-2f7c-4eea-9177-6f055401a69d",
      "3b316bc0-f263-4fe8-8e9d-ebeabf11dd78",
      "2e71c953-8d49-4191-8599-e545ee2055f7",
      "a9bd3bbd-beea-4582-9810-b14be8d9f2d2",
      "8ea35858-bca7-4ef0-908f-4f189f2f9adf",
      "13459fcc-e58c-46ae-b46a-6f1138c65a0f",
      "fb7335c2-b9a2-4ee1-9241-e54c01d125c3",
      "5fc6efb3-df90-410b-a6cc-2be3fb307122",
      "86052415-fb69-496d-9ea3-d8957187b34c",
      "171333",
      "ece36ff5-99f3-46ec-8b72-8d6b717c46b1",
      "00a238a6-a9b2-44ea-9f1e-16190aacdb7c",
      "7a6bbd54-fd69-4586-8caf-fb4bdac409ce",
      "de691d5e-4e7a-448b-897c-857af29c2ed3",
      "dd9daad3-2201-4abb-b0fb-5ebb6731de62",
      "efddfaeb-2de8-4653-b8b6-94e034efa634",
      "2f972494-1b79-40cf-b110-951c883a1352",
      "cca7b7ce-f459-4b62-848b-1207eca56a26",
      "59eac8ad-6e49-4888-a0b2-d7bc0b60d89d",
      "8e32627b-ddd1-4dc7-b761-44242d02d9cf",
      "1925c48c-938a-403c-9d0d-a467fbcebfce",
      "5edae547-c849-4366-9d80-5378ecca3cfb",
      "4f437f70-a878-4976-bf3c-cd177b4cce0e",
      "9f6a8ab1-c3d1-491d-9801-00e986d2b2f4",
      "54760d8f-d4ca-4e2e-b9f2-470db02399b2",
      "51cee103-d971-4fb7-884a-03ffcc2dedeb",
      "21505141-5565-44df-807a-f08a2d41c2ae",
      "7b4f7424-79ea-4960-95d4-ac04e43fb442",
      "2e260eb3-df72-4274-9468-cf019537803b",
      "fecfa340-a11d-48b1-bb5f-573400f1b064",
      "6264d5c7-4581-465d-9b35-818f7afa23e6",
      "79e81878-398f-4dfe-8fb5-5f9d6973acc8",
      "80406a26-660a-4e64-bc5e-43f0b617c207",
      "f144a0c2-11d5-41fc-8b22-86a64c612d4f",
      "3c52decb-cc0d-4cb4-8877-4f918cff63fc",
      "ae35b540-7ec4-4fbf-868d-f22f1068a4c6",
      "900f998c-aef4-465a-827f-e3e9d5cbf552",
      "a2a21908-f371-4d3a-8da0-2e6c3ed2a507",
      "83b62a94-50ef-4636-af10-6e38a256bb49",
      "dbf910f3-fe94-492c-9bbd-5d5a28ba8531",
      "6c9b8d74-d3cb-45b2-ad44-cf0a8b4f1f38",
      "497d9b2a-70d1-4e56-9a7a-290f376e1fbb",
      "1209c0f5-b34c-4ed7-acfb-39642cf03af6",
      "7552d338-f481-4020-8933-a6e08f958ec5",
      "2abaede4-25c4-4740-92fd-fcb997274e0b",
      "7c2816b4-0668-4363-938f-53a901248653",
      "e09364fc-aa66-4e3f-b9d7-5265d31f168c",
      "eade553e-b9ea-4973-9e06-2f3848d141a9",
      "48adbae1-4a0c-4a33-9254-59be9f4203e3",
      "773d6366-d4ef-4dfb-b31b-d3957d70a0ad",
      "f28cc0bc-08f5-491d-a4fe-25f049904cfd",
      "d4669297-df9c-4ab3-bffa-8cb57952485d",
      "091029ee-2507-4bbd-a447-22335891ca3e",
      "ed19f0ba-28e7-4bb8-86b3-2f18fbf79075",
      "1fcfb257-508a-433c-9b58-9b77cc81dd10",
      "ad2c96c5-3a53-4ce5-b5ef-06b57d79ee11",
      "2337ebe3-3088-4004-b45d-a9e2580e290d",
      "7e06b9ee-11b5-499e-8d2f-84b81d7cf501",
      "f53f8a74-63c2-48df-8291-a7280904b399",
      "e592825f-52d7-4a68-b79f-ac84c627b5d4",
      "20632c6b-f70e-4b6b-b455-e7c126312b64",
      "c1e1dde8-d335-484c-b01a-fcf6dd7e3881",
      "9bba8d3f-382f-4c29-abef-67d183b6b283",
      "b157302c-7218-4a8d-8770-6a2f1d29b104",
      "7ed5377c-1f13-4f88-bff3-6a5457c9cdf4",
      "a1641070-5a0f-4e81-95d0-deec1ab8ff77",
      "b0ed1294-d46e-48a6-838a-dfcf92626e25",
      "46045d3e-0039-4ddf-aff7-0e1f49cb4356",
      "84f3c9d3-57c7-4b9a-bb4a-3d4ed8fe584f",
      "71796ee3-4341-43a6-94a0-d6e9741c751b",
      "73264514-18a6-4eed-afdb-85a6432fac2a",
      "e52a89cf-20d0-4720-9231-7403807b859a",
      "c1a250cc-6060-440d-bb79-c2174ed34ad5",
      "3b72d8fb-1c07-47d8-99ac-c8fd1eaf7b64",
      "5248825b-acbc-403e-bf2f-e40264fd3545",
      "ec61b73f-9bc0-49b1-aace-e97ad86d5d10",
      "214eb0a4-8fae-4911-8888-3728b1b4dd95",
      "86c6a5a0-a748-4d44-ba8e-336a6e7e3c0e",
      "e7516a61-d991-487c-80f6-b551ecc34311",
      "c603435b-f5d5-4cbe-944e-b2938f62c2aa",
      "b9fd4495-6eda-4f72-93e2-d1838620ef83",
      "7d88c8b1-81ea-41ab-9e25-27774421081e",
      "e1b057a2-84d9-4fef-a591-a2cc3841c305",
      "562c8277-b47a-47b5-b2c5-8bae07d3b1a5",
      "c94ec582-56b4-4466-b5ba-4db4e2289c31",
      "e9d1bd6f-c306-4f34-ab82-7f70e3ffb13d",
      "83a165f2-a26d-4645-9410-5c1fbc91018f",
      "e31860ed-66b7-410a-88d0-c5d597ab1bca",
      "4f529dd6-e6af-4635-a80c-ac1d9c4d6a13",
      "490fb785-5a90-4e5a-ae00-53530e4e3f2f",
      "5b8aa1b4-e034-42d5-9be0-8b66a88a1bf0",
      "b1c21268-fb12-4482-9137-220af412eaf4",
      "481e6bae-c311-4ce6-af9e-2384e9167b59",
      "761fe1fd-961d-4c00-9b7c-9eb996d75e56",
      "a115dafe-5457-47ca-bf20-12282cd1292d",
      "6b940fb0-96c0-485c-815f-a216b3050e24",
      "752ddbcb-e166-4c0f-a602-8555dd9a25b7",
      "e3e489bf-08e7-48b4-9f30-dc301d533aeb",
      "9173eefe-a187-4082-bdd6-6df4228a5039",
      "aeec4178-beb3-498c-a4a8-4edc3ab607bc",
      "f06849bf-8852-400b-8bd8-c9c6bb7e4e62",
      "d89796d6-374b-4252-a79d-72036b1e6638",
      "3cd1835f-2e3a-4b45-a62b-594b27971d0b",
      "208eea49-09ba-4043-8bd1-0075a691b825",
      "6780cb32-6aac-4974-b29c-41dcf967e890",
      "4b66a144-30e9-4ab1-8af6-a0548be59184",
      "515b301a-0743-4df4-b766-fce2bd8f6142",
      "5acf662a-f14c-4215-84b1-ad96b7a2c9b7",
      "570923ff-8b9c-4f0f-8458-31fb24a3ce61",
      "364f51e2-de9a-49e5-be9e-82c20d15b0bd",
      "c5ac3cfa-803d-4e77-81a8-9c4a55b6a171",
      "205b548c-add3-43e2-ad92-9c23f8f432c2",
      "79c1143c-e916-403a-ad53-ea012738564e",
      "1e82a723-998f-47df-907e-c3d058302095",
      "18dd896d-97aa-4b74-8b95-7497c6ab1bf6",
      "acc494a5-80f9-47d8-973e-b560d3daaba6",
      "cd91a2f2-7fb6-474c-ba71-fd9c7af7b28f",
      "2c0c2f96-2261-43b2-82aa-9c000954e023",
      "8d1e3c04-e20e-4a80-856f-d42d24df5d6d",
      "10183",
      "3539b5a6-d3e3-4e02-abff-82ff1f58ffa7",
      "cfb8dfec-f1d9-4fb9-8fc8-9df3c96bc832",
      "728e42b6-4f96-4c1d-9af9-ea22264c985b",
      "95c6b1df-08a3-4651-933f-65a270972ffa",
      "3efcefcd-f74d-411c-bf2a-99d686e29d92",
      "cb2e8a65-d379-46f6-8740-b94740892091",
      "06001282-a859-4ee0-9506-1dc83f0691c7",
      "9968396e-5ce0-4c1f-b57a-9344732de67f",
      "5b284353-070d-4006-a5d5-be4201674282",
      "1af88c8e-298b-4920-be54-9345661c9164",
      "83bf4c81-3a9d-49fd-8b9c-4d6e7feee53e",
      "e05f1751-3a37-4d05-bb14-438e8561b360",
      "f5f2346a-1c15-480e-a8eb-a0d05ad4ecce",
      "00c38094-bc30-461b-ab20-c23d9374dacc",
      "b3f547dc-502c-4cc9-bc48-1e117fe505dc",
      "a4f0ae58-97ab-4cef-86a8-84bc19051730",
      "d48f1bbf-7769-4b9f-82e5-49138790cc2a",
      "ad144ea1-32a0-4333-84bd-370ed1302d42",
      "fea43304-7546-48c4-9744-1b771110cee3",
      "d4b83790-0bc5-43cd-8319-a672084ddaf4",
      "46c39a53-9925-43e1-b50d-e56645016735",
      "a1629695-d82e-4e00-8bc4-899b00a3daab",
      "f29df3fc-eb98-47e9-9281-bafec8c57765",
      "deaf2983-891c-4ecf-9d32-b7b5e50e0585",
      "7c418924-4da4-4cb9-888a-7d0a739c3810",
      "59a3d6a4-66fd-4f1a-a4db-3ccad02a66a8",
      "99744fa6-8515-4147-9949-ca0b339931ce",
      "cc3ba7e8-e2dc-4284-8d53-a96c1aca4355",
      "b7baa7a9-5b6e-4a4e-b035-203984a0ae18",
      "b93d3bc8-33fc-4213-bf4b-900b33c1c3f0",
      "783dcd55-d32c-4672-a32e-de78fa998619",
      "7d48f4ca-312e-443f-8653-b9ffe1a8d577",
      "2fd2ab1d-6c42-4fc7-83d3-5936423125bc",
      "73ff53ea-aa2e-4028-9049-e55ffdf42d06",
      "4b148885-2e8b-413d-ba2f-a5d798126122",
      "09e118f5-0ad1-4d93-bfda-e54c158033fc",
      "42d615da-66fb-47dc-8d27-426cfbb440b5",
      "89317b12-a399-4a6f-8dbc-899cd883e066",
      "88a980c8-300f-4039-a785-f951a8a6356f",
      "a2380039-3ff4-4720-9840-a4cf16d68657",
      "d350e916-33c2-48e1-8d4b-f7ad60d65e1e",
      "f5ee2d0d-88a9-4edf-b465-b100d95f16c8",
      "22e708db-9f12-4396-a123-0d2eb7de6e6c",
      "b06e8dbc-a733-43a2-83dc-3455bd1b56c3",
      "4ae00b9b-d855-45d3-8a81-342602699100",
      "792e803b-17d9-4fd1-a994-dcec883e363c",
      "8c179b7f-f0de-4add-9384-b44b05e52139",
      "e67ee210-5fd8-47a5-8b7e-28468d9c5dda",
      "30c3d0d0-5717-4af8-bf14-6f055ed95ae9",
      "5f60c499-2ec6-4ae9-8d84-d5635521f504",
      "717578e9-1875-45eb-87d8-53ae30acfa99",
      "3220c125-745e-42aa-9b2b-2d9205fedc61",
      "bddf0754-4496-4b22-9bee-64e73b455f5a",
      "a1269bd3-f957-441e-bf86-acd908dc70d3",
      "2db915f2-a809-4f50-8695-ed01a3698fdd",
      "3df63c98-00cb-4a64-a0ae-43bd5cfa7872",
      "35407a2e-bfe2-4c96-8525-6e78d5bc07b2",
      "aae2229b-99c8-46a3-bc55-a1d32554e0d3",
      "29fc4490-4908-494f-8f32-44b979208415",
      "6f0290ff-f497-4e87-a9f1-0a83055ec7c3",
      "395332a6-11cd-4e93-b1cc-c753c84e3cc7",
      "e44d661f-d240-4fa6-82d6-aebc59206ff9",
      "980a3cab-ad7b-49e6-88ce-3292c38d475f",
      "50ff43e7-5d02-42dd-8076-9831d6dbcb89",
      "aa243c64-f650-4b10-96bc-4b205b65ae10",
      "e9169a96-c052-47ef-987b-0983a254e6ea",
      "7000b4e6-a4a5-469b-aa3b-04d152e4f4f9",
      "ccbfeed4-b8e3-4fc8-adb1-5985a8a03fa1",
      "7f70e9d9-075b-4d11-b8ca-c1c009e490f2",
      "c7dfe869-7d14-4ca6-b912-11d790feee31",
      "67e99166-6c9e-48a2-bf23-ec30077e6585",
      "faeeb562-884b-4ec0-8eaa-8f97224633b7",
      "0035dfd0-f486-4ef3-b787-cc9f3c7c91cd",
      "7571c99d-c4c5-4be4-a0c4-d2400d303e4d",
      "687a9f84-31c2-4c19-964b-d724257c6031",
      "b365b21f-87e7-4920-a295-fab551b42d08",
      "f90b5335-4ffd-4132-86bb-26241b2c6e39",
      "40f5f301-d448-4c82-a49e-f8de1e36d09d",
      "e5f8e3b7-471f-4223-b4d6-1c3202d20aa7",
      "9b7bd89f-3423-4588-96fa-a24a3edf2bc5",
      "d2c50657-8d26-468d-9769-377be4307c37",
      "09c2f289-fee3-4368-b765-de5785c4ed61",
      "aab3e9d7-2e8d-4118-9185-3dd62980d181",
      "af9c64e8-0016-460b-9877-934c11e55309",
      "3791b754-63c7-40aa-85ef-ceac3abc4862",
      "ad8003ea-2520-42fa-9312-2f6cfebf8085",
      "f055b367-e60e-4f1b-b61d-a258de94014a",
      "b0d89925-10e8-463e-94c6-52f3b79d61f8",
      "b88b1396-7de7-4ad8-8039-820e11dc22dc",
      "a23f3c03-f9de-4818-aaad-615c43a8a73c",
      "304c7510-b772-4663-9483-a6d27ccbca24",
      "60050152-b20c-411f-8b28-bd1e366a960d",
      "14752",
      "500ede66-a408-4db2-91d1-90224f832075",
      "ddddd445-844b-47aa-98cf-bb7c72af4bf5",
      "e81068dc-8034-444a-bbce-b9d5862a35d9",
      "f130454a-4211-4704-8040-263fb27e7f02",
      "7a243746-055b-4e12-851f-19de2ab83974",
      "d37c8b7e-4ddd-4e52-9c95-5cd26d914855",
      "e19ec8e6-d9ba-4a91-b296-e9a778981622",
      "44a1396e-19e5-4d08-b29c-01127517b1f7",
      "833f68e3-f57f-4184-babc-1f9bfaead65f",
      "cea74e94-48d4-4a9f-878e-6fb33cb58e02",
      "168cb2bf-e90c-4acf-8b12-825fca011df8",
      "e95dbdeb-a030-4a56-b82c-319102dd1a9e",
      "3cd5ac64-2f16-4506-83bb-053839dbf456",
      "c2424352-657f-4ec5-9596-18e6e0a3bcc9",
      "364",
      "dea37f08-150c-43f3-affb-26d302642d8f",
      "37ed14cc-f065-4e52-9bb6-60ee960362c0",
      "9f6d834c-2b5e-4939-982a-6ff7e82a317e",
      "57c92efb-ca8d-41e7-8a8c-05e91152fdaf",
      "f606d7ce-d7ba-4a7d-aa36-fb04d6ac9e23",
      "ee14db63-fd59-4295-ab53-99b859a9be05",
      "0bec01d1-ed5b-4f68-8c3f-f029dc229cc2",
      "658d5af0-ede7-4910-ab84-379236a4ac27",
      "f9cbd22d-ea1c-4d83-aa95-4fe46ca135ba",
      "49bb0d49-0c12-490b-8bba-454f8317849c",
      "62410e83-79c3-4d63-925f-c115bf4039ee",
      "354e1f0a-73cc-4ab3-8460-bfc33f03d7d4",
      "b5aa78bb-3551-4d6c-9666-18a9c82caa90",
      "ff9b19d8-f25f-4783-a6bd-2de80bb72f47",
      "2886ba10-191f-4002-9fe8-092f81d9a20c",
      "911a0a80-3022-4024-b4af-acfa7eee527f",
      "75cbc200-865c-49e1-b80c-e223ea85f5c7",
      "c86e6836-4437-4fc8-aa94-a0b77c995b26",
      "35cec3c3-4f99-413b-b1a3-9671e520a683",
      "1ae682f1-c6bd-44eb-986f-c7eadd2d1fea",
      "c00a02b0-52e9-41b6-a013-95414d73a870",
      "d21944f3-9716-4ed0-adf9-fd775cefca33",
      "405ac6eb-ac80-4bc2-b249-c2df1ac07016",
      "ca314522-3175-4d54-b166-f6b52a246971",
      "da62709b-86b5-4fd2-8e05-86c60902dc98",
      "e533cd34-773b-4fe7-ad33-2bbe979922da",
      "55086cde-8094-4cf2-a1e0-3ea520075702",
      "3669f88c-9838-406f-aaad-2c7f0d648d7c",
      "7ac71cae-5099-444a-9c22-52f7263ff469",
      "b8ed9da6-fedd-4b9a-a245-c7e7fc9f603a",
      "6603736f-4ee1-4419-871c-f7caba931464",
      "1de05ea6-4428-4bc8-badc-719fef32ed9c",
      "4a99672e-6a44-4ad9-a661-a7f884b6de1c",
      "f62df92e-8c26-47da-bcbc-69b16d135af4",
      "78348c02-d8dd-45d8-89ff-77bb6fd30148",
      "228103f2-fa8f-4d69-8d6d-4ce51cbc745a",
      "14b3aa87-ea87-4b6d-96e9-9baf02011f8b",
      "8d800984-9662-48f9-a44a-f5b849f7475c",
      "7c21366f-cdb5-40b6-854d-2adf3ca7ea0c",
      "22042e4b-dcbf-401f-81b1-ed1472e4eb87",
      "4a20cea4-a46a-4703-8b0b-c7c64ab169ef",
      "3ed4a1c1-87eb-4fe7-be12-591641ffa95f",
      "a414651b-b251-4a3b-b3c7-1e926d452ba7",
      "571b0eed-e9b7-447d-ba00-fbebd87ad323",
      "6caef0e1-1c4f-40a2-afd8-8b6f7142e2eb",
      "ec5fdce2-d5db-45eb-a74c-76391ecebb3f",
      "edc0441a-7a65-4f97-aee4-1b820b8bfd86",
      "75639d67-ba8d-40e4-9954-062112e96d25",
      "11206603-baa9-4431-a2e6-e31f0d5d0766",
      "8116911c-c6d9-4786-bb5f-6c84eda8a31c",
      "1f375d41-ac4b-4680-811a-4fbe25651dad",
      "f513bfb0-cc36-41e2-8f55-846b5865a592",
      "bef9196e-76ae-407c-a876-87bed8e6f5ef",
      "1dd82f72-ccb6-4fa7-9f58-88d5cb405f84",
      "a05b5c84-8022-4725-9d9c-ee5b5abcb05b",
      "a381e62c-ddde-4e39-bdbc-372e8977fc76",
      "2a514fd3-1ab2-4f58-b3a7-5d744555944f",
      "3ae791b6-b8b0-478a-9903-7df4aae240fe",
      "174aa988-59bc-4558-9fa0-88e34a7495a3",
      "68fb4ddd-c77e-430d-bd6d-f98080b688c1",
      "81fbfcfe-66a1-4e92-9728-d110393df5fa",
      "bc3e2f00-9e21-498a-a761-c191c095912f",
      "fc070e31-4895-4ca6-a89b-20dbd07f4cc6",
      "0c4b69ec-9194-4cfa-b709-ef9eaa3bd919",
      "e2af6f65-440f-4b07-b062-86976a3a3e90",
      "2cac799b-3cbf-48ac-a8ff-1a6e10d4788d",
      "4cd4a74e-6f0f-4308-b258-1fb57b28a53f",
      "35356e7f-ef6b-4c42-a744-aa922203b361",
      "6624aab9-a988-4b63-8fb3-e69c646853e3",
      "a4908b55-c0a3-4c69-a129-420b0ec97c52",
      "3beda6a3-5385-4fa3-93d2-48a855b73a55",
      "309352",
      "7b5bdcfe-298d-4b33-b5fb-50281f325ce4",
      "1fe44f49-46f8-4c08-a8b7-0f25665bed41",
      "59550b36-06c1-4616-87f7-41b300a7dba7",
      "533109dd-8cf4-446c-ba28-14aed6ef8c83",
      "2b2d4482-cbf7-4965-8525-db2342a485b9",
      "75020c11-b6b0-49df-bb43-3b71fbc82bf8",
      "9bf61931-d7d1-41d1-8343-12109925f9d4",
      "9b95e959-f70b-46d5-b8a2-2408e58f7839",
      "e9bfb740-a2a0-4cf0-a8f7-7f464d97d1d3",
      "726ba70a-ad10-475c-81b4-c71dd9c93d77",
      "e7f0f140-07c2-4476-a743-41ea4d9bf024",
      "993c2294-4590-4d71-ac30-178646c5eecb",
      "9540b72e-b0e7-416b-a20c-67baa2f8766d",
      "07f2af6c-872a-49d5-bfee-9dfe8745ee35",
      "1f78732a-6647-4fd7-8d95-ca127d62e326",
      "e0f9f972-79dd-4019-9740-730bc76c374b",
      "a4426cd3-125c-4f2e-99b1-a7fd24b47781",
      "329692",
      "7e443984-6af3-4958-a619-6b8e36b33206",
      "689f9f91-1663-4e67-97ee-26cac70cb53f",
      "6fe2deee-b67e-46de-a620-7924488b1dae",
      "ca968356-73d2-42db-9a0b-a7fd4048255d",
      "60c3f6ab-b8b5-4919-bc9c-1c9423e5d43f",
      "c8ccd6f2-0883-4e3d-a25b-3f449034c548",
      "7a59af8b-a9cb-4180-9790-ff0ae322f6ff",
      "9611e5dc-b3a4-49eb-a8a7-17a45bac94d9",
      "e89f34da-e04f-48d6-a6ae-ff950935a892",
      "4962f84c-bdc3-4172-af32-f75e8f57b48f",
      "42ec0e15-33ee-435f-8b3a-959eaa4f126c",
      "c5654773-e958-4e3d-b592-39448a8ce034",
      "4b824d11-0c39-4561-afd3-0111d2769824",
      "6ea6413e-c060-42c1-9cfe-1704eb7ff634",
      "d0ba8234-1196-4480-a2fe-ccb8a24c611e",
      "0a7806df-7256-49fc-b1d3-c96f341ee0b0",
      "1a0c44ed-baca-493e-94da-0c70064e587c",
      "560ce32d-6efb-4d22-8d21-54a3b59f2e59",
      "9ab0f7b8-ae8e-4d52-9a3b-33ad4745632b",
      "15e170be-e9fa-4246-9183-69728a3ccfc5",
      "822c3523-1afc-4b39-8a76-39987c718501",
      "8d16e853-331c-4251-80c3-29ca3a0ea151",
      "c9760034-eff5-4b0e-919a-2cdf3e4594f2",
      "859536bd-b6e1-413d-8b3a-d3625df2f3e4",
      "22360d09-00ea-40e7-947a-ff66ed0e09f2",
      "9ace6cd1-fdcd-4cf3-b6da-f4780e2ce512",
      "8f0c9a52-fd6e-452d-97e8-31ded8a5b1af",
      "e37cd222-8d38-4f86-835f-c98cd5f7b714",
      "1eb99047-b03c-46ce-ac0e-7b05d6431068",
      "8cfbb5ac-1aa7-4520-ba14-69abf349fca2",
      "0f2419b6-039a-402d-86d1-67d74ec95b14",
      "b199c1f8-434f-4638-b0a7-3d65270fc361",
      "85131fdb-a2f6-4502-b91d-e90bd60ead41",
      "352e287b-1d39-471f-a2e3-d3f8c4e6ea4f",
      "b420ecdc-7b3a-42cd-adde-5daced5f3967",
      "0d300ff9-adf9-4e1d-ba09-1eafd1ee23d4",
      "1ab12c03-e479-4abf-b14a-c8e97b0ca659",
      "6f344fce-b1f3-4d4f-8671-dba4edcfd852",
      "ef798140-efbc-49f1-9066-7de0feb2e96c",
      "f07cfe75-d36a-4347-a690-89771793cfbf",
      "5ff0ebda-26a9-446d-aa3c-36a32b9a5f13",
      "070d6ed3-6616-4cfb-a998-05b5a06e183e",
      "3096e2b5-81a4-4845-8552-ce34e15c2a3e",
      "591d99f1-3505-4909-9c6a-903a5cdd721f",
      "7d32111c-8327-49a5-89fe-d929d2407fe0",
      "89d775c2-afa3-42eb-ace4-2d2bde60c8e6",
      "b4a45bba-cbd5-44e2-b2d8-25443db1f176",
      "d83962e2-5808-453d-870b-dff5dbabc4fc",
      "503af912-0025-4052-ac39-1a9fe9d9ff28",
      "82908a8c-1148-4401-8626-2052e1e97f5b",
      "730a5283-f91e-43e8-a1a2-a9a9a7777a91",
      "1fd61149-3cea-486c-ab51-9212ad91646f",
      "8436a2ec-4947-4e13-8f80-fe58cb353686",
      "4f1b91cb-9b2a-4215-bacc-ee19bf9a7027",
      "3d204321-e017-450d-9bd4-dcc354213b36",
      "548bfae2-588f-4b20-8152-8804617b271c",
      "fe924ef9-723b-4955-9041-97df6b471215",
      "f4bc3017-deed-4242-88ea-cc161c991aca",
      "e32f02e5-b3fe-404f-a77a-4a46ae221c78",
      "59f28bdc-54f7-4b0f-8a0a-8f3aa41d6658",
      "311050",
      "3b38eb5b-ddd5-4121-a993-3fe02636df60",
      "a7098f94-88b7-4375-b383-604ec1b53fd9",
      "f8ee0a85-d7e2-46b4-a335-e80edc887f68",
      "c587285d-34f8-4030-a1db-6534f226518f",
      "6f776c22-0003-48fe-8277-f0c65e376ed9",
      "be5289c0-a324-456d-ad86-45965f5de832",
      "314442e6-e556-4f8b-8276-ccbe3f056e7f",
      "da73edad-d0c2-4178-b55d-286375945302",
      "ff603979-7aab-4f2f-9314-45499df32c09",
      "0fc6c008-82b4-4aae-a96d-5d7e1ff5f0f6",
      "5b808ba9-c232-45cf-88aa-af9d78e79980",
      "54069d99-28a5-4ae2-b415-697f905ccf59",
      "bfbf7dea-bc8b-4c92-b723-210493f9e896",
      "5e0cda84-7a47-4e1e-9438-0018b71b7bd0",
      "f53a1e66-5eac-4c1b-beb8-3ee62d5acbd6",
      "1153af72-0272-4f94-a87e-a4f0f9119239",
      "92838825-f57f-402e-84d7-0cdb4eb06e44",
      "d725fd91-ebde-4047-845a-4169ff1dc02e",
      "5f1be5ed-c768-490a-b592-a9a12e913751",
      "30464f7b-38ea-4fed-8141-33d81a79fb77",
      "cd1b2f06-4636-452b-babd-90aad0870bd1",
      "21028809-9e50-4261-a959-835797d1665e",
      "3d06cefd-232e-41fd-91c8-b564e484a095",
      "e22e1676-9f3a-43c7-bf5e-466c936bae90",
      "311040",
      "d05ecbb7-9cdd-460c-a732-f68ff8474158",
      "dd64c143-3c08-4bc4-96d2-e9210f5c43ea",
      "e5b4227e-cbc1-41bc-ba60-a54fd449c405",
      "e867af94-b353-4b8b-adf0-ca7b91cf728b",
      "ac27e597-b213-41ed-8a23-4b3218709bb0",
      "0b264eee-19a7-4c5c-846b-2705f7d0bf1a",
      "d6c8883d-8f85-495e-bf4c-0b8d0d2c61d0",
      "a520ab29-fb87-4880-94da-cc4fbd89c46f",
      "46642e2d-f905-40b7-aa84-9be99b7fb34e",
      "339156",
      "2555ad54-87f5-4921-8eda-e8f7252cb662",
      "4b07d7e4-9946-4570-80e7-1a0bd2d29ef0",
      "fb736e3a-29ab-490e-8288-af54907836e2",
      "a8274dbf-6778-4440-8d91-2a73dcfad4db",
      "cd202a81-ecb0-4d5f-ac57-032a2c89e03e",
      "83f43b75-e523-4732-93dd-479ade036762",
      "c9ae7570-5fda-4d3a-a788-82bc98e8daae",
      "e184cf37-bf07-44e2-922d-d72a838c30c2",
      "76e58873-cf1a-4880-99f0-0c8e84b02cc8",
      "92f2efa6-eb25-416e-a42f-598ff6b21955",
      "0e522b1b-af96-4330-b126-095ed41ff20f",
      "9a5c78c8-0fee-4f95-b854-41e4d11bc74a",
      "eab13bd2-0cb5-4306-a8eb-88b1ffbdf1e0",
      "9f4c7604-6632-4e4d-a75c-edd90a3138d9",
      "f6be1157-25df-42a2-90b7-ef770c5faa24",
      "72ed0808-ce65-420b-9adc-ddece1de16a9",
      "e3afa386-ad91-4f3a-9d7f-e73f2dfa91ce",
      "e8a840a1-f975-4beb-84fc-25b0a138bb41",
      "b6f1f186-e0b9-4d57-a66c-9c1097257386",
      "a8dab479-7f10-4ea2-abbe-62525dea7da2",
      "5e046af0-9fc1-4097-acea-b0b00d461bc0",
      "36aa655c-545c-40df-8a55-791a555596e8",
      "d7223f79-6c04-462f-b752-7affec5fd9e6",
      "ab2abffa-806d-4578-90c4-d75cba7111fc",
      "d845ddcc-cf5f-4b80-a367-389792681c0f",
      "e5fc8160-101d-4c93-a787-0dfcc9a1c41a",
      "7f8cd072-0f63-49af-a341-f6bc92d5cea5",
      "bc84ded3-0e44-4ade-ba5c-b82441caa0ed",
      "11d6000d-2749-409e-81fa-d1168f28c5b4",
      "a75a64b3-676d-404d-b0ed-e885e65cb084",
      "f8b0564c-b74e-423a-afd9-531e2ebb08d5",
      "4758f925-896c-4489-88d7-5f299141fab8",
      "6764e126-03e4-4137-ad1b-bc643fd92418",
      "816b83e3-f02d-46ae-a884-034f6f571c51",
      "673c1e93-e182-4150-9be9-6e0f0e464608",
      "a1b83da8-f16b-4580-94a3-1f56e8907581",
      "66beaae1-6d54-4f82-9359-54a5965b6e42",
      "ad38185e-f583-42d9-8897-5b619d67c3c0",
      "ac67c00b-c879-4860-9572-dac55b1e6ad2",
      "5aa8bf27-1cef-45c0-986f-a0334671cfc8",
      "a51c9e43-a2d6-43e4-bf81-e76310d86693",
      "c99fb765-0cc2-4229-b75b-6772264c596f",
      "aa8758a6-d727-46a6-b26a-967cf6aa903c",
      "d23341a2-f4ae-44d9-8d59-fdfc571ababb",
      "6613c44b-5577-41a7-bbef-6d95d36994b3",
      "30f1338d-896a-4e06-ba7c-b6eec42775fe",
      "96c068d9-aa1b-4d58-834d-4f26c198c3c3",
      "91953275-ec01-401e-a8b7-85df869d5332",
      "1bd69e88-9aa8-41d0-abce-46aa5d76592c",
      "7c22769d-ae6b-400c-bd36-46535234fc5e",
      "6f08ded9-90dd-411a-9f39-306ef93e52fb",
      "2bd97fc8-297f-4e79-9687-c54616840a6a",
      "64f85f56-bc12-4061-901f-84524e142413",
      "410dcf9d-10cd-4384-9fc2-db52d7b3f85b",
      "21469724-cb74-47a2-b994-5c82fabb200d",
      "d8ad80c9-5bf9-4acb-9f97-bf3669fb51a5",
      "69aabbf2-f3b7-47b6-bb72-f9266be337db",
      "66e2a04c-f0aa-4069-8ab4-f9edca678e92",
      "d2aee69b-9f53-4e97-94f1-a29cc0782d90",
      "ebf8b1f8-e113-4299-996f-8e796090c076",
      "185071",
      "7deedfce-7b9f-4bf4-a31b-0337bb5308eb",
      "2d7a8e72-fe97-4c2f-a10f-89174c842a90",
      "b8354e16-b8cb-4718-a4b8-569a77c80ee4",
      "25cfd024-1a3c-4f0a-a167-731989ac5aad",
      "c3107d65-2206-43c4-9d30-7c136e777e1e",
      "89a3675c-3aa4-4c27-9fcd-376cc90e3381",
      "339ac16d-0d56-4f82-a5ca-2aa9762ab3c0",
      "e54dc36a-69a1-4644-b48d-aa00ca58d212",
      "67bedfd4-ac2a-46f6-8e50-579d8f1f081f",
      "89f715b3-28bf-40d9-b62e-626440d22c99",
      "6e1fc4cf-a601-479a-8b49-0bf500cf8aa2",
      "10195ffc-6b5e-4c95-a9d7-2a29a1f31a44",
      "21901892-fb03-43d1-b7a4-b4850cee1ac2",
      "b99da867-de44-49a7-bd63-5e4e06660f7a",
      "136d051f-52c7-4981-9127-411f65d8f20a",
      "b6003052-d464-4a2d-b31b-4ab03c4b869a",
      "953a62b3-0004-446f-bdba-2657b4de0475",
      "686859f5-45b2-459c-a2c5-42abd3de6314",
      "a62b1db7-848b-4c66-9913-dfef106f36b6",
      "b68c5c86-7f7f-4237-998e-314bbda2bf91",
      "beb72827-aac0-4507-98a4-45d70899a688",
      "a7ef11c9-5b2d-4b26-b341-c1d7c6c66da7",
      "5cf5de68-b4eb-46a3-9099-5f7dbb740b24",
      "66b11159-a843-4f9e-8b68-18a4c4a0783f",
      "7036cd9c-14cb-4fb4-9b45-3e5aa58cb20a",
      "20de4e49-45fa-4394-badb-0dc7bcdaf7c3",
      "65177686-311a-4bd2-b735-5ebc1014b058",
      "158320",
      "bca12edc-c0f5-4f3a-b415-799c73abee14",
      "2efd9106-d2a2-4a45-b84b-0f0a3a0e8f8c",
      "457a6069-328e-4f4a-8311-60b65766103a",
      "04f1e7da-90fe-4997-8479-e77a2050f4c0",
      "428e6ee9-ef2a-4066-937e-af343f65b885",
      "f109ab68-a58c-464f-b2f9-34b571527b75",
      "6eec7731-cd0a-42be-8656-301cb04eba1f",
      "d58b415d-2f68-42f1-9129-7dd2b9792b87",
      "8a3bec34-5a58-4bc4-b698-37df41292af7",
      "e4300570-e1f8-4a9e-b315-bc05d7558492",
      "e60f0a47-6eb4-4a87-9d1f-518a2d4765fe",
      "7a4d69f3-9ca7-4fc1-93e5-88f85169a680",
      "b1963468-5ae7-408d-85f3-82db5f490ff1",
      "5b97ddb1-a245-4bb7-b20e-f80a0049672a",
      "e6761f7d-c913-492d-a6d2-790b13801be6",
      "175ca9db-2c2c-4e13-b058-76771a092a8e",
      "28972ced-2d9e-46b5-a212-23263d524b59",
      "1788d221-7c3c-406c-94b4-82104005269f",
      "02bdee9c-579b-4780-8947-411c3304a354",
      "5a3cd167-8e6b-4bf2-b0c0-7241aa828994",
      "25717453-4f67-4a7d-9b17-f0d47559ccf8",
      "e4793e15-ddc6-4f73-9a27-c2704f74e5bd",
      "b84d3f51-d103-44f8-bb2a-5469a976fd76",
      "491c1cdc-ec0a-4e8d-99f7-578adfc55b7d",
      "041497b6-a496-4b3f-a621-95a04624d39c",
      "91669c04-d7ef-446e-8bef-faade75e93b0",
      "120041",
      "bb9d62fd-a6aa-45ea-9863-0dbee4b376a8",
      "e941ac53-4b34-4aae-b251-4a3dfea1a81d",
      "18f75bc8-1859-4974-b172-03afda37d662",
      "c65bb880-41e1-49a0-89cf-fe62dfdb0a30",
      "555bdc3d-b2af-4921-b745-aafdb1e595e4",
      "95b4611d-f398-4202-93d4-51b5e180a3e8",
      "c70f3d1e-3f73-42ca-b2d7-48e1fd9b7dbc",
      "188aaedf-4469-487a-91d2-ccfd209499f2",
      "3e899484-05b5-4e91-999d-e0b1b154cc28",
      "f6b1abfd-0e2c-448a-9564-9838f066987a",
      "a1ae7220-1c35-4a39-9901-70cfb3a78f79",
      "2b7116f5-fad8-4952-86eb-28b55c1740dd",
      "9ff28edd-cf01-4243-b079-c5cbd31781d5",
      "489796be-2119-40d5-bc08-12bbe7f7c1d2",
      "b7bdcdaa-4877-4602-b986-9241e9b352ae",
      "afa29b7c-4ead-4ad1-9406-8fc04ea127c1",
      "b871ec69-34c1-4f42-bcfa-3a99a7ed2437",
      "178771",
      "0d5d5f13-eb4e-4aae-83c9-86bb6716d348",
      "4d69d7bf-ed3b-45b0-9aae-7b5e7f426d7a",
      "e902a2c0-9773-4333-8ccf-21148bca8cba",
      "2bca6a6c-f545-4b68-b7c9-3d557452481f",
      "588c5dea-f1f6-4201-b5be-f690073f8120",
      "201431",
      "f49ba0f3-a667-4f80-8ab7-54c9f30bd0c9",
      "56165886-7131-468f-8865-26a27b5991be",
      "b075bcb3-63fb-4d91-bef0-9533a4c47e4e",
      "138647c9-d220-4ef8-ad70-b905d38bc614",
      "502d49a7-10c5-4e32-adb2-26751d7eaf58",
      "2d2ef485-9465-41b0-a965-5e21003ab7ad",
      "323476",
      "d05dd4b3-fa19-4de5-af1c-2195209f250d"
    ],
    "name": "Copy of Bike Bags",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": null,
      "localSeoSettings": {
      }
    },
    "translations": [
      {
        "label": "Sacoches de v\u00e9lo",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "MODEL",
      "localDescription": {
        "fr": {
          "description": "<p>Si le peignoir est souvent associ\u00e9 \u00e0 la vie quotidienne - \u00e0 la sortie de bain des enfants comme aux moments de d\u00e9tente m\u00e9rit\u00e9s \u00e0 l\u2019issue d\u2019une journ\u00e9e \u00e9prouvante - il peut \u00e9galement \u00eatre utile dans le cadre d\u2019une activit\u00e9 sportive. Apr\u00e8s une session de sport nautique, notamment, il est appr\u00e9ciable de se glisser dans la douceur d\u2019un peignoir afin de s\u00e9cher tranquillement et de se remettre de l\u2019effort fourni. Afin d\u2019allier l\u2019utile \u00e0 l\u2019agr\u00e9able, Decathlon vous propose divers mod\u00e8les de peignoirs de sport enfant d\u00e9clin\u00e9s dans des coloris et motifs amusants et d\u00e9cal\u00e9s.</p>",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "GENDER",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "gender"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SIZE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "size"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "COLOR",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "color"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "e6e10cb2-ed2f-40e6-a081-d1a8ce6850ad",
    "htcArticleId": null,
    "id": "792637bd-942b-46df-9e0a-77671b010102",
    "itemIds": [
      "2f7edfee-4a9a-49c5-95e3-ef4503526327",
      "335588",
      "335665",
      "956aea12-f311-4679-8aaa-5055e60ebbf5",
      "335645",
      "337757",
      "309928",
      "180392",
      "da1387c7-2a78-4fe5-be90-120c1fa9c319",
      "341972",
      "309929",
      "718f014d-172e-481e-ba79-e0d6f07a7ae7",
      "312635",
      "180393",
      "cc8b492c-b22d-4b50-9816-772252703e82",
      "c81adc79-4505-404c-8c53-d2ad4a796988",
      "312626",
      "bd1e259a-8a61-4415-8ba9-ee8cee8bc349",
      "333705",
      "312629",
      "a8bc339c-83e7-44bc-8124-2a00c5bcc164",
      "144517",
      "cee058b3-34c6-416a-96b5-58de41cf3ad7",
      "183315",
      "a9794dde-eeab-48ef-9200-9f0a92d475d5",
      "e5ddd5e6-8e10-447d-a03d-9bee3fd5c650",
      "b26e15a9-8802-4858-9ccc-c513373f977f",
      "ee83ba87-d5b2-4228-add4-fb97dece53f1",
      "21ee46fa-39ac-41b8-9987-e5b6a98e6259",
      "33705fb0-96b7-4027-b1d8-66318dc1bed6",
      "e63baafe-6e47-4427-8802-aa6ecf73df3f",
      "9494",
      "ff41a269-e149-497f-81dc-b3c8d67a85da",
      "f092193d-709d-488f-b761-0113228a43d7",
      "d16e05bd-28a0-4b9f-8194-da879026179a",
      "329675",
      "338068",
      "3372",
      "309953",
      "156591",
      "156592",
      "0e22797c-032a-4264-b19e-b9c26fb4c52b",
      "145461",
      "f3a74f8a-184f-4b56-90be-6918ed624f7c",
      "4b2b350a-0ed0-4cc5-a38e-f63a6dd7228d",
      "8dbab852-dfef-49b7-8390-ab5fc9fa5481",
      "337995",
      "9d881cc6-e654-413a-8974-53074cf569d0",
      "335664",
      "331099"
    ],
    "name": "Peignoirs et ponchos",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "792637bd-942b-46df-9e0a-77671b010102",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "Peignoirs",
          "follow": true,
          "h1": "Peignoirs de sport enfant",
          "index": true,
          "metaDescription": "",
          "metaTitle": "Peignoirs De Sport Enfant | Decathlon"
        }
      }
    },
    "translations": [
      {
        "label": "Peignoirs et ponchos",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "MODEL",
      "localDescription": {
        "fr": {
          "description": "<p>Dans l\u2019univers de la course \u00e0 pied, le chronom\u00e8tre sert \u00e0 collecter les donn\u00e9es sur le temps que vous mettez sur plusieurs tours. Un chronom\u00e8tre est fiable et vous assure une certaine pr\u00e9cision.</p><h2>\u00c0 quoi sert un chronom\u00e8tre ?</h2><p>Cet \u00e9quipement affiche le temps de votre dernier tour et du tour en cours en temps r\u00e9el. De cette mani\u00e8re, vous saurez si vous \u00eates sur la bonne voie afin d\u2019am\u00e9liorer vos performances. Si votre temps s\u2019av\u00e8re trop lent, vous pourrez alors augmenter votre cadence et atteindre vos objectifs au prochain tour.</p><h2>Comment choisir son chronom\u00e8tre pour le sport ?</h2><p>Pour choisir le chronom\u00e8tre qui vous accompagnera dans votre pratique de l\u2019athl\u00e9tisme, vous devez vous attarder sur 2 crit\u00e8res : le nombre de temps interm\u00e9diaires ainsi que les options. Aussi appel\u00e9s les splits, les temps interm\u00e9diaires vous donnent un temps \u00e0 un moment pr\u00e9cis de votre activit\u00e9 sportive. G\u00e9n\u00e9ralement, les chronom\u00e8tres peuvent aller de 1 \u00e0 50 temps interm\u00e9diaires. Toutefois, il arrive que vous en trouviez avec des temps interm\u00e9diaires sup\u00e9rieurs. En ce qui concerne les options, elles peuvent \u00eatre plut\u00f4t vari\u00e9es en fonction du type de chronom\u00e8tres que vous choisirez.</p><h2>Notre s\u00e9lection de chronom\u00e8tres de sport</h2><p>Chez Decathlon, vous pouvez retrouver une s\u00e9lection de chronom\u00e8tres \u00e0 petits prix pour d\u00e9buter sereinement la pratique de l\u2019athl\u00e9tisme. De 10\u20ac \u00e0 35\u20ac, nos chronom\u00e8tres Kalenji vous permettront de mesurer vos performances sportives et de programmer des entra\u00eenements. Si vous avez besoin d\u2019un chronom\u00e8tre classique, nous vous proposons le chronom\u00e8tre Onstart 110 qui sera plus adapt\u00e9 aux d\u00e9butants. En revanche, pour une pratique plus r\u00e9guli\u00e8re et afin d\u2019am\u00e9liorer au mieux vos performances, nous vous recommandons d\u2019opter pour les chronom\u00e8tres Sport Onstart 310 ou Onstart 710. Ces derniers vous offriront des options suppl\u00e9mentaires et entre 50 et 300 temps interm\u00e9diaires. Ils sont \u00e9galement \u00e9quip\u00e9s de comptes \u00e0 rebours, d\u2019un rythmeur de foul\u00e9e ou encore de fonctions stroke et speed. Notre chronom\u00e8tre Kick & Run a une technologie de pointe puisqu\u2019il vous permet de g\u00e9rer votre temps directement \u00e0 l\u2019aide de votre pied.</p>",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "51b7371c-58cc-4728-a1ab-786e1c5cc5f7",
    "htcArticleId": "b9844c21-9b31-4318-9275-0273efe0c6ae",
    "id": "795285ac-4995-49f4-baea-d9b7eb17a592",
    "itemIds": [
      "104523",
      "6f422bfc-0486-4217-a8a1-5e2f25fe1b0e",
      "324903",
      "104728",
      "104729",
      "07ad9207-f7f4-4975-bdb4-1dafb40e402f",
      "328277"
    ],
    "name": "Stopwatch",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "795285ac-4995-49f4-baea-d9b7eb17a592",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "",
          "follow": true,
          "h1": "Chronom\u00e8tre athl\u00e9tisme",
          "index": true,
          "metaDescription": "",
          "metaTitle": "Chronom\u00e8tres - Mat\u00e9riel Athl\u00e9tisme | Decathlon"
        }
      }
    },
    "translations": [
      {
        "label": "Chronom\u00e8tre",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "MODEL",
      "localDescription": {
        "fr": {
          "description": "<p>Avec ou sans manches, la doudoune est une pi\u00e8ce indispensable de votre dressing de mi-saison. L\u00e9g\u00e8re, elle vous procure un grand confort ainsi qu\u2019une importante libert\u00e9 de mouvement tout en vous prot\u00e9geant contre le froid, le vent et la pluie. Dans le cadre d\u2019une activit\u00e9 sportive comme au quotidien, la doudoune homme Decathlon saura r\u00e9pondre \u00e0 tous vos besoins. Ne choisissez plus entre style et praticit\u00e9, obtenez les deux gr\u00e2ce \u00e0 nos doudounes l\u00e9g\u00e8res homme, disponibles dans plusieurs mod\u00e8les en ligne et en magasin !</p>",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SIZE",
        "preselectedValues": [
        ],
        "sortType": "ALPHABETICAL",
        "value": "size"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SPORT",
        "preselectedValues": [
        ],
        "sortType": "ALPHABETICAL",
        "value": "sport"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "COLOR",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "color"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "ALPHABETICAL",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "bc950c7f-0a48-440a-97bc-ac257fc9bc7c",
    "htcArticleId": null,
    "id": "795789a0-f127-4b13-bbc0-36f0ce41f972",
    "itemIds": [
      "68b24840-42b1-413a-a0f0-e8675eb0b625",
      "d3fb3d02-d613-4596-b1e2-a68da24ceaa8",
      "85e10d68-879e-40cb-8204-173052477b45",
      "b0c69cd3-26ef-421d-b5fb-1590d3911701",
      "138645",
      "8a40ac29-e6be-4bf1-88b3-ca2c266bbaac",
      "177432",
      "fd4b3bfa-f5de-4cfa-badd-14e8b6c863a6",
      "7dea63f5-5331-43a6-931b-d6e2a1f11db6",
      "157831",
      "810ea5f3-31ea-4c31-b1f0-c1c0a357822c",
      "89f6ac96-9228-4efc-a7bf-1c2d6069f00d",
      "ae1f4814-fd13-4820-9825-3d9d7ad9739f",
      "40020325-7154-407a-aa60-6e2b5d55be73",
      "899ec374-39fb-4d28-b242-67af10ca2565",
      "df9078e3-1d82-4d0f-b20f-83d2e7e1adff",
      "8db2075b-5202-4c97-a57c-5617c276ede8",
      "db81e814-b73c-4dd9-8acf-60fe257a46fc",
      "849a1298-fabf-46a7-9f2e-74c9d0131427",
      "X8778949",
      "fffd1181-54bb-47d0-bb1b-198ce5e442aa",
      "12080",
      "a4834434-e9b5-4ba7-a277-0699a4586c36",
      "1c8bfd41-70e0-476d-b5af-633967d0f178",
      "312309",
      "cf9ab212-cc7d-4937-9c21-52c514a7675f",
      "381ab80a-a44b-41d6-b373-cbf8b9bfd6b0",
      "ef4aa1bb-37ec-4f82-916d-4dd05ef5e211",
      "23436f33-714b-47ca-81cc-b94d22005c38",
      "0c12cb38-8d1e-4ecf-9857-8d93b7ddc4a4",
      "83dd9efd-915e-4bd4-bc8c-090e15e35f72",
      "110407",
      "25e1574e-9afb-4c01-aa4f-00a4fee63aec",
      "142846",
      "5ef4d91b-34e9-4e72-a874-b2d3f0fc6d4e",
      "a866d3b3-86e0-4ecc-b02d-6d158e89128e",
      "1ba71130-9db7-4c11-839d-b7085712ba79",
      "0a845866-ffce-42f5-b179-390a4887f473",
      "19057560-7919-415a-b518-a771787659b3",
      "a091d987-4ff5-4165-a218-bb7c10f47e8c",
      "a2584f2d-3a58-4027-a7b1-964088bdd501",
      "abda126d-cf1c-44ad-a3f3-d75fdcbae668",
      "92311901-d924-40f5-98a8-d9c1deaeb0fc",
      "11ae5268-d0cc-4b3d-91f7-85c26ea14690",
      "6eb9b180-8bdd-4119-aaf5-aac6f3e44b50",
      "1e4e359f-fad4-4788-b635-23a76f49497b",
      "ad9d05ed-2178-4f64-9ffa-c715d657612d",
      "63d4749a-4bed-44e6-b76b-e4b06e110b67",
      "557a4ef8-c38d-45e7-8269-709738ef0a11",
      "dc221c59-0d66-49f6-b9b8-517f0067b3f7",
      "7a123266-5615-4479-938c-87dba29d52ba",
      "9d6ea428-87ad-4373-add9-68ef2475d0d8",
      "7a4f0f4f-72fc-4057-a8d4-d023b5cd487f",
      "fdd688d0-6676-4319-87f5-18cf0ef36370",
      "f83bf246-f4ca-4997-99ce-1df5d820dc79",
      "af8f42e7-29c1-4a83-8f79-c61bb1a2ecf7",
      "70f6b0bf-b917-4111-9068-82ee1bda50b8",
      "f0f41329-7727-4187-8b9f-04f8bd5b13e8",
      "28d82611-0ab0-4056-8845-cb26b451e5ba",
      "306940",
      "8e56297f-9073-4b23-810c-ed2620371136",
      "142567a7-e036-41a8-a6c8-3593bc4bad1f",
      "aa2ae35b-d26f-4ac1-80b1-02d433dccad2",
      "312145",
      "ba819e73-a416-4002-ab6e-a0e6a000092b",
      "5cd13928-90b9-4129-ba86-8b8f4bf0525f",
      "cb481bd0-d1a7-4e86-bbcc-880d63a1784d",
      "5f98f80f-56b9-4ec6-91d0-8418e676e781",
      "e62b787a-cda0-4fff-afd3-857a9c5aec9c",
      "c5575bc5-94eb-4c08-ad7b-dda111f58202",
      "8eb8b712-18f7-4743-b08b-3c236426b32b",
      "a5cb69a8-380e-4070-8dfa-2a576917bd68",
      "2f550c9e-ffb4-4cb8-ab2e-4a87b0bd47b0"
    ],
    "name": "Doudounes l\u00e9g\u00e8res",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "795789a0-f127-4b13-bbc0-36f0ce41f972",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "",
          "follow": true,
          "h1": "Doudounes l\u00e9g\u00e8res homme",
          "index": true,
          "metaDescription": "",
          "metaTitle": "Doudounes L\u00e9g\u00e8res Homme |\u00a0Decathlon"
        }
      }
    },
    "translations": [
      {
        "label": "Doudounes l\u00e9g\u00e8res",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "PRODUCT",
      "localDescription": {
        "fr": {
          "description": "",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SIZE",
        "preselectedValues": [
        ],
        "sortType": "ALPHABETICAL",
        "value": "size"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "6"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "GENDER",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "gender"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "ALPHABETICAL",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "6a0c7f61-bfe7-4253-887d-1df1fbf3c935",
    "htcArticleId": null,
    "id": "7958167c-38ca-4ddb-aca2-6c7b3859ba40",
    "itemIds": [
      "324754",
      "325404",
      "170584",
      "130468",
      "170576",
      "38b91334-ad13-43bf-a43d-d8df276fca08",
      "6d0fcff4-838c-409f-a6c4-163e88044322",
      "3cb1b478-0882-4e99-b3a6-dd310e39e24e",
      "d4e9f1a9-602f-4a66-abfe-7b47511236cf",
      "10028",
      "102002"
    ],
    "name": "Copy of Bas n\u00e9opr\u00e8ne",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": null,
      "localSeoSettings": {
      }
    },
    "translations": [
      {
        "label": "Bas n\u00e9opr\u00e8ne",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "PRODUCT",
      "localDescription": {
        "fr": {
          "description": "<p>\u00c0 l\u2019occasion d\u2019un week-end ou d\u2019un apr\u00e8s-midi ensoleill\u00e9, nombre de personnes profitent de ce moment de d\u00e9tente pour r\u00e9aliser une promenade \u00e0 v\u00e9lo. Si vous souhaitez profiter d\u2019un moment en famille pour explorer votre quartier et les recoins cach\u00e9s de votre ville, nous vous invitons \u00e0 opter pour un v\u00e9lo de ville. Parmi nos accessoires pour v\u00e9lo de ville, nous vous proposons alors des porte-b\u00e9b\u00e9s, des paniers v\u00e9los, des porte-bagages ainsi que des sacoches de cadre et de guidon. Gr\u00e2ce \u00e0 ce type de sacoches, vous aurez facilement acc\u00e8s \u00e0 votre t\u00e9l\u00e9phone portable ou \u00e0 tout autre objet.</p>",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRODUCT_NATURE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "product_nature"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "f5f95a76-93fe-45e3-894d-4e2850eb20f9",
    "htcArticleId": null,
    "id": "795fc735-c1eb-47be-a50a-b86742598e8b",
    "itemIds": [
      "168751",
      "41d71db7-51d8-4551-9f38-ce8501a29b2e",
      "4e34244b-0574-4bf8-bdb9-3ba6590df35e",
      "773ebcdf-be97-4756-9907-0d25184913f1",
      "048ebdf1-fd36-4ba6-82a8-3a55bb3b5170",
      "e20853e3-e119-4bcc-8dd1-999d5d0316ec",
      "23e55b15-c038-4952-9ff8-82bb41bdf27a",
      "120023",
      "bede8b79-6a80-4f9c-8a60-b572eed645fa",
      "1a4c72a4-d061-4d3d-b94d-d7a23d43e2cd",
      "2d3d7f58-38fa-45a0-9991-61a3c1368c7d",
      "f19839cf-502e-43a9-b2b3-1cb6781e7d99",
      "24fe18c1-0484-4921-8743-5cb3219a2ac7",
      "120015",
      "168789",
      "1ad653ca-36a3-4230-ab0c-444ff1138af4",
      "77b3b9df-a2f3-4f87-ba7d-ed5761417e8f",
      "9087f746-f38e-4da5-ab72-abf1c9af416a",
      "142447",
      "04a49c8a-4c14-4a78-8952-9dda3f3558ff",
      "7edd5134-500d-4f88-82f0-f11e91139d82",
      "06008b9b-b1f6-465e-bf6c-eff05d375dff",
      "b9a0ec98-071f-4f0e-bfe3-72744dffad14",
      "120009",
      "79ce5352-1167-4cdf-9912-f889b07aacc3",
      "330297c0-d176-4064-9a91-663f307bc6ac",
      "28db2b76-6f48-43dc-99da-913e97e73a48",
      "b1f2efcc-e53b-4c99-b5ac-86479512e716",
      "cb3ef159-9772-402b-af6b-ba17ed6a7597",
      "6d598769-b1f1-4b02-8946-42e9804e306d",
      "196fde56-a816-4dfb-99c2-c92fe6c4ad04",
      "96d0b744-86e3-4ae0-b914-ef21b894cd5a",
      "beda43b1-fc8b-466a-b542-3b71309ced40",
      "7a5ca4c9-6b89-463e-a00a-4edb2a7a1000",
      "0b91a81c-9458-4cff-8d5e-7d285c1f2f42",
      "c18090cc-fadb-492d-a516-2b7dddc5ba12",
      "e035791e-37cd-457e-b0ec-262e88c2b1ea",
      "86068347-f388-46d1-9eae-faf89416982e",
      "d2a3073f-8511-4bb9-a3db-729b07c8c2b5",
      "ccb955fb-07e2-44ee-82ab-78ec577bf5b8",
      "6a79bece-ab73-4e13-87ac-27e815aa4dce",
      "a1b894fe-3e7a-4174-9c31-a3709ecaf176",
      "b258a223-e09e-4629-b920-a5e03f28a19d",
      "e5149a7b-d728-4b32-9a12-515df8fee8c9",
      "acf8dd7f-e971-481d-93dc-a091a2076b80",
      "6ca2354f-8167-4041-a9e3-5e88142ab072",
      "b3f83246-e9a5-4014-903f-48381ae960cc",
      "ac6c52ba-58e7-4e0a-a7b2-6f38ed916ff1",
      "be3fdb13-ce35-45c8-892b-8465770d1e88",
      "0a5a3e9f-1233-4dfd-a578-687a2c1b481e",
      "46d59f05-85e4-4b60-a73f-1ad5a338932c",
      "77520ea6-2b7e-4061-9300-a8e2ee67e214",
      "e031f018-7540-4db2-a765-251063b3d6e3",
      "4a894c0b-57a9-4ad6-aa0c-ddfa1c9d5cd8",
      "d111ab05-a919-4de9-82bd-552bfd849a6e",
      "ef1261d3-32f3-4682-9f09-f59569c151cb",
      "946f82d4-950c-4604-86c1-b88651d22552",
      "120030",
      "292e6eb2-b39b-49b8-902e-4f6eed08f481"
    ],
    "name": "FRAME AND HANDLEBAR BAGS",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "795fc735-c1eb-47be-a50a-b86742598e8b",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "",
          "follow": true,
          "h1": "",
          "index": true,
          "metaDescription": "",
          "metaTitle": ""
        }
      }
    },
    "translations": [
      {
        "label": "Sacoches des cadre et de guidon",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "PRODUCT",
      "localDescription": {
        "fr": {
          "description": "",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRODUCT_NATURE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "product_nature"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "FLAVOR",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "flavor"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "8fdc7963-bb6e-4f77-8cb9-dd15422e2ecf",
    "htcArticleId": null,
    "id": "796ee841-55f3-4200-8cdc-eb6e4e4012cd",
    "itemIds": [
      "0ccd110d-f0c8-486d-9970-9ff4941501be",
      "e6fdbdfd-b1cf-4609-a8f3-c289478fa937",
      "c3d7eb94-a9c4-47d9-b061-75afcf47c802",
      "5a812031-887f-48d4-ae44-3d466905533e",
      "70f3dcf3-629f-4bf5-98dc-d7f90f42115a",
      "b016381d-beda-46d9-9377-4610eaf12e9e",
      "5d626d29-b5da-471b-8218-3f00b332117d",
      "2c4ad8a6-19cf-4ad6-bfac-1fb496243b9e",
      "4ac05e57-4646-4fde-b19c-d7095fa07f9e"
    ],
    "name": "SIS",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "796ee841-55f3-4200-8cdc-eb6e4e4012cd",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "",
          "follow": true,
          "h1": "",
          "index": false,
          "metaDescription": "",
          "metaTitle": ""
        }
      }
    },
    "translations": [
      {
        "label": "SIS",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "MODEL",
      "localDescription": {
        "fr": {
          "description": "D\u00e9couvrez notre offre junior de t-shirts manches longues ou manches courtes pour accompagner toutes vos randonn\u00e9es.",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "1"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "GENDER",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "gender"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRODUCT_NATURE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "product_nature"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "2"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "395"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "24"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SIZE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "size"
      }
    ],
    "hierarchicalParentId": "ba565953-f882-41cd-b000-117c37593994",
    "htcArticleId": "21363400-ee8f-4dbe-9ca1-6b10ebce3bea",
    "id": "7989e8c0-d60e-48b0-bb2b-2ae656bba313",
    "itemIds": [
      "dc651c32-5c59-419f-8f1a-5612bd1f32cb",
      "217ee86d-86ea-410d-a451-5aa3421c3b5b",
      "d990fd97-8084-4cd1-9a2c-ecbe265d1d13",
      "1cfd1336-7716-4cd8-a2d7-4cb440f66f0d",
      "de292f3f-ec8b-476d-9946-bc6f4b2914de",
      "307704",
      "0e3100a1-7c47-4673-8f26-b1783ab3bef5",
      "80e3154d-b257-40e3-a728-3ef032dc3c23",
      "d4b0aa56-feea-46a0-86f6-56fdaf8ee053",
      "fc778b8b-7fcc-4618-b1ae-a20611944040",
      "3bcd01f8-b9c0-4930-aa4a-9c2a395b67cd",
      "165751",
      "de08bdec-4a43-4d4b-8a2e-baf717146e62",
      "a692c873-be5a-4ab4-a7c4-db2d317129f2",
      "301810",
      "222b23bd-a29b-486b-a59d-9090a4a4db29",
      "2e8684e7-43a1-4f59-8cff-22cb5cff5d6b",
      "108826",
      "331841",
      "2acf9c88-db0a-4d30-a453-3c586be3d783",
      "f176766a-bb0c-41fb-b00d-7eda2ef19804",
      "2d4530c8-d956-4500-bc81-fa4ba12bdfbe",
      "193791",
      "108827",
      "680a01b2-351f-46c7-9e8b-95af1d14ef22",
      "71bf1396-7fe7-4124-8e1c-24a88954a298",
      "edda7317-f020-426b-9bd4-cb6bfd2599d6",
      "709b6300-bcad-486d-9ba2-e40ecc8d3324",
      "9cbc06d1-21f7-43bd-91a0-b9fe2ee7eebd",
      "2d76bdbb-10c2-4010-85a0-43e88cf6a9e1",
      "603e86a4-836e-44c6-b355-86c626e2931f",
      "331854",
      "c8c7f97c-ceca-46a4-a4a2-9735fe780b83",
      "0959e7ec-7596-42b9-9de7-7aa6e4278ba0",
      "e2c56f5f-d14f-4dee-b368-82174b0152fc",
      "02e627de-a6d8-4fd2-a4a3-e264534fb77c",
      "c159777e-6a24-4cba-bd95-484c1b069653",
      "f1a0aaa6-cb99-46de-ab20-e21edd46d7ec",
      "9cad5f36-165e-41db-8498-f0c422a23b56",
      "fa649bdb-e69b-476a-88c0-4f5295d63997",
      "012baee4-9644-4966-83ba-92d310018e57",
      "7dea82ba-dd41-43c0-84ea-66c8f9b25f29",
      "f4715074-7491-4e34-978a-0fbfbf1068c7",
      "8f360921-e613-4cd4-885a-5d105bdb5074",
      "e3eb3925-3e7f-48ba-bc5c-b75038ac32f3",
      "6c6a36d2-1421-4038-8582-15135fb27f47",
      "847958b2-99f0-4072-b13a-2469168b2fbd",
      "973dc023-5e51-4dee-9e7e-8f1e3c05a130",
      "40b080b5-8f73-4ccf-9a9f-34c4f5ab58ca",
      "7b9066ba-7b1c-46bd-88cd-f73a83ac427a",
      "6573aa96-e4f8-4b2a-a9ca-10401dbef24e",
      "9b4415c1-092c-45f8-9c5a-b6050c42b11f",
      "964043d6-851c-4ce2-8b43-0071f0f71956",
      "d0961e5a-29c1-41a4-a471-36ef30ca7063",
      "10dfebf5-2d82-4431-a489-4170ead3ee11",
      "a1a5cc7f-40f4-43ca-b830-526b84db0c03",
      "12beb834-a3e2-4532-8ebd-bb43873cc445",
      "f57e471b-65d0-46f1-91f7-c05070285e9f",
      "897a3e34-69f6-48bb-98c0-98f8c2fa962e",
      "1f5f044d-c810-4732-bb54-d8c376eaf9f9",
      "b26d60c4-a464-4a2f-a3af-e3a945eb1da7",
      "dbb0140d-2c7c-466d-8618-bfeb8085d271",
      "1a998a63-fabf-4cc5-bb3d-4244ddadbb29",
      "f7355d27-bba4-462b-82da-9342d30358e9",
      "7fca047e-836d-4cee-82cd-1a82f1737073",
      "036cae1c-38db-4c85-9c16-719678aafbfb",
      "407655ef-ab6d-4be1-afa1-33ea1dd560ae",
      "3bd64f8c-40ad-4336-9270-f94aca47bdfe",
      "f84f7aea-5ca0-4f26-a662-ee2f8764741b",
      "13ba37fb-8be5-4a85-8ee1-7124ddb77d50",
      "X8748150",
      "6aef32e7-6c19-4999-a1a2-1a84c676846a",
      "f706e2d5-6c22-48b3-97c9-e83a542480b1",
      "53c1b334-4645-4d0c-9dc4-466b5da25887",
      "88c9b1ef-86ee-4b84-aea4-aff9df338ef6",
      "3b4ed7bd-ecfb-45de-9492-5a3942b93c1c",
      "X8748151",
      "6c71c41d-b7e4-4bd9-ab21-8b84b334cd2a",
      "b13a1cbe-46f3-49ba-a08f-363b3b491950",
      "71a680a6-ba23-4629-aa41-161df90de1ff",
      "ab5a02a5-5236-463d-8467-f8a6a9831ed0",
      "e363fad5-0570-4445-9c1b-f0c6c2780403",
      "ed24113b-e999-47ab-9b3f-71d722880596",
      "d77d1ca2-f4f2-45e5-b4c4-928321b29244",
      "d56f9d04-6740-4e4a-b07e-eee0264c1661",
      "11c5db7e-1bd8-467a-8fdb-b0dabdefc770",
      "4677cfa2-09d0-4f3e-8618-75d4b9e7e25e",
      "630e5e60-42a0-448a-a34a-5ced3950fc6f",
      "e16f82b8-db74-4b23-b673-142975ffd45b",
      "a9e59c23-51b1-4666-bf8b-bfc7b649cf27",
      "6d60c0c0-0fce-4063-a65b-ffee9697d48a",
      "5478aad5-837c-4141-971c-3d14fd4cb68d",
      "4246f998-99e2-448f-b62e-671a13b94cb2",
      "1467c0c6-c370-4beb-84a3-31ee96050a7d",
      "12f959bb-d902-4b97-9073-f3af3bf9a7c5",
      "305340",
      "c82a567b-da6f-4fb3-a2be-2a33750a0e3e",
      "e8feb490-b281-4d3c-a811-3ae29e8e219b",
      "28f76356-9c56-4f3e-8aaa-66e0e02b824f",
      "5eb816a3-70e2-4498-a888-0fd37532f17b",
      "6ed316df-e6a1-4f85-8250-410f1b483b68",
      "128285",
      "0e7f3ec5-9376-4cfd-bb51-b32b927e896e",
      "2caab4e8-2c54-4acc-acbe-041d53617386",
      "7960d375-9842-459a-8ae6-83773e927031",
      "479a2d6e-1165-4db4-b590-178816e33e9a",
      "0abc8c4b-1233-4208-8406-d2e6774eeaec",
      "977d5b5c-1a89-4b7b-85d1-aff9fa3e7e01",
      "b357575a-262d-4d9b-ab49-1fee9690297b",
      "dc166fe5-6403-4210-b340-753d7d76b481",
      "cd56f90d-3638-4a08-9a0d-532ccce80151",
      "ec646bed-4b5f-4e77-9670-bb101a1b6150",
      "bfcd81cc-34c9-4cf4-94cc-d85bd34eaa1a",
      "91eb64b5-fe9c-4b7a-bed3-5a6889993715",
      "156172",
      "4ec5824c-db92-42c4-a576-79b77f3ca488",
      "0f0bd291-e55a-480d-a5e4-a829310cad23",
      "97c22fb1-6af1-413f-9f82-c3882657a1e7",
      "325199",
      "302221",
      "5f830b47-65b3-4a45-b6a7-6d48a75d0aed",
      "62629d23-d991-485e-908b-f2bc0d8e5658",
      "ba18e21d-724f-42f4-86b3-35e07911b108",
      "e16919ab-53ec-42c4-8315-e04064db6caa",
      "dc09fcdd-8dd2-4983-b47d-6aaa7e0b8d81",
      "fc157b4b-0ef0-4a5b-b347-252a141e7e38",
      "5255",
      "93599def-6422-48db-8bee-ddf04bc23fed",
      "6a83b1f1-c40f-4e5f-afc2-f9527a5b2d30",
      "7e3a105e-144d-4ee0-8e0a-ed38c75754f5",
      "a4ad8a7c-9e13-44a8-a98d-2e0a1fc48804",
      "ada24265-e88f-4a36-a42d-7428785f74e6",
      "49051c99-2ec9-4776-84e1-0c8c7e48b89d",
      "108832",
      "153471",
      "50e12ee0-38da-4a43-b0bf-b6d5aefded40",
      "5268",
      "311970",
      "bab8f211-f962-41ef-b169-04da4473c97e"
    ],
    "name": "T-SHIRTS ENFANT",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "7989e8c0-d60e-48b0-bb2b-2ae656bba313",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "",
          "follow": true,
          "h1": "T-shirts, chemises et d\u00e9bardeurs enfant de randonn\u00e9e et de trek",
          "index": true,
          "metaDescription": "Commandez votre t-shirt de Randonn\u00e9e ou de Trek pour enfant. \u2713 Mod\u00e8les manches longues et manches courtes. \u27bd Livraison \u00e0 domicile garantie en 48h !",
          "metaTitle": "T-shirts, Chemises et D\u00e9bardeurs Enfant Randonn\u00e9e et Trek |\u00a0Decathlon"
        }
      }
    },
    "translations": [
      {
        "label": "T-shirts, chemises et d\u00e9bardeurs enfant",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "PRODUCT",
      "localDescription": {
        "fr": {
          "description": "<p>Nous vous pr\u00e9sentons ici les vestes 3 en 1 homme ; une r\u00e9elle r\u00e9volution du quotidien. En un seul et m\u00eame mod\u00e8le, profitez d\u2019une veste capable de vous accompagner au travers des saisons. Sa modularit\u00e9 vous offre une r\u00e9elle polyvalence, afin que vous puissiez, en toute simplicit\u00e9, adapter la forme de votre v\u00eatement aux circonstances. \u00c9tanches et chaudes pour l\u2019hiver, ou coupe-vent et d\u00e9perlantes pour la mi-saison, les vestes 3 en 1 homme sauront r\u00e9pondre \u00e0 chacune de vos attentes. D\u00e9couvrez ici les produits mis en avant par Decathlon et \u00e9quipez-vous de l\u2019une de nos veste 3 en 1 homme d\u00e8s maintenant.\u00a0</p>",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SIZE",
        "preselectedValues": [
        ],
        "sortType": "ALPHABETICAL",
        "value": "size"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SPORT_GROUP",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sport_group"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "COLOR",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "color"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "ALPHABETICAL",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "9eb54738-5be1-41ab-a2bd-34ce2674df99",
    "htcArticleId": null,
    "id": "799524cb-b204-4039-8d15-bac8f7b7034a",
    "itemIds": [
      "109726",
      "118834",
      "303966",
      "164932",
      "12591",
      "177091",
      "324152",
      "307223",
      "X8752295",
      "5395",
      "109765",
      "328316",
      "147553"
    ],
    "name": "Vestes 3 en 1",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "799524cb-b204-4039-8d15-bac8f7b7034a",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "",
          "follow": true,
          "h1": "Vestes 3 en 1 homme",
          "index": true,
          "metaDescription": "",
          "metaTitle": "Vestes 3 en 1 Homme | Decathlon"
        }
      }
    },
    "translations": [
      {
        "label": "Vestes 3 en 1",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "PRODUCT",
      "localDescription": {
        "fr": {
          "description": "<p>La pratique de la p\u00eache implique l\u2019utilisation d\u2019app\u00e2ts, artificiels ou naturels, afin d\u2019attirer les poissons convoit\u00e9s. Les esp\u00e8ces carnassi\u00e8res, notamment, se nourrissent d\u2019autres petits poissons, d\u2019insectes ou de vers. C\u2019est pourquoi de nombreux p\u00eacheurs ont recours \u00e0 des leurres qui prennent la forme de vers. Ces derniers reproduisent leurs couleurs, leurs mouvements et leurs vibrations. De quoi app\u00e2ter ais\u00e9ment le brochet, la perche ou encore le blask bass ! D\u00e9couvrez donc, en ligne et en magasin, tous nos mod\u00e8les de worms Decathlon.</p>",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "281"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "609"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "174"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "da1cfd76-0142-4b01-81d4-105b4e0f9cd7",
    "htcArticleId": null,
    "id": "7998afed-5137-4014-9de7-5415750940b1",
    "itemIds": [
      "X8408947",
      "X8203501",
      "X8355547",
      "X8480587",
      "X8480588",
      "X8245806",
      "X865790",
      "X862292",
      "X865784",
      "X8408960",
      "X8408962",
      "X8408954",
      "X8408955"
    ],
    "name": "WORMS",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "7998afed-5137-4014-9de7-5415750940b1",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "",
          "follow": true,
          "h1": "Vers, worms | P\u00eache",
          "index": true,
          "metaDescription": "",
          "metaTitle": "Leurres vers, worms de p\u00eache | DECATHLON"
        }
      }
    },
    "translations": [
      {
        "label": "Vers, worms | P\u00eache",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "PRODUCT",
      "localDescription": {
        "fr": {
          "description": "<p>Dans votre magasin Decathlon, vous trouverez des chaussures roses Adidas pour toute la famille ! Que celles-ci soient destin\u00e9es \u00e0 \u00eatre port\u00e9es au quotidien, ou bien \u00e0 l\u2019occasion d\u2019une activit\u00e9 sportive telle que le running, nous nous engageons \u00e0 vous proposer des \u00e9quipements parfaitement adapt\u00e9s \u00e0 vos besoins. En termes de design, l\u2019enseigne met en avant diff\u00e9rentes teintes de roses, mais \u00e9galement des styles vari\u00e9s. Quelles que soient vos pr\u00e9f\u00e9rences, soyez assur\u00e9s de trouver les chaussures roses Adidas de vos envies chez Decathlon. </p>",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRODUCT_NATURE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "product_nature"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "GENDER",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "gender"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SIZE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "size"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "8e707409-766c-4dcf-b6c2-df92946edb29",
    "htcArticleId": null,
    "id": "7999a6d1-c9b3-4b89-9780-793fe2e63534",
    "itemIds": [
      "3c81f3f7-c391-4b13-8c93-3dad18a82545",
      "fb0676b2-5b9f-4677-94a9-d3e35429790e",
      "0fc9572d-2db0-4dac-9fdf-f7b4317357ca",
      "b6aceed9-d86f-4ec1-9c3c-e53f544d44bd",
      "166ee172-3167-4a5a-8dff-626bed8f2257",
      "X8745019",
      "478976f8-6e8a-4559-b82a-96b236b53ce5",
      "252de9c1-403c-46a5-8fd7-6a6b54ac2769",
      "0732e4de-ca98-4a0c-a26a-1d13adb67185",
      "45751a79-03dd-43e8-b1af-c81f3b6b6f32",
      "b9875de3-1634-4992-a643-a2f5103824ad",
      "32d8d68a-9fdb-4b5f-9ed2-55ec5f51852b",
      "ad7cf9ed-f070-4ad1-8ebd-f89bd873a063",
      "9d77a4fe-f4d5-4738-a1a8-de97af587b6e",
      "177fce5a-18ad-4f91-8af9-39d2097c3b56",
      "7a8c4b03-ab31-4ae3-9dae-087a12739932",
      "284607f9-3ef4-4a72-b6e4-f0a41505bab7",
      "44a093c3-78fd-42ed-a3eb-1131e4fcb430",
      "7ab6278f-8689-4a7f-90ef-eccf600ba24a",
      "X8355763",
      "e8fc8ae2-6c56-452e-a8a8-1adb65b29aec",
      "3cc2fa15-e436-47d3-8fd0-3eb7bd395e75",
      "d8299938-b5c5-4b03-8b02-44ce7d3d4c2d",
      "9b463e5e-a6c9-4c65-b9f1-6e135b408276",
      "fbfa02c5-05f5-4837-8c3f-9681165fbb2f",
      "952b525b-ebfd-4d31-b744-97d112e1161a",
      "58392b60-7d77-4b1e-90e7-76016e7c817f",
      "afb09bce-d000-49ee-932d-3c7a97a3e4ec",
      "1c4120b6-88c8-4083-8e54-cc3e7bc59bb5",
      "78d384dc-821e-4d02-b643-aa8e89cb9a3d",
      "3ad33f79-e3c4-4760-b5a2-14330226b362",
      "38189814-febe-4729-9bda-c7521175d51c",
      "54523a14-0783-4a62-a32c-322cddc501c1",
      "X8379337",
      "b5d3d5fe-27f6-4f30-b5d3-e3d659071fa9",
      "e847046f-2dcc-4edd-b6a4-237e321cdbac",
      "40f76956-b1f8-422b-a916-7eb1780f83f8",
      "a01f12e7-474a-4b24-ba46-898ee64e04a9",
      "ec4a64db-9b72-44fc-a4e8-638981bd6d23",
      "X8380030",
      "50f17bcf-389e-414c-85bb-03d2c2b2c22c",
      "8f353a5c-f544-4d3a-b66e-a599c6b0b4be",
      "5e89156c-b46d-4631-b764-9f9d72ef1111",
      "06126ffd-d667-4a78-97f0-63f9f0ebe7d6",
      "ad50bc15-d9f2-4628-a477-f119e0f66d4d",
      "36d7d406-fe57-4ac2-a734-ef114ccccfdd",
      "df784c3e-1315-4f43-9c10-015089058322",
      "d4d3877f-66eb-4235-a48f-01be6df3cd0d",
      "d6bafc65-8a82-4b0e-9f26-d6a91397f36f",
      "6afe0c69-ed10-4226-a642-597dfb6404ad",
      "7e5b0bfb-5496-44f2-af96-b891a415648a",
      "e9717c49-dc87-482f-a62b-cdb04171b9f8",
      "0a3b435b-1134-46e6-bec7-8193da9336f5",
      "7eb09b89-5e68-427c-a42a-4d2ba7fff635",
      "X8365435",
      "341f185f-b393-413f-9d30-47593e99fc14",
      "354d23ef-f646-482d-b503-147e7a6c08f8",
      "792b6031-08e3-4cf2-a824-1ff6f79fe176",
      "47b7891e-0b62-4bc2-8e33-8210821dcf6b",
      "7168ed1b-9975-4453-834c-2b8862b64897",
      "f46ce469-d78e-493c-ac7a-007bd471fd72",
      "6c2e3858-9d30-4ae0-afb7-187d43576baf",
      "b7d960b4-fcf4-44bc-83a6-8e5076ca4fe6",
      "94110981-9a21-4a41-911d-cb0f06f17cda",
      "X8351300",
      "9d28bb4a-3a96-4aa2-8daa-98cc858b170d",
      "078dd7b5-8a53-4f05-b145-fb8764ddfe1e",
      "a687b513-830d-4f02-aab8-76eabb6c01bf",
      "bb6ed406-f5f8-4d40-b44d-9865659f32d2",
      "9e5b998e-3e16-4403-bb6c-a14c04a60f2d",
      "3ebe4e75-c82d-49dd-9625-eec7472b53db",
      "b6c067ec-f8b1-4e1f-8ad1-abc6d53b1355",
      "bb283465-04b7-47e0-8267-b90bebb2981a",
      "2e68c704-4b46-4462-a854-b5948c13ce27",
      "f0e9ae5d-863c-4471-8810-9ea0fa08fbc0",
      "a9389b8b-df39-4f27-a2f6-18504603b37f",
      "e3c60e72-b653-4a42-be74-ffbd56a537ff",
      "9f25c5a4-cf76-4f36-8ddf-6a8405948b82",
      "4deebd4b-923f-45cf-9ff9-e71506528150",
      "ab069a9c-303a-4a27-8c16-c578c9843f74",
      "X8394223",
      "91d7b369-56a0-4cf6-b0b4-a27b24414682",
      "84f9368a-a3ee-4141-8484-5a54cb678e46",
      "386e4deb-1e74-4c62-8f12-2128b6dca4f4",
      "X8354701",
      "fd09853d-1cf2-4488-8595-c93f67ad30ca",
      "66eb1f9d-c953-4959-83ab-d49b8c4a5b3e",
      "d6f40494-7d46-4f5f-8ccd-1d6141686190",
      "X8380331",
      "b6ac19ab-65d7-428f-9c06-9c60aedef758",
      "87a269fb-dd68-4a53-8af9-61dab4d4c641",
      "001d1cd4-9bfd-43c3-833a-897200b624ff",
      "734a0f12-1808-4c92-b1d9-3c41fbaa1438",
      "02b751b2-bb06-45d4-b466-1b4f6077669f",
      "32a420a4-e8ca-4745-8798-fd1ae789d089",
      "f88eb5ea-7290-432a-a427-4002e9cd7de9",
      "X8351302",
      "f819b037-b891-4c1d-93ae-60715d56a77b",
      "80144e02-7ead-485e-b9dc-789f61f51dcd",
      "b5ab6963-ce1a-461a-ac1c-2216374bede6",
      "917615f3-539b-4439-ba2a-cac026501ad8",
      "bdd80ff0-bac3-4cb6-9854-6a3c702a095d",
      "b6ae9801-0ea1-4af4-bee8-9ecbc80b62ef",
      "c582d3d0-fc95-4daf-b4cb-b72f4520ff9f",
      "597b596a-9720-498e-a936-61979cd331fd",
      "21adaa01-724c-469a-801c-04f70aeca193",
      "20158ac0-ed95-41a1-ba06-d3e0846b1dd1",
      "774e22fa-1714-411a-8a65-1aaa03c68551",
      "dd99b722-fbc3-40da-a717-32ee4691329b",
      "07246017-d3d8-460c-afe9-4127d7a112cb",
      "2c492310-ce4f-4def-8da3-f84160a07d4a",
      "969040cf-9601-4b30-8b8f-acfa7d80f4b1",
      "172fa2d4-9ba1-4f65-afb9-cfc8b2d6a711",
      "fe2a4f89-7b96-45d1-bce1-faa4e6eb0b65",
      "bb5e3a9b-1524-4699-a08d-c2f5f484f916",
      "9d7fe316-3316-418d-8cbf-8afe420bd1bc",
      "082cf476-8608-405c-bf55-6a04616d9adf",
      "de0f3725-817e-43bd-834f-10f368c58ca3",
      "9b41c212-0f1d-49ee-999b-ed69153697a9",
      "8f886af7-520c-4ee8-a33f-e306ce38d976",
      "98c82098-4ff0-41c6-9edc-8d56835e28a1",
      "b56f0f96-4b8c-4ba9-825e-6a63e3ec85ca",
      "6ddc9dcc-61e2-45fb-9961-929cb41f9e33",
      "81140b3f-9f66-40fd-b311-8e1e1280be4b",
      "08d74573-636b-42f3-abdc-c118909b9343",
      "034fa537-7700-4f58-b292-f75faa26e098",
      "b21271c8-ef9d-42c7-b55b-1aa298e4ced6",
      "09854834-d967-49ee-b625-93a7abb0208a",
      "049bc7a5-cd93-4781-adfe-69f649c17f88",
      "d1a95a43-5e9c-411f-b997-baeadbd1d378",
      "0aea50d5-0605-4f3e-8877-b96c312c9717",
      "2c11cae0-a3bb-48ca-b27f-8f44a92fbdce",
      "b19a26cc-ec5d-46db-97d7-b0deda4b34d5",
      "ee02822e-9068-49e5-9458-79ab315c2bda",
      "06b3462f-673a-4b52-bef0-d0b43675c595",
      "8956b655-adee-4265-b171-34fde05b2f90",
      "8584dfa5-e28e-490f-ac7c-dee387630ae0",
      "d5fae170-c5d5-4be9-8cbe-f8ba6408f127",
      "0740b5c6-ea69-469b-9374-8aea58bcd84b",
      "c5268c78-d3a8-450b-b3e6-f076c1e4e9df",
      "2fa09b05-6558-4c82-955e-599f3f91df32",
      "67e89cdd-48ff-4d4a-9dff-1b855614c240",
      "93e18f71-8eb7-4732-90b7-3faf15136c62",
      "9d4e7944-9d35-4685-95e9-997b93eff082",
      "654b46e2-b801-403a-b250-971214146557",
      "2b04f138-959d-4b64-bf39-59bf61767d73",
      "X8324609",
      "7cf022dd-5d46-407a-a380-5b4553f41918",
      "4c09cfb7-4a3d-4fb5-9772-e99a4b2c6fab",
      "a0e6a72a-8be0-4d2a-a2d2-c9f952a22ba4",
      "719bde68-e4c1-4c05-9672-edb8cc6487f9",
      "2ab117ab-1b17-4057-8a3a-159eefc47f26",
      "8cfbd225-794a-488d-8c68-47abe6166934",
      "X8395669",
      "X8394107",
      "ad469c20-2500-4a3b-ac07-a4e79bde9f1b",
      "3bc6a4a5-48e0-4b78-aeed-b5692f700cb0",
      "9902f17c-42ee-43db-9a9d-66fcb10fdcaf",
      "28339f97-8e4f-4c25-a1af-c1ad5b112880",
      "de0d6e91-0121-4f2f-8c77-6e394d16b282",
      "64b0f90c-e727-4c00-ac2d-697a08bb2db0",
      "13b919ca-8160-4aea-ad49-6a139887cdf8",
      "1606da83-0fea-4659-b761-dcaea9c734a5",
      "d0e98018-072a-48d0-bcde-d4ca5059a7e6",
      "8fd85c8f-460a-466c-87ac-b9e203d24b4c",
      "fa014580-a349-4845-8d78-8262e8bd869e",
      "44a8538e-a3a0-4d30-b24b-3170fa133db8",
      "5ef92569-ff2c-44f2-b96b-47555001358a",
      "b51c4b57-e15a-4e82-942c-66900503eeb3",
      "8174a583-805c-4179-ad95-5cb2cc44238f",
      "d113e12f-7381-4d83-a9a8-10e746fe0268",
      "97593bf9-e4d4-4467-bce2-ec3a4001ebc1",
      "9f4201d8-a247-47b2-abfd-1d0e85033964",
      "d591cd5b-ac8e-4157-ad86-5afab95f00b9",
      "ae34236f-2e25-4ce4-b051-989e7d8d584e",
      "852de023-bff0-43d7-9a91-88b360ff2a3f",
      "16ae48f3-f9ad-4c70-877d-912ec208626d",
      "8f2eede2-8f15-45da-819e-9f1b4f514f82",
      "95a61fb7-03a1-4c91-aca1-653044d1a95c",
      "X8380238",
      "3a5af436-6ca5-4314-87b3-4ddd45d7824f",
      "595b2827-6a82-41f4-85ae-3426adad2dd2",
      "f6067640-4d99-4550-9a39-aba260015c79",
      "34730c47-d698-4eea-b8be-3ba03908fdd0",
      "3a18143b-2fce-4d26-973b-6493f2adfdb2",
      "c5b5abe2-a298-4ab8-b2cf-20f70b978553",
      "fde04c14-e40d-4b69-83ea-3a2d664a31a1",
      "d0fae0e5-4b85-4227-a273-8862fce82eab",
      "23bcf40e-f692-4fe8-9b2e-86f506edd956",
      "7c189b04-7234-417b-b876-8db4d4b204d8",
      "7be2f663-e659-42e2-86d0-7ee1a7090dd3",
      "85367a9d-0f2a-4ae7-abc0-fa54806682de",
      "d673b1ed-f284-4e2d-b8b4-910fac0939aa",
      "5a46f370-cc32-4be0-9d68-1ed02373dc2c",
      "b18c6843-1fbb-407f-b523-eadae3d09e2d",
      "4d68cf02-d24d-41b4-9dfc-86625abfe62e",
      "e96e31ab-54b6-41a5-96f8-a595d14b197a",
      "4642fd2a-9740-4dbe-87f1-f5b670cb0c37",
      "d2ad4c1d-50cd-4d05-bb64-3253a2092715",
      "83a2e07d-ff22-46e0-9a1d-2ff8d924f908",
      "f64e5012-2845-45ed-a1ef-947683f53f3e",
      "854c2434-335a-42f8-adc3-9efeb962741e",
      "8a223af8-ae92-4939-9852-a53c37eac311",
      "X8380923",
      "40679107-ee17-4550-bc48-c2d1111ee887",
      "96a579d4-076d-4e68-bda4-dbc98c2632cd",
      "637e0484-187f-458d-9c16-b407a0145fee",
      "db4e4cf3-7d8f-46f9-8a78-8988d93abab3",
      "0ab3ad1a-92c9-42e1-8319-54d0847e82a4",
      "203759f3-85d2-4d08-9a14-7dea21b3d7b0",
      "329a008e-3c18-4b35-b8bc-f8905c1582bf",
      "fb787316-82bc-4359-a9d3-37cdf3a48dfe",
      "47d48dd1-5a80-481f-b298-d65b96c62907",
      "5e6a7060-af84-447f-b4f0-f2d2670baeec",
      "66714a37-b7a4-4805-80a3-cb88035bc2f6",
      "1c17fd13-b25e-4962-a039-834ab6b289ba",
      "7064f3d4-9d24-46e3-8d4d-bacf8104d8bd",
      "9a93bdc0-078d-4a02-86eb-f9eff1d652e5",
      "522dc1d2-d824-46ec-90c4-5cc4bfd83a53",
      "ae952142-a236-4622-a722-e0ec8a42ecf3",
      "88098e72-83be-4570-bec2-f84896ecd60b",
      "33e9b432-2170-49c2-a776-62140da39ed8",
      "c34d2fbd-2161-4072-9b6c-bb35d990bfce",
      "b36a6adb-216d-4134-99d4-815e199c4daa",
      "371530f8-549f-47b5-9b2a-704605b88b19",
      "12aef031-8de2-4596-ac70-c20de9b3d6dd",
      "e742fcf8-db50-4741-ad97-a6054270c729",
      "bcb4dc6c-922b-4556-84dd-b1c077806139",
      "5b12992d-4178-4b3d-874f-5f368600883b",
      "ed68846d-7bdc-4647-a45c-00409508a371",
      "1f0cccc1-46af-43b7-a9b0-ed524818bb9f",
      "6f8c35cb-6834-4b74-89c0-29c3697ea3df",
      "fd0609cd-4aa6-4d8e-99ed-7c77e36f3ff1",
      "1fbb1b97-a41b-48dd-b176-988bbd9cf2fa",
      "5fbc081e-c1cf-4cf4-9171-5e50a6c7f826",
      "8dc83fe9-8614-4cd5-b47b-db7afe138ec5",
      "0a5924ff-3bea-461a-b0ab-08e23cb7d690",
      "1ee7e975-a839-4825-9ede-486ade2f06f9",
      "d5e391e6-6d22-4553-a735-2785d25aaaa6",
      "f2c30a98-b543-4ddd-a626-c5d55f061ba7",
      "40a626c0-a004-4570-a05b-7f66b492f045",
      "e615495d-03f0-40c0-8d6c-e2fa3e7011d8",
      "33804aca-6df8-4712-99a6-1dde81bcc424",
      "d93f0a27-3e6f-4140-b515-88edd72799ca",
      "cd6e8872-995a-4e8f-83ea-25496f091b82",
      "a451c9ef-44ad-4e5c-a187-72a1110c9968",
      "e0ab7043-91ab-4e0e-9c16-a5b27fc6ff9d",
      "8fe8d7be-a18a-4548-b158-755413d17382",
      "b1664677-7758-4e64-b0cf-d2dd52bf1eae",
      "6d72c618-ade9-4152-8062-fdc655e136ab",
      "055fc1ff-030f-4cb2-a54d-1f6ac52a57f0",
      "8599f58a-07d3-45c2-ac29-094b5fda1318",
      "a32a3c1c-e2c7-4dfc-a3da-65ecb350358a",
      "de5cb890-2081-48af-9d53-d9849f9619f2",
      "a83df42f-1159-4af4-9b99-ba6da1d375c5",
      "2333be36-cde2-4f21-b11c-238cb7414f94",
      "b8743811-226f-47e7-8401-d5912e457af3",
      "d0574e7b-d683-4ccc-b666-ba90bcf1f13b",
      "a78041e2-596e-4743-8da5-c7ca5adc2aab",
      "6e145b5b-ec7f-49d9-8af1-994a97683511",
      "cd93f08e-4c0b-4e56-98c9-a4c596d6077b",
      "9d9dbfbc-da72-4141-9e8c-4796960cc3d2",
      "a732eaa9-d031-45b3-bf29-95e27cdea009",
      "cfcbd4b6-bb76-4101-b9b3-ce94da200781",
      "4a2be8ab-2fc1-4c71-9295-721eff5887ab",
      "e084e8eb-b1b8-4d24-9186-65f72513430c",
      "d4720488-13b4-4984-bf28-937fe754636b",
      "9ce51a6d-646a-43aa-944c-cb9e9a488255",
      "a7ab182a-2657-4fbe-bde1-97ae71d84b9b",
      "5b3a2e85-d1bd-493a-85c1-f1e1e1db4c89",
      "622ca6c5-f599-4ebc-9b4f-f2b999a4d8c2",
      "ec10ecd3-4b61-40ae-85e5-7edc97823681",
      "9d039a36-a927-4b73-9c0e-5dafef0c93e1",
      "cdc3d541-8374-48d7-a2f3-8aaaa829ce8d",
      "6c0fe5fa-6afa-42d7-9378-207125a7f91d",
      "859233d6-afe5-44c7-b17a-cbf1fb93c5c8",
      "90b7661f-59f8-49b6-bc31-0f225a52ce3c",
      "4bcfaf8e-94a0-4984-9c02-0acf1e3fb3ea",
      "2c05c589-c34a-4c93-9672-dde0179152c6",
      "1b421a99-2a92-433c-8d70-ca097d87ae20",
      "02ec0488-5d81-486b-a9c7-55480c8548ec",
      "4ea834b1-974e-4ee6-b59d-367bbeb391a0",
      "7d25b5e5-2388-4a9e-9771-0beab2770d3d",
      "d1ea7df2-4e5f-47b4-bbe0-6362a07f282a",
      "246eae8b-79b9-43ae-beb7-6a3d33161d3e",
      "6696dc52-7e02-45db-9c24-9e07db28c65f",
      "86f118ae-2225-4927-a310-988fa3a63282",
      "47f2cc9b-1669-4c2c-bbf7-4c322d17021a",
      "f0f612fe-5d5c-4ff3-a523-95b5f0f2ff7b",
      "705b09f9-a227-435a-a171-95476145531b",
      "ba4abd22-418d-45dd-939e-628a66f45427",
      "1c96a8ea-e7c9-428f-bd99-c7cefab02d68",
      "5df5252b-63e5-4161-b495-0d9665e30eb9",
      "983aa1c3-5d2f-4b44-a57c-d791b06e6c6a",
      "74c3ec76-ac4d-48c8-8e6a-5b9af967f29c",
      "bfe43d8d-0a3b-40ba-b5b1-5a8d2cc5bfb2",
      "c562b113-b533-4a46-876e-00f9fd7a57f4",
      "dd3e3cfa-bba7-4039-8e33-205e62cf964f",
      "X8379690",
      "75927f13-1ada-4959-8ca8-8cd11cc06643",
      "5f6b5c55-eaf5-489a-8f6e-171444b8a8f9",
      "9178a002-0d7f-4074-8123-a949b2bed7f5",
      "b1e8f757-d674-40a3-a206-8cde2a53ad76",
      "f37407c5-0211-433a-bcd7-01275075ca56",
      "582c29eb-2f48-42c4-9e2c-4db395fefd6b",
      "053df3f9-8fd1-4ce4-a238-009a7dbe4276",
      "X8766594",
      "5cfed324-a088-4ad2-b85d-0fb124a1cf82",
      "0001b89f-eefd-4065-a090-96d96120abb4",
      "fbde06e8-ef8f-42bb-b101-a1fcecbb1e16",
      "db8c8926-052f-4b30-8a44-ece71e9524bb",
      "e9362e4b-8d6c-479e-9569-eb1142dd21f6",
      "6f9ba625-42b9-424f-b521-5c8f91d2ad60",
      "8de41316-96ea-4daa-b552-482cf70c481d",
      "eaf31c1d-38dc-4ac3-b144-d652f446b1d7",
      "efe0ebad-da55-4932-803b-b261360df3ec",
      "240339e3-56f3-4ed0-9681-4dc8a731e663",
      "fee54cbf-7dcc-4e1e-861b-115575de02f3",
      "677efea9-934b-44ed-8446-fbc5284ca602",
      "5efdc52d-2cbc-489d-9e97-99d7e31ccd33",
      "93a662bc-78f9-4d30-a726-d714fb1f9cfc",
      "f45e1304-e264-47e7-a106-b01ba1a456cb",
      "1575562b-b007-4f1c-ac55-42938506eacf",
      "bfefe8ef-f27b-416f-9ab1-a531754e7404",
      "d5e60ec3-707f-4ae9-b53f-c05fde459da6",
      "a4f067e1-fe69-4863-982b-742aeaea5551",
      "803167e9-2bb5-4342-8df8-8cc59fbdac49",
      "0438b2c2-ea11-44ef-a360-3afc5b164c8e",
      "089d7944-6c43-4ca7-ae2e-a0acfb275fbb",
      "f335a50f-6121-4e06-8514-7fc99c2ae7e9",
      "1c8a4529-a064-403b-b902-fd6cb7bc355d",
      "e0fb716d-6af2-4684-b74e-ce1f6f146ba5",
      "356a3126-d5db-4748-822a-a390f85b3190",
      "X8365360",
      "bfe35327-a9e2-4062-ac0a-234ef34df805",
      "5af51416-4c22-4bde-a449-dba07d507d6d",
      "72130c0e-5252-4884-9c75-7bba3c5fd870",
      "eb29401d-7ab4-4d40-8f7f-d1d21a1d37b5",
      "d710fb45-ec68-4e1a-bd23-e1dae80623f1",
      "fb984af6-3698-452e-8b2d-f6df5ea6ffb8",
      "ec659f04-01c7-4b0b-850f-a1647171fdd9",
      "1597f2de-b6d7-45f7-b28c-3523a4cff7d6",
      "e38aab91-cafc-430d-9c98-7c0d4b3028e1",
      "ae719f44-9691-494a-be16-5f69e00a5b32",
      "3ff9ddf8-ec4a-4a9a-a5cf-79001e4c315c",
      "96995d78-9d0e-42fa-b112-746f41e042b5",
      "88afc6c1-e2bd-42b7-a004-44e213a203bd",
      "4129bb63-9712-48f7-970a-7630338283be",
      "dce13590-6fa7-45e7-999a-8859fdf30ef5",
      "X8379067",
      "9af19ca3-7b5f-45fa-b9ad-1e59bc2fb309",
      "2c1bd3fa-4be4-4bd7-a98c-2968200569dd",
      "1722bfbc-50b8-4760-87f2-1ff0b9b9d63d",
      "36709d54-b1d8-46a7-a2c0-fcd0d15560e5",
      "5fcb5192-4d62-40a2-8ebb-1d3d28c6e9a4",
      "1da11877-f745-4590-b0d6-27efa9b121bc",
      "2176dd0a-3897-407c-9844-a3438929489d",
      "X8351293",
      "4ff6a89a-dd1a-46cf-8b14-82c7d44b867a",
      "5fc06e6c-9c70-4a5d-9202-09b7a44ca5d5",
      "4e6925c9-2a83-4fcc-afdd-9f7d20fb03c9",
      "88ed861e-e7ea-445d-b286-1c68c4408de1",
      "2bb85c77-daf9-446d-94bc-c3a2a06722b8",
      "X8379068",
      "b82c82b3-2b82-4ab1-8ec0-adb2062ab680",
      "34b77ad5-c704-4357-ae4e-85800fb0adda",
      "83885e08-3f6d-4b52-bcc6-f11db17f69c9",
      "97350752-c017-4a06-8c04-d5e810ab4eb6",
      "5af7bbd3-96d6-463a-b3bf-6554d3341a19",
      "fad23c33-badb-44d9-94d2-400e0777e3f6",
      "71246058-c90c-47c3-8a68-d7ceb07086d0",
      "d7ad8f6c-45d0-4f2b-8c68-070709dd95b4",
      "7fd37bf2-a081-4157-8cf6-191cd8442ef2",
      "b132fe84-d01b-41ed-b7cc-a0d6d5556bc0",
      "a5a7c76f-065a-4bd8-9bbc-48628bd6dba1",
      "abe0ad64-b692-4699-8220-bfa0c17c2537",
      "418920b1-f56d-4b47-9b2a-ba0081b04dcd",
      "45239e20-8c20-4e39-8ceb-e4d40be34c64",
      "31b50084-4391-444d-85ee-0a5fe9917927",
      "5bfbbc1f-83b1-4be2-a363-43f737794fc8",
      "c6e55d19-6641-4a18-85ee-5362031efe93",
      "bc18be68-31fd-47f0-861a-3c2d65ee798c",
      "20c3a077-381c-458d-adb9-3c507b179a12",
      "b8693d16-ea72-4a6a-a9bc-e3088db61c43",
      "4fc6a71e-0a9c-4c94-ab86-e87f48f33a20",
      "85bf7061-a555-4939-a583-5ea3beec0174",
      "bb7458c5-d600-4930-a13f-3e09b8d1b43b",
      "3f583fbf-5f55-4f46-b552-5af57b7d8e21",
      "662d7d41-1968-43bb-8557-d9c577e4c912",
      "0b57fc41-2f32-4b67-aa63-5c476c91ca20",
      "74957180-8152-4bac-ae96-15f05bd5b276",
      "846c989a-4d66-4e02-b858-ec0f24864fcb",
      "a79ffea3-89e9-40eb-b671-cbf7c3839ae7",
      "408a0511-2bb8-4c67-9df4-dad260927618",
      "14d6c6cf-2120-4e49-ac68-ab9fd6d4c101",
      "0c63cfab-61ff-4418-b3b1-ec14f05b4fb7",
      "bf7eeb6d-d3a4-41ec-9583-ba6256aa3d3f",
      "fadd9d88-7d5b-4a4c-99af-4bcc846551b9",
      "7e11c47d-aac2-46d6-a56b-c72e1766e3e8",
      "07ab0966-4aff-4ee1-a832-12785fdab55f",
      "09bb9bb3-ed3b-427a-93da-3dd7c35be26a",
      "X8621510",
      "X8368026",
      "fb52addb-544c-41ea-93e4-1ac7c8c407a3",
      "2e2234b9-8dbe-4282-80b4-6e51f21429a5"
    ],
    "name": "Chaussures roses",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "7999a6d1-c9b3-4b89-9780-793fe2e63534",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "",
          "follow": true,
          "h1": "Chaussures rose Adidas",
          "index": true,
          "metaDescription": "Le meilleur des chaussures rose Adidas est \u00e0 d\u00e9couvrir chez Decathlon. \u2705 Livraison gratuite \u00e0 partir de 29,99\u20ac \u2705 Paiement 3X CB \u2705 \u00c9changes et retours offerts",
          "metaTitle": "Chaussures rose Adidas | Decathlon"
        }
      }
    },
    "translations": [
      {
        "label": "Chaussures roses",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "PRODUCT",
      "localDescription": {
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRODUCT_NATURE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "product_nature"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "GENDER",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "gender"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "COLOR",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "color"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SIZE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "size"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "e44d7332-1e37-42d8-9ec8-b40c094c375f",
    "htcArticleId": null,
    "id": "79aba52d-8e41-4e53-b868-793fd47d63a6",
    "itemIds": [
      "161592"
    ],
    "name": "+20\u20ac offerts en carte cadeau",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "79aba52d-8e41-4e53-b868-793fd47d63a6",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "sport-10-20euros",
          "follow": true,
          "h1": "",
          "index": false,
          "metaDescription": "",
          "metaTitle": ""
        }
      }
    },
    "translations": [
      {
        "label": "+20\u20ac offerts en carte cadeau",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": false,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "PRODUCT",
      "localDescription": {
        "fr": {
          "description": "",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "GENDER",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "gender"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRODUCT_NATURE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "product_nature"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SIZE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "size"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "3d731a6a-b843-4bc4-86c1-e46f0255b95e",
    "htcArticleId": null,
    "id": "79aed997-9600-44cb-9bee-72a551f46fdc",
    "itemIds": [
      "300399",
      "301389",
      "337007",
      "143671",
      "1eec1b5f-4428-4985-a208-47a029711a06",
      "147334",
      "301400",
      "39dd112f-e8bf-4ff9-bb75-086cdd1bda0c",
      "330198",
      "300212",
      "123189",
      "300234",
      "105787",
      "300015",
      "307737",
      "1c9b8a59-79a5-44ae-a69a-bbc8703aab9d",
      "144541",
      "146972",
      "133486",
      "300411",
      "334797",
      "115787",
      "300213",
      "304954",
      "300235",
      "300246",
      "305945",
      "300379",
      "301358",
      "307826",
      "307837",
      "2389",
      "306638",
      "7724",
      "146951",
      "144542",
      "331531",
      "341475",
      "167257",
      "dbf5542c-4ca7-4b3e-9f13-a53fb917b4ad",
      "147336",
      "303800",
      "300412",
      "301743",
      "346799",
      "104447",
      "2400",
      "300115",
      "333148",
      "300247",
      "300489",
      "2445",
      "347119",
      "307805",
      "343731",
      "331895",
      "340145",
      "105911",
      "347801",
      "105867",
      "304714",
      "300116",
      "300248",
      "151792",
      "163431",
      "330400",
      "311953",
      "47e00a22-88c3-4fb9-be2a-1acfc17aa3cd",
      "301723",
      "123248",
      "X8165862",
      "302625",
      "X8185013",
      "300359",
      "304639",
      "2447",
      "142587",
      "165599",
      "347737",
      "9b29b258-1dec-4438-97cb-028e7fd7d05c",
      "305839",
      "2448",
      "2206",
      "335935",
      "123239",
      "300229",
      "165601",
      "173015",
      "332966",
      "330799",
      "333219",
      "300219",
      "172597",
      "143668",
      "341426",
      "113605",
      "344858",
      "344528",
      "312309",
      "X8185017",
      "105906",
      "333408",
      "b402a620-f37d-4c0e-8d36-919e08bc6f9c",
      "e1cc9ba5-cbdb-4977-94ac-83b976397b2e",
      "f2d9b7be-6d8b-4307-8834-ed7642586538",
      "2cb4f546-d9a1-4287-a34b-b3abb1eeb928",
      "167717",
      "343508",
      "a8db17d5-3352-41b4-b3d9-b4f8dca35c5e",
      "14780",
      "de27ba48-1b48-4d3f-bf46-9b49a63bc9c6",
      "X8150404",
      "f569edff-1049-411b-9cdb-6e0996ea3969",
      "f84009e8-4a9b-4f21-95f8-55d29a5fbce4",
      "10174",
      "89584769-3300-470b-b1ac-ad3ef6093faa",
      "f58010e8-3ae0-44b9-b071-7a6f82dbc375",
      "5244239f-eb5c-46fa-8104-a4b7f611d715",
      "d46c106a-b102-4626-a2d1-1e97a8702e41",
      "4a94616c-51c8-4c69-982f-90c36b593163",
      "337080",
      "aa1cd5f0-62a9-4ff3-8976-6013570fc42f",
      "307083",
      "305170",
      "307095",
      "30b31760-7d30-4840-b62a-716e29a389f5",
      "305171",
      "2689dded-94a4-4060-86aa-6226cc2dc820",
      "10212",
      "c623f669-99a3-4387-9773-b3743185a861",
      "325193",
      "2090",
      "f140f858-416e-43e6-8568-a218c5e39a1e",
      "11248",
      "3dd826fb-9272-4ae7-8847-abc37d337b22",
      "325183",
      "300291",
      "300192",
      "10215",
      "323491",
      "300281",
      "300050",
      "104173",
      "329970",
      "325163",
      "313184",
      "106285",
      "306672",
      "329684",
      "10843",
      "123192",
      "146193",
      "300194",
      "2391",
      "313196",
      "106286",
      "8b34397b-ede0-4f1d-9c67-2f770832db2f",
      "3392",
      "b0fed604-1f29-4743-888e-94fecf91934b",
      "307146",
      "307157",
      "1902ee1e-a0e8-49e2-99d7-d6344c129d3d",
      "300184",
      "300096",
      "2392",
      "106287",
      "123271",
      "7056",
      "105792",
      "300250",
      "324220",
      "300394",
      "305971",
      "300284",
      "336595",
      "300086",
      "300097",
      "306653",
      "146691",
      "85bf3be5-f3ff-49d7-8d11-8dbc50a1a56f",
      "123371",
      "149892",
      "325431",
      "324474",
      "307677",
      "147484",
      "731f2ef2-dfe1-4ba6-9f9d-8cdb156f6d04",
      "103242",
      "333274",
      "324585",
      "300286",
      "305632",
      "324398",
      "305115",
      "2098",
      "11706",
      "178153",
      "fd71492f-2345-4680-9089-89e5cf0180fe",
      "169067",
      "300473",
      "300121",
      "2451",
      "67d2f8d8-f22e-4c47-ab6d-dfeb3f4e3eb2",
      "128005",
      "X8199043",
      "307767",
      "159971",
      "X8200484",
      "146672",
      "144285",
      "d7c36143-80ed-4283-bee0-03eddf83a362",
      "336510",
      "169068",
      "2452",
      "152591",
      "159972",
      "9987",
      "333431",
      "333332",
      "147487",
      "333365",
      "105885",
      "300233",
      "300123",
      "301575",
      "300486",
      "324576"
    ],
    "name": "Boutique Coach Tennis",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": "79aed997-9600-44cb-9bee-72a551f46fdc",
      "linkedCategoryId": "79aed997-9600-44cb-9bee-72a551f46fdc",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "",
          "follow": true,
          "h1": "Offre coach Tennis",
          "index": true,
          "metaDescription": "D\u00e9couvrez notre offre Artengo pour les coachs de tennis ",
          "metaTitle": "Boutique Coach Tennis | D\u00e9cathlon\n"
        }
      }
    },
    "translations": [
      {
        "label": "Boutique Coach Tennis",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "PRODUCT",
      "localDescription": {
        "fr": {
          "description": "<p>Indispensables \u00e0 votre confort et \u00e0 vos performances sportives, les pointes de saut de notre catalogue vous garantissent une adh\u00e9rence optimale pour le saut en longueur. Avec des chaussures l\u00e9g\u00e8res et techniques, vous b\u00e9n\u00e9ficiez ainsi d\u2019un \u00e9quipement de qualit\u00e9 pour effectuer vos acc\u00e9l\u00e9rations et prendre suffisamment d\u2019\u00e9lan avant votre saut. De plus, les pointes de nos mod\u00e8les seront l\u2019occasion d\u2019une meilleure accroche sur piste et contribueront \u00e0 optimiser votre effort de course. N\u2019h\u00e9sitez plus et atteignez tous vos objectifs avec les pointes de saut Decathlon !</p>",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "FIRST_LEVEL_PRODUCT_NATURE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "first_level_product_nature"
      }
    ],
    "hierarchicalParentId": "3f64f214-c734-4733-a4fa-277595c32e2a",
    "htcArticleId": null,
    "id": "79b389d6-1b91-4948-89f5-fcc48b4c2079",
    "itemIds": [
      "302412",
      "312206",
      "304240",
      "1290",
      "306369"
    ],
    "name": "Saut en longueur",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "79b389d6-1b91-4948-89f5-fcc48b4c2079",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "",
          "follow": true,
          "h1": "",
          "index": true,
          "metaDescription": "D\u00e9couvrez nos pointes d'athl\u00e9tisme de saut en longueur Kupima : Id\u00e9ales pour le saut en longueur, elles conviennent \u00e9galement pour le triple saut.  Venez les d\u00e9couvrir, au meilleur prix, sur decathlon.fr\u00a0",
          "metaTitle": "Pointes  Saut en longueur Kupima - Chaussures Athl\u00e9tisme | Decathlon"
        }
      }
    },
    "translations": [
      {
        "label": "Saut en longueur",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "PRODUCT",
      "localDescription": {
        "fr": {
          "description": "<p>Cette ann\u00e9e, \u00e9quipez-vous pour affronter l\u2019hiver avec Decathlon. Vous d\u00e9couvrirez ici toute une gamme de chaussures hiver homme, pens\u00e9e pour vous. Hautes ou basses, celles-ci sauront vous accompagner dans chacune de vos aventures, quelles que soient les temp\u00e9ratures. Lors de vos randonn\u00e9es, trekkings, ou encore \u00e0 la chasse, isolez-vous du froid gr\u00e2ce aux chaussures hiver homme. En choisissant la paire adapt\u00e9e \u00e0 vos besoins, vous profiterez d\u2019un produit dispos\u00e9 \u00e0 vous amener toute la chaleur souhait\u00e9e lors de votre sortie. </p>",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRODUCT_NATURE",
        "preselectedValues": [
        ],
        "sortType": "ALPHABETICAL",
        "value": "product_nature"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SPORT",
        "preselectedValues": [
        ],
        "sortType": "ALPHABETICAL",
        "value": "sport"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "COLOR",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "color"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SIZE",
        "preselectedValues": [
        ],
        "sortType": "ALPHABETICAL",
        "value": "size"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "ALPHABETICAL",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "0a273df8-b5fd-441b-a4b6-74fa65f4cdd7",
    "htcArticleId": null,
    "id": "79b90be1-5170-4f57-a885-b9f2eedcf645",
    "itemIds": [
      "304986",
      "X8674465",
      "X8777855",
      "335920",
      "X8777856",
      "312238",
      "894f37d3-4aeb-42c6-bd63-45cac57e3d17",
      "143765",
      "133766",
      "21552bd5-b25e-425a-ba54-5f5d81d3860d",
      "8ae063fe-827b-46ac-bf88-e0a3ec999cc9",
      "143766",
      "b551597a-76d6-4624-b9e3-2f62878c0fb0",
      "133825",
      "1375db15-520a-4fd1-ae0e-fab4e19f248a",
      "6b525dfa-58aa-4fc9-bb62-3712855480a8",
      "301819",
      "6569d5b2-262d-493f-b572-4bc6b3341961",
      "62bbc610-1e57-400f-a05a-fd65c326f7fc",
      "28b16eda-21d1-4b3f-b802-e535a41838fe",
      "96a579d4-076d-4e68-bda4-dbc98c2632cd",
      "307071",
      "11860",
      "307054",
      "c116bba8-f04d-4edc-a875-773ac570fdb6",
      "002d2164-587c-49d8-b364-ab4da1c67341",
      "117386",
      "X8781170",
      "X8401362",
      "94d004ec-43b3-4b9d-be3b-a72352fc9a03",
      "10847",
      "332020",
      "338961",
      "335499",
      "X8674464"
    ],
    "name": "Chaussures hiver",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "79b90be1-5170-4f57-a885-b9f2eedcf645",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "",
          "follow": true,
          "h1": "Chaussures hiver homme",
          "index": true,
          "metaDescription": "",
          "metaTitle": "Chaussures Hiver Homme | Decathlon"
        }
      }
    },
    "translations": [
      {
        "label": "Chaussures hiver",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "PRODUCT",
      "localDescription": {
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRODUCT_NATURE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "product_nature"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "GENDER",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "gender"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "COLOR",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "color"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SIZE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "size"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "84bc98dd-c5aa-42e2-8299-d181dc2854ed",
    "htcArticleId": null,
    "id": "79bc5df3-555d-4e0d-b2c1-717da8d24b1e",
    "itemIds": [
      "304199"
    ],
    "name": "+12000 points offerts",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "79bc5df3-555d-4e0d-b2c1-717da8d24b1e",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "sport-8-12000points",
          "follow": true,
          "h1": "",
          "index": false,
          "metaDescription": "",
          "metaTitle": ""
        }
      }
    },
    "translations": [
      {
        "label": "+12000 points offerts",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "PRODUCT",
      "localDescription": {
        "fr": {
          "description": "Pour des entrainements complets, d\u00e9couvrez nos rameurs reconditionn\u00e9s pour br\u00fbler des calories et am\u00e9liorer votre condition physique \u00e0 domicile.",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRODUCT_NATURE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "product_nature"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "GENDER",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "gender"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "COLOR",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "color"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SIZE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "size"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "9771476b-42ac-43f6-a15a-7a86cebc3e7e",
    "htcArticleId": null,
    "id": "79bdcf63-d19f-4e58-a22b-e8b0f686b3c5",
    "itemIds": [
      "4e6b6dcd-ae51-4d70-9e81-558b3f38a164",
      "13255377-a55f-4089-9836-84c2744d035a",
      "9cd599c6-7646-479f-a322-c2de0f3b20ad",
      "ec1ab506-f586-4b6c-b370-00d16bbf48c8",
      "9de300d5-5cef-4062-9ac3-0be05c0dfbd0",
      "8aabd1f9-aa3c-40c4-ba76-08d7f7a1f1f8",
      "6ae87b7a-90ce-43eb-979c-02b1df03fb46",
      "0ac9fc99-cb44-469b-a2ad-68ea3e8f81f6",
      "2a7bf73f-61ba-4cea-8e18-ca1e3f0b1d20",
      "1a06b63a-0a1b-4ca7-b451-d7a32eec2e4a",
      "c75b1cab-961e-4edc-a713-322c8564eacd",
      "837b49c7-a52a-48be-b345-a793ba556603",
      "62f6be25-da61-423e-b428-e3eb4ca763bf",
      "d3eb2eb8-c381-410d-8be5-db7c8e6761e3",
      "83034a48-8a60-419f-8a6d-deb4e4da1dd8",
      "afe6da56-f9d1-477a-b844-25c7d98dc95a",
      "0630bcbf-1d0c-42b4-a258-db5ef7e824d7",
      "f775c163-1df9-4a05-90c7-937cd5b1aa27",
      "ce3f56bb-cdd6-40a9-a9cd-82c61dfd859f",
      "3b2f7a9f-f519-4223-b9f2-cd9b3f185e0c",
      "5a0f378c-6f1c-40ae-941b-9928546e9f35",
      "f379e747-4a66-4d61-8438-84d83f63f93f",
      "facfef2f-3569-486d-8a1d-924ba24dfbee",
      "4e08ead8-04de-49bf-8d5b-6c5db2b6bc0c",
      "fef9881c-6d79-4152-8409-26280bc6dcb4",
      "bc2466b0-eea2-4ca6-a8ef-6acd95a33bc7",
      "406f08bf-4459-4483-af77-0e42151d0dce",
      "d267fa12-d1e3-4c16-b57d-88bec1f53801",
      "88ef2854-d226-4ef3-803a-b392ad643e12",
      "6ad7c531-b49b-49c9-8f98-4c5e3bd60109",
      "64abb742-16ff-4ba7-8d25-56980c30e817",
      "c78d07bb-56f2-47c8-ba06-2e40a4c4602c",
      "f3f13f39-3826-4555-aba1-84a9b3003c88",
      "7821079e-4bce-4f79-bd2a-208d815b4e29",
      "f12302a7-e7be-4d75-9ba2-fc99fd1dec99",
      "0241d66b-795d-4264-a3f7-5ac4f4203653",
      "7b778fc7-96cb-4d24-8647-5a43d20c2e6d",
      "c390a171-6cf5-4208-8473-f51c763d1590",
      "d26fcfc7-9780-406e-bcdf-3693c81fb43c",
      "e8fa1079-2806-4ac7-91fe-a6f346955910",
      "87e3b830-8210-43a7-8727-86a30f0032d8",
      "9e588211-259a-4ff7-a0f9-a6c646098964",
      "ba78efcd-5bcb-4ce7-9c9f-1490f147e131",
      "355a5084-7100-4925-982e-deb90f86a4b4",
      "0f3f780f-e3c9-473b-8f20-299e9887b67b",
      "719d3375-22ca-4f14-94c0-8ece41bdcee5",
      "266a3b24-9eb1-410d-9e3e-cff542ba4f71",
      "0db73d63-5be1-4f18-8097-dcf63e97d524",
      "effa5e3a-1d5b-42c4-9dbd-687a9114bd1a",
      "4f86bcc8-16f9-47d7-a9c7-fab009de3519",
      "ea511953-d7c6-4d1f-afc5-a4c1629b1208",
      "4e8bc5d9-5d87-44ca-8b5c-1f302d93e6d0",
      "d5b78676-7fd5-4e5f-a7ec-355564672424",
      "b75af7e4-775a-473b-a030-05649e7b6359",
      "6a84b340-4cd4-4be3-8687-ecdc5fb01c1e",
      "36b72f86-8678-4e56-a498-3e485b599728",
      "51971103-e365-45a6-931f-a34468b2bf91",
      "3fa98228-9b0c-4730-b58c-11dc12939dde",
      "fe72e9bd-8f7c-4a3a-8283-3f7f9ffbef4c",
      "6ec2058c-d1f0-410e-92f1-71520e8be49f",
      "fc8b9523-b9c6-4ef9-baea-6cdf6383a4fa",
      "8e278ef5-bf7a-47c6-af63-720e5e213866",
      "45103d50-0da0-42c8-a578-d14be6876bfa",
      "837a45fd-bc70-44a0-b904-e567fdbe8b98",
      "d1967756-81b4-4935-9bd8-d5731866a309",
      "1fda6073-9c7f-4ff3-ac40-e18afa819659",
      "526ec62a-7997-42da-861c-bce37e0341ae",
      "e92c16ca-2ceb-4a55-84ab-3fa3970cc739",
      "1db79a99-3f88-410e-bd4d-8289e6a1ef77",
      "d4d7b068-b16f-43ce-a074-4901a46394ff",
      "c113327b-8d7f-4dad-ba9b-b119f74a9027",
      "c721ea19-f112-43d2-bd55-9804e62089f8",
      "b44479ce-22db-41dc-839c-88f8bea83444",
      "27551b2a-ec12-4594-b532-79bc42fc8ecd",
      "8a877c31-3e03-49f9-9630-930eabb54354",
      "8654c5dd-2dc8-4e36-9b95-f8299c3c35c3",
      "ed0d8714-d6f6-461d-946a-632490f16176",
      "e705c9f5-fd30-4d5d-a583-47155efe4f59",
      "cd810b1c-240d-4245-98ab-c0d4c9694357",
      "bef65b91-12f1-49c6-a9d1-3a11f7824835",
      "54bc65b9-3949-4fc4-bbce-a3a3e11103aa",
      "154c45eb-d70b-4d3c-8e0c-d3f25defbeaf"
    ],
    "name": "Rameurs reconditionn\u00e9s",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "79bdcf63-d19f-4e58-a22b-e8b0f686b3c5",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "",
          "follow": true,
          "h1": "Rameurs reconditionn\u00e9s - Seconde vie",
          "index": true,
          "metaDescription": "",
          "metaTitle": "Rameurs Occasion et Reconditionn\u00e9s | Decathlon"
        }
      }
    },
    "translations": [
      {
        "label": "Rameurs reconditionn\u00e9s",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "PRODUCT",
      "localDescription": {
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRODUCT_NATURE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "product_nature"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "GENDER",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "gender"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "COLOR",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "color"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SIZE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "size"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "9e1a332b-9a90-4138-ab68-6a7e7c189af8",
    "htcArticleId": null,
    "id": "79c18939-ee59-41f6-96bb-f6614738746a",
    "itemIds": [
      "2321",
      "167013",
      "3d855974-670f-4552-a321-88e38d90956e",
      "145894",
      "307418",
      "100200",
      "167014",
      "344334",
      "307815",
      "169512",
      "169523",
      "330464",
      "145896",
      "164652",
      "3ec48f77-74d7-403d-b82b-6fd615ba6250",
      "164653",
      "165412",
      "351367",
      "169538",
      "c74e7641-951c-4893-b66e-955a2565e852",
      "df140905-75c9-4c15-bda5-ccb68016ad42",
      "304090",
      "307360",
      "bd36cb51-e25a-4b17-9060-8ec58e417dc8",
      "336483",
      "149891",
      "307599",
      "102361",
      "307325",
      "c2df2777-b117-48f7-b388-cb3057397051",
      "348644"
    ],
    "name": "Vestes Kalenji",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": null,
      "localSeoSettings": {
      }
    },
    "translations": [
      {
        "label": "Vestes Kalenji",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "PRODUCT",
      "localDescription": {
        "fr": {
          "description": "<p>Pour affiner votre silhouette ou simplement entretenir votre forme, le tapis de course motoris\u00e9 vous garantit un appareil de fitness performant pour tous vos entra\u00eenements \u00e0 domicile. Gr\u00e2ce \u00e0 des fonctionnalit\u00e9s vari\u00e9es, ces mod\u00e8les vous permettent alors d\u2019adapter la vitesse de vos s\u00e9ances en toute simplicit\u00e9 et d\u2019atteindre vos objectifs \u00e0 votre rythme. Compacit\u00e9, polyvalence, programmes de coaching ou encore connectivit\u00e9, il ne vous reste plus qu\u2019\u00e0 trouver le tapis de course motoris\u00e9 fait pour vous sur notre catalogue Decathlon !</p>",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRODUCT_NATURE",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "product_nature"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "89"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "201"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "388"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "STRUCTURATION_TYPE",
        "preselectedValues": [
        ],
        "sortType": "DEFAULT",
        "value": "206"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "2392c8a2-87ad-4156-a4ea-e2d2b349a2b0",
    "htcArticleId": null,
    "id": "79d0b26a-a1b8-43d5-8348-9a719e21e468",
    "itemIds": [
      "bafaa7c7-3ac7-411b-8cba-7f5a8ccb1f88",
      "f4befbb0-dd69-401d-af1d-6978a2249124",
      "0c180d8a-9846-4ee7-9e89-4eba135d3e01",
      "6c61aa47-74e7-48e2-89a1-f1ecfb5e645f",
      "2febfc06-c801-4708-8e99-fa2201e73d05",
      "7bb083b9-d93d-4416-bd10-70c6d158e0f6",
      "a03c1cab-6675-4f62-a88c-d5fa6050de97",
      "8c213e71-341a-4d0c-98cf-993fb92e94bd",
      "332024",
      "1a7cc8f6-2a2b-4547-a2cf-01ef8cb50938",
      "1ede6aff-cde9-492d-9d82-e99b53c490cd",
      "6f0751ca-6f7b-4b6b-9d2e-859c64d4a715",
      "e3a34ca6-dae4-4a6c-8a0a-ab4fb6596642",
      "73da2885-1e5a-4256-bdd0-33df7c12906d",
      "310641",
      "62a99d0e-000d-47be-8c4f-cfbc56a66ee4",
      "161031",
      "46c0d5eb-9344-469e-a56d-d18c2f67f92e",
      "3ff3fea0-709b-4280-8f6e-816e2141a527",
      "8719a9e8-96d8-4d83-8b7c-e117a123d9a5",
      "72ad1187-3ba1-4b53-a4c0-6ae451cd34dd",
      "4822e6ad-7315-4bf7-a135-01c197f7defd",
      "7b798bf0-be21-441f-bc30-7df898ec2c76",
      "304d6051-41fa-4b44-b94c-fef50430d5f5",
      "85eeca48-5ffd-475f-a6be-02041dc08fbd",
      "56e732b6-b921-4374-974b-0245cc8c75b9",
      "324129",
      "43509fc6-ff84-45b7-b7a3-d6c7c7f4b5fa",
      "0f3cc9b7-e06f-4a89-bcbc-d2e4125cffb7",
      "6eb23fe3-631b-417d-a1a9-2f8e5834bd08",
      "265f7cb8-b47d-458f-b91f-93ae2003e7a8",
      "eead640a-ed2e-4edc-a0a9-28efd59b4360",
      "c84da2e9-0ce0-4898-ae86-64a096fbbbd4",
      "4ddbb45f-4c8f-48b0-b386-be6eff657a5f",
      "0fe3415b-21a1-4a24-bdb1-3b6176f184b8",
      "ae76ed91-1eb0-4711-93c0-29294b5ce5c8",
      "94356515-ace0-484c-83a5-9470949f025c",
      "185332",
      "7f982a5d-3238-48e5-847e-bc8d9091c779",
      "455bf273-843e-49dd-a77b-f13fc48b7fb2",
      "53712795-fbcb-425b-aad7-f8a6dda1e837",
      "300689",
      "5c58b748-e6e9-48f6-ae09-7d69ee4b4042",
      "11426847-e934-4a39-af48-55580cee5392",
      "9ed2caca-345b-43f2-a59d-d453d8a14740",
      "6995fac1-5c38-4cbf-8ec5-a4134a52dc64",
      "X8660522",
      "a81a2863-a49f-4e80-92e4-15fb2897a722",
      "1dbf4f4d-043a-48bd-afbd-2ab529a5ccac",
      "300767",
      "7b7b2738-ce8a-485d-b53b-7b67d6bca55a",
      "be7a16ee-af42-454a-9327-c83c7ec42984",
      "10c771b5-9ceb-4c5c-9975-e40fc45ec291",
      "781924a8-ce9d-4295-9698-a11dd639a8dd",
      "X8660523",
      "a44570de-a8ff-4a66-bb5a-01e0985c69c5",
      "ad1b2291-43b3-401e-89f7-3497762e07d8",
      "0f9a56b1-f49b-4e35-b101-9f2a398b3366",
      "9c3c95d7-a946-4ba5-be09-2bab9269d5cf",
      "eab945c5-cb07-44e4-895b-f70d3ee0c62b",
      "68aa1a0e-fcb9-4f40-bb03-2c7440a79b54",
      "f26f4af8-a484-428d-9906-b728d337cf49",
      "7c33a6a7-d3c9-4a40-a8a5-ca0a87a9de4d",
      "a3771453-d6d9-446c-8a34-d3af8e85191c",
      "b21648e3-bb5e-4ad0-8eb2-52c444f723d8",
      "05eaeb7d-281a-4388-9056-186454111b0f",
      "345605",
      "192232",
      "5ef7e59b-31e9-456a-a28a-a846613dc91c",
      "328918",
      "316cf496-abe1-4175-b889-0ac7218f4e90",
      "a7c23e9f-a6a8-4655-be83-be7232092007",
      "X8660525",
      "32cab76d-f541-4156-a8be-3146261803ce",
      "65d1b24a-9ea8-47a4-a524-c195f9c84eed",
      "ed79b459-7b42-4c50-9de7-606e31f87e17",
      "8a8c2c0f-972d-453a-9701-5293fa4abaf5",
      "b59754c6-49c6-4935-a2f5-cda6da6a4293",
      "160872",
      "5511fdb1-73e6-4f16-937e-848506d23a86",
      "d8846964-bb1e-42c3-91c3-1d3e4b7404a2",
      "34c34f91-8311-4850-bc79-76cc83d127bb",
      "63b2556c-853a-41dd-a2f9-3ecbc956f916",
      "1059f204-fcf8-47eb-a695-8ae346ed2b7e",
      "ed108b29-fee8-4466-b4c6-4411edb4e3e7",
      "6108330f-a9b1-45cb-a0bc-c94365919873",
      "ce4bb4be-71e6-4a3b-a092-a4339547c282",
      "0fe646b9-4ec3-4a92-abeb-e0a53cef0e52",
      "01398656-1d0a-450e-aa55-899c3b0c39ec",
      "192234",
      "0634ae0a-c6e9-4db0-ba29-0cabc06c6f20",
      "fb747535-0f5f-4265-b504-32fa27ddd347",
      "6f67d393-ee77-475a-97a6-fde5181e229c",
      "bffada3c-cc3c-4b79-9306-f67477917670",
      "53406e95-2e85-4a3f-8bde-2ce7cb8f875f",
      "d174476c-fce5-47b6-9ddb-3c669752df68",
      "be3fdb4c-b0d2-4c58-987c-67702bde7d48",
      "ed048e8b-ff15-4ed1-8dc5-2dcd08f1202b",
      "eb06563e-5e78-4dc9-ae46-e08b427ac91c",
      "ef740baf-df77-4c0f-959d-8fce278cfb63",
      "ce7bd07e-b3bc-46e5-b5c9-1d1cbdbbd9b2",
      "f262984c-fbac-46e4-aeb5-cd7250537725",
      "7481106a-7f9b-4e73-9ccf-0c4adf4a263b",
      "55ed0c74-4491-48fa-816b-620d24840506",
      "dce23d4b-fd54-45b8-98fd-54f789c47227",
      "192246",
      "619a9019-9b5e-483c-b88f-14360e25a1cf",
      "e624f234-c6dd-464a-938c-57a19887bf10",
      "c3425625-495b-4342-b587-62a513fdad5b",
      "93a56736-ed62-4986-a2c0-84cd3e6d98f9",
      "8daca489-7179-4741-9854-0890c238f644",
      "500dee11-6cf6-483f-8b1d-c27e728be2b2",
      "9ce44c99-a393-4b31-be96-11d30931aac0",
      "924de02d-4ac5-4401-a162-4a6a94055491",
      "2f137613-5096-4452-944b-edbc4e93316e",
      "db25eabd-01a4-4fb8-8345-2244835fc80c",
      "c0beef5c-37a7-46ac-acbf-e8fff7e7c874",
      "0aea6511-322f-4d73-bdfa-3da214b7c051",
      "5b7e5a0a-f231-4640-8449-dd9c6ab0fbcd",
      "f29c56ba-d675-42db-9bc1-8e78a6710631",
      "7e56f77d-c384-45b5-8e3b-1f6c4411b366",
      "a7d605b0-fdae-47d0-978b-a4deac1c6c90",
      "bbbc4e6b-19e7-412a-8007-974ac43cc3dc",
      "28347ef2-0e18-440b-b2c4-1e541a9f3845",
      "b17b90cd-1765-4f6e-8563-f0c219c71fd2",
      "8ec3af67-b2c9-4746-86be-740be3c0deef",
      "57186368-f162-4f5a-a85a-a30d4dbb9136",
      "25373107-23d0-45fc-b967-a0424b88843d",
      "2e4dfbdc-1818-43fb-aa59-628680ef530e",
      "38a2ba74-4928-4c60-b5ce-a83502d7df69",
      "73f64fb0-863d-4783-bb11-f93ed653fcde",
      "1f03dd79-649e-4a7d-991a-9da9ebe32217",
      "d7eaf9bc-405f-43d1-8ed1-31d0a37cf02f",
      "c4a7ded8-e8d2-41d0-ab2d-e540fb274d33",
      "495027fe-ba73-4f27-a319-48723f99c823",
      "cddd361e-c15b-4983-878d-3c81816cae8a",
      "078960fc-4d53-4c77-8554-3ac9b78191cc",
      "6e43dbf4-8052-4291-9ae0-163776545697",
      "72e8212a-a4b8-4a5c-b537-76fff09ea1b4",
      "09256625-f709-4224-8bd1-a7e2c5628865",
      "ff0300b7-ab1c-4ef4-8d6a-704642ae1b1e",
      "cabea476-b057-4d82-87c5-fcb63e7a1c2f",
      "4b80d5d1-b935-4d32-8394-02ed0cd91102",
      "1b7fe18d-5394-42d3-8570-e663e58f30d4",
      "71b42fa7-8300-4b69-8c11-a0d9fd9b6845",
      "c7601cfc-706d-45bf-97ab-39f9980ab5a9",
      "4722a59e-3b3a-4f21-a4fb-80853788ff6e",
      "ac46697c-5f6d-4a57-9c13-7207d1a25b8d",
      "ba4324f1-043d-44e9-9b20-87c069f0c436",
      "3f978a4d-748b-426d-8392-558cefb19102",
      "52655470-c768-4137-b0d7-1aeff8673e84",
      "1663101f-5d9a-44dd-8acf-a24104f5f1e6",
      "c0bfa8f2-59d3-4a0c-98d9-801c02ef9131",
      "e0b3b397-1064-4324-8b5f-55e443f3cb68",
      "ca4bbb61-bbf0-4dfd-a6a9-5f1c709cda4c",
      "1de14b7f-c2a3-4d4f-844c-5eaa9b599923",
      "e7e4441b-e43a-4bbb-b2e4-77c50b0204bd",
      "aeb24fdd-2191-4f45-bc8b-47e2803c2620",
      "16c72c63-9741-47cf-afae-425219640931",
      "6069fad4-bdca-4663-8690-91d1586f1ec6",
      "7455754b-d5fc-45de-b22d-55e976f8a5da",
      "9acc1f3e-2148-417b-93ce-e9e916a05a4e",
      "2d9eca81-051e-48bf-ade0-f21e9de8b939",
      "1a33ecac-b491-453e-bc0b-e78b30c1ff59",
      "e7446561-0390-4466-bdf6-d7814af83912",
      "5973d7e3-f51d-4e0b-8573-f1588237b79a",
      "1c429cfa-776f-415b-b78f-8a1d2523ea7a",
      "e75c58e1-0e6f-4850-8718-eaa81bcbc780",
      "f6ee799d-6123-4b12-9301-16bac97607eb",
      "ecf6d18e-0e36-4a0b-bed3-b3c73233199b",
      "cb924ac7-41c1-4073-a0fe-c7a7ddf5e2c7",
      "350785b6-68f8-446e-bb14-5a7d3e2c3579",
      "f4b9c2e9-77c7-471f-bb5c-a1d8d91160cd",
      "7a577a26-48a9-4eb0-a040-8ba2b9058a55",
      "99b9d8a4-f67d-4be4-9759-99063afdc83b",
      "23a999e9-1fe6-4e73-b82a-3a314613f912",
      "a44ee2f3-016f-4c93-874e-9fa4756d3b0b",
      "140d7d36-e148-4923-a115-641f04b18749",
      "48b34a55-0707-464d-bea2-d25f98256d1c",
      "6696acad-eec7-4f02-8d3b-75ea6af70e23",
      "195816df-b95c-4aa2-be21-7392db3fac13",
      "d4e3058a-a34e-4d44-a5ee-e78836954ee1",
      "63c115ba-a05c-4977-8f8c-215241faa8f1",
      "338182",
      "cab47d96-f83e-40e8-aba2-93b0b4e309d3",
      "debe40e8-735b-4b55-9232-3fb96b70f060",
      "ec712a25-cfa5-48d5-97db-8a952f43aae4",
      "808b7630-2975-47c0-aaa8-2b3b960ee940",
      "b2b80508-4797-40f3-8a46-c2f908607bb6",
      "34910eb1-eb74-4e24-9445-d32943194022",
      "84d74068-4f89-4c65-8f17-bc49aaa91223",
      "324191",
      "09516a10-eb9a-497b-b193-154db6bf7c8c",
      "c65c8acc-a4d7-46b4-b7a5-e2f9a63b5105",
      "810e4780-d5f0-4e73-8053-ee39dc9ce76d",
      "39d153b6-aa1b-4bfd-9912-28dd754ee43d",
      "2910c12e-648f-4708-973e-fd0fcafea174",
      "291c5eab-3450-4c80-99c5-90df9b6049e5",
      "bf0e3331-3275-43ae-88e4-a7999bfc72e4",
      "496893cb-3578-4bbe-a9a6-33d709e98db9",
      "f257eef2-e766-4154-938a-2e9d7a0bfc41",
      "08cfc40d-ca05-4d7d-95e4-0ecf9e1244b3",
      "578e0a0d-1282-4117-91ce-11188f7147ab",
      "42819e73-668f-4165-b38e-582abe175a54",
      "6b1485bd-6780-41fa-b2b3-d5aa6d5dda64",
      "6e2036b4-04c3-411d-8e6b-70ddeb5826d7",
      "7eedac6a-ea4a-4189-aaa2-628d7f1e1618",
      "d220d729-5a93-43b8-94ef-09ec353cf91a",
      "f2a01233-eda5-4761-b023-8cc38eb1af45",
      "f37430cd-8eae-4efd-9bc3-51473d2c9ffa",
      "2fc262b2-0696-4e1a-9934-74afb8a832fb",
      "95ef274c-e74e-4ffb-a9a0-72d771536f9d",
      "bed599db-6b4c-4c62-83b5-0cd8aae4a92f",
      "ca66ed35-e4d9-4e45-b5a2-1451341ce58c",
      "13f07a9f-dbe9-4ce6-b4f6-3a2142a3c195",
      "a6520079-3131-42a3-ab2b-e62d54c47bcd",
      "877ec1f4-c4fb-495b-82d7-59ee1614979d",
      "092ea69d-a8f1-4f80-bb8c-c48a1ba24643",
      "e77745c4-d239-430d-a8da-28a6a77a159b",
      "79a5e3fe-30c9-4f9a-822a-c9c0a39fdab9",
      "64c361ce-466b-4c42-9c52-12a1c04688a5",
      "a87e1227-8b8c-4776-8d0f-a381991b729c",
      "c015a280-4d92-469c-8189-e770cdf9cdb6",
      "603c4754-bfbd-4535-96c2-b2dcd7656df1",
      "4e5ad285-0175-4af7-b7b7-75b296108fdf",
      "5519a9ae-e7e3-4035-93b8-a3c4a6e5fcbb",
      "d8dae934-7226-428a-b944-46b57b1c630b",
      "c2afc600-8928-41f8-936c-ad114380176f",
      "4a9373b4-6508-4018-9a31-4a4767d4f552",
      "7fbcb5ed-9f57-4588-814b-4d5c8ef4fe2e",
      "4929dd6b-2c89-47c1-929c-6ed612aae86e",
      "b4137ff6-6b2c-4aef-a322-3e27881e6772",
      "650dc544-9a72-4783-99e0-ad91e62f0c4e",
      "755b914d-502b-42e6-a019-55393e2797fd",
      "7daec5ce-7bb4-409c-95a8-a3f2de30c97c",
      "69651e08-de2d-491d-a007-e30508de88f6",
      "8edc2e2c-0bdc-42f0-a495-cd675bbfe014",
      "09591c84-be18-4284-aba5-2d512aedc7c6",
      "9f3fbaaf-dc4c-40bd-8e5f-52533dcdfb71",
      "cffd4628-6f0d-48d7-9a58-eadf555492b4",
      "1e8cc8c7-bf09-466b-8dbd-29ab93950a6e",
      "d07f63c6-c5d6-468f-a665-a0a6bd63b5bb",
      "c434a912-b8d8-4e24-a60b-2e4a6871b431",
      "c2fca96d-27fb-4862-96ab-5a8b34d2db69",
      "2c1ad85e-3521-45b7-85f4-564381a4bd96",
      "d4b035d1-517b-472b-ba0c-a58cb20b234e",
      "d5f6a0dc-9aa3-499c-88ac-18e074067824",
      "334580cb-a072-4082-a71d-56915f13d579",
      "9b96fc04-ea4d-4949-a5fe-bd9c86f21d32",
      "a17445e2-17b7-40f6-91f0-e6be75b2f367",
      "d3c5e038-4c47-4934-ab17-40b7654182a6",
      "f00e910d-4c4e-41e3-8771-17b5d364ca70",
      "7034d75b-610b-4098-889e-4d4959b63e10",
      "51702dce-3005-4abc-a57b-77f66e29ed87",
      "a5284c52-b762-4842-8907-0457ff739c54",
      "41aca76b-4292-4ace-8422-a8ccbf7249ac",
      "ee38a3cf-c2d2-4997-b518-e14228e5112f",
      "bc6c08ef-e6dc-4b44-87f3-0004d386ab87",
      "bf7f4e4b-7aa6-44bf-b73c-118c899b96a7",
      "bd25b454-2f79-4c11-ad92-865cd80a19b0",
      "ad382ae4-f693-47b4-acdd-d0019ef85534",
      "84e5fb3a-7ca5-4bd8-a1b7-f9bf61784c39",
      "3d62a9d5-a183-4d8e-82d3-a667a9994e52",
      "329423",
      "31293ca5-dce0-4523-ba97-214781bf9e6b",
      "2352f651-e378-4757-8f21-3ca0fd26fbf1",
      "361d0b8f-4cd5-47de-948e-83e326ba4023",
      "708dfacd-146e-4fdd-94b4-9930e79d6d76",
      "c31cab6b-88ff-4117-adf6-fe64edcbcb79",
      "04881910-1ebe-4baf-98e3-ed4f8999b254",
      "57a6ec1c-9a6b-4faa-814a-feb76206df15",
      "4af475b8-90ed-4e6c-a933-707ac71f742e",
      "148132",
      "42df3c3f-8df7-4096-8b3b-c2333a172f98",
      "444b7491-0368-4e7f-ac03-2165fe9b5ac4",
      "e90f866d-0775-44eb-81bf-001d0f4f2ddb",
      "504830da-8518-4752-8c86-4a567068419c",
      "08d67df3-9cea-4f63-8cf4-d7ff949e79ea",
      "6e2af78d-66fa-4710-b9e2-3db0f214c751",
      "f4d05cf8-c6bf-4e15-9d1d-a5891b8ae602",
      "91e1cb0b-fed0-421f-b5aa-30f2d34b559e",
      "cdc57401-e37a-4a23-a882-10c6562e1265",
      "36085b8e-d521-438f-9735-14664edadb8c",
      "2b0ed9d1-868a-411c-ab79-046fb92b15d5",
      "dbf1af22-c96f-41f4-8749-a7e43e7f8a97",
      "159393f8-b21f-4d5a-bc84-83f42bb9649c",
      "262a89b2-0c32-44af-94ad-a0625fe70b26",
      "0e0ec9cb-d356-43f8-9c36-1588cd465712",
      "cb24080e-708e-4bc2-862e-1800ab7a4eb8",
      "4370103e-a844-470d-aaf6-e9e9f0dccef7",
      "b05db65f-677c-454f-a7ae-db75a387d2d8",
      "81a508e4-4643-4d99-a6d0-9df821a2e89d",
      "833ec62f-b3bd-4e03-a41c-d0f6d3f30b25",
      "60f1bf5e-b055-4b60-832a-d81b36e287dd",
      "78e36764-fc75-4240-bbb8-6a5d9e17b716",
      "73cacdfd-5c01-473a-887f-b05eee774e47",
      "07b7175f-4ea0-4bdc-9102-f9c960522e27",
      "a4f5e4d3-0be3-4e0b-ac1a-3764c35078ed",
      "0dab2cee-c910-40bd-9afa-8c39ae2f7b53",
      "f8b598ed-4244-466f-a6b0-6163f73e0e71",
      "ec56b996-ad92-45dc-8284-6b85fb58150a",
      "345761",
      "af280614-c187-4565-81d0-2a1a31c4e674",
      "c4118d6b-dd59-4731-b6aa-668e06904600",
      "9ce429be-ffb0-420d-827d-13d7cfafee45",
      "127b5b17-af45-469e-afa7-c6739032fc4d",
      "16d48e85-0c9d-4378-bb20-b2928217c5bb",
      "c75f5e0a-9136-4447-a3d3-7e5a521f4405",
      "494ea502-bed0-4267-8461-309669f2cc1b",
      "e87354bb-9745-4101-8e36-f92d19f912bc",
      "aced697b-7ebb-4ca6-835c-9c390bbc5fb1",
      "ebb5e8d4-b710-415c-8860-2e730b39b170",
      "52937ef6-86c7-4222-b929-eeebc75b8952",
      "333684",
      "62bf9327-4feb-4839-9986-177b7ddd805b",
      "ccdd6ddc-91c2-4e37-9309-b0f5f60e60e0",
      "a0f0b642-3da1-4026-bbd0-c848b584393f",
      "dcef790e-a434-4c35-a295-df1b31fd5806",
      "7fd53bad-f613-4a39-b69a-04cec91f47b6"
    ],
    "name": "Tapis de course \u00e9lectrique",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "79d0b26a-a1b8-43d5-8348-9a719e21e468",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "",
          "follow": true,
          "h1": "Tapis de course motoris\u00e9",
          "index": true,
          "metaDescription": "Am\u00e9liorer vos performances avec les tapis de courses \u00e9lectriques Decathlon. Vous allez adorer les programmes int\u00e9gr\u00e9s de ces tapis de course, il y en a pour tous les go\u00fbts du d\u00e9butant \u00e0 l'expert. ",
          "metaTitle": "Tapis De Course Electrique | Decathlon"
        }
      }
    },
    "translations": [
      {
        "label": "Tapis de course \u00e9lectrique",
        "language": "fr"
      }
    ]
  },
  {
    "allSports": false,
    "childCategoryIds": [
    ],
    "displaySettings": {
      "associatedCategories": {
        "categories": [
        ],
        "numberOfElements": -1
      },
      "associatedSports": [
      ],
      "categoryPageType": "LIST_PAGE",
      "displayedInMenu": true,
      "highlightedOnUltimate": false,
      "itemLevelDisplayMode": "MODEL",
      "localDescription": {
        "fr": {
          "description": "<p>Pratique dans de nombreuses situations, le coupe pluie homme est un v\u00eatement aux multiples atouts. Dans le cadre de la chasse, ce dernier saura vous permettre de rester plusieurs heures sous une pluie battante, tout en restant au sec. Par ailleurs, votre v\u00eatement vous proposera \u00e9galement un coloris adapt\u00e9 \u00e0 la discipline, ainsi que de multiples poches afin de garder vos essentiels \u00e0 port\u00e9e de main. Pour la randonn\u00e9e ou la course \u00e0 pied, vous pourrez opter pour des coupe pluie homme pliants et l\u00e9gers. </p>",
          "searchAlternativeName": "",
          "surfooter": "",
          "title": ""
        }
      },
      "sportDesktopBackgroundPixlId": "",
      "sportMobileBackgroundPixlId": "",
      "sportThumbnailPixlId": "",
      "visualFilterPixlId": ""
    },
    "filters": [
      {
        "boostedValues": [
          "DecathlonPartner"
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SOLD_BY",
        "preselectedValues": [
        ],
        "sortType": "PRODUCTS_NUMBER",
        "value": "sold_by"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SIZE",
        "preselectedValues": [
        ],
        "sortType": "ALPHABETICAL",
        "value": "size"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "SPORT",
        "preselectedValues": [
        ],
        "sortType": "ALPHABETICAL",
        "value": "sport"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "COLOR",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "color"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "BRAND",
        "preselectedValues": [
        ],
        "sortType": "ALPHABETICAL",
        "value": "brand"
      },
      {
        "boostedValues": [
        ],
        "buriedValues": [
        ],
        "childFilters": [
        ],
        "excludedValues": [
        ],
        "filterType": "PRICE",
        "preselectedValues": [
        ],
        "sortType": "NONE",
        "value": "price"
      }
    ],
    "hierarchicalParentId": "a0cfc128-6d97-43bf-b4b8-03bbd37590a2",
    "htcArticleId": null,
    "id": "79e3511b-a6c7-4d6c-95a3-874f83309a6e",
    "itemIds": [
      "623aa5a7-5a6e-4dd5-a40d-0ab12af0173a",
      "6b48435b-6526-4a14-b42f-97d76f94a78c",
      "2a7d9d3d-02b1-471f-bb5b-926432dfce2f",
      "b47e3344-5e52-4f9b-afff-9ad42c59c7b8",
      "3f481252-1088-4f2f-903e-983c4cd245ee",
      "1081ce88-ddce-4a74-8d5d-3d9c6a424f36",
      "8b8447ae-2cc8-4751-86f6-027ac059de7a",
      "908d371b-9f1f-4b45-9eda-17701a571e43",
      "485fe5a0-fffa-4d7a-9364-9b9de302be20",
      "5e3f32fc-31e9-4047-9f3f-29ed391daf4d",
      "12c7083b-7253-494b-871f-0a9a68c14735",
      "63a7f70e-ba8c-4c8d-b6b0-21b69649819c",
      "7367f87e-997b-43c2-990d-86e693e88b4b",
      "cb41c3ef-7eda-4c2d-8ebc-dea2c05e99ea",
      "2443dc6b-3af7-46f7-830a-69a0b5e5f409",
      "99988729-95a6-4a6a-8dae-1a1596c14e1e",
      "5bd7524e-e71b-4856-be3c-ce3f17a0b605",
      "933aade3-81e7-4a40-8eba-b2b125df00c4",
      "4ae3477f-02d4-413f-8713-51552ca996d8",
      "a9d7960e-e17d-4f6c-b2ab-78b10c755bbb",
      "a1229c09-67c6-454f-841a-d7d5205fb7ce",
      "6d604862-8b20-4f92-beed-fa43b23a0df1",
      "d568ea98-765e-4527-85bd-f2c058c960b0",
      "c0131de1-d3b8-4539-9ea0-6214519f69aa",
      "d34f28b0-1140-49dd-afea-06feea3730de",
      "265f9e4b-5bdd-4f47-bd66-ddab8e1f6d60",
      "c6f50033-97f2-40f0-86ca-34aad5f959b7",
      "312763",
      "f8b3c24f-9e13-4ad5-a5a0-3309525eed93",
      "18fea4fb-14f4-49dc-8502-6800971a4319",
      "aaf40b9c-06b3-4f66-87c3-3c3ce2cb97aa",
      "e436dcec-07b6-4ce4-9ba7-02b0fcc35e00",
      "135025",
      "73e1b34a-ac68-4ff5-8aec-bbf62da3783b",
      "7fcda9c5-82a7-419b-9c59-d43eaf5677c9",
      "c6cc9a37-558f-45d7-a031-2be607d4f039",
      "336315",
      "cf593764-77a1-4828-8bdf-bae9f79a94ad",
      "5fc5aa7c-884e-4e73-adfb-5397fed69b21",
      "185571",
      "6ba1b2aa-7940-49ae-bc05-7b7b927ce538",
      "cb111c81-7b83-45e8-86de-b39cbd6e9423",
      "99b1e301-5a6f-43d5-83f5-861ee33e639c",
      "160051",
      "81928db8-cea9-471f-85d3-da094185e26d",
      "d8ffc105-a058-445e-a88d-19aa0997951e",
      "1920e7e0-9ed7-4e20-9797-9a557fcb2f88",
      "305647",
      "7d422797-9df2-4b4d-88d8-3d0ae44cd0a5",
      "4547b0ef-2053-41ff-9eae-65bbb6a5eb92",
      "40c611f2-36df-4fca-b3dc-d2ac09fe21a5",
      "b3410488-c146-4b27-9128-58b2e28dd44b",
      "5e83bb77-6106-40e5-a55d-a8eaff8bc4dd",
      "910812c4-90db-4dac-a3d8-fc2ce125d609",
      "6826127d-20dd-4c46-a564-cd7c8da72b7d",
      "ea617be9-0aa2-4eb2-96f9-ee3fe8a5ce77",
      "a4dbca79-c3fc-48e8-9d83-3179156231f4",
      "145894",
      "c886aa45-66de-49b4-b09b-21bd3af7ec5e",
      "be53f815-5890-431b-8221-c0ec5cf8b7e2",
      "5242dc21-9dcb-46e5-b1e1-868dd0df8968",
      "169764",
      "148721",
      "5c39ef51-1e8f-4eab-b0b6-d9deab4dc938",
      "d460ece2-f1cb-4b13-84f1-ca6369c18108",
      "100354",
      "32fb8875-d145-40d9-9ce5-c53a11331d5a",
      "703dcffd-2e97-40cd-bd2b-06b1835dc14c",
      "553da1f8-249d-4a3c-963d-633ca64ebb81",
      "1c9180fe-5a07-4b90-940e-cefd4376d86b",
      "57ffbb28-80ba-45d6-8dc1-2b468dcd053f",
      "2c7b8416-effc-4c26-8c76-5ff81a8a5b2b",
      "83d76dbc-d577-43fd-9981-216c3b163f75",
      "78f0bb29-de46-464a-a7de-6c3b4820faab",
      "4f798726-df79-423f-9a07-76a9babcc624",
      "328935",
      "5f59b27e-54ab-473f-87d9-eb2e40c774f6",
      "db788ce1-4ecb-4dd7-8948-a2c0bf3a9d14",
      "bf620969-e7ab-462a-b861-1de15c4a3909",
      "65d244c1-c6c5-4d09-ad84-f5013c5b4fd7",
      "61b93fe3-d0a6-4370-9a56-c6a882c0c014",
      "1e6d9a07-0874-42ab-a6d9-2829fa42c1f3",
      "64bc546b-94a8-495f-8b4a-e8e7856b0140",
      "2d2ca7bc-8a67-43ae-9cbb-24798150d8c0",
      "d8d50274-7e91-4acc-a4c3-13ccc770c482",
      "38749080-d696-4a8c-9606-ad313a534783",
      "305439",
      "173df36b-30f5-4802-b2c3-c1315a325875",
      "X8791496",
      "915a7f2b-87f9-4dec-849b-186b48edbf7e",
      "46378044-f25c-4690-885b-d336a50f04e7",
      "01758ead-bf23-4d7b-921c-81cb6676a0df",
      "c18fbfaa-8013-4583-aa25-8ef1526ad3e9",
      "a60906da-5543-4a93-b951-fb6d9ef04d51",
      "007787d2-4889-4c87-8fb8-d08f995499a8",
      "148722",
      "fa697df0-0782-4373-af41-c631194a6f76",
      "144366",
      "4bf51173-59e7-4ba3-a1e3-79913957c03a",
      "fe8666e1-83a6-4d91-bc6b-8eeaa787e500",
      "9ca0b45f-7ce6-4806-86ac-48878505a8fc",
      "06960c5b-8e95-47fa-922a-32af01cc8c13",
      "f31e545b-c6ee-4212-ab99-7d7d617e826c",
      "88731621-9062-433e-a18c-55751f834c68",
      "00ea5689-7d6b-49f2-928d-122cfe981fe1",
      "e07e23d1-6c29-48cb-8314-f4fa9098108d",
      "b75275fc-fdc1-4aae-8ec8-0bdb7944aabb",
      "e84242e6-cbd2-4a59-ad5c-b691a9e7f39e",
      "006cd68f-b18e-4adc-8b67-1527db64a150",
      "0707d70f-5608-4701-a3b5-afe87bac95e9",
      "aa44e349-db65-488d-8d2a-94778d6ec4d4",
      "59b81c7a-8f96-4fa6-ac0d-0a8230d0211d",
      "70f3ea39-a180-4e6d-bac3-2017ea31c887",
      "013e8ef7-7a7e-4235-9cec-64b11895e4d6",
      "4710",
      "X8342840",
      "339716",
      "c1e3ae8a-61b1-48e6-a71c-135715d38415",
      "cb12c2ae-75ad-4b9a-9702-be28783dfc03",
      "479b1003-8c5a-4ab9-91d0-06ee59801fc8",
      "a2b04e6f-dc51-45db-ad53-79c1c4774db1",
      "142772",
      "1b09a371-dc5e-44e4-900c-dcbf68772f5c",
      "164431",
      "b0454278-d718-4063-8296-3176d8400a7f",
      "5318e0d5-f033-4280-8940-f2f200981184",
      "39cd0f4b-670d-4b97-a6ab-89f56c11eb30",
      "fee90526-468e-47ee-9aaf-031bad703ded",
      "X8791497",
      "f099d65e-425d-4a13-bbcd-b49bebcb96ce",
      "308718",
      "81c19d48-31e4-45fe-9618-0344bafdfc89",
      "b4af460d-2f9a-47df-bbbb-d266a163ce2b",
      "dc934457-438a-4eef-92ab-d920dd872316",
      "145896",
      "4b693810-2ba1-468a-ba6a-c634559174ae",
      "684546a4-0d01-4a43-91a1-04117481f2a7",
      "754124f7-43cc-4082-abf6-1d594703ea0f",
      "62bdcc51-5f1b-409a-bc53-2f81a6a2076b",
      "e7948034-ae2a-47b1-b220-752dfee8ecf2",
      "b4af5248-ba4b-4efe-9393-2fe8e380f3ce",
      "e539f38c-c72a-4c92-8fc0-120f34343aae",
      "044f4316-ddec-4f90-ba48-d1ad3ff80848",
      "3605da1a-d9e3-4c98-805c-2e53673c0766",
      "23d735de-9fc3-4d0e-90c1-5c4b211a9bd9",
      "344897",
      "f1144052-3649-4e24-b5e2-9cc6ad852f77",
      "ae546a03-48bb-4246-8cb9-d633b4ffd635",
      "6fbc3a29-207a-4dd3-acd2-2f0f6f1490df",
      "56b826d3-ab4d-431a-8613-67c62793208b",
      "a1d1f7be-c10b-4488-bc8e-79eb4149f4c4",
      "0f891b85-602f-4756-9017-8229e8eb0a58",
      "00423ad1-048c-4bea-a869-b3eeea511c5c",
      "20936af9-356a-4ef5-b5e7-c07f76935928",
      "302998",
      "0abbd29d-a717-4097-9df3-3bc134903bf5",
      "e179bd3e-fb3d-4298-a1bb-1a3fde00b17e",
      "ca61a582-1135-473a-b3ce-3866b0a119d9",
      "22b605ff-5969-42fd-b860-6d1fe0f05f84",
      "195594",
      "2638c94b-3d20-41de-85ec-1da93803cde3",
      "204d4e4e-9db9-41e3-b772-7a5f85b247e5",
      "8569321a-5fde-4bd0-9778-cc4fc4ff318c",
      "3df483bf-82bc-4200-bc0b-1c0db27eacc3",
      "a6a5645c-f18d-4b68-8876-21d7a8ac749f",
      "41173b38-ee52-4874-9c93-0da6162904b6",
      "302108",
      "053cdc21-6190-4c46-ada5-9e163c51a80e",
      "174596",
      "403b9b52-5707-4223-b762-e25f0e9eac7d",
      "99741e0b-3c23-427d-a192-32a459c36b64",
      "b8b166e2-b8bc-4605-acea-351869cffba6",
      "036363b3-9391-4abc-bd13-b7c7c42e54b4",
      "07ad1595-7a86-4ca8-9d66-64fdb0671184",
      "ad604315-0ce6-4e65-8b15-7d046eca4859",
      "790b39f7-e007-41b2-a8d0-ddb5597f6155",
      "fa90d1d4-6df2-44bd-8fa2-76cd92a5e76c",
      "344942",
      "7d702044-95fb-4f96-9b88-3b653ae1f1dc",
      "50b1c93a-fb96-4449-b1d6-e5ce10430490",
      "a9b5f6aa-09b1-4837-9e94-a2b555e5daa0",
      "8e6a549f-bc4a-4c20-b6a6-626ab08b405d",
      "cebc9950-9cef-4c52-8572-a32c8bc432dd",
      "d9d056bf-bb18-45ad-b095-3b9740e9247c",
      "0c1711fe-0761-402c-81d2-7e671802c3ff",
      "a372f4b7-1b50-4b8b-a54c-f4250d05ad97",
      "d6b25a3d-b02b-4821-86ed-350607a7fc72",
      "7dea7c18-4c55-4dbc-9f83-1efabe7d74f8",
      "169338",
      "20cca568-44cf-471c-83b5-d0ef3cfc279f",
      "f86e07fd-b820-4e2b-8448-28675e9ee553",
      "982d7e6d-5453-44d5-9a79-db887bcdae32",
      "851319a9-e919-4f73-8ddc-834fa99b599e",
      "150330",
      "ae27fde5-c317-4dea-a095-b0bae724b64a",
      "072ad972-3790-4781-b355-217a373a0e54",
      "302208",
      "49253823-fd7b-49ed-b084-f5ffe6ba0106",
      "340950",
      "92eb3a6f-6a13-48c7-b515-97e942fdcc4c",
      "420f23b9-b6d0-4645-8fcd-9fafdd3f1bd3",
      "9d41f5ee-6ee0-46fb-91cd-4b352730a046",
      "52107bc4-e1e4-426a-bb18-95c670cf3c7b",
      "72381ed9-f05f-43b7-9c9e-d158e4aff869",
      "1d8827f6-17d5-49d6-ba19-e9b8d5aa8b10",
      "48bbf912-1846-472b-bcc7-769f226c5dc3",
      "1f6d2a6b-ec82-4430-a8fe-9cfbe63c33a2",
      "341852",
      "2724863f-cb6b-4f18-92fc-e9b05b6a50ee",
      "a6ed31da-229d-4c72-982e-34d526b722ca",
      "ad78fcd5-dd83-47e9-b95a-659ffe7ea79d",
      "330643",
      "4597df57-9a45-46e5-a51a-ea159e4a829c",
      "ee533ca5-a27b-4a3f-894c-9e417f3315b5",
      "eed13f80-6f06-44c3-9193-e1fd7f067bfa",
      "148813",
      "3cb99d32-f1b9-43a3-9b68-7efd11461388",
      "6aecb814-498f-4cce-8836-e7c72ed9f39f",
      "ec2fce33-24f1-4b62-8d02-14a1799d69ed",
      "7476c47f-5b89-4901-9a3a-6142987367f8",
      "6aa171c4-bdc3-461c-9230-d964e3f556ac",
      "53c03bd9-7bf4-4650-b50a-dd842e9cfa57",
      "39cbc6a5-0ed1-40f8-a5b3-b8a17acd2201",
      "330038",
      "60980cc6-d91a-4734-b284-778fec16cebb",
      "aaa6be32-8014-454b-aa6e-799a7437d23c",
      "172760",
      "d8fd1565-67a3-4349-aa17-dd761885ec37",
      "5f5a7a48-3db7-4787-be17-c5aadbf95713",
      "e6389b88-4272-460f-9a33-3477f91e923a",
      "5a9b8132-ebd3-4deb-b6e5-d158c7108033",
      "583e9e32-d5cb-4e91-a0c5-eaefc92ce471",
      "8b1a8491-9d37-43bc-b1d2-8bf42917fc56",
      "d1a1c3f2-0d63-4cff-833f-42db04c5b6b8",
      "2af7290a-4642-4df8-b67c-7fc72388e051",
      "7b150066-85c0-4152-ab6f-038f35696689",
      "5bd81c4f-dca0-4c69-9792-cd1126adce7a",
      "56b63c72-0b14-42a3-9b4f-c8155bf9b7a9",
      "870c9502-0242-4d1f-88b9-94429788e039",
      "ecec0277-2813-4f4e-a95e-5dae34dba3d5",
      "51cdcbcf-7819-4ede-9702-70d41678fa0d",
      "4ebcf48f-90ce-46de-a365-d30c2354ff41",
      "c6d8b15f-0e8d-478a-8235-2a0e12e03168",
      "b2a80ccd-0cc6-4365-8c4c-9073150b6b91",
      "2ce41e69-2420-4a23-b4a4-2fa1db17af81",
      "eaa04db6-8a0d-49f1-a836-003c93de54e9",
      "2059cfc0-1e75-4694-b61a-b87915d6fb14",
      "b2164ca7-429c-4a65-bff1-39dfb62b1c70",
      "99c34988-80cf-416b-8ce2-65f4bcea2dfe",
      "34a4ab7a-2ab2-42bb-b0fd-334b2bfe472f",
      "d770f946-e76c-4f29-b7d8-41e0f0327846",
      "c2039ff5-b8f0-478c-b411-3007b2123406",
      "cbf4724d-12b4-42e5-ac44-9da31e961525",
      "c530fff0-5978-450f-8471-1074012faa99",
      "45ca9464-8107-4f00-99ff-182ba387a863",
      "41a5228c-55e4-43a2-b344-e38ca18923d3",
      "faec7b78-cf3d-4d50-8827-8fe138fc355f",
      "3bdce10b-3bec-4cbd-8574-5437840b0274",
      "b909c7d8-3384-493c-8cb8-97d30c226815",
      "e668c566-447b-4a98-a1e0-90f5579e96f0",
      "a0692b7c-5ad4-4cbd-b5cc-02dc76a21886",
      "2b09abbd-6742-4b12-82a0-097febdec1cb",
      "50ea3d1b-4551-4769-a6a0-83eb251f290a",
      "4d124db4-3789-43f0-8565-e7ae93e026f2",
      "59d7aa07-cdf8-48e3-a863-c68fcf6b98e3",
      "7cd0808e-c950-4abd-9600-438ae4ca4c04",
      "b3b5d395-68b9-4043-aadd-a12a7538002e",
      "bc5e17fc-60bd-416d-b04d-5a8a2c12d938",
      "cceac560-0f1c-44ed-8cb9-c27a855236e8",
      "2028ad75-ad5b-4dc7-a802-1546cbc9995a",
      "90f8582e-4439-4600-8e89-b993575e8450",
      "a46c2e23-e9db-42e0-b5d6-26bcbe694f48",
      "5c7abc6f-da44-4d1f-bdd9-870c1cd59e8d",
      "5f8f7fec-e73a-490f-a7a1-84b166653373",
      "f4a960a8-e1bf-44ca-855f-a1d93a3b048b",
      "a16fe4a5-9a8e-491b-ae74-bf1d80eef09d",
      "7e52768d-99e9-4da0-955b-30876a18cddd",
      "813922d6-cd01-473d-9e57-25b2c9f8a426",
      "02a24b53-ad0a-489c-826a-c02fd4c5fd2d",
      "a8a2531b-1300-4489-9b93-769d7926b41c",
      "9c629654-e86e-43c0-96ff-3e795ab5ef04",
      "0401fb54-2b36-46e5-9e1b-672810fc5678",
      "74ba48e7-d944-45dc-9e09-491b6d146ad1",
      "112625",
      "9db46153-e057-4078-9a56-6544f7eb61ce",
      "a6720e4f-8740-4cdf-8f0e-7aa6f6e9d17d",
      "148815",
      "bd2067e7-0809-4d0a-aa95-a31183b436ca",
      "8c71e71b-7a57-4784-bea9-bcf2ed6f6bba",
      "e3796aae-389d-4a9c-82c3-972bf418be05",
      "c177b955-cdcc-4bc2-8d38-7ca7fdd53669",
      "2d1dac05-45de-4e91-9482-ecbc6b4b27f1",
      "0f6bfce6-9205-4991-abe6-0e7b1422e392",
      "700ef2e2-3aff-44e3-8f51-6d9ea94ba71e",
      "9e02c24a-f6fc-41a0-934d-6bcbd38b7605",
      "2a9016bd-f236-47f0-9696-c29d43c39d68",
      "08520e2b-8925-449e-b74a-57190028b180",
      "f12f1b21-b241-4f1e-a731-d3599af15dfd",
      "0e125de8-9502-4e49-99fe-ac17e283519c",
      "a9d236ca-f045-4427-adcd-a4d5928ebd20",
      "73548113-a5dc-4f01-b317-c6fbb9dde20e",
      "60a15066-bd42-43e1-9c1f-3a2a86c4999c",
      "4fe9550a-4715-4396-bc36-6ca1e2462a15",
      "1bd36c22-ee4c-42a5-9a4b-d5ab673ce681",
      "301759",
      "b5375f9b-a331-4a4a-bffa-8d4c4200a256",
      "170254",
      "750f851f-0b35-44cf-8a20-c9b3382d2360",
      "25222d84-4c16-4e80-bc3f-8be53c396fa6",
      "958dff8d-1465-414a-93fd-5cedc19f8872",
      "c8301cf9-2ef8-480e-9007-e454a7dbe926",
      "49ccfeb9-f22d-4ab5-a909-5c1a7dfc5ff8",
      "68bce959-a7a3-4346-a9af-8bf09ff535db",
      "8035bee2-bb78-4432-980f-a6114d8a0325",
      "5760c5d7-7717-4c25-af66-1b57c12680ac",
      "60dad644-ff8d-4629-9f90-4ef21a0ec83a",
      "2beba9f9-a6b7-4f79-9e5e-c1676bfb859f",
      "4f279548-4d64-421f-ac51-2ca7b6c1fe23",
      "163412",
      "b80cb05c-cb3a-4c63-a78c-b2143586440b",
      "0b61f213-92de-4e3a-917c-9b5d1bc9f894",
      "98ec52db-1c6e-40fd-bccb-fc869a71290c",
      "ece29a58-c648-4c00-8aa1-944c94cb4d65",
      "5836f75e-9125-40be-9abb-178471491588",
      "1b775418-f7e1-492d-829a-5bfb054a85de",
      "124825",
      "d120a319-3899-446e-bdd6-66bdcd9783c4",
      "80b3ab20-3c89-44e8-9748-44479eb0baae",
      "111427",
      "c65153a5-57c8-4ad6-90e2-98ef14dec0b4",
      "347dc386-e2a2-43e7-b113-85474b3ae4cb",
      "1c6288d3-20ad-47f9-aee7-a31961567af2",
      "181893",
      "ee3f140a-e356-4eab-87f5-75aec0e1cf3a",
      "becc37fa-0b9a-4ea4-906a-b265611574e8",
      "07e08531-d342-4270-a1a2-2de8fb52d305",
      "195610",
      "325817",
      "ff14eefd-270c-4fa0-a942-9ddf78c2bda6",
      "832e371e-f5ec-4c23-9525-3dddc0f11b15",
      "523bbb80-eb54-4625-b146-8de0763856b2",
      "150323",
      "599a7664-cab7-4224-8423-930f87897864",
      "8489d0d2-2e10-484f-b4be-a797bd70a268",
      "9c63e0db-2046-4051-9c16-fa2570de7d8c",
      "46547ed1-30bb-497c-ab28-453217fdac71",
      "639a526e-cdf4-4753-8db6-8a22ba577aa3",
      "1eb7aa9f-d4f7-44ca-9905-564f5a4ece9b",
      "6a532614-82ed-448a-b00d-0ec94b12aa3d",
      "ba6a1e5b-aa5a-45bc-bdf6-7c167bddc99a",
      "f86009ac-0cef-4061-b499-64f77639137b",
      "52fdaa0e-d9aa-4fea-917f-dd17a28cec07",
      "fc072026-e773-4c8f-b7f6-a898ed7c9100",
      "b9513508-7619-46dd-92cc-2fcdead61e1d",
      "e06b3d9f-05d8-4ca3-8c45-87717977cb31",
      "b01a49ba-d857-4aae-afca-6373f5e29773",
      "7575c08d-5952-4219-a494-f5eb8f2f14d0",
      "0ca03214-be59-4282-9606-4e05df96fd48",
      "202e0d1e-3bd1-4954-bc29-574a0042ee36",
      "2a2599cc-8f79-4471-9677-7e088094d4e6",
      "1f5466f4-1031-42ba-a6ea-9b9ffc1caad7",
      "7f8e3d0c-1abe-426f-8d3e-bf5741270499",
      "673d99e5-d3f5-4609-8b7c-648f740fc686",
      "fa9bb165-30da-44ca-93c1-9d78e64c995d",
      "b52086fc-e10e-4f36-8c07-dff6c9ec9d8b",
      "c2d60b7f-2109-4873-9a0e-91a2e9e3bc77",
      "139a0654-5d19-438e-83eb-dd570ab4eb83",
      "36999de7-e653-4778-b9d2-0be055df6561",
      "a5c69e1c-fb62-43c2-999e-fb9d98d9dbbc",
      "f2b873ca-7fdc-4159-be94-288dee9f4a6b",
      "7424d15f-5159-4c2a-95ae-7fe06da511e7",
      "4cfe5170-6f9b-43fb-be5c-77c87a3613e6",
      "3a729cc7-8fd6-4c21-a763-25790dfe5b46",
      "7b239ae2-a77d-4cee-a9b3-4650ffc80a79",
      "e4770d16-b0e0-4631-95d8-3ceeebf44dfe",
      "7465265c-d701-4d5c-996b-b8ddac6d94ea",
      "b80fb468-f43c-4e73-b0a1-cd0efd508a66",
      "2f342670-1fc8-4fcf-af21-7cdf71191045",
      "94ac075b-aeb2-41bf-8b8f-15686f0d5d8b",
      "15d0ae22-0fb7-44cb-a485-424aed401948",
      "b290a1da-71d1-44fc-8ba8-9fc0323df9bf",
      "22651ed3-95a8-46f3-b66c-be390c193eb9",
      "9ecdc7aa-7c52-4c90-8753-fe08fa141346",
      "4c5c0a74-b7da-4ba7-a98c-078396556fde",
      "5c4652b2-1fbe-46a4-b05b-a81d2af50410",
      "6822b06c-9184-4c0d-814e-59c02cd9ad4b",
      "1d1092de-4938-490a-b8e2-b1dc351e4c57",
      "a2538b23-efcc-4658-bfab-69ac11bbf1cd",
      "d9f85c51-c924-4061-b83c-478ed3c88a36",
      "a714c647-6c83-4298-8320-901821586c2d",
      "48fa3e5f-e08a-4fc6-a7d5-9e61eae91ed7",
      "aaa7fae8-0388-49ef-8cd9-3aca5e6aed74",
      "43c1fa75-da31-4ede-a28e-be28da66d5a5",
      "b4b505c0-60f5-4977-8520-229a8b3ef8ea",
      "363e2cc9-6642-4ee0-80a5-645d5a32c73c",
      "22525997-9742-45f4-9862-a7c87b5ad621",
      "eaec9aa0-eb0a-450a-a57e-37f37daa68a8",
      "f42b3321-c490-4632-bbf4-de16b04a5bc7",
      "f2ee94d4-e5b2-4166-b927-14fc6d581d5c",
      "ecc60982-c036-4173-8864-edb5c66edfd9",
      "55bc976c-df23-40d3-8a7a-8560fa7f8b42",
      "301927",
      "40416d5a-3973-49af-aedb-5fce95c7a2da",
      "dd11ed91-66c8-4057-ab4b-c57d2c2d98a9",
      "29c80061-2246-43e5-841a-d2b7e5b69e76",
      "31135589-da90-43b0-bf19-52b52b9d55b3",
      "74a06be8-334e-4297-9593-4a15fb258552",
      "e2dd80ec-090c-4fd0-8ea2-a82db959a01a",
      "f9b74387-9b06-4c5e-a4c3-117a1dbd80ff",
      "b5b1b20e-4425-4c76-a604-f1602feab59b",
      "45f76029-4c14-4cdd-91c6-d719f69d1acb",
      "cae92ef5-df07-4419-bf3c-550bb228d41d",
      "c51ecd5e-398d-48a0-8ffa-3fa57567088e",
      "c8af7113-b322-4882-a829-c83c588b9c8a",
      "0cf7dcf2-6425-4389-8490-8e0450e126b5",
      "7d18369f-6162-450b-92f7-da19bd47788a",
      "b22e7b08-f0f2-424e-8039-f434f2670393",
      "1c3e1f4b-eb6d-4074-8386-d8b3aa1a4492",
      "c1f84457-3b6e-40cd-86c3-28051f09533c",
      "88f263f7-fca6-4e77-a6c0-359dc3f6e82e",
      "5812f7df-9806-4862-b898-e820378f810a",
      "4f39558c-c2e8-426d-b5f9-6d5982660f78",
      "186515",
      "9c813a76-d818-4641-9726-6bac977bc8e2",
      "548931d5-1a12-4d66-b1ec-449a71e2eafe",
      "b100772b-7e64-46f6-8123-1b4d6888aa63",
      "ac9d43b2-8167-4bc9-ac78-c01644a722aa",
      "103c9b9d-1d00-44c4-9efc-f91fb1555276",
      "fa966a4a-1640-4ec3-9760-7179f563e682",
      "7b9fdf05-f88c-42f3-94cb-658367323199",
      "63cec8fd-1bbe-469e-8f80-31dd8571f985",
      "79fc2e46-d836-4a0e-be52-fbc7f35463a4",
      "2f2bba7e-5888-43a0-9ce2-42293ab66874",
      "144628",
      "d3418631-606b-43b3-b1b2-14b12141e065",
      "1cd307ba-781a-4573-bed3-802fe3e1ab25",
      "c6c5767b-cc76-45e3-bd30-a0669247ebbe",
      "c6a646c8-ad26-435c-8b65-c7979d185dfb",
      "7c509eaa-1ba6-4fef-b227-5c66e866a2b0",
      "b23a8d17-79e6-4b87-acee-001574a1a245",
      "0c603fed-3b66-49c7-953d-1f5ebf5b2f27",
      "155510ed-357f-465c-b8be-63d042c36d53",
      "29e99657-c2f7-4ffd-acc2-a886c8006f80",
      "861e87d5-873e-472a-ae37-2c1370cba5f7",
      "9fe5ffb4-9512-4ef4-a8fe-eecc9d50a050",
      "d2c8f307-0bac-4575-a4bd-e731ec3f52ee",
      "f4e2b542-0931-49f3-bfbd-7001be436158",
      "931c026a-4bde-44f5-9a87-9de80a7f7ee2",
      "75b54a0d-8005-4d3f-95dd-f0f598261bdf",
      "a3c8233c-4ffe-423d-ba4e-60760e562fbd",
      "23a809ad-ce1f-46df-83bb-67e3518a8702",
      "1e26aed9-3836-4605-9112-56c899f450d9",
      "d669b946-a1bc-4bf4-bf81-f5d13698d247",
      "3b9179ac-b942-4765-bf8e-1568446f0e81",
      "d950ab9f-d626-4b41-8456-5ed0abe7a8b1",
      "b7d55db5-1e98-4353-af1b-c317ecd255c0",
      "f436d311-7459-48d7-a434-f515c38929ca",
      "7302d9f5-c6a2-4e72-87b4-a544de6ac775",
      "d262c6ee-e526-478a-b7ed-c56634d66b70",
      "aa3e72aa-a78f-4d2d-9555-5acc1bfff62a",
      "5f8257bd-7258-4a10-9b76-6c857b9fc876",
      "040a67d7-1748-433c-9711-6d55f1587633",
      "8552fac8-8de1-4e2b-9ff6-78627c6d34fc",
      "5f1ef469-19d9-439b-8764-3c30e7b5dff9",
      "15345202-c5c7-46fa-a30f-8a109ab75ebe",
      "3432b990-23cd-4e5c-8310-68e749212533",
      "ec3882a6-cee9-4e0e-9211-d8c8ba33cf91",
      "843fce29-dcd0-49cb-9b8b-40b842c268e2",
      "cb409406-4994-4ada-9249-35a535f98089",
      "c9e826bf-048a-4752-afd1-d261586b4732",
      "341738",
      "4b178f1c-43c9-44fb-aba6-ffe581c8fa5c",
      "c966c5d8-d777-4751-81df-d6997c0680ad",
      "6f33d28b-5850-4c97-9006-b47e6915712c",
      "633f8a80-5557-433e-8b0b-bc61b124a947",
      "cd5e3d9e-b967-4fb8-aa59-cee31c2242f8",
      "135a456c-cdde-4c3a-9ea0-24aa847d0bd7",
      "a1273afe-856e-409f-8c3b-1249dcca4ee8",
      "eada0971-0227-4563-a300-16caccd5ceb7",
      "ca8230be-d88e-487c-9ef5-c8a467913cf5",
      "4c627ed9-3112-4f8a-93c9-380466a7bda2",
      "cd7e134c-b4e8-481c-a812-12e6f26d0436",
      "94e11203-3efe-4414-9e34-eb42fd5a0cae",
      "efff4817-a48d-45d3-a3d0-20df771d5ab1",
      "1db562f6-5aed-4df0-8aad-a2a27f282794",
      "7246fa5a-e088-4676-9716-f7005cfbe79a",
      "185dce69-7ea8-40f8-a357-71f7496593f9",
      "d22536b3-3bcf-4d22-a4dc-e3bdc3b85da7",
      "a0b8e379-1663-4733-9bc7-7434460e2d8d",
      "e5f80ff6-d876-4aef-9e2b-c8edecbfb100",
      "150327",
      "50e46591-72c7-4da4-a923-77c92e8aa38d",
      "5c68ef6f-25e1-49f4-ab32-14e45bdfaeac",
      "cf9a2dd9-ce21-4316-a041-a8ecdc71682f",
      "142617",
      "8858215d-f4da-4de5-b7d1-335c438ad9ca",
      "8ed2e1b8-582d-4137-b86c-53a13cc6cec7",
      "f561b54f-7307-4cf0-9330-cb18c6044424",
      "69ea41de-caac-42af-9ff9-f0f877f21798",
      "956db00c-5a10-4cee-8baf-cac0345911da",
      "8bc1c94c-f264-42c7-b683-1fd104245b79",
      "e5a7417a-a2d7-44ac-8d5d-a57b078d7d75",
      "122828",
      "ec97c759-ab70-40cd-a4cc-32cb2b74b808",
      "001ff769-0619-475c-aa09-f38ad41ef204",
      "b536e6b5-aed5-4612-8635-8ce28a3844ed",
      "8501716e-74a0-4020-a168-41e0e4be7a39",
      "a37bda2f-69cc-44cc-a9f4-251e0384001c",
      "077cce84-196b-4031-8f3b-bf7e19fc9544",
      "194812",
      "7f677a03-b39e-470a-acb5-200b240ba9a3",
      "b2e2f502-2655-4a55-8b7e-a26c4b2b56f7",
      "37ee8b51-f5dc-41f4-ac40-63f601f75604",
      "7b3a7de8-6f5f-490b-90d8-6f5c619c16bc",
      "1e81d419-3261-4b18-8942-d465ce158d8c",
      "80e605dd-02bd-43b7-8725-3399dc23cb1c",
      "bf4a396f-01a1-4e1d-830d-059b60608822",
      "d8ff6e2b-21fb-4c73-887d-c4aa86c8650d",
      "11348c58-b18b-4946-9b7b-8fe39ec8627b",
      "0d107811-039e-4f34-9705-be0507ab2329",
      "b43bb007-d3c9-4ef6-b9a0-ae028668e13b",
      "db814a25-8c76-4707-a296-5f225d7577b8",
      "10306018-0e66-4efe-8beb-7b63bbd0beaf",
      "1de46dd0-3f75-479e-bde2-5eb63f7e7840",
      "1dc2caa8-1866-412a-a899-4ee31ef5ac15",
      "172306",
      "953c59be-f141-4db4-9081-b22a72bd7380",
      "2f492bb8-c293-4f8a-a322-68721eabf35d",
      "bb0d04c6-636c-47d7-b2b7-1b064c8d3947",
      "1fdce0b8-03f6-4faf-bb32-45437e7a27a7",
      "7933553c-34c6-450d-af1a-d51b48b5e825",
      "99402211-1326-414f-88eb-d04fa458a2bc",
      "90798c4d-ccf5-4b46-8a13-637f6a24e1cb",
      "aebbd088-106f-4fd1-82b3-518dc5edf32e",
      "168dc964-3e39-4095-9672-d7f1c45a3108",
      "1fc289b4-b9d5-4bbb-a4a2-296e1f303929",
      "e4a3cd25-83f8-4646-81f8-d9c2c1e1c15f",
      "5277ae1f-3488-4a64-af26-efb97094568b",
      "145709",
      "4b2bf770-6dd7-43b8-90ca-96d6abeaf38f",
      "ba8bb295-419d-42a5-8907-7e3a5489b1e1",
      "5ff87444-ae30-4738-be44-91a73fbc9b32",
      "c5271eef-f5a3-487b-b9ee-7d334d04c261",
      "0834f5f2-4ec0-4768-a742-330dda3fd678",
      "34502cda-179a-4fea-a30c-077480ae7f71",
      "49791e63-86a6-4bc6-b5e0-efd12d2873bf",
      "aac8edef-4bcc-45bd-881f-87d97be4604e",
      "74b8789d-a49c-4532-87c5-6dbbe9bd25c9",
      "b626cef9-7afc-471d-a541-0754ca5a00b5",
      "55b59e5f-35f1-4ff8-9e02-a7e0b5cdfa49",
      "8ffc084e-c4c6-4cbb-b7d7-b01485b6ba17",
      "7064569d-244e-4bb9-8624-5c359a8ffe1e",
      "76779fb4-c473-437a-a33d-33309815b768",
      "05d06705-d705-44a1-8ad9-e72fa7ccb2a2",
      "27c6eb89-b08d-4ff5-be25-8734e8e79c08",
      "ea075784-cb0c-4689-82ff-741d34430457",
      "a7b5b59a-9ea6-4d34-84d2-56695e45146b",
      "3927c076-cc4b-4679-af72-0c17424cd06e",
      "19f47168-9362-4925-9dea-04dee83e3329",
      "093fd353-de2b-4447-9a2c-97c9abddbf0c",
      "a0e70273-51de-407c-8a23-b73b92f81d5a",
      "6ae8eede-0910-4ddc-91ba-c68356dfe157",
      "d68819fd-24cd-4da7-9f6b-2abbb057c176",
      "58fad1e7-cb0c-44fe-843a-a81424c7dacd",
      "ed4ab804-75f5-4e63-8eed-f5ce2acd268f",
      "657641c9-9837-42c7-958f-41465174b1f7",
      "2feea29a-b6ed-413d-bd13-f73f9298488b",
      "1c14583e-7f57-451f-9b9a-7383bd8b512c",
      "cc300aec-0791-46c3-97c4-1c58c08df534",
      "309390",
      "fceb3afd-35ae-455f-be56-972431324ca5",
      "754e43a5-db55-47f1-ae28-4a2e6e3219e5",
      "ad5b16e2-5334-4d72-b927-c29b1240f492",
      "dff185f1-b54d-491a-bc8d-a2670e8632e5",
      "b22a0f79-cf88-443b-8779-841c12da3f9f",
      "1848855a-b605-4ee5-8fb4-483b9766f2b7",
      "37bcdda9-6957-49f0-855b-9ff02f011436",
      "8aba5059-b8fc-4ef6-9063-a66b73f87215",
      "717e2d00-04a3-4ea3-8566-e3c16af048d4",
      "da5662fb-3e1e-40a3-8c87-fbcd1d1c9299",
      "66e2a8a3-61cc-4acc-9144-c2bd9aabd9a1",
      "181911",
      "c5cef14c-a67a-4311-9905-dcc78ae5182e",
      "c9006573-3c58-4bdf-95a9-8f70f5f1076c",
      "cee614c6-0683-4ea6-9f4e-80891d947ae3",
      "967bc052-33f9-40c2-9907-41f781af5896",
      "eaed9113-a980-49ed-8728-7a21d991671e",
      "d2c8e6dd-01c1-48aa-a96c-b9f079c2e729",
      "11e437fb-431f-459a-afed-54653bfe9fa7",
      "13d5bc91-5793-44ec-9291-2396133cc6b1",
      "9f12b967-6b9a-4ef4-839c-96a1f05ffd96",
      "d85a7b73-228d-4d1c-8c3a-ca448863871b",
      "35bdb57d-e6f2-4ce8-b931-7f28caf3f1f6",
      "5af4942a-3318-46c1-a399-84ec9eb7c39b",
      "3a2f5d85-2e51-4eb7-932a-b50c9b045214",
      "50c0e2c1-9f10-489a-873d-e82a4671c55a",
      "918e867e-b859-4f0d-8a8b-2ea6fdd411d3",
      "38c5afa0-71b8-4059-936b-a04597612ffc",
      "0c01107a-6189-4b82-80fe-7fefa375e0c5",
      "c7df118c-cfe8-4ae8-beaa-9f60f32d5820",
      "fbc3f47b-b909-47a5-938d-818a63e60812",
      "01f8f657-a685-46aa-8def-e519867b1568",
      "6b28aa2b-dcf1-4bd8-8341-a2cacbad7146",
      "ec2adc9d-4164-4498-8611-3a00de2e048d",
      "867c5916-5858-4cad-b47d-fe702b84e1fe",
      "55d854d8-5413-4bf0-9009-d5b15a334bb9",
      "8cae075f-3a90-455c-9557-8e50dfbb94b9",
      "54d431f7-bea7-424d-b86f-7904ea4fcc3a",
      "097d520e-ea3c-48d9-8b2d-10e66e915279",
      "29de5540-2404-4f09-9039-d268c9894b20",
      "309073",
      "38d4d152-36f8-4829-9d77-f078d35c64bb",
      "a5df114c-73e5-4345-9fc1-a282b831ce5f",
      "e1f71e96-47e4-4d34-9f24-222b12d1e306",
      "4ce4b53f-84f9-4701-b968-4dce5e2b2242",
      "e6f1f96a-e498-427e-a314-5154c2c56a28",
      "358fa5cd-216d-476e-857c-ffbff01d1719",
      "cae67cd1-4f57-4bca-89cf-9682121d3afa",
      "517bdbcc-cf8c-4229-9871-37479c9e7f67",
      "f1fafb89-2d59-4b0c-8468-ff32eb816f83",
      "3ca642bd-cb42-43b8-9806-e3321fdb7340",
      "37333fd4-47dd-419f-a1da-c1c921965a47",
      "f09cc17a-8ab4-4ccd-91e9-7c691185277a",
      "66921840-c2e3-4528-8138-f72cb8bc7f77",
      "022db61d-8eb2-4f2d-aea0-d0c2e6ad3c46",
      "5fdb909b-e5f2-4fc6-95e0-d3f97f369fdb",
      "e4e566fc-5615-4164-851e-f589f9605b38",
      "118190",
      "05cd0138-23a8-4514-9566-4d2997e5a660",
      "e8e58c0f-4abf-494e-9424-d4f375772847",
      "eb8ad6a6-a9a7-46bb-b85d-3155b458ea38",
      "8e00fc3d-a66a-4073-b2c3-590c44811c61",
      "627e3b0d-6900-4e1c-8db8-f3c9640bdd3e",
      "bda73216-a4ac-4dc6-bcde-48d408b29951",
      "3062e325-be26-422e-a907-c725d12687b6",
      "21140f2a-00c8-46f8-a610-431a4efcab55",
      "20b3b7f4-5d27-4c6b-ad73-075dd0d2806d",
      "384762ee-077b-4142-a2be-275eed053cf4",
      "3b150ae1-74c3-4507-93a4-4968d15b2a02",
      "ecc7cfa3-3e83-4b0e-84c1-9a96e57265d2",
      "70b342d6-10b2-471a-a0f3-03d6ee484081",
      "63263378-584d-41dc-b7c1-745b645da068",
      "21fd836c-1762-4125-b47e-f091096eb643",
      "c19443f7-36ad-4276-a5fc-245eba2a14c1",
      "3e6479c5-9b1b-49a5-9a68-0fafdd8b4f55",
      "f60978ce-7bf0-403c-8cc1-9f7bff1f657a",
      "2c7ab7f0-17ee-4138-9e0c-541771814885",
      "52d1032b-0f4e-4f70-9fc9-5e34046970ce",
      "fa9fda4c-2b60-486c-bfc1-6ed500f9fb81",
      "be81b054-7a0f-4b29-b290-03144a18ed34",
      "74b3f42b-73b1-42f6-8627-d1f325a71abd",
      "48ffc84c-5f53-4a6c-815f-df089fa355ed",
      "ef04825e-3524-4fea-8a28-8dce9dbe215a",
      "82361a87-3ecd-4c0d-ab43-3439b62ab9e9",
      "b2eb1fe5-1fa2-4231-bffd-89cee9838463",
      "45828513-29ca-4253-9210-0bb94888745c",
      "e07f5e90-6827-4a85-bf2c-89d83384552c",
      "53be9edd-81d6-4fdc-a22b-0d42f25db8fb",
      "e5b093e1-777b-47e5-ba57-7d8ed73d935c",
      "cbaeeb3d-86de-44fe-bbfa-39b3b18f7916",
      "da87d2a5-0a80-41e6-928f-5e6fa7afcc93",
      "30c2530d-1ae5-446a-9fcb-e0624e74a49e",
      "eac5bc0f-10f8-49fe-83ed-0931228750c5",
      "5c8a3316-914a-4805-adb0-8d9cb82ab61d",
      "1252b101-060e-40ff-b5b7-e981e13ec88b",
      "ee86e586-9233-42cc-b3fa-9a20fa889e21",
      "5507c88d-53fe-4afc-96dd-407810984a4e",
      "cd0b7078-00d1-4214-9aa2-22c5b4a65f10",
      "5d7d250e-c466-4bd5-aa21-c230cbf6c039",
      "17724624-00e8-4b0f-b8d7-db9924e5f7be",
      "adddd932-0e06-479f-8f13-989e42d47135",
      "bbe42a8c-3771-40a3-9f4c-beac75d7fc45",
      "0a2a04cd-3864-48bf-b336-7fb8b7abccbb",
      "e439eb1d-bf7c-46a3-9922-604b48978721",
      "f84a6bf2-73d1-4b8a-8e46-3fb4cd25066b",
      "06136d22-088c-44bd-a4e4-eced50b60c6e",
      "1653a82f-d93d-4464-89f8-c901be75e050",
      "2fb72e6f-24a5-496c-91a0-9eee2eefa584",
      "051e53f5-cec5-4e7a-bd77-55761ca31477",
      "2d41957f-5a83-44bc-8c8f-ffba083be2e8",
      "63193970-cc42-4644-babe-c17cf09c3bb0",
      "8ffcce43-468e-47a5-96ca-a2b230ff1e39",
      "dfb931f4-5b11-46b5-a506-b1db493493f7",
      "93677aaa-c57c-4a68-a9a9-8f3aa44d2619",
      "15494291-e4b2-4773-aba4-8341debe81f7",
      "521740be-aee7-49ce-8816-c6c22ad1728b",
      "6994949f-d095-4c9d-8d61-f6b9e5ad1733",
      "a5cbbd1a-9b73-4996-b2e7-964ec0889af4",
      "dafbb0f2-18f2-4ff3-b95d-603431e499e5",
      "c769df19-a027-485f-b1e1-7c6e47f198df",
      "2601f67b-fd0b-4269-9802-546808e4c392",
      "071c4b4f-bdfc-4789-84ca-ac3f051de6e4",
      "70f71de9-cdae-4e0b-9ea6-e12593728778",
      "166ebb49-5a57-4f14-9e47-a4196e28551b",
      "5bbd1d7b-d5d6-4627-9cd2-a82131292000",
      "a59feadc-e0d7-47a7-b62f-e84a371a3f84",
      "1f3fcb08-3706-4f4f-a060-0cbdceb84526",
      "b060ffb5-e1ff-4ff8-9fd2-caeb01e299a2",
      "dc42ab48-25d2-49b0-8d4f-5ba9e0d39cad",
      "52f3e404-e458-4b8a-a6b1-4c3695375cc7",
      "5eddad2a-e7cf-4544-bcef-346a933e8f88",
      "18b080c7-2296-4185-8c98-9cd5b3e40e7e",
      "31c49a9b-fa66-4ded-9b0d-917aa9c2565f",
      "35537c01-ed8f-4287-b584-3f3cf975aba0",
      "86d959d5-8780-4f74-87b9-05b06377183d",
      "525685d8-e86c-4693-9094-c8cb5c25c601",
      "4dbd3919-61b0-4376-a4d3-e0b4709c1165",
      "d2658c7d-b882-46c1-836b-3bbbf0562f28",
      "8871a6b7-376e-4b2b-bfeb-3d702a70341b",
      "26725407-84c9-4858-9601-a14d356a39be",
      "df631b42-8d06-441c-ab41-b6c0a0c6c4e3",
      "22f7a27f-556a-4f3a-9a78-8475748ef568",
      "5669a73b-3e67-4b5c-9cc5-293bd43abd39",
      "9a8a37d7-b1aa-4f24-8e3c-63ff5724c9f1",
      "96469df6-7edc-4aef-978b-6ac33050325b",
      "3914ab34-d363-468e-ad5d-f620b97d5218",
      "1f95bd19-a244-4442-ac54-0c3184e21e85",
      "ef1afa5b-4934-411c-8728-501410fbd3c0",
      "62181dcd-ae3e-4435-a085-ed4cd7ab096f",
      "e0e1bbb0-a089-4075-9b4b-72cfc5389e92",
      "9b6e2f3a-a41d-45b8-b7e3-dd886f6d943d",
      "fcca240f-dc66-4404-871c-721a00bbe9e1",
      "10771",
      "ce5a12c1-25a5-4ad6-bf1b-6d8ba9c310ad",
      "0d1084a8-3ac0-4075-9ec5-2c5d3f232c17",
      "7086d452-3c13-4c1e-b347-8dcc42bb27bd",
      "a8dffcc0-9d4d-43b4-aaa1-d389f2c54b7d",
      "bab310fb-9398-489c-ae4c-b3eb25f2a9e5",
      "eccad20c-ed8c-4fc3-acf7-4fcde085e5af",
      "02e86091-65ef-4b67-8885-101da1f31803",
      "d93733ac-c7c6-4f25-bf4e-c2349f9fc007",
      "4362f44f-2ff0-44c4-a9f2-e8e9dcac85ad",
      "7d0deb64-6a4e-47d3-81f7-1c5a412dc907",
      "f1fd1eb8-920b-41ca-bb01-fe6438023c62",
      "a1e42832-0749-40ee-b0e5-4b125af62f74",
      "e0d4bd57-585e-47fa-9aec-93e2019112d1",
      "364d73db-6910-4bc9-bea3-2ad85756035d",
      "951fc922-9089-43a1-a7a1-50e826ea0b50",
      "625e2ada-86e0-4590-878e-8b312b205656",
      "2f9f20d6-c931-49ac-b728-7bd9d4e8716c",
      "537cc0fe-4f69-42ab-9985-29622a974312",
      "99259575-bcd7-40f0-807d-db32d4316851",
      "b9bc0981-d8d4-46b9-8ab2-ccfee1ed02c4",
      "842f65a5-6ceb-49c7-b433-909929302a8a",
      "f6845c15-f49f-40d4-8fb8-e4f5e286f66e",
      "1f1749d1-98cb-4865-9ede-53915180bf00",
      "2bbc6109-0d24-47c7-9dee-eb103eb3c9a4",
      "4853f006-d80e-4119-87fb-57273a81ad2a",
      "f7e46d72-ae8f-4b94-a8cb-99c045d3c164",
      "fe4a8faf-3b49-4383-80d6-c0e054cb0453",
      "0796666c-c32c-43fc-8c9d-06d494bc701c",
      "899ceaf8-c04f-4100-9954-3fb53b29e2d6",
      "bd7ec3ee-5d18-437f-b1c2-518334c95d95",
      "48bc4d98-a3ba-4e3f-ac43-67c178d21efa",
      "f7d5e60d-e190-4392-a93d-ef32be4c8f00",
      "425da4c3-90e9-4f6e-9eb2-9571a60a5d64",
      "6b0f1ef6-fbdc-44ae-aaaf-0875d97dbccc",
      "8ecf152a-3d2e-442b-be1d-66a2b728f4aa",
      "a7a77c58-43d4-4233-b9e0-c18b8dc5991f",
      "1d23b658-b78c-42a9-9de9-af795d1adf8a",
      "489044fa-0de5-46ff-9cb2-b733f86bb9d3",
      "564bdaa5-cf7d-4e7c-8c34-453ad76ed9f2",
      "c3769f5c-419c-4f8d-b9ff-dea30556b057",
      "fbff4dfd-30c6-4e59-bc77-91b5d34b6058",
      "715b687f-8d52-4a0a-b2ec-592c0b8d3103",
      "76d7050d-2848-4d8d-b376-56e840103d39",
      "5d5b2854-7ef2-49aa-886f-a1a439f1fc39",
      "9a1836e9-cc01-4dd7-9b1e-fdd161b54b12",
      "fb141bbb-89a0-43bf-8f91-a47ad13ef58c",
      "049ab356-0e8f-43ac-885b-8ef7f5b1625a",
      "63fc6a70-ac4e-429c-9901-47cf6c13ad8a",
      "82404e13-55e8-4de8-9f17-709c9e10fc46",
      "4840e790-9c9a-4a92-8c13-0753b2b476da",
      "a74442b8-e0b4-4fad-9b28-ad401ea991da",
      "bf811f0b-5f48-466e-bf02-38be8602553d",
      "15b5d6dd-ead4-4cdd-86a8-e952bd038b95",
      "6929ee79-f6e5-4c26-9f2c-8ec75682582f",
      "8efae4ed-754c-40c6-a7a4-48375a0baa54",
      "4a5e1cd8-11ef-413b-aeb8-a534a81feb57",
      "071c0be3-00a3-4a13-bb65-81f8d6434fe4",
      "9b706536-e500-47f6-8241-17a813261486",
      "9c15514e-3df8-4613-8eb5-57ea251f5de8",
      "0438d512-becd-4680-9084-903a6d465996",
      "23bad112-5dc0-4477-9c77-65cd7ae778d3",
      "dafc088f-c8a1-4542-87bb-2671bb0f24b5",
      "fdff91e8-a542-4289-9cc5-eba99a673e7a",
      "20fe6d04-34b4-4eff-93a3-c55245dac5b6",
      "16700a03-7cef-4874-a720-20d9e25d4edf",
      "9943a2a6-5abc-4ef9-b9d5-5233342ebde2",
      "1330f86d-6e7e-4f26-aab1-182888254791",
      "023dca9f-7c94-4bdb-9d15-6f5090346487",
      "25586e37-b108-45ee-ba2c-829d97fe7589",
      "d97c8ce1-9e76-48e6-9840-011b3e42e9a8",
      "5c8c718a-f2a7-4ad2-9a15-4862e5a31406",
      "2bb8d4cb-16d2-4c48-9667-28152aad69ca",
      "6b615c1d-b0cb-42ee-b536-98a43e52c3cc",
      "7347f8d3-a910-43eb-9529-9f91a1c43f70",
      "0dca2057-2859-4a57-91ce-af0c7af6916c",
      "38719665-cd85-4724-9509-1be86ec479a2",
      "77d95a45-fffc-448d-99b6-7a7c632deec5",
      "67cb7921-4b67-45bf-b853-86f86f42584d",
      "a99f36f3-15b4-4d95-9885-fdd373449544",
      "de440722-56a0-49ce-ad43-2c967c27f817",
      "93edd582-5bc3-4aa4-910d-df99a7543ee5",
      "afc11cc8-0deb-4bc4-9cc7-e48e53d5d65b",
      "d0673502-ecf2-4622-89ac-6896aded3819",
      "8a4971e9-6d4c-4b3d-bcf4-054463fffe37",
      "29d3e0fa-d2ac-4cc8-8530-9ca1892b44c6",
      "589417c8-4119-423c-8922-47729cf05ea2",
      "da9578e4-21c0-4b0d-a754-411abbc57b22",
      "c3059d87-86ec-43b2-8d0b-850edf5a3048",
      "556459c4-c49e-4479-951a-ad7a81c0a975",
      "94fe965d-49d0-447c-855c-5a1ff68fcd98",
      "f79cb7b2-efce-4b0b-8edf-7b0afbe0e4b7",
      "484916aa-2b91-432b-a6c9-d43edb41304e",
      "d6faa8be-ad67-45b5-99df-0ab9b04c3bd0",
      "d1bf2959-ed6f-46e2-8ed9-aba5f0b4fd7c",
      "9471812f-fe1d-4f9e-afa1-53121fe59fe0",
      "14a72b58-bbce-4641-bf2a-80ad3ddae825",
      "69b104b9-8b20-48a6-a5c0-5d0d8029d549",
      "71f9a72e-763b-4647-9847-ce32cedd3109",
      "2e0c3ba1-1591-4da0-b306-b091b8582898",
      "38b77b96-8b8f-46a7-bb99-dc2992521091",
      "02060e1a-03fa-449d-bd2a-b43380c4489f",
      "6c420994-ce66-46f9-bfc7-107cb2331f50",
      "6717cada-90ac-4fe5-b4a9-07bff4c61812",
      "06fd10c5-ee55-4c43-8fbe-d19a6d2f1827",
      "9cc8ec19-5013-4a75-9595-67994ddedb9c",
      "3dc3d9dc-1ecd-42c7-bc06-5fc3af374741",
      "16edd9e6-2484-467b-acf5-1a60661f800f",
      "bd35f1e0-047a-4521-8fcf-3fdbbe203704",
      "e6ce2550-bb22-44f1-ba7a-8bd49ad740f7",
      "d8554d27-8ff0-4b72-a27b-e55a245e09dd",
      "d83e9297-1164-4e30-9282-3fd158727026",
      "66d063bc-ee18-4fa3-94e1-fb94ad5d5abb",
      "08f16859-cd50-4a29-a643-fc00f0ed89d5",
      "a08d90ac-9ed5-4c5e-a0a8-54469cb36beb",
      "f47c6ac5-de3c-4c42-b5bb-4ae209c1b7e4",
      "59f3641d-01e3-47d3-8ed9-b77a74965ce0",
      "d6a9f435-322b-4d6b-961b-3b7a7812dcbd",
      "ca46eb0a-1a4f-4823-9c5c-484ec6465f34",
      "4fb6ee78-72bd-4278-ac9a-43a1694b370b",
      "174eee38-1cff-4c4d-aad1-0b2082d4a3f3",
      "999b2ba8-d64e-4bcb-b974-3d446cbc02b0",
      "01fe12d3-316e-4f1d-89bb-fd6534df973c",
      "aa7f58c7-a414-4983-bda9-7ebbb7df5de0",
      "01a38051-58f9-427e-a228-6e43d289d7dc",
      "13892c0b-1cb4-459c-99b6-99d959212996",
      "fded8af7-1423-4fbf-9cee-4640c5acd51d",
      "a4e7bfe2-7828-46ff-851b-9f99c01f4f1b",
      "6649b94b-c0ff-439b-a9c7-2fe9e5fd39bb",
      "179091",
      "26d3c201-8bc2-4f7a-abf9-e4b27383116c",
      "530dada1-a4b5-45e3-bd88-a8b69183fc4b",
      "bc97c3be-c163-433c-86a0-dcb76436b7ce",
      "6171e7b3-8e16-4fe6-b22a-510597bcddf2",
      "b3a2cc1c-512f-43ed-aa70-8725fac29769",
      "c73fd69a-147a-4bae-b9f4-1234ebd8b75b",
      "dc6ec858-d1d9-462b-90ec-7e37ad997623",
      "b7cb877f-362f-404d-801e-3b186abe4a60",
      "b0e54a4d-f208-45e7-bddc-c92e35ff7f58",
      "2e3b1164-1b2e-4cfa-bafe-899598ccaef4",
      "d421988b-d647-4b4d-ac21-8277b60fdbd8",
      "b6023403-181b-4e20-81fd-87f3ccadfef4",
      "55bb19f5-3fb5-4cd3-a160-c09c9620d21b",
      "f4096677-3ff6-4e38-a215-8a0ca500399d",
      "3c7ca3de-bf3c-49ea-a4b7-15c54935a64d",
      "d551ffcc-8952-41fb-95b0-2b2b263dcd24",
      "b461cde0-1cce-4274-9abf-6703bd800b0b",
      "de55acfd-c9ba-4e19-bf51-1af513aa5b36",
      "083c7712-8061-41f2-aae7-5048c411af59",
      "58c39814-dbab-4086-a074-84ea33e1ed3b",
      "31cedb57-e880-4c41-ba82-1dacfe5e3d92",
      "dd31e649-ea18-4a3a-b029-d7843315e2ed",
      "405b6afa-8f43-476b-adb0-039f8ad0b333",
      "e2a3fc34-fafc-47ac-95fc-51ff80b9b17b",
      "4db5e00b-d042-4f0e-bca5-6d66fe1ece8c",
      "0bb25506-6632-4b82-a4d9-9f8579fb25ce",
      "8c902356-847d-4f3e-9908-b57f3f08ea17",
      "X8628464",
      "8f3a2b33-0f8f-4d38-9e76-c612d67c762e",
      "309673",
      "8c210b4f-bcef-404a-83cc-a7b416e5f1a5",
      "4db15cf9-9cf2-4634-a9ae-f0f0a18a1f14",
      "e70afc89-ebd9-4b58-b27d-35c0e3ff14c6",
      "452e6671-35b8-459b-8cc4-3ba1008b50f4",
      "a7d9d02c-42a8-4a15-b4f2-1661ad386b73",
      "b9521fc5-8bc6-4e58-aef3-19344b8cd348",
      "d63de6a6-c738-456c-b7a3-835fbb9ea1b9",
      "06a91c48-7814-43db-afe7-e11a3c07db3b",
      "758308a7-b2d3-4cdf-95ea-5bf1d18f4eab",
      "dcd28f9a-35d5-449e-bfcb-88087e0ff997",
      "8c9ea52a-48c2-439b-a813-96e50fd57a02",
      "7d4dae8f-c742-4da4-bfa8-5700a05bf339",
      "179092",
      "ff7ca4b1-e025-4242-b6a2-fbdfcde29ae0",
      "cd4e31bc-03df-4024-bb54-97002b6e513e",
      "695221a6-914b-4113-b5dd-5b9f7adadb74",
      "814399cb-a6a9-4d09-8f49-d649fd4fdf42",
      "dfd643ef-5d51-4d4f-8483-51d87cea308f",
      "e1ff5d5c-aed8-4de3-9303-07622abd4b03",
      "3ac11583-5668-43f3-9e9b-d7319a6cb3c4",
      "6f4b090d-1508-4acf-a42b-0758357f7e2d",
      "228b5b68-f0f5-44ae-82a5-6d39939de173",
      "3fbd7354-d97f-4003-a7c6-843901102c35",
      "c0bd94c4-9f6f-4712-a3ca-22890c2d3134",
      "7b5d7bb3-4cdf-4d3e-b5dc-5f0e4cd36cd5",
      "6537df55-c932-4ed1-89f2-a9730e53d179",
      "02ea2038-8b03-4dfc-9467-dfe109859975",
      "817edc2e-a72a-40a5-a154-066d51b69e0b",
      "c4b6f74d-f8ad-4943-98ad-ce1b2f064d07",
      "60d9add9-fc62-4aff-80f7-6759eaa530a4",
      "1cc934f3-57db-4bad-be94-5ca7907913b1",
      "f57a1029-b6c8-43a3-9dc1-4fc605779fa3",
      "e376ea07-743f-4853-8372-57a78e67b21f",
      "064ef7d4-fbb6-4b6f-9352-d748555efc04",
      "48cb4021-baf3-40c5-ba51-db17795da69a",
      "3dc822f1-7e9b-4eff-83af-4da625976628",
      "5805771f-61a6-48f3-9fc8-01b5fbc30d07",
      "7a68aa61-e02f-4e5a-80b7-fb47a8a9551b",
      "dc666b23-cbb1-47a0-8bfc-c734227ffd9e",
      "4cee0269-4274-42cf-9473-c2d8850f9645",
      "3e4a90ae-fcde-4bf0-b9a6-9769f00d379e",
      "9770",
      "816e43a7-88f9-4878-a4e1-3f21955b305d",
      "afcf0cc7-af70-4fbf-8c2c-e51e8ac3a253",
      "a38573bd-2460-4f69-a37a-fd8c77f38296",
      "87441ae9-f3c1-4c7b-bccf-e10195dfa593",
      "e128c219-e929-4b6a-86e4-02ad32d94844",
      "9e564b1e-9ae7-4e7e-995d-02f8c2550d83",
      "10655",
      "f39185e7-aaac-49c5-97e9-4c7321ed041d",
      "10677",
      "306099",
      "bb6686c2-c2f3-40a7-a857-2d685be4b0f5",
      "179093",
      "89aa08ad-7724-4d49-8632-7a7dbec50ec7",
      "929a224b-0156-435e-aa6d-fc57172ebe8f",
      "b163e5e6-27d5-4eb3-a4c6-481b17c7c899",
      "1f75b031-4a90-4c3f-a4bd-28a4e652309d",
      "a56a61d2-1090-4339-badb-294eeb93be9d",
      "a37663f9-c106-4e27-b5ab-3d8da2079040",
      "70fd8a98-997d-4a23-a629-c6c1ce34fea1",
      "e6c30b0c-5e82-4230-814b-725dd061264f",
      "3e87ebe8-780e-4245-91db-6f2fa6159e50",
      "6727ed2b-cc64-4792-9b20-43a259230e24",
      "7112f1fd-d842-4eb7-94e3-f1f702eb2d95",
      "bf674635-7f20-4f6d-95c4-9172f99ad49d",
      "302492",
      "3ec364b9-1b9d-4a8a-b0d4-ddbac70c0296",
      "6f6137a9-2396-4a17-ae6a-155e4bb326c7",
      "9e1b40fd-368b-40ef-ad8e-0674ceefcf80",
      "1fec186d-43ad-4aff-8a9a-d0a5bc76130d",
      "e749f477-60f2-4b6e-adef-f1bea7defd74",
      "26116a71-446e-4dc7-9078-900f0681957a",
      "3c80dc2e-9f48-434e-b68b-b85fe9c9db6d",
      "fc3ab400-8200-4240-8e2a-d4db65102717",
      "0a84919b-c7f6-4ebe-990e-cbb77dce9a37",
      "f5fea290-7a09-4b7f-b859-7fd72af4efb4",
      "e5c51e1a-748c-4b44-b421-8aa7ede5c376",
      "35bc25b4-c8df-4ab2-9d1b-891ac64354a5",
      "78e2c164-847d-43fa-949b-914ee2204276",
      "e74399f6-3ca3-49ea-acd1-82e564798b3f",
      "83cbc017-e252-4e1b-8c50-87ab63bd3360",
      "5533a68c-b646-498e-9372-5324e39d15e9",
      "0defb78f-bbc9-4dad-b1ea-bdd41b9366d5",
      "436ff7f7-9c40-472d-928b-9fed8d6e462d",
      "309895",
      "8d6dcd74-a28c-4dbf-b003-4632fb8ad315",
      "648d2078-2c6b-4bd0-b8f2-5a573b9e7b11",
      "485e3dde-21a5-4f47-8f2b-e0a3401d78ef",
      "11624",
      "340ad8f1-5e6e-4531-ae25-91573ae738d3",
      "e7937377-772c-413e-b15c-798e06b04b86",
      "8c31ed8a-c420-44e9-b8f2-5e9e68af5820",
      "179072",
      "d91dc32d-04bd-4d23-8e40-d59bbe8f1420",
      "8293edae-e16e-42b3-b68a-ef4035fd215c",
      "b4427d2e-b9a8-47a3-927e-b2855bb79893",
      "a4058621-cea5-4be1-8055-4041d3fd3ecb",
      "c539dadf-ffd1-433f-a024-60f343cce194",
      "b82ed7ee-5341-48ed-99e1-3407093b9218",
      "b6017bb9-c56d-4157-8399-d83a4ce565ec",
      "81de6bf9-dc48-429c-b93d-4ee37a4c8e42",
      "c020fd1b-2be6-4a30-a38b-570b6a03fc3f",
      "5152e0ed-3ce8-46b3-8a98-417db95412e2",
      "1d5ef0c2-dbc2-498f-bf91-a2a1c7137278",
      "ca630d91-a63e-458b-b90a-84e63325c5b6",
      "075f591c-46b6-44e3-a082-a768f365085e",
      "a983bd61-e5b0-4523-8f54-3d913009ff58",
      "38792492-a01b-4797-bbe8-50b211d6425c",
      "4672735a-d7c3-4e71-9038-6cd451732c46",
      "c66de424-4243-4115-b8a3-ca5c71ada21b",
      "506ce4b5-62cd-4430-b55b-f82375568885",
      "42037c0d-26b6-4a16-84c1-f9c4e119067a",
      "c949a142-79b8-4727-a18f-06c84918ae0c",
      "dd5b3ede-357f-40ba-827d-fcb5b74f5cd5",
      "2fa5d502-943d-4385-beee-479f57cd9c2f",
      "76eb51d2-5a09-4c10-aee3-6d788ac36eb7",
      "06e91413-b12f-43d7-854f-880489d3f9e8",
      "46751552-b7f3-4259-90dc-07d1e16135b3",
      "1d0ecfe9-7952-4715-b596-1709b473948b",
      "4001b167-6153-4df8-bc77-aaba5eef3fde",
      "e8ea69d5-4ebb-493c-8a82-979b3c6bd754",
      "35a40ed5-840c-4be8-9985-e3eac315f067",
      "7f5e9801-3fc7-42d2-ac00-6b5dbf6cdcf2",
      "329388",
      "ce5cae56-73fc-4d22-aa05-07f70ef9d688",
      "5e8591cb-250d-4b15-ade8-3676fe05f088",
      "ffb292c0-70d6-4f70-89a5-323e85c050bd",
      "3ae2cb2b-ca98-426b-972a-5e1e1a574360",
      "af463d04-c3ab-4bce-8bf0-e9b0eed36de8",
      "30604658-aad2-48b3-9488-778eff0c257e",
      "69bf9e68-29eb-4631-84be-a7407de59cb0",
      "db3ecee8-061f-4409-9207-0d8b133c45d9",
      "826877b1-5ea6-4e36-b1b2-db7121cd39aa",
      "182c21f5-2469-48f6-a48d-6ca74a9a853a",
      "d04c59b4-4011-4860-95a9-0de62252aec7",
      "220301a3-f72a-47a0-a094-ce6161422b0e",
      "8c3f811b-8496-410b-8dad-0cbb2fd403b2",
      "acfa59d2-d86e-49ec-94a1-a8b95e734681",
      "d418e2f5-e667-419c-89bd-f9ac4471e093",
      "a7727eb0-7dec-4684-b164-a7b1e2dc80ca",
      "326573",
      "ce39ec2b-0fd6-4cc3-829f-bc2e736ef19c",
      "01725953-be6d-4cf3-bf2b-19b12424403a",
      "c6f4a903-e127-4d4e-962c-60187e795a87",
      "55979347-ec82-46ac-ba31-a1259c8e949d",
      "303022",
      "362b235e-0533-4c45-b938-c828a119af7f",
      "b8468160-b85d-49b5-bd36-c801fd8d23dd",
      "5712b652-ba32-429d-97cb-dc3d1b207440",
      "309941",
      "a767c05c-2404-4505-892e-b2b4dfa9df20",
      "d38c8840-6161-4dab-b2cf-ceb6caa20f67",
      "a70c7a4b-545e-4467-8186-6c8f9557acbe",
      "5230",
      "22aa81aa-2d87-4edb-83ac-b2c8fcfba86a",
      "8eb4d3cc-dc71-4e01-8962-086c9bcbf009",
      "d98c1263-126d-4f18-ac1f-cd99c1255480",
      "4a1f0bb1-389f-4be6-a124-58ce2f750ca3",
      "336383ff-7c09-46ca-b71d-9509f30b1062",
      "37009cea-1e85-47a8-b1f7-92b1a7091ee1",
      "d01f1f38-c223-4478-aaf5-8b23dc69e0af",
      "bb0d73d0-742d-43c2-af5a-5acac65ec33f",
      "82d0898d-4697-4b15-90f4-05f02bd5847e",
      "a2d3ba2f-f5ad-4974-a6f4-95140544c207",
      "5e1bdc12-d625-45ec-b796-85585073626d",
      "49256050-9abb-44f1-a094-beb310d3bc12",
      "f557b364-3b34-4dec-a919-16ccbfa4a99a",
      "167f5eb3-0f91-4dc4-ad7b-a05f42e5a5ca",
      "7846f9dc-40eb-4af0-a1e0-ef4496684765",
      "d2a14d89-0185-4f2d-befd-cedf84a6f965",
      "5e212a0d-c81b-4f8a-9974-600df4a93781",
      "f7f8134c-b8f7-471f-a6de-c52101d07e66",
      "324363",
      "55effec2-dea9-4336-b4a9-8d876897cf43",
      "3da9b1ca-85ed-4fb9-aed7-d9641e6aa29e",
      "4eb87d36-ed0f-4040-93ab-b3f44ea8b4ad",
      "104187",
      "32ae82a8-94af-4d12-a973-29ec21d03a5a",
      "5db68931-81c3-4e73-a156-898f360a47dd",
      "10b3778a-8d01-40a0-8ab2-3f27a55edd01",
      "23a75b69-55a2-4730-a94b-281c008c3ec9",
      "309920",
      "fdec153a-9071-4323-8d23-a8ba0d683332",
      "247dd3e7-4c16-485d-834a-5db9e9f446f0",
      "27941943-4008-4438-95af-02690c39296e",
      "b8edf662-3f83-4790-85ff-154030cbda0b",
      "aaec02de-2f64-4a4c-8257-3765a09f568d",
      "8ff33341-d506-4f8f-aaf5-04e4111d1400",
      "fe8aae78-6407-435c-b68c-95925006abd2",
      "3ff80698-81b4-4b25-98ca-229886dfdae1",
      "f0f8f8ef-f5b7-4c92-84e9-4b260dc1bf11",
      "ec324c6a-3dcb-4925-894d-81693f9e0233",
      "efc59616-e843-41db-90a8-b5f6e802eec6",
      "6ad98777-4a7d-4aff-8081-8068f8792927",
      "74cb1b9e-6bc4-44fb-8b2b-2ed9dbbe650e",
      "c9c7f654-0fab-4583-a6b4-68d6c381e370",
      "4b78e1f2-ca8c-40cb-bb16-6a5961b5bc8a",
      "22ff7982-5886-4009-ba3d-9b1721779c2e",
      "c988bf07-a886-4f06-9c3c-d19f9a278c32",
      "169384",
      "c98fc213-612e-44e4-b13a-d05060a41f92",
      "36636517-a946-4f72-9b51-67593d96c899",
      "07032dee-72c2-4126-ae91-6f497e1ade6f",
      "4d59b150-036d-4935-95ea-f5f8f2f2fc9b",
      "301681",
      "f93753d8-90b7-425f-9d62-e8ba0a5547a1",
      "8a89225b-0eee-4339-b83e-20f0ce9b7e94",
      "63525e25-e75b-41fa-95bd-19ba8e0e74c0",
      "e60a4bb0-e2f3-40c7-84a1-e49e08880d63",
      "115386",
      "5ebfe2bb-95c9-48be-af69-bda80de5a343",
      "9c7b21e4-ddda-4313-961f-bcc8f04495f1",
      "8233163d-af1f-43b4-a5a4-ead1d0c18375",
      "9ef2a7df-69b9-451e-b724-b4ed352b2524",
      "d5df15a9-6763-47fa-8deb-888239f0d1dc",
      "1a4532ab-ab4b-48c4-af9a-0b4914e0931d",
      "6ef3af36-26b1-427b-acf4-800ba2cb39f8",
      "500976b9-e1a7-4987-9e13-02e0910b93fc",
      "e5fd7140-4781-4caf-a54b-becc850b8d59",
      "f44d5146-ec59-496b-9b8c-8ef2df1d1b28",
      "b50a8f70-cc41-4549-aec4-32a9511a9102",
      "88e131cc-4549-4fe1-b4f7-2cd1b3ca02c1",
      "2a19812b-cdbf-451a-b016-6e1e0874fa88",
      "13bcd873-47cb-47d0-8137-0f9de2a418e6",
      "83a26e15-5dbb-412e-b2e8-b3db48b7b537",
      "525bfe40-f6a5-4f31-a68d-bffec79992ea",
      "7924ccdf-e1b9-4103-8d57-2c9e14880403",
      "f4c8a15a-7f02-40bc-8675-1bf52b866984",
      "2622ed1d-bb80-45d9-a908-420bcd48b995",
      "00dba72d-0a1c-4a7b-8045-698e9e4c4e75",
      "a802d4a8-0916-4f36-90a5-bc55e301dfb0",
      "42fc36b0-1401-443e-92f6-a4365bfd7b87",
      "67a0605f-4bcb-42fd-af2c-22e5990f3d1b",
      "6f197345-62b1-451a-891b-015d21ad3961",
      "faaa865e-de7a-472f-b446-0f6396c71f46",
      "0893d176-a55b-4fae-a43b-330538d136cd",
      "a34fc3bb-4974-421b-a12f-165020f799b2",
      "b07da0be-4c91-4d2d-81dc-80d05531d80f",
      "daacbe61-7ebd-4428-8aa0-2360b4b7cc21",
      "7a68a255-c773-4e42-8c9d-bd9a103c22fc",
      "218b3707-c903-412e-ac83-ff6ee0f43317",
      "3095ae0d-648e-4239-b98d-33bc2fe4a1ef",
      "a6cad488-4f54-44a7-8b22-f7180ef30312",
      "38ad4873-55b1-44d3-9664-21c3e7884e63",
      "358a43f4-c599-44f9-a7f2-883bd5bfd67f",
      "60177dde-2f5f-440c-b58f-43c042618f6d",
      "16112eb4-922d-4194-9880-3d1a9695dd02",
      "234333be-9e6a-4934-9b09-a6552ab6e70b",
      "92926e51-4f38-4c3d-9ad1-6d213851c1f6",
      "0c1e43bc-7f7a-4383-8106-6d9b4a1245e3",
      "327995",
      "306710",
      "325355",
      "312287",
      "93ac39df-52e8-4b11-8c8f-62745ceaf8fe",
      "618a3085-246c-4491-bf8b-7337facc94f4",
      "62c6763c-6599-4834-9df5-478b294f40f7",
      "ed7a968c-78d3-425c-a37e-e0b0f82512cd",
      "968fd739-f643-4c93-af94-643c08ddd9d8",
      "5332",
      "900163cc-f2bb-463c-ba63-73f81cdedbcb",
      "5d8dc8b8-5649-4f82-9c4b-8062e82ddbd6",
      "d816aa2d-ac49-41af-b09e-1b487d916f29",
      "644a490c-606d-4ba2-80aa-d31d9d9fbbbc",
      "b293b9e9-63b1-4b75-83eb-f6f9f9a9d952",
      "b30ba2dc-68d3-4ff1-a5ba-cc79006f7556",
      "edb4c0b1-48d2-4bea-a5dc-b6ce9add51e6",
      "158771",
      "346330de-8445-4d5b-9e3a-c96a7fc70c04",
      "c0543a03-1421-42cf-8991-c99a8ba42d6c",
      "670b01d1-0c75-436f-98e6-cc70ae9505f6",
      "95985c83-3c47-4783-b6c7-1893f45244f0",
      "02e2ec8c-b6e6-4983-ba21-ad8e7c56cc9d",
      "6920059b-8b3e-4118-b7e1-5058e1f74efa",
      "59aaeedc-dbd3-4ff0-8b6e-efddc92eab70",
      "6fcf8ad7-8dfc-4a44-859b-1e62b5926a8a",
      "a00eb530-ffec-4970-b2bc-e1a7f1835f34",
      "301771",
      "0a111175-b7b7-402c-8e74-1a607b3dc156",
      "58cb0518-20d3-45c7-bb4f-6d05ee9268e0",
      "7458ca82-e631-4b09-a2d9-6355c89e0984",
      "47aacbb8-e81b-42bc-a370-cab899f4d876",
      "4439670c-1b4a-4a8b-9a66-e902492bac27",
      "edf332ee-24b0-4056-a8b9-04e697741e7f",
      "60c9d2a9-7e3a-48c0-aed1-f9945cac8805",
      "ee894b78-1a9b-44ce-a9ba-1351a22bb49c",
      "e83cab59-f2e5-447c-8b0d-b45fcb5fcd5e",
      "327996",
      "6dcdb4a2-566d-4335-8b53-2bbdf6aed0c3",
      "0a310d05-993e-4702-b4fc-0520221d6e8e",
      "00d80826-a50a-4829-b35d-3d8da5d93d23",
      "5a277140-4536-4b25-be50-c90dbad781d7",
      "306722",
      "51e511b6-7d23-4afa-aeb9-ea1603e210f5",
      "3007f75d-23ab-4cc2-a9a7-3cfadf108437",
      "d2a7ddc2-485f-48ad-8bed-866bca449c5e",
      "0ec9af01-d508-4825-bb00-950633269cf5",
      "755d488d-47c1-4898-b91f-5bfb3a124c2f",
      "cc3656ed-cba6-405e-b27f-a459409d2fb2",
      "544349cc-c43d-475d-8ffb-8665b8ea81c0",
      "c66ea256-69bf-4160-93dc-3c622d6f33af",
      "580fd96a-31eb-4f57-a32a-d218cd7c9d00",
      "2d444047-a40b-421d-8024-d577c5b16c95",
      "35da42c4-6c39-4409-9796-1c101be34735",
      "708fba23-a040-4086-825e-7e3e8dcea97c",
      "fdd8bdd4-e172-4f88-86fb-e44096a56bef",
      "309604",
      "144362",
      "33a5d63d-77e0-404a-a563-e77b83e2eed9",
      "dd1ab9d8-bef2-437d-b12f-f4be6bc2d05f",
      "2dc465e3-06dd-4e74-a58c-8d23504ddaa1",
      "fa6d3832-4072-479c-99e8-e66a6d985109",
      "6e54ce9c-7e0f-4ef9-991f-ce982b18aeda",
      "e3248c82-ad16-434d-974a-202997fb5f30",
      "8d855bf3-d7c9-4d05-8990-f9b3f6f159ae",
      "5eaba5f2-4e25-4ccc-851d-01f8ed3465b2",
      "23e07b66-b935-4cb4-b8cc-fde5da989ffd",
      "f175749c-eec4-495d-881a-eb6a2c2e4d10",
      "6bd118e3-279a-4ac2-9903-a749bf37b43b",
      "X8368025",
      "0828d18d-e4fb-4e1e-b573-836b1640a7d2",
      "c5925cda-b6a7-4df1-8bb0-045091a16c83",
      "e9b7ef8b-7c59-4b15-b72a-74fac8372f29",
      "fd32e005-4fa7-438c-9b5d-fb2645bd838a",
      "8e4dd36b-735b-48ea-9af6-c1a989456236",
      "f1992c33-2a08-44bc-b209-89fb2028ee3c",
      "8d41e0b5-803e-4c5b-91c3-4bfb4f500c47",
      "049b8c49-8146-4aef-94da-ab73b0ccb16b",
      "7a157b67-fc2d-42e2-a885-24d3d3ec34da",
      "324773",
      "ce05633d-5b52-4083-a7e5-e32a05cb8c0f",
      "135045",
      "304830",
      "307a3df0-8429-43d2-a727-060cd3e412b7",
      "334354",
      "fdb18d35-5897-4ae6-be5c-0dd7da1fca99",
      "68f90968-aee9-41c3-9fa3-c26e119bb1c5",
      "311375",
      "326523",
      "54f40519-2189-43fb-a7f9-6ae4089228c5",
      "b7639c4a-993b-4caa-bd41-c0885cfba37c",
      "c376ed96-cf40-424f-b770-052be5cb90c9",
      "172391",
      "4e700260-8926-4a5c-ae2d-ba34080e39a7",
      "379e0ceb-5be8-4c08-9e02-34eb10f0486a",
      "312278",
      "b6359bbd-b598-454c-a2bb-eadbbaf9cf24",
      "43b8582a-48c4-4535-a883-df4ec58b10f4",
      "9f6a8706-a91e-43b7-9eca-05db86b3a5ec",
      "09127cb4-cb62-4187-8e78-e87069084f50",
      "f9572b05-516a-47c7-8594-60767396854b",
      "6e6dfba2-f6a8-4a97-83f5-e5b919ea1b98",
      "f1151449-1840-4297-ba1f-51167c6d827e",
      "71961fd7-d8ec-4eee-acde-d311baf2f770",
      "59e51881-e97c-48b2-ba20-8ebf89e66fde",
      "2e6ce796-ff47-4918-a03e-87fe233c6c8d",
      "188671",
      "5bcb7be5-0911-4516-b731-87b2005b76e8",
      "457ffd46-2c10-45a3-86f3-613791a4fbc4",
      "9910",
      "163052",
      "ea7d4e63-3347-42ae-bb35-c5556f8ba1c2",
      "6ea6e800-d32e-435e-9dc2-a515b6303e71",
      "f16f3fa3-898f-4295-a51f-b70be8388897",
      "4b838937-3f0c-4fd8-846c-d37a03e4c563",
      "a3da1412-e244-447d-8f31-5c9d99d200f7",
      "6dd817cb-6b62-4878-b22c-57051c689967",
      "f4f6940d-1a01-43af-9924-83a45823a891",
      "c4025265-5e29-4567-a6ae-f9f786f88b99",
      "5a5dd431-a566-4583-852f-63ebe7d33535",
      "aeedf5d5-ed06-4486-818e-20e19a0ee8a0",
      "330483",
      "327a63c6-245f-4b10-9817-d334b833ba5a",
      "f2db0822-f970-4fd0-afca-f8db8ea28ead",
      "26034b0a-7805-4656-a769-c9a7c84e1961",
      "fb97da7d-d520-4b1a-975f-fc2c0c16e824",
      "9138dd40-8487-404e-a913-9a2b4a168ea8",
      "b4005825-9140-4f98-8f19-df0cf1ef3e7d",
      "7716b1f1-4564-4172-9822-21ea49d63c04",
      "23ac3c2a-6e97-4bbe-ad5f-f79b9392feef",
      "135365",
      "eee37931-4a13-4aba-977f-18b3a4f833bf",
      "c346bde5-c8a3-4ec9-9bc7-ca2c421a6d6c",
      "47e89772-c269-476d-b761-9660d26b2f40",
      "505cde2e-6f11-477b-b904-542782e801e2",
      "bdc92a04-8f21-43f4-a863-894dba1a3759",
      "336852",
      "15a2fc66-c76f-4274-86fc-20e728d0fce7",
      "5ad06dee-edef-4112-9e59-7f0266fa6489",
      "e6499f6c-c6f4-40fd-aa0c-ed7fc86054d1",
      "335543",
      "bd15cc11-ad06-45c8-8019-431601fa77e1",
      "2e12d5c5-6af7-482b-89b1-a95216a8f5ee",
      "3a588b0e-6692-41bc-b514-bd5e0444c91e",
      "e3c4653f-2596-46d8-8e9e-053cbbeadefe",
      "348bf22d-691f-4008-9b77-38261b2aa81d",
      "ec3406fd-5ccc-4cdc-8569-a71dc4a93728",
      "5c3de3da-512f-49bb-a010-5de8b8b64446",
      "f2699e8f-2fa8-419a-a499-87aa69faffb4",
      "325302",
      "902ed345-0818-4750-b659-af2b78a9a4c0"
    ],
    "name": "Coupe pluie",
    "rankingRules": "Ranking_*",
    "seo": {
      "canonicalCategoryId": null,
      "linkedCategoryId": "79e3511b-a6c7-4d6c-95a3-874f83309a6e",
      "localSeoSettings": {
        "fr": {
          "categoryUrlFragment": "",
          "follow": true,
          "h1": "Coupe pluie homme",
          "index": true,
          "metaDescription": "",
          "metaTitle": "Coupe Pluie Homme | Decathlon"
        }
      }
    },
    "translations": [
      {
        "label": "Coupe pluie",
        "language": "fr"
      }
    ]
  }
  ]
;

function Bulbi() {
  return (
    <div>
      {/*<img width="100" alt="icon" src={bulbi} />*/}
      <BulbiTable data={jsonData}/>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Bulbi />} />
      </Routes>
    </Router>
  );
}
