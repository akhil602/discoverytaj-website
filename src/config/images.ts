export type ImageKey = "india-gate-night" | "hawa-mahal-night" | "hero-night-red-fort" | "hero-night-amber" | "hero-night-humayun" | "hero-taj-sunrise" | "taj-front" | "taj-reflection" | "taj-mehtab" | "agra-fort" | "agra-fort-moat" | "itimad" | "fatehpur" | "fatehpur-2" | "amber" | "amber-2" | "hawa-mahal" | "city-palace" | "city-palace-2" | "jantar-mantar" | "jaipur-bazaar" | "jaipur-street" | "qutub" | "india-gate" | "humayun" | "red-fort" | "chandni-chowk" | "jama-masjid" | "prem-mandir" | "banke-bihari" | "vishram-ghat" | "thali" | "thali-2" | "hero-taj-sunset" | "hero-red-fort" | "hero-humayun" | "hero-amber" | "hawa-mahal-hd" | "taj-hd" | "india-gate-hd" | "humayun-hd" | "red-fort-arcade" | "taj-side" | "itimad-hd" | "agra-fort-gate" | "amber-hd" | "city-palace-gate" | "why-local" | "why-flexible" | "why-planning" | "why-pricing" | "why-support" | "udaipur" | "jodhpur" | "jaisalmer" | "pushkar" | "ranakpur" | "chittorgarh" | "bikaner" | "bundi" | "ranthambore" | "jawai-leopard" | "jawai-hills" | "bharatpur" | "chambal" | "haridwar" | "rishikesh" | "khajuraho" | "orchha" | "varanasi" | "kanha" | "bandhavgarh" | "tadoba" | "kerala-backwaters" | "munnar" | "mysore" | "gir-lion" | "blackbuck" | "ahmedabad" | "gondal" | "abhaneri" | "mandawa" | "amritsar" | "mumbai" | "rann-wild-ass" | "periyar" | "ajmer" | "car-economy" | "car-luxury" | "car-suv" | "car-coach" | "car-tempo" | "hotel-courtyard" | "hotel-architecture" | "hotel-modern" | "hotel-garden-court" | "hotel-interior";

export interface ImageAsset {
  src: string;
  alt: string;
  credit: { author: string; license: string; page: string };
}

/** Centralised image registry. All files are self-hosted in /public/images (sourced from Wikimedia Commons). */
export const images: Record<ImageKey, ImageAsset> = {
  "hero-taj-sunrise": {
    "src": "/images/hero-taj-sunrise.webp",
    "alt": "Taj Mahal glowing at sunrise",
    "credit": {
      "author": "Gunjan Pandey",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Taj_Mahal_sunrise.jpg"
    }
  },
  "taj-front": {
    "src": "/images/taj-front.webp",
    "alt": "Front view of the Taj Mahal and its reflecting pool",
    "credit": {
      "author": "Yann; edited by King of Hearts",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Taj_Mahal%2C_Agra%2C_India_edit2.jpg"
    }
  },
  "taj-reflection": {
    "src": "/images/taj-reflection.webp",
    "alt": "Taj Mahal mirrored in the water",
    "credit": {
      "author": "Antrix3",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Aks_The_Reflection_Taj_Mahal.jpg"
    }
  },
  "taj-mehtab": {
    "src": "/images/taj-mehtab.webp",
    "alt": "Taj Mahal seen from Mehtab Bagh across the Yamuna",
    "credit": {
      "author": "Rohangpt70",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Taj_Mahal_view_from_Mehtab_Bagh.jpg"
    }
  },
  "agra-fort": {
    "src": "/images/agra-fort.webp",
    "alt": "Red sandstone ramparts of Agra Fort",
    "credit": {
      "author": "A.Savin",
      "license": "FAL",
      "page": "https://commons.wikimedia.org/wiki/File:Agra_03-2016_14_Agra_Fort.jpg"
    }
  },
  "agra-fort-moat": {
    "src": "/images/agra-fort-moat.webp",
    "alt": "Moat and walls of Agra Fort",
    "credit": {
      "author": "Jakub Hałun",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:20191204_Moat_and_walls_of_Agra_Fort_0925_6582.jpg"
    }
  },
  "itimad": {
    "src": "/images/itimad.webp",
    "alt": "Marble inlay tomb of Itimad-ud-Daulah in Agra",
    "credit": {
      "author": "Philip Nalangan",
      "license": "CC BY 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Itimad-ud-Daulah_Agra_04.jpg"
    }
  },
  "fatehpur": {
    "src": "/images/fatehpur.webp",
    "alt": "Buland Darwaza gateway at Fatehpur Sikri",
    "credit": {
      "author": "Darshanavenugopal",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Buland_Darwaza_Fatehpur_Sikri_01.jpg"
    }
  },
  "fatehpur-2": {
    "src": "/images/fatehpur-2.webp",
    "alt": "Courtyard at Fatehpur Sikri",
    "credit": {
      "author": "A.Savin",
      "license": "FAL",
      "page": "https://commons.wikimedia.org/wiki/File:Fatehpur_Sikri_near_Agra_2016-03_img08.jpg"
    }
  },
  "amber": {
    "src": "/images/amber.webp",
    "alt": "Amber Fort above Maota Lake, Jaipur",
    "credit": {
      "author": "This photograph was taken by Rijin S and released under the license stated below. You are free to use it for any purpose as long as you credit the author (Rijin S), the Source (Wikimedia Commons), the license (CC-BY-SA 4.0) in close relation to the image and send me a  message\n\n\n\nThis image is not public domain. Please respect the copyright protection. It may only be used according to the rules mentioned here. This specifically excludes use in social media, if applicable terms of the licenses listed here not appropriate.\n\n\n\n\n\nPlease do not upload an updated image here without consultation with the Author. The author would like to make corrections only at his own source RAW. This ensures that the changes are preserved.\nIf you think that any changes should be required, please inform the author.\nOtherwise you can upload a new image with a new name. Please use one of the templates derivative or extract.\n\n\n\n\n\n\n\nAttribution(required by the license)InfoField© Rijin S/ Wikimedia Commons / CC BY-SA 4.0\nInfoField© Rijin S/ Wikimedia Commons",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Amber_Fort_Jaipur_01.jpg"
    }
  },
  "amber-2": {
    "src": "/images/amber-2.webp",
    "alt": "Ramparts and gates of Amber Fort",
    "credit": {
      "author": "A.Savin",
      "license": "FAL",
      "page": "https://commons.wikimedia.org/wiki/File:Jaipur_03-2016_02_Amber_Fort.jpg"
    }
  },
  "hawa-mahal": {
    "src": "/images/hawa-mahal.webp",
    "alt": "Pink sandstone facade of Hawa Mahal, Jaipur",
    "credit": {
      "author": "Chainwit.",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Hawa_Mahal_east_facade_(14-07-2022).jpg"
    }
  },
  "city-palace": {
    "src": "/images/city-palace.webp",
    "alt": "Mubarak Mahal inside Jaipur City Palace",
    "credit": {
      "author": "Jakub Hałun",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:20191218_Mubarak_Mahal%2C_City_Palace%2C_Jaipur_0936_9032.jpg"
    }
  },
  "city-palace-2": {
    "src": "/images/city-palace-2.webp",
    "alt": "City Palace complex in Jaipur",
    "credit": {
      "author": "A.Savin",
      "license": "FAL",
      "page": "https://commons.wikimedia.org/wiki/File:Jaipur_03-2016_20_City_Palace_complex.jpg"
    }
  },
  "jantar-mantar": {
    "src": "/images/jantar-mantar.webp",
    "alt": "Astronomical instruments at Jantar Mantar, Jaipur",
    "credit": {
      "author": "Jakub Hałun",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:20191218_Jantar_Mantar%2C_Jaipur_0906_8983_DxO.jpg"
    }
  },
  "jaipur-bazaar": {
    "src": "/images/jaipur-bazaar.webp",
    "alt": "Market street near Hawa Mahal in Jaipur",
    "credit": {
      "author": "Daniel VILLAFRUELA",
      "license": "CC BY-SA 3.0",
      "page": "https://commons.wikimedia.org/wiki/File:Jaipur-Hawa_Mahal_Bazaar-Going_to_the_market-20131017.jpg"
    }
  },
  "jaipur-street": {
    "src": "/images/jaipur-street.webp",
    "alt": "Street scene in Jaipur's old city",
    "credit": {
      "author": "This image was taken by Vyacheslav Argenberg\nIf you have any questions, comments or queries, please contact me.",
      "license": "CC BY 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Jaipur%2C_India%2C_Street.jpg"
    }
  },
  "qutub": {
    "src": "/images/qutub.webp",
    "alt": "Qutub Minar rising above the Delhi complex",
    "credit": {
      "author": "Syed Sajidul Islam",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:View_of_Qutub_Minar_(1).jpg"
    }
  },
  "india-gate": {
    "src": "/images/india-gate.webp",
    "alt": "India Gate war memorial in New Delhi",
    "credit": {
      "author": "Nikhilb239",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:India_Gate%2C_New_Delhi_from_West.jpg"
    }
  },
  "humayun": {
    "src": "/images/humayun.webp",
    "alt": "Humayun's Tomb in Delhi, its red sandstone arches and white dome under a clear sky",
    "credit": {
      "author": "Flicka",
      "license": "CC BY-SA 3.0",
      "page": "https://commons.wikimedia.org/wiki/File:Delhi_Humayun-Mausoleum.jpg"
    }
  },
  "red-fort": {
    "src": "/images/red-fort.webp",
    "alt": "Red Fort in Delhi",
    "credit": {
      "author": "A.Savin",
      "license": "FAL",
      "page": "https://commons.wikimedia.org/wiki/File:Red_Fort_in_Delhi_03-2016_img3.jpg"
    }
  },
  "chandni-chowk": {
    "src": "/images/chandni-chowk.webp",
    "alt": "Busy lane in Chandni Chowk, Old Delhi",
    "credit": {
      "author": "Misa.stefanovic.07",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:32_-_Old_Delhi_Chandni_Chowk.jpg"
    }
  },
  "jama-masjid": {
    "src": "/images/jama-masjid.webp",
    "alt": "Jama Masjid in Old Delhi: its great arched facade, domes and minarets",
    "credit": {
      "author": "Dennis G. Jarvis",
      "license": "CC BY-SA 2.0",
      "page": "https://commons.wikimedia.org/wiki/File:Jama_Masjid,_Delhi,_main_facade.jpg"
    }
  },
  "prem-mandir": {
    "src": "/images/prem-mandir.webp",
    "alt": "Prem Mandir temple in Vrindavan",
    "credit": {
      "author": "Apurba Biswas",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Vrindavan_Prem_Mandir_4.jpg"
    }
  },
  "banke-bihari": {
    "src": "/images/banke-bihari.webp",
    "alt": "Banke Bihari Temple, Vrindavan",
    "credit": {
      "author": "Guptaele",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Banke_Bihari_Temple%2C_Vrindavan%2C_Mathura%2C_Uttar_Pradesh%2C_India_(2010).jpg"
    }
  },
  "vishram-ghat": {
    "src": "/images/vishram-ghat.webp",
    "alt": "Vishram Ghat on the Yamuna in Mathura",
    "credit": {
      "author": "Umang108",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Vishram_Ghat.jpg"
    }
  },
  "thali": {
    "src": "/images/thali.webp",
    "alt": "North Indian vegetarian thali",
    "credit": {
      "author": "Rajeeb Dutta",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:North_Indian_Vegetarian_Thali-MB51.jpg"
    }
  },
  "thali-2": {
    "src": "/images/thali-2.webp",
    "alt": "Vegetarian thali served on a steel plate",
    "credit": {
      "author": "Rajeeb Dutta",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Vegetarian_thali-MA08.jpg"
    }
  },
  "hero-taj-sunset": {
      "src": "/images/hero-taj-sunset.webp",
      "alt": "Taj Mahal glowing in warm sunset light",
      "credit": {
          "author": "Muhammad Mahdi Karim, Stitching assisted by Benh",
          "license": "GFDL 1.2",
          "page": "https://commons.wikimedia.org/wiki/File:Taj_Mahal_Sunset.jpg"
      }
  },
  "hero-night-red-fort": {
      "src": "/images/hero-night-red-fort.webp",
      "alt": "Lahori Gate of the Red Fort lit up at night",
      "credit": {
          "author": "Ronakshah1990",
          "license": "CC BY-SA 4.0",
          "page": "https://commons.wikimedia.org/wiki/File:Lahori_Gate,_Red_Fort,_Delhi_-_Lit_up_at_night.jpg"
      }
  },
  "india-gate-night": {
      "src": "/images/india-gate-night.webp",
      "alt": "India Gate floodlit at night in New Delhi",
      "credit": {
          "author": "Yash stealth",
          "license": "CC BY-SA 3.0",
          "page": "https://commons.wikimedia.org/wiki/File:India_Gate_at_night_.JPG"
      }
  },
  "hawa-mahal-night": {
      "src": "/images/hawa-mahal-night.webp",
      "alt": "Hawa Mahal in Jaipur lit orange against the night sky",
      "credit": {
          "author": "Rafatalam100",
          "license": "CC BY-SA 4.0",
          "page": "https://commons.wikimedia.org/wiki/File:Hawa_Mahal_Jaipur_A_Night_View-1.jpg"
      }
  },
  "hero-night-amber": {
      "src": "/images/hero-night-amber.webp",
      "alt": "Amber Fort glowing amber at night, mirrored in Maota Lake",
      "credit": {
          "author": "Devendracarpenter",
          "license": "CC BY-SA 4.0",
          "page": "https://commons.wikimedia.org/wiki/File:Amber_fort_in_night_and_reflection_of_it_in_water.jpg"
      }
  },
  "hero-night-humayun": {
      "src": "/images/hero-night-humayun.webp",
      "alt": "Humayun's Tomb lit against the night sky",
      "credit": {
          "author": "Shagil Kannur",
          "license": "CC BY-SA 4.0",
          "page": "https://commons.wikimedia.org/wiki/File:Humayun%27s_Tomb_at_night_05.jpg"
      }
  },
  "hero-red-fort": {
      "src": "/images/hero-red-fort.webp",
      "alt": "Lahori Gate of the Red Fort at golden hour",
      "credit": {
          "author": "A.Savin",
          "license": "FAL",
          "page": "https://commons.wikimedia.org/wiki/File:Red_Fort_in_Delhi_03-2016_img3.jpg"
      }
  },
  "hero-humayun": {
      "src": "/images/hero-humayun.webp",
      "alt": "Humayun's Tomb under a dramatic sky",
      "credit": {
          "author": "VijayRajawat00",
          "license": "CC BY-SA 4.0",
          "page": "https://commons.wikimedia.org/wiki/File:Tomb_Humayun.jpg"
      }
  },
  "hero-amber": {
      "src": "/images/hero-amber.webp",
      "alt": "Amber Fort above Maota Lake",
      "credit": {
          "author": "A.Savin",
          "license": "FAL",
          "page": "https://commons.wikimedia.org/wiki/File:Jaipur_03-2016_02_Amber_Fort.jpg"
      }
  },
  "hawa-mahal-hd": {
      "src": "/images/hawa-mahal-hd.webp",
      "alt": "Hawa Mahal, the Palace of Winds, in Jaipur",
      "credit": {
          "author": "Chainwit.",
          "license": "CC BY-SA 4.0",
          "page": "https://commons.wikimedia.org/wiki/File:East_facade_Hawa_Mahal_Jaipur_from_ground_level_(July_2022)_-_img_01.jpg"
      }
  },
  "taj-hd": {
      "src": "/images/taj-hd.webp",
      "alt": "Taj Mahal against a clear blue sky",
      "credit": {
          "author": "Asitjain",
          "license": "CC BY-SA 3.0",
          "page": "https://commons.wikimedia.org/wiki/File:Taj_Mahal_N-UP-A28-a.jpg"
      }
  },
  "india-gate-hd": {
      "src": "/images/india-gate-hd.webp",
      "alt": "India Gate in New Delhi",
      "credit": {
          "author": "A.Savin",
          "license": "FAL",
          "page": "https://commons.wikimedia.org/wiki/File:India_Gate_in_New_Delhi_03-2016.jpg"
      }
  },
  "humayun-hd": {
      "src": "/images/humayun-hd.webp",
      "alt": "Humayun's Tomb reflected in a pool",
      "credit": {
          "author": "Naveen R Gowda",
          "license": "CC BY-SA 4.0",
          "page": "https://commons.wikimedia.org/wiki/File:Humayun%27s_Tomb,_Delhi_1.jpg"
      }
  },
  "red-fort-arcade": {
      "src": "/images/red-fort-arcade.webp",
      "alt": "Sandstone arcade of the Diwan-i-Am, Red Fort",
      "credit": {
          "author": "Jakub Hałun",
          "license": "CC BY-SA 4.0",
          "page": "https://commons.wikimedia.org/wiki/File:20191203_Diwan-i-Am_-_Red_Fort_-_Delhi_-_0458_6351_DxO.jpg"
      }
  },
  "taj-side": {
      "src": "/images/taj-side.webp",
      "alt": "Taj Mahal marble dome and facade",
      "credit": {
          "author": "Jakub Hałun",
          "license": "CC BY-SA 4.0",
          "page": "https://commons.wikimedia.org/wiki/File:20191204_Taj_Mahal_Agra_0647_6556.jpg"
      }
  },
  "itimad-hd": {
      "src": "/images/itimad-hd.webp",
      "alt": "Inlaid pavilion of Itimad-ud-Daulah's tomb",
      "credit": {
          "author": "Rangan Datta Wiki",
          "license": "CC BY-SA 4.0",
          "page": "https://commons.wikimedia.org/wiki/File:Itmad_ud_Daulah_18.jpg"
      }
  },
  "agra-fort-gate": {
      "src": "/images/agra-fort-gate.webp",
      "alt": "Red sandstone gateway of Agra Fort",
      "credit": {
          "author": "A.Savin",
          "license": "FAL",
          "page": "https://commons.wikimedia.org/wiki/File:Agra_03-2016_11_Agra_Fort.jpg"
      }
  },
  "amber-hd": {
      "src": "/images/amber-hd.webp",
      "alt": "Courtyards and domes of Amber Fort",
      "credit": {
          "author": "Jakub Hałun",
          "license": "CC BY-SA 4.0",
          "page": "https://commons.wikimedia.org/wiki/File:Amber_Fort,_Jaipur,_20191219_1045_9589.jpg"
      }
  },
  "city-palace-gate": {
      "src": "/images/city-palace-gate.webp",
      "alt": "Painted archway of the City Palace, Jaipur",
      "credit": {
          "author": "Jakub Hałun",
          "license": "CC BY-SA 4.0",
          "page": "https://commons.wikimedia.org/wiki/File:20191218_Gate,_City_Palace,_Jaipur,_1012_9069.jpg"
      }
  },
  "hotel-courtyard": {
    "src": "/images/hotel-courtyard.webp",
    "alt": "Garden courtyard of Rambagh Palace hotel, Jaipur",
    "credit": { "author": "Chainwit.", "license": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Rambagh_Palace_hotel_Jaipur_lobby_courtyard.jpg" }
  },
  "hotel-architecture": {
    "src": "/images/hotel-architecture.webp",
    "alt": "Red-brick hotel architecture around a pool courtyard in Agra",
    "credit": { "author": "Jpatokal (Wikivoyage Shared)", "license": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Agra_Sheraton_Pool.JPG" }
  },
  "hotel-modern": {
    "src": "/images/hotel-modern.webp",
    "alt": "A modern hotel with a pool and gazebo in Agra",
    "credit": { "author": "Gryffindor", "license": "CC0", "page": "https://commons.wikimedia.org/wiki/File:Tajview_Agra_2019_002.jpg" }
  },
  "hotel-garden-court": {
    "src": "/images/hotel-garden-court.webp",
    "alt": "Arcaded garden court of Rambagh Palace hotel, Jaipur",
    "credit": { "author": "Sunnya343", "license": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Rambagh_Palace_Jaipur_courtyard,_July_2016.jpg" }
  },
  "hotel-interior": {
    "src": "/images/hotel-interior.webp",
    "alt": "Painted corridor inside Rambagh Palace hotel, Jaipur",
    "credit": { "author": "Sunnya343", "license": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Rambagh_Palace_Jaipur_interior,_July_2016.jpg" }
  },
  "why-local": {
      "src": "/images/why-local.webp",
      "alt": "A chai maker pouring tea in Varanasi",
      "credit": {
          "author": "Jorge Royan",
          "license": "CC BY-SA 3.0",
          "page": "https://commons.wikimedia.org/wiki/File:India_-_Varanasi_Chai_kettle_-_0666.jpg"
      }
  },
  "why-flexible": {
      "src": "/images/why-flexible.webp",
      "alt": "A couple walking arm in arm while travelling",
      "credit": {
          "author": "Rob Bye robertbye",
          "license": "CC0",
          "page": "https://commons.wikimedia.org/wiki/File:Touring_The_Town_(Unsplash).jpg"
      }
  },
  "why-planning": {
      "src": "/images/why-planning.webp",
      "alt": "Planning a trip with a map, laptop and camera",
      "credit": {
          "author": "rawpixel.com rawpixel",
          "license": "CC0",
          "page": "https://commons.wikimedia.org/wiki/File:Planning_a_trip_over_coffee_(Unsplash).jpg"
      }
  },
  "why-pricing": {
      "src": "/images/why-pricing.webp",
      "alt": "Passport and travel documents on a desk",
      "credit": {
          "author": "Alex Robert alexrobert",
          "license": "CC0",
          "page": "https://commons.wikimedia.org/wiki/File:Passport_documents_desk_(Unsplash).jpg"
      }
  },
  "why-support": {
      "src": "/images/why-support.webp",
      "alt": "A hotel concierge desk",
      "credit": {
          "author": "Fred Cherrygarden",
          "license": "CC BY-SA 4.0",
          "page": "https://commons.wikimedia.org/wiki/File:Hotel_Central_-_Concierge.jpg"
      }
  },
  "udaipur": {
    "src": "/images/udaipur.webp",
    "alt": "City Palace above Lake Pichola in Udaipur",
    "credit": {
      "author": "Hirumon",
      "license": "CC BY 3.0",
      "page": "https://commons.wikimedia.org/wiki/File:City_Palace_Udaipur_Rajasthan_India.JPG"
    }
  },
  "jodhpur": {
    "src": "/images/jodhpur.webp",
    "alt": "Mehrangarh Fort in Jodhpur",
    "credit": {
      "author": "Jakub Hałun",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:20191210_Mehrangarh_Fort,_Jodhpur_1016_7834.jpg"
    }
  },
  "jaisalmer": {
    "src": "/images/jaisalmer.webp",
    "alt": "Jaisalmer Fort in the Thar Desert",
    "credit": {
      "author": "Clément Bardot",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Jaisalmer_Fort,_India.jpg"
    }
  },
  "pushkar": {
    "src": "/images/pushkar.webp",
    "alt": "Bathing ghats at Pushkar Lake",
    "credit": {
      "author": "Jakub Hałun",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:20191214_Ghats_in_Pushkar_1713_8593.jpg"
    }
  },
  "ranakpur": {
    "src": "/images/ranakpur.webp",
    "alt": "Marble Jain temple at Ranakpur",
    "credit": {
      "author": "Ingo Mehling",
      "license": "CC BY-SA 3.0",
      "page": "https://commons.wikimedia.org/wiki/File:Jain_Temple_Ranakpur.jpg"
    }
  },
  "chittorgarh": {
    "src": "/images/chittorgarh.webp",
    "alt": "Vijay Stambha tower at Chittorgarh Fort",
    "credit": {
      "author": "Daniel VILLAFRUELA",
      "license": "CC BY-SA 3.0",
      "page": "https://commons.wikimedia.org/wiki/File:Chittorgarh-Vijay_Stambha-01-20131014.jpg"
    }
  },
  "bikaner": {
    "src": "/images/bikaner.webp",
    "alt": "Junagarh Fort in Bikaner",
    "credit": {
      "author": "Jakub Hałun",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:20191211_Junagarh_Fort,_Bikaner,_India_1547_8077_DxO.jpg"
    }
  },
  "bundi": {
    "src": "/images/bundi.webp",
    "alt": "Taragarh Fort above Bundi",
    "credit": {
      "author": "Justin Morgan from Richmond, Virginia, USA",
      "license": "CC BY-SA 2.0",
      "page": "https://commons.wikimedia.org/wiki/File:Bundi_fort_(4180260008).jpg"
    }
  },
  "ranthambore": {
    "src": "/images/ranthambore.webp",
    "alt": "Tiger in Ranthambore National Park",
    "credit": {
      "author": "Giles Laurent",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:080_Bengal_tiger_in_Ranthambore_National_Park_Photo_by_Giles_Laurent.jpg"
    }
  },
  "jawai-leopard": {
    "src": "/images/jawai-leopard.webp",
    "alt": "Indian leopard resting on a granite boulder at Jawai, Rajasthan",
    "credit": {
      "author": "Tisha Mukherjee",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Indian_leopard_in_Jawai_Bandh_April_2025_by_Tisha_Mukherjee_02.jpg"
    }
  },
  "jawai-hills": {
    "src": "/images/jawai-hills.webp",
    "alt": "Granite hills and the lake at Jawai, Rajasthan",
    "credit": {
      "author": "Namita07",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Breathtaking_Jawai.jpg"
    }
  },
  "bharatpur": {
    "src": "/images/bharatpur.webp",
    "alt": "Birds at Keoladeo National Park, Bharatpur",
    "credit": {
      "author": "Giles Laurent",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:008_Eurasian_hoopoe_eating_in_Keoladeo_National_Park_Photo_by_Giles_Laurent.jpg"
    }
  },
  "chambal": {
    "src": "/images/chambal.webp",
    "alt": "Gharial on the Chambal River",
    "credit": {
      "author": "Charles J. Sharp",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Gharial_(Gavialis_gangeticus)_female.jpg"
    }
  },
  "haridwar": {
    "src": "/images/haridwar.webp",
    "alt": "Ganga aarti at Har Ki Pauri, Haridwar",
    "credit": {
      "author": "Ramesh Lalwani",
      "license": "CC BY 2.0",
      "page": "https://commons.wikimedia.org/wiki/File:Aarti_at_Har_ki_Pauri_on_Explore.jpg"
    }
  },
  "rishikesh": {
    "src": "/images/rishikesh.webp",
    "alt": "Laxman Jhula bridge over the Ganges at Rishikesh",
    "credit": {
      "author": "Deepanshu Mittall",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Laxman_Jhula,_Rishikesh,_Uttarkhand,_India.jpg"
    }
  },
  "khajuraho": {
    "src": "/images/khajuraho.webp",
    "alt": "Kandariya Mahadeva Temple at Khajuraho",
    "credit": {
      "author": "WarmaFiesta",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Kandariya_Mahadeva_Temple,_Khajuraho,_Madhya_Pradesh,_India_002.jpg"
    }
  },
  "orchha": {
    "src": "/images/orchha.webp",
    "alt": "Temples and palaces of Orchha",
    "credit": {
      "author": "Yann (talk)",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Jahangir_Mahal_and_Raja_Mahal,_Orchha,_from_Chaturbhuj_Temple.jpg"
    }
  },
  "varanasi": {
    "src": "/images/varanasi.webp",
    "alt": "Ghats on the Ganges at Varanasi",
    "credit": {
      "author": "Marcin Białek",
      "license": "CC BY-SA 3.0",
      "page": "https://commons.wikimedia.org/wiki/File:Varanasi_Munshi_Ghat3.jpg"
    }
  },
  "kanha": {
    "src": "/images/kanha.webp",
    "alt": "Tiger in Kanha National Park",
    "credit": {
      "author": "Bernard Gagnon",
      "license": "CC BY 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Bengal_tiger_in_Kanha_National_Park_02.jpg"
    }
  },
  "bandhavgarh": {
    "src": "/images/bandhavgarh.webp",
    "alt": "Tiger in Bandhavgarh National Park",
    "credit": {
      "author": "Bernard Gagnon",
      "license": "CC BY 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Bengal_tiger_in_Bandhavgarh_National_Park_02.jpg"
    }
  },
  "tadoba": {
    "src": "/images/tadoba.webp",
    "alt": "Tiger in Tadoba Andhari Tiger Reserve",
    "credit": {
      "author": "Rohit Sharma",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Bamboo-Lined_Forest_Trail_in_Tadoba_Andhari_National_Park.jpg"
    }
  },
  "kerala-backwaters": {
    "src": "/images/kerala-backwaters.webp",
    "alt": "Houseboat on the Kerala backwaters",
    "credit": {
      "author": "Paul Arps from The Netherlands",
      "license": "CC BY 2.0",
      "page": "https://commons.wikimedia.org/wiki/File:Houseboat_on_Alleppey_backwaters_(Kerala,_India_2023)_(52703799667).jpg"
    }
  },
  "munnar": {
    "src": "/images/munnar.webp",
    "alt": "Tea plantations around Munnar",
    "credit": {
      "author": "Ingo Mehling",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Munnar_-_Tea_Plantations.jpg"
    }
  },
  "mysore": {
    "src": "/images/mysore.webp",
    "alt": "Mysore Palace",
    "credit": {
      "author": "Hari R",
      "license": "CC BY 2.0",
      "page": "https://commons.wikimedia.org/wiki/File:Mysore_Palace_(1).jpg"
    }
  },
  "gir-lion": {
    "src": "/images/gir-lion.webp",
    "alt": "Asiatic lion in Gir National Park",
    "credit": {
      "author": "Bernard Gagnon",
      "license": "CC BY-SA 3.0",
      "page": "https://commons.wikimedia.org/wiki/File:Asiatic_lion_03.jpg"
    }
  },
  "blackbuck": {
    "src": "/images/blackbuck.webp",
    "alt": "Blackbuck antelope",
    "credit": {
      "author": "Tisha Mukherjee",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Blackbuck_in_Tal_Chhapar_Sanctuary_November_2025_by_Tisha_Mukherjee_01.jpg"
    }
  },
  "ahmedabad": {
    "src": "/images/ahmedabad.webp",
    "alt": "Sabarmati Ashram in Ahmedabad",
    "credit": {
      "author": "Bernard Gagnon",
      "license": "CC BY-SA 3.0",
      "page": "https://commons.wikimedia.org/wiki/File:Statue_of_Gandhi_at_Sabarmati_Ashram.jpg"
    }
  },
  "gondal": {
    "src": "/images/gondal.webp",
    "alt": "Naulakha Palace in Gondal",
    "credit": {
      "author": "Bernard Gagnon",
      "license": "CC BY-SA 3.0",
      "page": "https://commons.wikimedia.org/wiki/File:Naulakha_Palace_07.jpg"
    }
  },
  "abhaneri": {
    "src": "/images/abhaneri.webp",
    "alt": "Chand Baori stepwell at Abhaneri",
    "credit": {
      "author": "Gerd Eichmann",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Abhaneri-Chand_Baori-12-Stufenbrunnen-2018-gje.jpg"
    }
  },
  "mandawa": {
    "src": "/images/mandawa.webp",
    "alt": "Painted haveli in Mandawa, Shekhawati",
    "credit": {
      "author": "Priyaparul6",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Golden_Haveli_-_Mandawa_-_Rajasthan_-_IMG_2110.jpg"
    }
  },
  "amritsar": {
    "src": "/images/amritsar.webp",
    "alt": "The Golden Temple (Harmandir Sahib) in Amritsar",
    "credit": {
      "author": "This picture has been taken by Oleg Yunakov. Contact e-mail: yunakovgmail.com. I",
      "license": "CC BY-SA 3.0",
      "page": "https://commons.wikimedia.org/wiki/File:Hamandir_Sahib_(Golden_Temple).jpg"
    }
  },
  "mumbai": {
    "src": "/images/mumbai.webp",
    "alt": "Gateway of India in Mumbai",
    "credit": {
      "author": "iMahesh",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Panoramic_view_of_Taj_Palace_Hotel_and_Taj_Tower_with_the_iconic_Gateway_of_India_in_the_background.jpg"
    }
  },
  "rann-wild-ass": {
    "src": "/images/rann-wild-ass.webp",
    "alt": "Indian wild ass in the Little Rann of Kutch",
    "credit": {
      "author": "Sumeet Moghe",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Asiatic_Wild_Ass_herd.jpg"
    }
  },
  "periyar": {
    "src": "/images/periyar.webp",
    "alt": "Periyar Lake in Thekkady",
    "credit": {
      "author": "SHYAMAL CHANDRA GHOSH",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:PERIYAR_NATIONAL_PARK_AND_TIGER_RESERVE,_THEKKADY,_KERALA,_INDIA_02.jpg"
    }
  },
  "ajmer": {
    "src": "/images/ajmer.webp",
    "alt": "Ajmer Sharif Dargah",
    "credit": {
      "author": "Jakub Hałun",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:20191216_Ana_Sagar_Lake_Ajmer_1129_8858.jpg"
    }
  },
  "car-economy": {
    "src": "/images/car-economy.webp",
    "alt": "Economy sedan car",
    "credit": {
      "author": "Biswarup Ganguly",
      "license": "CC BY 3.0",
      "page": "https://commons.wikimedia.org/wiki/File:Maruti_Suzuki_Dzire_VXi_VVT_-_Subcompact_Car_-_Kolkata_2018-01-17_7574.JPG"
    }
  },
  "car-luxury": {
    "src": "/images/car-luxury.webp",
    "alt": "Luxury sedan car",
    "credit": {
      "author": "TTTNIS",
      "license": "CC0",
      "page": "https://commons.wikimedia.org/wiki/File:2011-2014_Toyota_Camry_Hybrid_rear.jpg"
    }
  },
  "car-suv": {
    "src": "/images/car-suv.webp",
    "alt": "White Toyota Innova Crysta, the premium SUV used for family tours",
    "credit": {
      "author": "Premnath Kudva",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Toyota_Innova_Crysta_2.4_Z_front_right.jpg"
    }
  },
  "car-coach": {
    "src": "/images/car-coach.webp",
    "alt": "Air-conditioned coach",
    "credit": {
      "author": "Nikkul at English Wikipedia",
      "license": "CC BY-SA 3.0",
      "page": "https://commons.wikimedia.org/wiki/File:Hyderabad_volvo.JPG"
    }
  },
  "car-tempo": {
    "src": "/images/car-tempo.webp",
    "alt": "Tempo Traveller minibus",
    "credit": {
      "author": "वंपायर;Cropped, minor redrawings, and levels adjusted by uploader Mr.choppers",
      "license": "CC BY-SA 2.0",
      "page": "https://commons.wikimedia.org/wiki/File:Force_Traveller_Luxury.jpg"
    }
  },
};

export function img(key: ImageKey): ImageAsset {
  return images[key];
}
