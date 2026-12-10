/* Event data for the Haiti campaign tracker. This file is the single source: edit it by hand.

   To attach an X post or video to an event, add to its "sources" list:
     { "title": "what it shows", "publisher": "X (@handle)", "url": "https://x.com/handle/status/123", "date": "2026-11-18", "type": "x" }
   type is one of: article, x, video, report. Add "graphic": true to put a warning on violent footage.

   category: gang | military | people | politics | humanitarian
   location_precision: landmark | neighbourhood | commune | city | unknown | offmap (no marker)
   movement: { from_place, from: [lat, lon], to_place, to: [lat, lon] } draws a line that grows on the event's day.
   control_areas: dated outlines (see data/haiti-before.js for the format). Here mostly status "liberated": ground security
     forces have retaken and hold, per sources. Add a new dated outline for a name to grow or shrink it; to shrink the
     gang-controlled shading, add a "Greater Port-au-Prince" outline dated after 17 Oct 2026.
   Coordinates are approximate (from memory, not geocoded). */
window.HAITI_TRACKER = {
  "meta": {
    "title": "Haiti: the war on the gangs",
    "subtitle": "Gang activity, Salvadoran and coalition operations, and the public response, day by day.",
    "anchor_date": "2026-10-18",
    "anchor_label": "since the Santo ambush",
    "end": "2026-12-10",
    "compiled": "2026-12-10",
    "ranges": [
      {
        "id": "campaign",
        "label": "Since the ambush",
        "start": "2026-10-15"
      },
      {
        "id": "year",
        "label": "All of 2026",
        "start": "2026-01-01"
      }
    ]
  },
  "events": [
    {
      "id": "2026-01-15-delmas-cherizier-house",
      "date": "2026-01-15",
      "date_precision": "approx",
      "category": "military",
      "actor": "PNH",
      "title": "House of Viv Ansanm leader Chérizier destroyed in Delmas",
      "summary": "According to an ACLED expert comment, security operations in January 2026 destroyed a house belonging to Viv Ansanm coalition leader Jimmy 'Barbecue' Chérizier in Delmas. ACLED says this did not significantly change gang dynamics, and cites it as a precedent for the November strikes on gang leaders' houses.",
      "place": "Delmas, Port-au-Prince",
      "lat": 18.552,
      "lon": -72.325,
      "location_precision": "commune",
      "casualties": null,
      "movement": null,
      "sources": [
        {
          "title": "Is El Salvador's Military Deployment in Haiti Boosting Anti-Gang Efforts?",
          "publisher": "ACLED",
          "url": "https://acleddata.com/expert-comment/el-salvadors-military-deployment-haiti-boosting-anti-gang-efforts",
          "date": "2026-11-11",
          "type": "report"
        }
      ],
      "confidence": "low",
      "notes": "Only 'January 2026' is given; the day (15th) is a placeholder. Which force carried out the operation and the exact address are not stated in the source; 'PNH' as actor is an assumption from context."
    },
    {
      "id": "2026-02-07-tpc-steps-down",
      "date": "2026-02-07",
      "date_precision": "day",
      "category": "politics",
      "actor": "Government of Haiti",
      "title": "Transitional Presidential Council steps down",
      "summary": "The nine-member Transitional Presidential Council stepped down at a ceremony in Port-au-Prince with no succession plan, leaving Prime Minister Alix Didier Fils-Aimé solely in charge, according to Africanews. In January the council had tried to remove Fils-Aimé but backed down after Washington threatened consequences.",
      "place": "Port-au-Prince",
      "lat": 18.5425,
      "lon": -72.3386,
      "location_precision": "city",
      "casualties": null,
      "movement": null,
      "sources": [
        {
          "title": "Haiti's presidential council steps down with no succession plan",
          "publisher": "Africanews",
          "url": "https://www.africanews.com/2026/02/08/haitis-presidential-council-steps-down-with-no-succession-plan/",
          "date": "2026-02-08",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "The ceremony was held at 'a government office' in Port-au-Prince; exact venue not named."
    },
    {
      "id": "2026-03-29-petite-riviere-gran-grif",
      "date": "2026-03-29",
      "date_precision": "day",
      "category": "gang",
      "actor": "Gang: Gran Grif",
      "title": "Gran Grif attack on Petite-Rivière-de-l'Artibonite",
      "summary": "A gunfight between the Gran Grif gang and a vigilante (self-defence) group in Petite-Rivière-de-l'Artibonite killed at least 16 people and injured 10, according to the Wikipedia '2026 in Haiti' chronology citing an AP wire story. Rights activists alleged more than 30 dead and dozens missing; an Al Jazeera link dated 31 March refers to at least 70 killed according to a rights group.",
      "place": "Petite-Rivière-de-l'Artibonite, Artibonite",
      "lat": 19.1247,
      "lon": -72.4797,
      "location_precision": "commune",
      "casualties": {
        "killed": 16,
        "injured": 10,
        "note": "Official minimum; activists said 30+ dead; one rights group reportedly said at least 70 killed and 30 wounded."
      },
      "movement": null,
      "sources": [
        {
          "title": "Activists in Haiti say at least 30 people are dead after a gang attacks a town again",
          "publisher": "ABC News / AP (archived)",
          "url": "https://web.archive.org/web/20260331045837/https://abcnews.com/International/wireStory/activists-haiti-30-people-dead-after-gang-attacks-131544611",
          "date": "2026-03-31",
          "type": "article"
        },
        {
          "title": "2026 in Haiti",
          "publisher": "Wikipedia",
          "url": "https://en.wikipedia.org/wiki/2026_in_Haiti",
          "date": null,
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "Death toll conflicts between sources (16 / 30+ / 70)."
    },
    {
      "id": "2026-04-01-gsf-first-troops",
      "date": "2026-04-01",
      "date_precision": "day",
      "category": "military",
      "actor": "GSF",
      "title": "First Gang Suppression Force troops (Chad) arrive",
      "summary": "An advance team of Chadian forces and GSF Special Representative Jack Christofides arrived in Port-au-Prince, the first deployment of the UN-backed Gang Suppression Force that replaced the Kenyan-led mission, according to Al Jazeera and the GSF website. The force is authorised for 5,500 personnel (5,550 in some sources) and, unlike the Kenyan mission, can make arrests.",
      "place": "Toussaint Louverture International Airport, Port-au-Prince",
      "lat": 18.58,
      "lon": -72.2925,
      "location_precision": "city",
      "casualties": null,
      "movement": null,
      "sources": [
        {
          "title": "First troops from UN-backed Gang Suppression Force arrive in Haiti",
          "publisher": "Al Jazeera",
          "url": "https://www.aljazeera.com/news/2026/4/1/first-troops-from-un-backed-gang-suppression-force-arrive-in-haiti",
          "date": "2026-04-01",
          "type": "article"
        },
        {
          "title": "Gang Suppression Force — Haïti (official site)",
          "publisher": "GSF",
          "url": "https://gangsuppressionforce.org/",
          "date": null,
          "type": "report"
        },
        {
          "title": "Leader of UN-backed force and first Chadian troops arrive in Haiti as deployment begins",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/04/02/un-backed-haiti-gang-suppression-force/",
          "date": "2026-04-02",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Sources say 'arrived in Port-au-Prince'; the airport pin is an assumption. Wikipedia says about 400 Chadian soldiers, stationed at the Vertières base; Al Jazeera only says 'advance team'."
    },
    {
      "id": "2026-06-16-gsf-patrols-guterres-visit",
      "date": "2026-06-16",
      "date_precision": "approx",
      "category": "military",
      "actor": "GSF",
      "title": "GSF begins patrols; Guterres visits Camp Vertières",
      "summary": "UN News reported on 16 June 2026 that GSF troops from several countries were living at Camp Vertières on Boulevard du 15 Octobre, east of the capital, and that patrols were now being mounted, with foot patrols and forward operating bases to follow. Secretary-General António Guterres visited the base that week and said the deployment 'offers a real opportunity to curb violence'.",
      "place": "Camp Vertières, Boulevard du 15 Octobre, Tabarre",
      "lat": 18.575,
      "lon": -72.258,
      "location_precision": "neighbourhood",
      "casualties": null,
      "movement": null,
      "sources": [
        {
          "title": "UN News story on the GSF's first operations (16 June 2026)",
          "publisher": "UN News",
          "url": "https://news.un.org/en/story/2026/06/1167732",
          "date": "2026-06-16",
          "type": "article"
        },
        {
          "title": "Gang Suppression Force — Haïti (official site)",
          "publisher": "GSF",
          "url": "https://gangsuppressionforce.org/",
          "date": null,
          "type": "report"
        }
      ],
      "confidence": "medium",
      "notes": "No exact start date for GSF operations is given; 16 June is the article date ('patrols are now being mounted'). Guterres visited 'on Tuesday' (16 June 2026 is a Tuesday). Exact coordinates of Camp Vertières are not known to me; pin is approximate on Boulevard du 15 Octobre."
    },
    {
      "id": "2026-07-22-gsf-tabarre-firefight",
      "date": "2026-07-22",
      "date_precision": "day",
      "category": "military",
      "actor": "GSF",
      "title": "GSF patrol kills three gunmen at Tabarre checkpoint",
      "summary": "According to a GSF press release, a GSF patrol was fired on near an illegal checkpoint in Tabarre, in territory held by the Kraze Baryè gang, and returned fire under its rules of engagement. Three armed elements were killed and no civilians were injured, the force said.",
      "place": "Tabarre",
      "lat": 18.5786,
      "lon": -72.27,
      "location_precision": "commune",
      "casualties": {
        "killed": 3,
        "injured": 0,
        "note": "Three 'armed elements' killed per GSF; no civilian injuries per GSF. Not independently verified."
      },
      "movement": null,
      "sources": [
        {
          "title": "Gang Suppression Force — Haïti (official site, press release of 22 July 2026)",
          "publisher": "GSF",
          "url": "https://gangsuppressionforce.org/",
          "date": "2026-07-22",
          "type": "report"
        }
      ],
      "confidence": "medium",
      "notes": "Single (official) source. Exact location of the checkpoint within Tabarre not given."
    },
    {
      "id": "2026-08-23-kenscoff-massacre",
      "date": "2026-08-23",
      "date_precision": "day",
      "category": "gang",
      "actor": "Gang: unknown (Viv Ansanm-linked, not named in sources read)",
      "title": "Gang attack on Kenscoff kills dozens",
      "summary": "A gang attack on Kenscoff, in the hills above Port-au-Prince, killed at least 47 people and dozens were kidnapped, according to a Guardian headline cited by Wikipedia; Le Monde reported around 40 dead. It was the deadliest single attack near the capital in the months before the Salvadoran deployment.",
      "place": "Kenscoff",
      "lat": 18.45,
      "lon": -72.285,
      "location_precision": "commune",
      "casualties": {
        "killed": 47,
        "injured": null,
        "note": "Guardian: at least 47 killed, dozens kidnapped; Le Monde: around 40 dead."
      },
      "movement": null,
      "sources": [
        {
          "title": "At least 47 killed and dozens kidnapped in gang attack near Haiti capital",
          "publisher": "The Guardian",
          "url": "https://www.theguardian.com/world/2026/aug/25/gang-attack-kenscoff-port-au-prince-haiti",
          "date": "2026-08-25",
          "type": "article"
        },
        {
          "title": "Around 40 dead in gang attack near Haiti's capital",
          "publisher": "Le Monde",
          "url": "https://www.lemonde.fr/en/international/article/2026/08/25/around-40-dead-in-gang-attack-near-haiti-s-capital_6756821_4.html",
          "date": "2026-08-25",
          "type": "article"
        },
        {
          "title": "2026 in Haiti",
          "publisher": "Wikipedia",
          "url": "https://en.wikipedia.org/wiki/2026_in_Haiti",
          "date": null,
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "Guardian and Le Monde could not be fetched (blocked); details come from their headlines as cited on Wikipedia. Responsible gang and exact locality within Kenscoff not established."
    },
    {
      "id": "2026-10-05-gsf-tabarre-operation",
      "date": "2026-10-05",
      "date_precision": "day",
      "category": "military",
      "actor": "GSF",
      "title": "Several hundred GSF troops clear barricades in Tabarre",
      "summary": "According to the GSF, several hundred of its personnel, backed by armoured vehicles and helicopters, carried out a security operation in Tabarre, pushing into areas armoured vehicles could not reach. Troops removed numerous barricades and seized homemade explosive devices; suspected gang members withdrew after engagements. No casualty figures were given.",
      "place": "Tabarre",
      "lat": 18.5786,
      "lon": -72.27,
      "location_precision": "commune",
      "casualties": null,
      "movement": null,
      "sources": [
        {
          "title": "Gang Suppression Force — Haïti (official site, press release of 6 October 2026)",
          "publisher": "GSF",
          "url": "https://gangsuppressionforce.org/",
          "date": "2026-10-06",
          "type": "report"
        }
      ],
      "confidence": "medium",
      "notes": "Single (official) source."
    },
    {
      "id": "2026-10-06-gsf-route-soleil-9",
      "date": "2026-10-06",
      "date_precision": "day",
      "category": "military",
      "actor": "GSF",
      "title": "GSF search-and-clear raid on Route Soleil 9, Cité Soleil",
      "summary": "In the early hours, the GSF conducted an intelligence-led search-and-clear operation against gang-held positions on Route Soleil 9 in Cité Soleil, according to the force. Two suspects were apprehended, two were killed and several others critically wounded; three firearms, ammunition, a radio and two motorcycles were seized.",
      "place": "Route Soleil 9, Cité Soleil",
      "lat": 18.588,
      "lon": -72.32,
      "location_precision": "neighbourhood",
      "casualties": {
        "killed": 2,
        "injured": null,
        "note": "Two suspects killed, 'several' critically wounded, two arrested, per GSF."
      },
      "movement": null,
      "sources": [
        {
          "title": "Gang Suppression Force — Haïti (official site, press release of 6 October 2026)",
          "publisher": "GSF",
          "url": "https://gangsuppressionforce.org/",
          "date": "2026-10-06",
          "type": "report"
        }
      ],
      "confidence": "medium",
      "notes": "Single (official) source. Coordinates for Route Soleil 9 are approximate."
    },
    {
      "id": "2026-10-18-ambush",
      "date": "2026-10-18",
      "date_precision": "day",
      "category": "gang",
      "actor": "Gang: Chen Mechan (suspected; unclaimed)",
      "title": "Four Salvadoran GSF air technicians vanish after Santo ambush",
      "summary": "On Sunday afternoon, armed men attacked a GSF armoured vehicle with gunfire and explosives and set it ablaze in Santo, Croix-des-Bouquets, as four Salvadoran Air Force aviation technicians returned from buying food. The Salvadoran military says the four escaped the burning vehicle and then went missing; Haiti's government says they were abducted. The area is controlled by Chen Mechan and borders 400 Mawozo territory; no group has claimed the attack.",
      "place": "Santo, Croix-des-Bouquets",
      "lat": 18.583,
      "lon": -72.248,
      "location_precision": "neighbourhood",
      "casualties": {
        "killed": null,
        "injured": null,
        "note": "Four Salvadoran technicians missing; fate unknown as of 18 Nov 2026. 400 Mawozo leader Wilson Joseph claims they are dead (no evidence); El Salvador maintains they are alive."
      },
      "movement": null,
      "sources": [
        {
          "title": "Salvadoran special forces arrive in Haiti to find missing soldiers",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/10/23/salvadoran-contingent-arrives-haiti-search-four-missing-soldiers/",
          "date": "2026-10-23",
          "type": "article"
        },
        {
          "title": "2026 Croix-des-Bouquets kidnapping",
          "publisher": "Wikipedia",
          "url": "https://en.wikipedia.org/wiki/2026_Croix-des-Bouquets_kidnapping",
          "date": null,
          "type": "article"
        },
        {
          "title": "Gangs in Haiti Target Foreign Troops in the Biggest Attack Since a New Force Began Operations",
          "publisher": "Associated Press",
          "url": "https://apnews.com/article/haiti-gangs-salvador-attack-military-dd5d4b617fc526d3f7d994274732fc7e",
          "date": "2026-10-19",
          "type": "article"
        },
        {
          "title": "Four Salvadoran air force members missing after gang ambush in Haiti",
          "publisher": "Reuters",
          "url": "https://www.reuters.com/business/aerospace-defense/four-salvadoran-air-force-members-missing-after-gang-ambush-haiti-2026-10-19/",
          "date": "2026-10-19",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Sources differ on details: 'market' vs 'supermarket'; Haitian Times (18 Nov) describes the vehicle as an 'ambulance' while others say armoured vehicle; some outlets say 'soldiers', El Salvador stresses 'non-combat aviation technicians'. Per NYT (via La Prensa Gráfica) they were shopping in a restricted 'red zone'. AP and Reuters could not be fetched (blocked); URLs from Wikipedia references."
    },
    {
      "id": "2026-10-21-pnh-gsf-cul-de-sac-offensive",
      "date": "2026-10-21",
      "date_precision": "approx",
      "category": "military",
      "actor": "PNH",
      "title": "PNH-GSF offensive in Plaine du Cul-de-Sac after the ambush",
      "summary": "Haitian police, with the army holding approaches to the capital and GSF support, launched an offensive in the Plaine du Cul-de-Sac that began on 18 October and intensified on Wednesday 21 October, when forces entered Croix-des-Bouquets from 5:00 a.m., according to EFE via Diario El Mundo. Operations hit Croix-des-Missions, Santo, Carrefour Marassa and the 'Dyo' and 'Las Vegas' corridors; unofficial preliminary reports said at least 18 gang members were killed and 13 seriously injured. Wikipedia adds that four GSF personnel were injured and that Erik Prince's Vectus Global took part with the PNH task force.",
      "place": "Croix-des-Missions / Santo / Carrefour Marassa, Plaine du Cul-de-Sac",
      "lat": 18.587,
      "lon": -72.26,
      "location_precision": "neighbourhood",
      "casualties": {
        "killed": 18,
        "injured": 17,
        "note": "Unofficial: at least 18 gang members killed and 13 seriously injured (EFE/El Mundo); 4 GSF personnel injured (Wikipedia). No official toll."
      },
      "movement": null,
      "sources": [
        {
          "title": "Haití lanza ofensiva contra pandillas tras secuestro de militares salvadoreños",
          "publisher": "Diario El Mundo (EFE)",
          "url": "https://diario.elmundo.sv/nacionales/haiti-lanza-ofensiva-contra-pandillas-tras-secuestro-de-salvadorenos",
          "date": "2026-10-22",
          "type": "article"
        },
        {
          "title": "Mueren varios pandilleros haitianos en operativo para buscar a militares salvadoreños",
          "publisher": "La Prensa Gráfica (EFE)",
          "url": "https://www.laprensagrafica.com/internacional/mueren-varios-pandilleros-haitianos-en-operativo-para-buscar-a-militares-salvadorenos-20261020-0074.html",
          "date": "2026-10-20",
          "type": "article"
        },
        {
          "title": "2026 Croix-des-Bouquets kidnapping",
          "publisher": "Wikipedia",
          "url": "https://en.wikipedia.org/wiki/2026_Croix-des-Bouquets_kidnapping",
          "date": null,
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "Offensive spans 18-21 Oct; Wikipedia dates the helicopter phase to 19-20 Oct (inconsistently). On 19 Oct a Salvadoran helicopter searching the area was shot at (Wikipedia). La Prensa Gráfica returned HTTP 403 and was not read. Pin is a midpoint between the named localities."
    },
    {
      "id": "2026-10-21-bukele-announces-operation",
      "date": "2026-10-21",
      "date_precision": "day",
      "category": "politics",
      "actor": "El Salvador",
      "title": "Bukele announces military rescue operation, threatens gangs",
      "summary": "President Nayib Bukele announced on X at 12:58 that El Salvador had launched a military operation to rescue the four technicians, saying 'We have a single objective: to bring our four compatriots home alive'. He warned gang leaders: 'We have already finished with the gangs in El Salvador, and we can finish with yours too.' The same day Haitian PM Fils-Aimé called the release an 'absolute priority', and gang leader Krisla posted a video saying 'we'll fight to the end'.",
      "place": "San Salvador, El Salvador (statement on X)",
      "lat": null,
      "lon": null,
      "location_precision": "offmap",
      "casualties": null,
      "movement": null,
      "sources": [
        {
          "title": "Bukele anuncia operación militar para rescatar a cuatro militares salvadoreños secuestrados en Haití",
          "publisher": "Diario El Mundo",
          "url": "https://diario.elmundo.sv/politica/bukele-anuncia-operacion-militar-para-rescatar-a-cuatro-militares-salvadorenos-secuestrados-en-haiti",
          "date": "2026-10-21",
          "type": "article"
        },
        {
          "title": "Nayib Bukele post announcing the operation",
          "publisher": "X (@nayibbukele)",
          "url": "https://x.com/nayibbukele/status/2112981920741310695",
          "date": "2026-10-21",
          "type": "x"
        },
        {
          "title": "Bukele Says Military Operation Launched to Rescue Salvadorans Held by Gangs in Haiti",
          "publisher": "Associated Press",
          "url": "https://apnews.com/article/el-salvador-haiti-bukele-gangs-hostages-822efd292abcd7caa13cf085956f93cc",
          "date": "2026-10-21",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Event location is outside Haiti (statement issued from El Salvador; exact place not stated). Al Jazeera says part of the post was in Haitian Creole. The Krisla video URL was not found."
    },
    {
      "id": "2026-10-22-special-forces-arrive",
      "date": "2026-10-22",
      "date_precision": "day",
      "category": "military",
      "actor": "El Salvador",
      "title": "First 100 Salvadoran special forces land in Port-au-Prince",
      "summary": "The GSF confirmed on 22 October the arrival of a Salvadoran contingent of about 100 special forces soldiers, with another 100 expected later that day, according to the Haitian Times citing AP. The GSF said it was continuing operations with the PNH and urged Santo residents to avoid operation areas; residents of Clercine and Marin reported gunfire that evening and some fled.",
      "place": "Toussaint Louverture International Airport, Port-au-Prince",
      "lat": 18.58,
      "lon": -72.2925,
      "location_precision": "landmark",
      "casualties": null,
      "movement": {
        "from_place": "El Salvador (San Salvador; exact departure base not stated)",
        "from": [
          13.6929,
          -89.2182
        ],
        "to_place": "Port-au-Prince (Toussaint Louverture airport)",
        "to": [
          18.58,
          -72.2925
        ]
      },
      "sources": [
        {
          "title": "Salvadoran special forces arrive in Haiti to find missing soldiers",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/10/23/salvadoran-contingent-arrives-haiti-search-four-missing-soldiers/",
          "date": "2026-10-23",
          "type": "article"
        },
        {
          "title": "GSF announcement of the Salvadoran contingent's arrival",
          "publisher": "X (@gsforcehaiti)",
          "url": "https://x.com/gsforcehaiti/status/2113430424508612706",
          "date": "2026-10-22",
          "type": "x"
        },
        {
          "title": "El Salvador Deploys Special Forces to Haiti to Help Find 4 Missing Soldiers who Came Under Attack",
          "publisher": "Associated Press",
          "url": "https://apnews.com/article/el-salvador-haiti-special-forces-gangs-03ec2bf89616d8b313c54da34c24eab1",
          "date": "2026-10-22",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Arrival airport is assumed (sources say 'arrived in Haiti/Port-au-Prince'); the Salvadoran departure airfield is not stated. Some outlets date the arrival to 23 Oct. Later reporting says US Southern Command C-130s helped move troops and that helicopters staged through a Dominican base near the border."
    },
    {
      "id": "2026-10-23-lanmo-san-jou-video",
      "date": "2026-10-23",
      "date_precision": "day",
      "category": "gang",
      "actor": "Gang: 400 Mawozo",
      "title": "Lanmò San Jou video: 'waiting' for the Salvadorans",
      "summary": "Wilson Joseph, alias Lanmò San Jou, leader of 400 Mawozo, posted a video displaying ammunition and saying he would wait for the Salvadorans and not flee, according to Wikipedia citing La Prensa Gráfica. The Haitian Times reported that he and Carrefour-area gang leader Christ-Roi 'Krisla' Chéry warned that Salvadoran troops would meet resistance if they entered gang areas on foot rather than relying on drones and helicopters.",
      "place": "Croix-des-Bouquets (400 Mawozo stronghold; filming location not stated)",
      "lat": 18.5768,
      "lon": -72.2263,
      "location_precision": "commune",
      "casualties": null,
      "movement": null,
      "sources": [
        {
          "title": "Wilson Joseph 'Lanmò San Jou', señalado de ser líder de pandilla haitiana, publica mensaje",
          "publisher": "La Prensa Gráfica",
          "url": "https://www.laprensagrafica.com/internacional/wilson-joseph-conocido-como-lanm-san-jou-y-senalado-de-ser-lider-de-pandilla-haitiana-dice-estar-esperando-a-presidente-salvadoreno-20261023-0028.html",
          "date": "2026-10-23",
          "type": "article"
        },
        {
          "title": "Salvadoran special forces arrive in Haiti to find missing soldiers",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/10/23/salvadoran-contingent-arrives-haiti-search-four-missing-soldiers/",
          "date": "2026-10-23",
          "type": "article"
        },
        {
          "title": "2026 Croix-des-Bouquets kidnapping",
          "publisher": "Wikipedia",
          "url": "https://en.wikipedia.org/wiki/2026_Croix-des-Bouquets_kidnapping",
          "date": null,
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "No direct URL for the video was found. La Prensa Gráfica returned HTTP 403 (not read). Where the video was filmed is unknown; pin is the gang's home commune."
    },
    {
      "id": "2026-10-24-remains-handed-over",
      "date": "2026-10-24",
      "date_precision": "day",
      "category": "gang",
      "actor": "Gang: Chen Mechan",
      "title": "Burned remains handed over; Bukele says 'not our men'",
      "summary": "According to NAGO News summarising the New York Times and Miami Herald, the US-funded medevac organisation HERO was contacted 'through humanitarian channels' and collected burned remains in garbage bags at a drop-off point in Chen Mechan territory, after the gang signalled it wanted to return 'the remains of Salvadorians'. Bukele said on X that evening that the remains were not the four technicians, claiming they included a child and a much taller man. On 25 October the GSF said it had received remains 'suspected' to be the soldiers' but could not confirm identity.",
      "place": "Chen Mechan territory, Croix-des-Bouquets (exact drop-off point not disclosed)",
      "lat": 18.583,
      "lon": -72.248,
      "location_precision": "unknown",
      "casualties": null,
      "movement": null,
      "sources": [
        {
          "title": "Haiti: Bukele says the remains found are not those of the four Salvadoran soldiers",
          "publisher": "NAGO News",
          "url": "https://nago.tv/en/news/bukele-affirme-que-les-restes-retrouves-en-haiti-ne-sont-pas-ceux-des-quatre-militaires-salvadoriens",
          "date": "2026-10-24",
          "type": "article"
        },
        {
          "title": "El Salvador president says bodies found in Haiti are not those of hostages",
          "publisher": "BBC",
          "url": "https://www.bbc.com/news/articles/c8ly097zw1xwo",
          "date": "2026-10-25",
          "type": "article"
        },
        {
          "title": "Bukele denies bodies story (Haitian Times, 25 Oct 2026)",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/10/25/bukele-denies-bodies-haiti-anti-gang-force-salvadoran-soldiers/",
          "date": "2026-10-25",
          "type": "article"
        },
        {
          "title": "Salvadoran soldiers / remains found in Haiti",
          "publisher": "The New York Times",
          "url": "https://www.nytimes.com/2026/10/24/world/americas/salvadoran-soldiers-haiti-dead.html",
          "date": "2026-10-24",
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "Conflict: HERO says it collected the remains at a gang drop-off point; Bukele said an NGO handed them over at Toussaint Louverture airport. A Chadian military ID found with the remains belonged to a living Chadian soldier who lost it, per the GSF. No identification result has been published. BBC, NYT and the Haitian Times piece were not readable (blocked / rate-limited). Pin is a placeholder at Santo."
    },
    {
      "id": "2026-10-24-dominican-border-reinforced",
      "date": "2026-10-24",
      "date_precision": "approx",
      "category": "military",
      "actor": "Dominican Republic",
      "title": "Dominican Republic reinforces Haitian border at Jimaní",
      "summary": "The Dominican Army sent a convoy to reinforce the border after the Salvadorans' disappearance; at least seven army vehicles arrived in Jimaní, according to Diario Libre via EFE. Presidency Minister José Ignacio Paliza said on 22 October that more than 10,000 military personnel were deployed along the roughly 300 km border and that the country would add whatever was needed 'to protect our integrity'.",
      "place": "Jimaní, Dominican Republic (border with Haiti)",
      "lat": 18.4917,
      "lon": -71.8514,
      "location_precision": "commune",
      "casualties": null,
      "movement": null,
      "sources": [
        {
          "title": "República Dominicana envía militares a frontera en medio de la creciente tensión en Haití",
          "publisher": "Infobae (EFE)",
          "url": "https://www.infobae.com/america/agencias/2026/10/24/republica-dominicana-envia-militares-a-frontera-en-medio-de-la-creciente-tension-en-haiti/",
          "date": "2026-10-24",
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "The 10,000 figure is the total border deployment as stated by Paliza, not a new reinforcement (Wikipedia words it as 'deploys 10,000'). Exact convoy date is 22-24 Oct. Later, Diario El Mundo (30 Oct) reported that the Dominican Republic facilitated the Salvadoran deployment toward Haiti."
    },
    {
      "id": "2026-10-25-joseph-video-chen-mechan-killed",
      "date": "2026-10-25",
      "date_precision": "day",
      "category": "gang",
      "actor": "Gang: 400 Mawozo",
      "title": "Lanmò San Jou claims Chen Mechan killed the four 'by error'",
      "summary": "In a video that appeared on 25 October, 400 Mawozo leader Wilson Joseph claimed the four Salvadorans died after an 'error' by men from the neighbouring Chen Mechan gang when their vehicle entered its territory, and denied his own group's involvement, according to NAGO News and Wikipedia. He later repeated to AP that the technicians are dead. No authority has confirmed any deaths, and El Salvador maintains they are alive.",
      "place": "Croix-des-Bouquets (filming location not stated)",
      "lat": 18.5768,
      "lon": -72.2263,
      "location_precision": "commune",
      "casualties": null,
      "movement": null,
      "sources": [
        {
          "title": "Haiti: Bukele says the remains found are not those of the four Salvadoran soldiers",
          "publisher": "NAGO News",
          "url": "https://nago.tv/en/news/bukele-affirme-que-les-restes-retrouves-en-haiti-ne-sont-pas-ceux-des-quatre-militaires-salvadoriens",
          "date": "2026-10-24",
          "type": "article"
        },
        {
          "title": "2026 Croix-des-Bouquets kidnapping",
          "publisher": "Wikipedia",
          "url": "https://en.wikipedia.org/wiki/2026_Croix-des-Bouquets_kidnapping",
          "date": null,
          "type": "article"
        },
        {
          "title": "Miami Herald report on continued deployment and gang threats (26 Oct 2026)",
          "publisher": "Miami Herald",
          "url": "https://www.miamiherald.com/news/nation-world/world/americas/haiti/article317789933.html",
          "date": "2026-10-26",
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "Unverified gang claim."
    },
    {
      "id": "2026-10-28-el-salvador-confirms-2000-troops",
      "date": "2026-10-28",
      "date_precision": "day",
      "category": "military",
      "actor": "El Salvador",
      "title": "El Salvador confirms more than 2,000 troops for Haiti",
      "summary": "After a phone call between Bukele and PM Fils-Aimé, El Salvador's Foreign Ministry confirmed a deployment of more than 2,000 soldiers to search for the four technicians and fight gangs, according to Al Jazeera and El Diario de Hoy; Fils-Aimé's office said the two agreed to strengthen cooperation. Reuters had reported about 1,000 on the ground the day before; AP later counted about 2,500. The vast majority are outside the UN-backed GSF, and Bukele said on 29 October that El Salvador was covering 90% of the cost and would leave the day the technicians were returned alive.",
      "place": "Port-au-Prince",
      "lat": 18.5425,
      "lon": -72.3386,
      "location_precision": "city",
      "casualties": null,
      "movement": {
        "from_place": "El Salvador (San Salvador; exact departure base not stated)",
        "from": [
          13.6929,
          -89.2182
        ],
        "to_place": "Port-au-Prince",
        "to": [
          18.5425,
          -72.3386
        ]
      },
      "sources": [
        {
          "title": "El Salvador pledges more than 2,000 soldiers as Haiti delays elections",
          "publisher": "Al Jazeera",
          "url": "https://www.aljazeera.com/news/2026/10/29/el-salvador-pledges-more-than-2000-soldiers-as-haiti-delays-elections",
          "date": "2026-10-29",
          "type": "article"
        },
        {
          "title": "Around 1,000 soldiers from El Salvador have deployed to Haiti, source says",
          "publisher": "Reuters",
          "url": "https://www.reuters.com/world/americas/around-1000-soldiers-el-salvador-have-deployed-haiti-source-says-2026-10-27/",
          "date": "2026-10-27",
          "type": "article"
        },
        {
          "title": "Cancillería de El Salvador confirma despliegue de 2,000 soldados en Haití para rescatar a desaparecidos",
          "publisher": "El Diario de Hoy",
          "url": "https://www.eldiariodehoy.com/noticias/nacionales/cancilleria-de-el-salvador-confirma-despliegue-de-2000-soldados-en-haiti-para-rescatar-a-desaparecidos/98534/2026/",
          "date": "2026-10-28",
          "type": "article"
        },
        {
          "title": "Salvadoran military intervention in Haiti",
          "publisher": "Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Salvadoran_military_intervention_in_Haiti",
          "date": null,
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Troop numbers conflict: ~1,000 (Reuters, 27 Oct), 'more than 2,000' (Salvadoran government, AFP), ~2,500 (AP, ACLED), '1,300 already deployed' (Le Nouvelliste link seen via Americas Quarterly). Wikipedia lists seven helicopters (five MD 500E, two UH-60); Bukele said attack helicopters arrived 29 Oct."
    },
    {
      "id": "2026-10-28-una-haiti-letter",
      "date": "2026-10-28",
      "date_precision": "day",
      "category": "people",
      "actor": "Civil society: UNA-Haiti",
      "title": "NGO alleges Salvadoran bombardment of civilians; Bukele denies",
      "summary": "The United Nations Association of Haiti (UNA-Haiti), founded by Harvey Dupiton, wrote to UN Secretary-General Guterres alleging that since 22 October Salvadoran forces had carried out air strikes, helicopter gunship attacks and heavy-weapons offensives in civilian neighbourhoods of Croix-des-Bouquets, Canaan and the Plaine du Cul-de-Sac, and asked for an investigation. Bukele denied it on X on 31 October, saying his attack helicopters only arrived on 29 October and had flown no missions, and called such NGOs 'lobbying firms for criminals and cartels'. The GSF also denied using explosives.",
      "place": "Croix-des-Bouquets / Canaan / Plaine du Cul-de-Sac (areas named in the letter)",
      "lat": 18.6,
      "lon": -72.24,
      "location_precision": "unknown",
      "casualties": {
        "killed": null,
        "injured": null,
        "note": "The letter alleges civilian deaths but, per the El Mundo report, gives no figures. MSF separately reported treating 30 people with gunshot or drone-blast wounds at its Tabarre and Cité Soleil hospitals in the eight days after 18 Oct."
      },
      "movement": null,
      "sources": [
        {
          "title": "Bukele desmiente a ONG que denunció que fuerzas salvadoreñas bombardean civiles en Haití",
          "publisher": "Diario El Mundo",
          "url": "https://diario.elmundo.sv/politica/bukele-desmiente-a-ong-que-denuncio-que-fuerzas-salvadorenas-bombardean-civiles-en-haiti",
          "date": "2026-10-31",
          "type": "article"
        },
        {
          "title": "El Salvador's Troops Are Fighting Haiti's Gangs. Who Is Protecting Civilians?",
          "publisher": "Council on Foreign Relations",
          "url": "https://cfr.org/articles/el-salvadors-troops-are-fighting-haitis-gangs-who-is-protecting-civilians",
          "date": "2026-11-17",
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "Allegations are unverified and contested. Pin is a rough centroid of the three areas named, not an incident location. Bukele's X post URL was not found."
    },
    {
      "id": "2026-10-28-elections-postponed",
      "date": "2026-10-28",
      "date_precision": "day",
      "category": "politics",
      "actor": "Government of Haiti",
      "title": "CEP moves first-round vote from 13 Dec 2026 to 18 July 2027",
      "summary": "Haiti's Provisional Electoral Council moved the first round of presidential and parliamentary elections from 13 December 2026 to 18 July 2027, with a second round and local polls on 4 October 2027, according to Al Jazeera. Gang violence and slow registration were cited: fewer than 900,000 of 6.5 million eligible ID holders had registered, per the Miami Herald. The vote had already slipped once, from 30 August 2026.",
      "place": "Port-au-Prince",
      "lat": 18.5425,
      "lon": -72.3386,
      "location_precision": "city",
      "casualties": null,
      "movement": null,
      "sources": [
        {
          "title": "El Salvador pledges more than 2,000 soldiers as Haiti delays elections",
          "publisher": "Al Jazeera",
          "url": "https://www.aljazeera.com/news/2026/10/29/el-salvador-pledges-more-than-2000-soldiers-as-haiti-delays-elections",
          "date": "2026-10-29",
          "type": "article"
        },
        {
          "title": "Haiti Announces New Election Dates as 2,000 Salvadoran Troops Help Fight Gangs",
          "publisher": "Associated Press",
          "url": "https://apnews.com/article/haiti-elections-el-salvador-troops-gang-violence-3c24fe0b0134ea2b41b48fc80457215d",
          "date": "2026-10-29",
          "type": "article"
        },
        {
          "title": "Jean-Bertrand Aristide's Fanmi Lavalas refuses to take part in Haiti's upcoming elections",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/11/17/aristide-party-no-candidates-security-haiti/",
          "date": "2026-11-17",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Al Jazeera says the CEP acted 'on Wednesday' (28 Oct); Wikipedia dates the announcement 29 Oct. IMPORTANT for the brief: the 13 Dec 2026 first round no longer stands — it is now 18 July 2027."
    },
    {
      "id": "2026-10-29-bercy-galaxie-killed",
      "date": "2026-10-29",
      "date_precision": "day",
      "category": "military",
      "actor": "PNH",
      "title": "Police and Arcahaie brigade kill gang chief 'Galaxie' in Bercy",
      "summary": "A Haitian police operation supported by the Arcahaie self-defence brigade struck the Bercy (Bési) area between Cabaret and Arcahaie on Thursday 29 October, reportedly killing the local gang chief known as Galaxie and several others, according to NAGO News and ACLED. Local sources spoke of at least a dozen dead; authorities had not confirmed the toll, and other gang members escaped.",
      "place": "Bercy, between Cabaret and Arcahaie",
      "lat": 18.75,
      "lon": -72.455,
      "location_precision": "commune",
      "casualties": {
        "killed": 12,
        "injured": null,
        "note": "Local sources: at least a dozen killed (unconfirmed); one secondary outlet says about 20. Galaxie's death was still awaiting official confirmation in NAGO's report."
      },
      "movement": null,
      "sources": [
        {
          "title": "Police operation kills gang leader in Bercy",
          "publisher": "NAGO News",
          "url": "https://nago.tv/en/news/l-operation-policiere-tue-le-chef-d-une-bande-criminelle-a-bercy",
          "date": "2026-10-30",
          "type": "article"
        },
        {
          "title": "Is El Salvador's Military Deployment in Haiti Boosting Anti-Gang Efforts?",
          "publisher": "ACLED",
          "url": "https://acleddata.com/expert-comment/el-salvadors-military-deployment-haiti-boosting-anti-gang-efforts",
          "date": "2026-11-11",
          "type": "report"
        }
      ],
      "confidence": "medium",
      "notes": "ACLED describes him as 'a Cabaret gang leader' killed in Arcahaie on 29 Oct with self-defence group support. Bercy coordinates are approximate."
    },
    {
      "id": "2026-10-30-tabarre-base-first-patrols",
      "date": "2026-10-30",
      "date_precision": "day",
      "category": "military",
      "actor": "El Salvador",
      "title": "Salvadoran troops set up Tabarre base, begin patrols",
      "summary": "Salvadoran armoured convoys were photographed in Tabarre on 30 October, where troops established an encampment near the US embassy and began search-and-rescue patrols, according to Wikipedia, AP photo captions and the Latin Times. Plasan Yagu light armoured vehicles arrived in Port-au-Prince the same day. Per the Haitian Times, some Salvadoran troops are housed at a GSF base and others at a site managed by the Haitian Armed Forces.",
      "place": "Tabarre (encampment near the US Embassy)",
      "lat": 18.568,
      "lon": -72.252,
      "location_precision": "neighbourhood",
      "casualties": null,
      "movement": {
        "from_place": "Toussaint Louverture International Airport",
        "from": [
          18.58,
          -72.2925
        ],
        "to_place": "Tabarre encampment",
        "to": [
          18.568,
          -72.252
        ]
      },
      "sources": [
        {
          "title": "Salvadoran military intervention in Haiti",
          "publisher": "Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Salvadoran_military_intervention_in_Haiti",
          "date": null,
          "type": "article"
        },
        {
          "title": "El Salvador sends armored units into Haiti in its first major ground offensive after four technicians were kidnapped",
          "publisher": "Latin Times",
          "url": "https://www.latintimes.com/el-salvador-ground-operation-against-gangs-haiti-600873",
          "date": "2026-11-03",
          "type": "article"
        },
        {
          "title": "Haitians rally behind Bukele, urge Salvadoran forces to drive gangs out of their communities",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/11/07/haitians-rally-behind-bukele-salvadoran-troops-gangs/",
          "date": "2026-11-07",
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "Exact base location not published; 'near the US embassy' is from Wikipedia. The airport-to-Tabarre movement is inferred (arrival point assumed), not explicitly reported."
    },
    {
      "id": "2026-10-31-first-street-patrol-embassy-hit",
      "date": "2026-10-31",
      "date_precision": "day",
      "category": "military",
      "actor": "El Salvador",
      "title": "First Salvadoran street patrol; stray rounds hit US embassy",
      "summary": "Salvadoran soldiers carried out their first patrol through the streets of Port-au-Prince on 31 October, according to EFE. The same day, stray bullets struck the US embassy in Tabarre during a firefight between Salvadoran soldiers and gangs, according to the Council on Foreign Relations; a later US protest note said the rounds came from Salvadoran small arms, per the Haitian Times citing Axios.",
      "place": "US Embassy area, Tabarre, Port-au-Prince",
      "lat": 18.565,
      "lon": -72.2495,
      "location_precision": "landmark",
      "casualties": {
        "killed": null,
        "injured": null,
        "note": "No casualties reported from the embassy incident."
      },
      "movement": null,
      "sources": [
        {
          "title": "Los soldados de El Salvador realizan su primer patrullaje por las calles de Puerto Príncipe, en Haití",
          "publisher": "EFE",
          "url": "https://efe.com/mundo/2026-10-31/soldados-el-salvador-primer-patrullaje-calles-puerto-principe-haiti/",
          "date": "2026-10-31",
          "type": "article"
        },
        {
          "title": "El Salvador's Troops Are Fighting Haiti's Gangs. Who Is Protecting Civilians?",
          "publisher": "Council on Foreign Relations",
          "url": "https://cfr.org/articles/el-salvadors-troops-are-fighting-haitis-gangs-who-is-protecting-civilians",
          "date": "2026-11-17",
          "type": "article"
        },
        {
          "title": "Nayib Bukele defends Haiti gang operations, blasts US diplomat over coordination concerns",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/11/11/bukele-defends-haiti-gang-operations-amid-pressure/",
          "date": "2026-11-11",
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "Patrol route not known (EFE blocked, not read). Two things are merged here because they share a date; the patrol itself may have been elsewhere in the city. Embassy coordinates are approximate."
    },
    {
      "id": "2026-10-31-arcahaie-reprisal-attacks",
      "date": "2026-10-31",
      "date_precision": "approx",
      "category": "gang",
      "actor": "Gang: Canaan-based groups (Taliban / Viv Ansanm)",
      "title": "Gangs attack Arcahaie for days; 16 reported killed",
      "summary": "Between 31 October and 2 November gangs attacked Arcahaie, killing 16 people including members of self-defence brigades, with some bodies buried in a mass grave, according to the Wikipedia 'Haitian conflict' page, which frames it as retaliation for the Salvadoran intervention. The Haitian Times separately reported that armed groups based in Canaan attacked Arcahaie 'for several days' in early November.",
      "place": "Arcahaie",
      "lat": 18.77,
      "lon": -72.512,
      "location_precision": "commune",
      "casualties": {
        "killed": 16,
        "injured": null,
        "note": "16 killed incl. self-defence brigade members, per Wikipedia (primary source not identified)."
      },
      "movement": {
        "from_place": "Canaan",
        "from": [
          18.648,
          -72.27
        ],
        "to_place": "Arcahaie",
        "to": [
          18.77,
          -72.512
        ]
      },
      "sources": [
        {
          "title": "Haitian conflict",
          "publisher": "Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Haitian_conflict",
          "date": null,
          "type": "article"
        },
        {
          "title": "Conflicting reports emerge over strike on mansion linked to Haiti 400 Mawozo gang leader",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/11/10/mansion-linked-haiti-gang-leader-reportedly-destroyed/",
          "date": "2026-11-10",
          "type": "article"
        }
      ],
      "confidence": "low",
      "notes": "The 16-dead figure and the 31 Oct-2 Nov dates come from a search-result excerpt of the Wikipedia page (the relevant section was beyond what I could read directly); the 'retaliation' motive may equally relate to the 29 Oct killing of Galaxie in nearby Bercy. Treat as unverified."
    },
    {
      "id": "2026-11-01-joseph-letter-un",
      "date": "2026-11-01",
      "date_precision": "day",
      "category": "gang",
      "actor": "Gang: 400 Mawozo",
      "title": "400 Mawozo leader writes to UN chief asking for mediation",
      "summary": "A letter dated 1 November in Croix-des-Bouquets and signed by Wilson Joseph asked UN Secretary-General Guterres to send a delegation to mediate between 'the international forces present in Haiti' and 400 Mawozo, which it calls a 'rebel group'; it says he has 'raised a white flag' and declared a ceasefire on 20 August. It warned that Bukele's 'vengeful' threats would bring 'a logic of reprisals, of which the Haitian people would be the first victims'. On 2 November UN spokesman Stéphane Dujarric confirmed receipt but said this implied no recognition or endorsement.",
      "place": "Croix-des-Bouquets",
      "lat": 18.5768,
      "lon": -72.2263,
      "location_precision": "commune",
      "casualties": null,
      "movement": null,
      "sources": [
        {
          "title": "UN confirms it received Lanmò San Jou's letter, without endorsing it",
          "publisher": "NAGO News",
          "url": "https://nago.tv/en/news/lettre-attribuee-a-lanmo-san-jou-400-mawozo-demande-mediation-onu",
          "date": "2026-11-02",
          "type": "article"
        },
        {
          "title": "El Salvador's Presence and a Gang's Offer Test Haiti's Security",
          "publisher": "Americas Quarterly",
          "url": "https://americasquarterly.org/article/el-salvadors-presence-and-a-gangs-offer-test-haitis-security/",
          "date": "2026-11-09",
          "type": "article"
        },
        {
          "title": "Powerful Haitian Gang Leader Tells AP He Wrote UN Seeking Dialogue as Clashes Intensify",
          "publisher": "Associated Press",
          "url": "https://apnews.com/article/lanmo-sanjou-letter-un-gang-violence-wilson-josph-374dfb531e5c919c3139649c7d63cefe",
          "date": "2026-11-02",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "The letter alleges civilian harm in the Plaine du Cul-de-Sac, including the shooting of an eight-year-old girl (unverified). Salvadoran VP Ulloa later called UN mediation with gangs 'unacceptable' (El Mundo, 10 Nov)."
    },
    {
      "id": "2026-11-02-cul-de-sac-ground-offensive",
      "date": "2026-11-02",
      "date_precision": "day",
      "category": "military",
      "actor": "El Salvador",
      "title": "First major Salvadoran ground offensive in Plaine du Cul-de-Sac",
      "summary": "Salvadoran special forces in about a dozen armoured vehicles, with PNH and GSF support, pushed into the Plaine du Cul-de-Sac against 400 Mawozo and Chen Mechan; Haitian press reports cited by EFE said at least a dozen gang members were killed, with no official toll. Forces searched Santo and reported no resistance; the PNH recovered the charred armoured vehicle from the 18 October ambush (announced 4 November), with no trace of the four technicians. The French Wikipedia page adds 30 civilians injured.",
      "place": "Santo / Plaine du Cul-de-Sac, Croix-des-Bouquets",
      "lat": 18.583,
      "lon": -72.248,
      "location_precision": "neighbourhood",
      "casualties": {
        "killed": 12,
        "injured": 30,
        "note": "At least a dozen gang members killed per Haitian press via EFE (unofficial); 30 civilians injured per French Wikipedia (primary source unclear). ACLED counted at least 21 killed in security operations in Croix-des-Bouquets between 18 Oct and 2 Nov (via The New Humanitarian, search excerpt)."
      },
      "movement": {
        "from_place": "Tabarre encampment",
        "from": [
          18.568,
          -72.252
        ],
        "to_place": "Santo, Croix-des-Bouquets",
        "to": [
          18.583,
          -72.248
        ]
      },
      "sources": [
        {
          "title": "El Salvador sends armored units into Haiti in its first major ground offensive after four technicians were kidnapped",
          "publisher": "Latin Times",
          "url": "https://www.latintimes.com/el-salvador-ground-operation-against-gangs-haiti-600873",
          "date": "2026-11-03",
          "type": "article"
        },
        {
          "title": "Burned-out armored vehicle found in Haiti, but four Salvadoran technicians are still missing after a gang ambush",
          "publisher": "Latin Times",
          "url": "https://www.latintimes.com/haiti-salvadoran-technicians-missing-vehicle-found-600954",
          "date": "2026-11-05",
          "type": "article"
        },
        {
          "title": "Los soldados de El Salvador lanzan su primera gran operación contra las bandas en Haití",
          "publisher": "EFE",
          "url": "https://efe.com/mundo/2026-11-03/soldados-el-salvador-operacion-haiti/",
          "date": "2026-11-03",
          "type": "article"
        },
        {
          "title": "Intervention militaire salvadorienne en Haïti",
          "publisher": "Wikipédia (fr)",
          "url": "https://fr.wikipedia.org/wiki/Intervention_militaire_salvadorienne_en_Ha%C3%AFti",
          "date": null,
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "'No resistance' in Santo (Latin Times, 5 Nov) sits awkwardly with 'at least a dozen killed' the same day; the deaths may have occurred elsewhere on the plain. Movement origin (Tabarre) is inferred from the base location."
    },
    {
      "id": "2026-11-02-canaan-march-against-deployment",
      "date": "2026-11-02",
      "date_precision": "day",
      "category": "people",
      "actor": "Civilians",
      "title": "Hundreds march in Canaan against Salvadoran operation",
      "summary": "Hundreds marched in gang-held Canaan behind a banner reading 'Kanaran Debou' ('Canaan Standing'), with signs demanding justice for children killed by gunfire and drones and speakers calling the operation a 'genocide', according to the World Socialist Web Site and a teleSUR report. Local outlets and CNN en Español (via the Latin Times and Wikipedia) reported that Viv Ansanm threatened residents of the Plaine du Cul-de-Sac with death to force them into the streets.",
      "place": "Canaan (north of Port-au-Prince)",
      "lat": 18.648,
      "lon": -72.27,
      "location_precision": "neighbourhood",
      "casualties": null,
      "movement": null,
      "sources": [
        {
          "title": "Salvadoran troops launch offensive in Haiti as warnings of civilian bloodbath mount",
          "publisher": "World Socialist Web Site",
          "url": "https://www.wsws.org/en/articles/2026/11/06/eqjb-n06.html",
          "date": "2026-11-06",
          "type": "article"
        },
        {
          "title": "El Salvador sends armored units into Haiti in its first major ground offensive after four technicians were kidnapped",
          "publisher": "Latin Times",
          "url": "https://www.latintimes.com/el-salvador-ground-operation-against-gangs-haiti-600873",
          "date": "2026-11-03",
          "type": "article"
        },
        {
          "title": "Salvadoran military intervention in Haiti",
          "publisher": "Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Salvadoran_military_intervention_in_Haiti",
          "date": null,
          "type": "article"
        }
      ],
      "confidence": "low",
      "notes": "Sourced only to partisan/secondary outlets; size, organisers and whether participation was coerced are unverified. Wikipedia places the coerced protest in 'Plaine du Cul-de-Sac', WSWS places the march in Canaan — possibly the same event, possibly two."
    },
    {
      "id": "2026-11-03-fils-aime-villa-accueil",
      "date": "2026-11-03",
      "date_precision": "day",
      "category": "politics",
      "actor": "Government of Haiti",
      "title": "Fils-Aimé backs Salvadoran role: 'gangs will not sleep'",
      "summary": "At a press conference at the Villa d'Accueil, PM Fils-Aimé thanked Bukele, confirmed Salvadoran special forces were taking part in anti-gang operations alongside the PNH, FAd'H and GSF, and said Haiti keeps political and strategic direction: 'The international forces did not come to replace the State.' He was flanked by GSF deputy commander Brig. Gen. E. C. Clarke and Salvadoran Col. José Roberto Figueroa Amaya, said interventions were under way in Kenscoff and Gressier, and warned that 'gangsters in ties and gangsters in sandals' would all be sanctioned.",
      "place": "Villa d'Accueil, Port-au-Prince",
      "lat": 18.537,
      "lon": -72.3,
      "location_precision": "landmark",
      "casualties": null,
      "movement": null,
      "sources": [
        {
          "title": "Primer ministro haitiano agradece a Bukele y confirma apoyo de fuerzas especiales salvadoreñas contra pandillas",
          "publisher": "Diario El Mundo",
          "url": "https://diario.elmundo.sv/politica/primer-ministro-haitiano-agradece-a-bukele-y-confirma-apoyo-de-fuerzas-especiales-salvadorenas-contra-pandillas",
          "date": "2026-11-03",
          "type": "article"
        },
        {
          "title": "Salvadoran troops target Haitian gang, leaving 20 dead (photo captions dated 3 Nov)",
          "publisher": "Al Jazeera",
          "url": "https://www.aljazeera.com/news/2026/11/10/salvadoran-troops-target-haitian-gang-leaving-20-dead",
          "date": "2026-11-10",
          "type": "article"
        },
        {
          "title": "Haiti's Prime Minister Fils-Aimé Speaks Out as Concerns Over El Salvador's Troops Deepen",
          "publisher": "Associated Press",
          "url": "https://apnews.com/article/haiti-prime-minister-el-salvador-gangs-un-fefbf2e40c1eef1cac6b0281cef961d0",
          "date": "2026-11-03",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Villa d'Accueil coordinates are approximate (Musseau area). The same day UN spokesman Dujarric reiterated that most Salvadoran troops fall outside the GSF and the UN Support Office's mandate."
    },
    {
      "id": "2026-11-03-helicopters-defend-chadian-gsf",
      "date": "2026-11-03",
      "date_precision": "day",
      "category": "military",
      "actor": "El Salvador",
      "title": "Salvadoran helicopters repel attack on Chadian GSF troops",
      "summary": "Bukele said on X that gangs were attacking Chadian GSF soldiers and that Salvadoran attack helicopters arrived quickly and drove them off, adding that the gangs 'no longer have the advantage'. A Haitian media video showed a helicopter over Croix-des-Bouquets at 6:16 p.m. with detonations and flashes. US chargé d'affaires David Howell later texted the Haitian PM that the Salvadorans 'nearly killed GSF troops', according to Axios as cited by CFR.",
      "place": "Croix-des-Bouquets",
      "lat": 18.5768,
      "lon": -72.2263,
      "location_precision": "commune",
      "casualties": {
        "killed": null,
        "injured": null,
        "note": "No casualties reported."
      },
      "movement": null,
      "sources": [
        {
          "title": "Bukele afirma que helicópteros salvadoreños repelieron ataque de pandillas contra soldados del GSF en Haití",
          "publisher": "La Noticia SV",
          "url": "https://lanoticiasv.com/bukele-afirma-que-helicopteros-salvadorenos-repelieron-ataque-de-pandillas-contra-soldados-del-gsf-en-haiti/",
          "date": "2026-11-03",
          "type": "article"
        },
        {
          "title": "Nayib Bukele: 'Gangs were attacking GSF soldiers from Chad'",
          "publisher": "X (@nayibbukele)",
          "url": "https://x.com/nayibbukele/status/2117773416094994924",
          "date": "2026-11-04",
          "type": "x"
        },
        {
          "title": "El Salvador's Troops Are Fighting Haiti's Gangs. Who Is Protecting Civilians?",
          "publisher": "Council on Foreign Relations",
          "url": "https://cfr.org/articles/el-salvadors-troops-are-fighting-haitis-gangs-who-is-protecting-civilians",
          "date": "2026-11-17",
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "Bukele's account and the US diplomat's account of the same engagement conflict (rescue vs near-miss on GSF troops). Exact location within Croix-des-Bouquets unknown."
    },
    {
      "id": "2026-11-03-kenscoff-residents-welcome",
      "date": "2026-11-03",
      "date_precision": "approx",
      "category": "people",
      "actor": "Civilians",
      "title": "Kenscoff residents cheer Salvadoran soldiers",
      "summary": "Residents of Kenscoff welcomed Salvadoran soldiers and chanted Bukele's name, according to the Dominican daily El Día (4 November). Bukele responded on X on 3 November: 'We are on the same side as you... We must rise up, retake control of our communities.' The PM said the same day that security interventions were under way in Kenscoff and Gressier.",
      "place": "Kenscoff",
      "lat": 18.45,
      "lon": -72.285,
      "location_precision": "commune",
      "casualties": null,
      "movement": null,
      "sources": [
        {
          "title": "Haitianos salen a las calles para respaldar ofensiva contra pandillas encabezada por militares salvadoreños",
          "publisher": "El Día (Santo Domingo)",
          "url": "https://eldia.com.do/haitianos-salen-a-las-calles-para-respaldar-ofensiva-contra-pandillas-encabezada-por-militares-salvadorenos/",
          "date": "2026-11-04",
          "type": "article"
        },
        {
          "title": "Primer ministro haitiano agradece a Bukele y confirma apoyo de fuerzas especiales salvadoreñas contra pandillas",
          "publisher": "Diario El Mundo",
          "url": "https://diario.elmundo.sv/politica/primer-ministro-haitiano-agradece-a-bukele-y-confirma-apoyo-de-fuerzas-especiales-salvadorenas-contra-pandillas",
          "date": "2026-11-03",
          "type": "article"
        }
      ],
      "confidence": "low",
      "notes": "Exact date not given (on or shortly before 4 Nov). Whether Salvadoran troops were themselves operating in Kenscoff, or the welcome refers to a convoy passing, is not clear from the source."
    },
    {
      "id": "2026-11-05-us-protest-note",
      "date": "2026-11-05",
      "date_precision": "day",
      "category": "politics",
      "actor": "United States",
      "title": "US protests 'lack of coordination'; asks pause in operations",
      "summary": "On 4 November US chargé d'affaires David Howell asked PM Fils-Aimé to urge El Salvador to temporarily halt operations until they were coordinated with the GSF, warning 'They are going to kill [GSF] troops or civilians and or get themselves killed', according to Axios as cited by the Haitian Times and CFR. On 5 November the US Embassy in San Salvador sent a formal protest note saying Salvadoran small-arms fire had struck the US embassy in Haiti. Bukele retorted that he had checked with Trump, who 'told me to do what we have to do'.",
      "place": "US Embassy, Tabarre, Port-au-Prince",
      "lat": 18.565,
      "lon": -72.2495,
      "location_precision": "landmark",
      "casualties": null,
      "movement": null,
      "sources": [
        {
          "title": "Nayib Bukele defends Haiti gang operations, blasts US diplomat over coordination concerns",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/11/11/bukele-defends-haiti-gang-operations-amid-pressure/",
          "date": "2026-11-11",
          "type": "article"
        },
        {
          "title": "Scoop: El Salvador blasts U.S. State Dept. over Haiti gang war",
          "publisher": "Axios",
          "url": "https://www.axios.com/2026/11/10/el-salvador-state-department-haiti-gangs",
          "date": "2026-11-10",
          "type": "article"
        },
        {
          "title": "El Salvador's Troops Are Fighting Haiti's Gangs. Who Is Protecting Civilians?",
          "publisher": "Council on Foreign Relations",
          "url": "https://cfr.org/articles/el-salvadors-troops-are-fighting-haitis-gangs-who-is-protecting-civilians",
          "date": "2026-11-17",
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "Wikipedia's infobox says Howell reported 3 Salvadorans injured, which El Salvador denies. On 8 Nov Secretary of State Rubio said 'we have to make sure there is deconfliction'. Trump backed the deployment in a 27 Oct call ('do what you have to do')."
    },
    {
      "id": "2026-11-05-mathias-saintil-killed",
      "date": "2026-11-05",
      "date_precision": "day",
      "category": "military",
      "actor": "PNH",
      "title": "Boston gang leader Mathias Saintil killed by drone in Cité Soleil",
      "summary": "Mathias Saintil, leader of the 'Boston' gang (part of Viv Ansanm), died after an explosive drone hit the vehicle he was travelling in on Thursday night in Cité Soleil, in an operation by the PNH and the Prime Minister's Task Force; EFE called it the first time a gang leader had been killed in a drone operation by Haitian forces. PM Fils-Aimé posted 'One less gang leader' and Erik Prince wrote 'Nice shot'. ACLED says drone operations in Cité Soleil around 5 November killed about 26 gang members.",
      "place": "Boston / Carrefour Drouillard, Cité Soleil",
      "lat": 18.5786,
      "lon": -72.3353,
      "location_precision": "commune",
      "casualties": {
        "killed": 26,
        "injured": null,
        "note": "About 26 gang members incl. Saintil per ACLED; authorities gave no number ('other members of his group also died')."
      },
      "movement": null,
      "sources": [
        {
          "title": "Muere poderoso jefe pandillero durante operativo con drones en Haití",
          "publisher": "Diario El Mundo (EFE)",
          "url": "https://diario.elmundo.sv/el-mundo/muere-poderoso-jefe-pandillero-durante-operativo-con-drones-en-haiti",
          "date": "2026-11-06",
          "type": "article"
        },
        {
          "title": "Alix Didier Fils-Aimé: 'One less gang leader'",
          "publisher": "X (@citoyendidier)",
          "url": "https://x.com/citoyendidier/status/2118853047925551366",
          "date": "2026-11-06",
          "type": "x"
        },
        {
          "title": "Is El Salvador's Military Deployment in Haiti Boosting Anti-Gang Efforts?",
          "publisher": "ACLED",
          "url": "https://acleddata.com/expert-comment/el-salvadors-military-deployment-haiti-boosting-anti-gang-efforts",
          "date": "2026-11-11",
          "type": "report"
        },
        {
          "title": "Haiti PM Says Gang Leader Mathias Saintil is Dead",
          "publisher": "Reuters",
          "url": "https://www.reuters.com/world/americas/haiti-pm-says-gang-leader-mathias-saintil-dead-2026-11-07/",
          "date": "2026-11-06",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Date conflict: 5 Nov (EFE, Haitian Times, ACLED 'around 5 Nov') vs 6 Nov (The Conversation). Spelling varies: Saintil / Sainthil / Santil. Salvadoran involvement is disputed: Wikipedia lists it as a joint PNH-GSF-Task Force-Salvadoran operation; EFE and the Haitian Times attribute it to Haitian police and the Task Force."
    },
    {
      "id": "2026-11-06-pro-bukele-marches",
      "date": "2026-11-06",
      "date_precision": "day",
      "category": "people",
      "actor": "Civilians",
      "title": "Marches in Canapé-Vert, Belladère and Jérémie back Bukele",
      "summary": "Hundreds of residents marched in Port-au-Prince's Canapé-Vert, in the border town of Belladère and in Jérémie in support of the Salvadoran troops, chanting 'Debloke peyi a' ('Unlock the country') and 'Long live Bukele', according to the Haitian Times; EFE spoke of thousands across several cities. One protester pleaded: 'Bukele, go to Furcy, go to Kenscoff, go to Ti Miska, Kay Jak. Give us back our country so we can return home.' ACLED noted demonstrations in at least four departments that also called for PM Fils-Aimé to resign.",
      "place": "Canapé-Vert, Port-au-Prince (also Belladère and Jérémie)",
      "lat": 18.5367,
      "lon": -72.314,
      "location_precision": "neighbourhood",
      "casualties": null,
      "movement": null,
      "sources": [
        {
          "title": "Haitians rally behind Bukele, urge Salvadoran forces to drive gangs out of their communities",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/11/07/haitians-rally-behind-bukele-salvadoran-troops-gangs/",
          "date": "2026-11-07",
          "type": "article"
        },
        {
          "title": "Belladère march post ('Beladè, Viv Bukele!')",
          "publisher": "X (@Master_Bean1)",
          "url": "https://x.com/Master_Bean1/status/2118778355122397570",
          "date": "2026-11-06",
          "type": "x"
        },
        {
          "title": "Jérémie march post ('Pèp Grandans Haiti an sipò de Prezidan Bukele')",
          "publisher": "X (@ItsBecksBe)",
          "url": "https://x.com/ItsBecksBe/status/2118768710194495760",
          "date": "2026-11-06",
          "type": "x"
        },
        {
          "title": "Marchas de apoyo a Bukele en Haití",
          "publisher": "EFE",
          "url": "https://efe.com/mundo/2026-11-07/marchas-apoyo-bukele-haiti/",
          "date": "2026-11-07",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Other march locations for mapping: Belladère (18.8667, -71.7833), Jérémie (18.6500, -74.1167). Crowd size conflicts: 'hundreds' (Haitian Times) vs 'thousands' (EFE). The Canapé-Vert self-defence group led by police officer Samuel Joasil took part."
    },
    {
      "id": "2026-11-06-400-mawozo-disarmament-offer",
      "date": "2026-11-06",
      "date_precision": "day",
      "category": "gang",
      "actor": "Gang: 400 Mawozo",
      "title": "400 Mawozo contacts state disarmament commission",
      "summary": "In a three-page statement sent to AP, 400 Mawozo said it had contacted Haiti's National Commission for Disarmament, Demobilization and Reintegration to seek dialogue, asked for military operations to be suspended in certain areas and for Wilson Joseph's home to be protected, and said 'dialogue is not a capitulation'. An anonymous spokesperson said disarmament would be 'a process'. The commission confirmed it was contacted but said any dialogue must follow the government's roadmap. The same day Bukele replied on X to a post showing Joseph's house: 'Where is this house? Give us the exact address, and we will destroy it.'",
      "place": "Croix-des-Bouquets",
      "lat": 18.5768,
      "lon": -72.2263,
      "location_precision": "commune",
      "casualties": null,
      "movement": null,
      "sources": [
        {
          "title": "Powerful Haitian gang reaches out to state disarmament group as gunfights persist",
          "publisher": "Associated Press (via ClickOnDetroit)",
          "url": "https://www.clickondetroit.com/news/world/2026/11/07/powerful-haitian-gang-reaches-out-to-state-disarmament-group-as-gunfights-persist/",
          "date": "2026-11-06",
          "type": "article"
        },
        {
          "title": "Nayib Bukele: 'Where is this house? Give us the exact address, and we will destroy it'",
          "publisher": "X (@nayibbukele)",
          "url": "https://x.com/nayibbukele/status/2118798429434343447",
          "date": "2026-11-06",
          "type": "x"
        },
        {
          "title": "Haiti's 400 Mawozo Gang Seeks Peace Talks Amid Ongoing Violence",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/11/09/haiti-400-mawozo-gang-disarmament-peace-talks/",
          "date": "2026-11-09",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "The gang also said it planned a 'peaceful demonstration' later in November."
    },
    {
      "id": "2026-11-07-minoterie-boats",
      "date": "2026-11-07",
      "date_precision": "day",
      "category": "military",
      "actor": "PNH",
      "title": "Armed men on two boats killed off Minoterie coast",
      "summary": "According to local media cited by the Haitian Times, an operation on the Minoterie coastline killed several armed men aboard two boats. They had reportedly been tracked after Canaan-based gangs attacked Arcahaie, about 40 miles north of Port-au-Prince, for several days. No verified casualty figure was given.",
      "place": "Minoterie coastline (Lafiteau area), north of Port-au-Prince",
      "lat": 18.685,
      "lon": -72.353,
      "location_precision": "neighbourhood",
      "casualties": {
        "killed": null,
        "injured": null,
        "note": "'Several' armed men reportedly killed; no number."
      },
      "movement": null,
      "sources": [
        {
          "title": "Conflicting reports emerge over strike on mansion linked to Haiti 400 Mawozo gang leader",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/11/10/mansion-linked-haiti-gang-leader-reportedly-destroyed/",
          "date": "2026-11-10",
          "type": "article"
        }
      ],
      "confidence": "low",
      "notes": "Which force carried out the operation is not stated ('PNH' is an assumption; could be Task Force drones). Not independently confirmed. Coordinates approximate (flour-mill / Lafiteau shoreline)."
    },
    {
      "id": "2026-11-08-400-mawozo-hq-strike",
      "date": "2026-11-08",
      "date_precision": "day",
      "category": "military",
      "actor": "El Salvador",
      "title": "Helicopters hit Lanmò San Jou's mansion, 400 Mawozo HQ",
      "summary": "At about 2:30 a.m. on Sunday, the PNH Task Force on the ground and four helicopters (two Task Force, two Salvadoran), plus a loitering munition, struck the Croix-des-Bouquets mansion of 400 Mawozo leader Wilson 'Lanmò San Jou' Joseph, according to the Miami Herald as cited by the Haitian Times. The operation reportedly killed up to 20 people (AFP/AP via Al Jazeera); Joseph was not there and survived. Bukele confirmed it on X on 10 November with helicopter footage: 'We kept our promise… We destroyed Lanmò San Jou's house and the headquarters of the 400 Mawozo gang', adding most gang members 'fled without even trying to fight'.",
      "place": "Croix-des-Bouquets (Wilson Joseph's mansion; exact address not published)",
      "lat": 18.5768,
      "lon": -72.2263,
      "location_precision": "commune",
      "casualties": {
        "killed": 20,
        "injured": null,
        "note": "'Up to 20' / '20 people' killed per wire reports; the Haitian Times said casualties were unverified at the time."
      },
      "movement": null,
      "sources": [
        {
          "title": "Salvadoran troops target Haitian gang, leaving 20 dead",
          "publisher": "Al Jazeera",
          "url": "https://www.aljazeera.com/news/2026/11/10/salvadoran-troops-target-haitian-gang-leaving-20-dead",
          "date": "2026-11-10",
          "type": "article"
        },
        {
          "title": "Conflicting reports emerge over strike on mansion linked to Haiti 400 Mawozo gang leader",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/11/10/mansion-linked-haiti-gang-leader-reportedly-destroyed/",
          "date": "2026-11-10",
          "type": "article"
        },
        {
          "title": "Nayib Bukele: 'We kept our promise…' (video)",
          "publisher": "X (@nayibbukele)",
          "url": "https://x.com/nayibbukele/status/2120182485015474372",
          "date": "2026-11-10",
          "type": "x"
        },
        {
          "title": "Alix Didier Fils-Aimé: 'Hats off to President Nayib Bukele'",
          "publisher": "X (@citoyendidier)",
          "url": "https://x.com/citoyendidier/status/2120280023399637493",
          "date": "2026-11-10",
          "type": "x"
        },
        {
          "title": "Haiti Police, Salvadoran Troops Destroy House of 400 Mawozo Gang Leader",
          "publisher": "Miami Herald",
          "url": "https://www.miamiherald.com/news/nation-world/world/americas/haiti/article317992703.html",
          "date": "2026-11-09",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Early reports conflicted on destroyed vs damaged, and some circulating images were AI-generated (Haitian Times). After the strike, gang members including Joseph reportedly fled to Carrefour (unconfirmed)."
    },
    {
      "id": "2026-11-09-amnesty-statement",
      "date": "2026-11-09",
      "date_precision": "day",
      "category": "humanitarian",
      "actor": "Amnesty International",
      "title": "Amnesty: publish the Haiti–El Salvador deployment agreement",
      "summary": "Amnesty International urged Haiti and El Salvador to make public the agreement governing the deployment, to ensure all Salvadoran operations comply with international human rights law, and to allow prompt, independent investigations into alleged violations. Americas director Ana Piquer said: 'The response to gang violence must not replicate the abuses and impunity' seen elsewhere.",
      "place": "Port-au-Prince (statement concerns operations in Haiti)",
      "lat": 18.5425,
      "lon": -72.3386,
      "location_precision": "city",
      "casualties": null,
      "movement": null,
      "sources": [
        {
          "title": "Haiti: Los gobiernos de Haití y El Salvador deben garantizar que el despliegue militar salvadoreño respete los derechos humanos",
          "publisher": "Amnesty International",
          "url": "https://www.amnesty.org/en/latest/news/2026/11/haiti-los-gobiernos-de-haiti-y-el-salvador-deben-garantizar-que-el-despliegue-militar-salvadoreno-respete-los-derechos-humanos",
          "date": "2026-11-09",
          "type": "report"
        },
        {
          "title": "Salvadoran troops target Haitian gang, leaving 20 dead",
          "publisher": "Al Jazeera",
          "url": "https://www.aljazeera.com/news/2026/11/10/salvadoran-troops-target-haitian-gang-leaving-20-dead",
          "date": "2026-11-10",
          "type": "article"
        },
        {
          "title": "Amnesty urges El Salvador to disclose terms of Haiti troop deployment",
          "publisher": "France 24",
          "url": "https://www.france24.com/en/americas/20261110-amnesty-urges-el-salvador-to-disclose-terms-of-haiti-troop-deployment",
          "date": "2026-11-10",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Statement was issued internationally, not from Port-au-Prince; city pin is nominal. Amnesty page redirected and was not read directly; content via Al Jazeera and Haitian Times. I found no RNDDH statement on the Salvadoran deployment."
    },
    {
      "id": "2026-11-10-martissant-operations",
      "date": "2026-11-10",
      "date_precision": "day",
      "category": "military",
      "actor": "PNH",
      "title": "Security operations reported in Martissant",
      "summary": "The Haitian Times reported that security operations continued in Martissant, at the southern gateway of Port-au-Prince, on 10 November, the day Bukele published video of the 400 Mawozo strike. No forces, targets or casualties were specified.",
      "place": "Martissant, Port-au-Prince",
      "lat": 18.529,
      "lon": -72.36,
      "location_precision": "neighbourhood",
      "casualties": null,
      "movement": null,
      "sources": [
        {
          "title": "Nayib Bukele defends Haiti gang operations, blasts US diplomat over coordination concerns",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/11/11/bukele-defends-haiti-gang-operations-amid-pressure/",
          "date": "2026-11-11",
          "type": "article"
        }
      ],
      "confidence": "low",
      "notes": "One-line mention only; the forces involved (actor 'PNH' is an assumption) and the gangs targeted are not stated in the source."
    },
    {
      "id": "2026-11-11-acled-toll",
      "date": "2026-11-11",
      "date_precision": "day",
      "category": "humanitarian",
      "actor": "ACLED",
      "title": "ACLED: 100+ killed in three weeks, at least 26 civilians",
      "summary": "ACLED estimated that security operations in the 21 days after the Salvadoran deployment caused more than 100 fatalities, at least 26 of them identified as civilians, and that clashes and drone strikes rose 45.8% compared with the previous 21 days. Activity was concentrated in Cité Soleil, Croix-des-Bouquets and Arcahaie; police and the Task Force carried out most operations. The same day the Haitian government said it was regaining territorial control with El Salvador's help (EFE).",
      "place": "Northern Ouest department (Cité Soleil / Croix-des-Bouquets / Arcahaie)",
      "lat": 18.5425,
      "lon": -72.3386,
      "location_precision": "city",
      "casualties": {
        "killed": 100,
        "injured": null,
        "note": "More than 100 killed between ~22 Oct and ~11 Nov, at least 26 civilians (ACLED estimate). Wikipedia's infobox gives ~74 gang members and 26+ civilians killed, 30 civilians wounded."
      },
      "movement": null,
      "sources": [
        {
          "title": "Is El Salvador's Military Deployment in Haiti Boosting Anti-Gang Efforts?",
          "publisher": "ACLED",
          "url": "https://acleddata.com/expert-comment/el-salvadors-military-deployment-haiti-boosting-anti-gang-efforts",
          "date": "2026-11-11",
          "type": "report"
        },
        {
          "title": "El Gobierno de Haití afirma que está recuperando control territorial con ayuda de El Salvador",
          "publisher": "EFE",
          "url": "https://efe.com/mundo/2026-11-11/gobierno-haiti-recuperacion-control-territorial-ayuda-tropas-el-salvador/",
          "date": "2026-11-11",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Aggregate figure, not a single incident; pin is nominal. Haitian Justice Minister Pélissier said on 16-17 Nov that the government had 'no reported casualties' among civilians, contradicting ACLED and UN data."
    },
    {
      "id": "2026-11-12-stade-sylvio-cator-retaken",
      "date": "2026-11-12",
      "date_precision": "day",
      "category": "military",
      "actor": "PNH",
      "title": "Stade Sylvio Cator retaken; becomes Salvadoran forward base",
      "summary": "In the early hours of Thursday, the PNH with the Task Force, the FAd'H and Salvadoran special forces retook the national stadium in downtown Port-au-Prince, held by gangs since February 2024; police said they took 'full control' and then handed security to Salvadoran soldiers. Le Nouvelliste reported more than 20 Salvadoran armoured vehicles and trucks parked inside, and troops deployed rifle-armed robot dogs. Bukele said several human skulls were found, announced a base 'to advance from there into gang-controlled territories', and advised 'all gang members to leave the area before the offensive begins'.",
      "place": "Stade Sylvio Cator, downtown Port-au-Prince",
      "lat": 18.5366,
      "lon": -72.342,
      "location_precision": "landmark",
      "casualties": {
        "killed": null,
        "injured": null,
        "note": "No casualties reported from the operation; human skulls found inside per Bukele (not independently verified)."
      },
      "movement": {
        "from_place": "Tabarre encampment",
        "from": [
          18.568,
          -72.252
        ],
        "to_place": "Stade Sylvio Cator",
        "to": [
          18.5366,
          -72.342
        ]
      },
      "sources": [
        {
          "title": "Haiti, Salvadoran forces retake Sylvio Cator Stadium from gangs, Bukele says",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/11/12/haiti-el-salvador-forces-retake-sylvio-cator-stadium/",
          "date": "2026-11-12",
          "type": "article"
        },
        {
          "title": "Haitian police retake national stadium after two years of gang control",
          "publisher": "France 24",
          "url": "https://www.france24.com/en/americas/20261113-haitian-police-retake-national-stadium-from-gangs-after-two-years",
          "date": "2026-11-13",
          "type": "article"
        },
        {
          "title": "Des soldats salvadoriens prennent position au stade Sylvio Cator",
          "publisher": "Le Nouvelliste",
          "url": "https://lenouvelliste.com/article/273831/salvadoran-soldiers-take-position-at-the-sylvio-cator-stadium",
          "date": "2026-11-12",
          "type": "article"
        },
        {
          "title": "Salvadoran Troops Turn Haiti National Stadium Into Base After Retaking It From Gangs",
          "publisher": "The Tico Times",
          "url": "https://ticotimes.net/2026/11/13/bukele-haiti-stadium-base-sylvio-cator",
          "date": "2026-11-13",
          "type": "article"
        },
        {
          "title": "Haiti Police, Salvadoran Troops and Armed Robot Dogs Retake Haiti's National Stadium From Gangs",
          "publisher": "SOFX",
          "url": "https://www.sofx.com/haiti-police-salvadoran-troops-and-armed-robot-dogs-retake-haitis-national-stadium-from-gangs/",
          "date": "2026-11-13",
          "type": "article"
        },
        {
          "title": "Nayib Bukele stadium announcement",
          "publisher": "TikTok (@nayibbukele)",
          "url": "https://www.tiktok.com/t/ZPL7p2VRA/",
          "date": "2026-11-12",
          "type": "video"
        }
      ],
      "confidence": "high",
      "notes": "Date: 12 Nov per most outlets; Wikipedia (fr) says 13 Nov. Credit conflict: PNH says its officers and the Task Force took the stadium then handed it over; Bukele presents it as a joint Salvadoran operation. Haiti's justice minister said the stadium had been closed 'five years or more' vs 'since February 2024' elsewhere. Movement origin (Tabarre) is inferred. Which gang held the stadium is not named in sources read. The Haitian Times (18 Nov) also says the EDH headquarters was retaken, undated."
    },
    {
      "id": "2026-11-12-gsf-cite-soleil-raid",
      "date": "2026-11-12",
      "date_precision": "day",
      "category": "military",
      "actor": "GSF",
      "title": "GSF dawn raid in Cité Soleil",
      "summary": "The Gang Suppression Force said it carried out an operation in Cité Soleil early on 12 November: one suspected gang member was killed and two injured, the rest fled carrying the bodies, and firearms, ammunition, Molotov cocktails and marijuana were seized, according to the GSF on X.",
      "place": "Cité Soleil",
      "lat": 18.5786,
      "lon": -72.3353,
      "location_precision": "commune",
      "casualties": {
        "killed": 1,
        "injured": 2,
        "note": "1 killed, 2 injured, per the GSF's own post; not independently confirmed."
      },
      "movement": null,
      "sources": [
        {
          "title": "GSF: operation in Cité Soleil",
          "publisher": "X (@GSForceHaiti)",
          "url": "https://x.com/GSForceHaiti/status/2120986814223716495",
          "date": "2026-11-12",
          "type": "x"
        }
      ],
      "confidence": "medium",
      "notes": "Read from the post itself via api.fxtwitter.com (21:07 UTC 12 Nov, English and Creole). The neighbourhood within Cité Soleil is not named; pin reuses the Boston/Drouillard coordinates already in the data."
    },
    {
      "id": "2026-11-13-fanmi-lavalas-withdraws",
      "date": "2026-11-13",
      "date_precision": "day",
      "category": "politics",
      "actor": "Fanmi Lavalas",
      "title": "Fanmi Lavalas says it will not field election candidates",
      "summary": "At a news conference in Tabarre, Jean-Bertrand Aristide's Fanmi Lavalas said security and political conditions do not allow credible elections and that it would not register candidates before the 15 November deadline, though it met the 30,000-member requirement. Executive coordinator Maryse Narcisse said: 'As soon as the conditions are met, we will participate', adding displaced residents must be able to return home and vote. Pitit Dessalines and André Michel's coalition also did not register; 33 presidential candidates were on the registry by 17 November.",
      "place": "Aristide Foundation, Tabarre",
      "lat": 18.565,
      "lon": -72.275,
      "location_precision": "neighbourhood",
      "casualties": null,
      "movement": null,
      "sources": [
        {
          "title": "Jean-Bertrand Aristide's Fanmi Lavalas refuses to take part in Haiti's upcoming elections",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/11/17/aristide-party-no-candidates-security-haiti/",
          "date": "2026-11-17",
          "type": "article"
        },
        {
          "title": "Haiti - News: Zapping...",
          "publisher": "HaitiLibre",
          "url": "https://www.haitilibre.com/en/news-48896-haiti-news-zapping.html",
          "date": null,
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Venue 'Aristide Foundation headquarters' comes from a HaitiLibre search excerpt (site blocked to fetch); Haitian Times says only 'Tabarre'. Coordinates approximate. Elections are now set for 18 July 2027 (first round) and 4 October 2027."
    },
    {
      "id": "2026-11-15-gsf-carnifice-gros-morne",
      "date": "2026-11-15",
      "date_precision": "day",
      "category": "military",
      "actor": "GSF",
      "title": "GSF clears gang strongholds at Carnifice, north of Gros-Morne",
      "summary": "The GSF said its troops were operating north of Gros-Morne, where gangs had turned a church and a school at Carnifice into strongholds. It said troops cleared and secured the sites and the surrounding area, dismantled barricades and trenches blocking National Road 5, killed five suspected gang members and recovered weapons, according to the GSF on X.",
      "place": "Carnifice, north of Gros-Morne (Artibonite)",
      "lat": 19.671,
      "lon": -72.678,
      "location_precision": "commune",
      "casualties": {
        "killed": 5,
        "injured": null,
        "note": "5 suspected gang members killed, per the GSF's own post; not independently confirmed."
      },
      "movement": null,
      "sources": [
        {
          "title": "GSF: operations north of Gros-Morne",
          "publisher": "X (@GSForceHaiti)",
          "url": "https://x.com/GSForceHaiti/status/2122100516897370254",
          "date": "2026-11-15",
          "type": "x"
        }
      ],
      "confidence": "medium",
      "notes": "Read from the post itself via api.fxtwitter.com (22:52 UTC 15 Nov). Carnifice is not geocoded; the pin is the town of Gros-Morne (approximate, from memory). Radio Maximum (23 Nov) separately reports the GSF in the north-west seizing five assault rifles and killing five fighters, probably the same operation."
    },
    {
      "id": "2026-11-16-pelissier-san-salvador",
      "date": "2026-11-16",
      "date_precision": "day",
      "category": "politics",
      "actor": "Government of Haiti",
      "title": "Haitian justice minister in San Salvador: 'no date' for exit",
      "summary": "Haitian Justice Minister Patrick Pélissier travelled to San Salvador for an international conference, thanked Bukele ('The Haitian people applaud the decision') and said there was 'no date' for the troops to leave, with support needed at least until next year's elections and a legal framework to be drafted. Salvadoran Security Minister Gustavo Villatoro said: 'If tomorrow they reappear, as President Bukele said, we will leave', while VP Félix Ulloa said the bilateral agreement would not be published 'until diplomatic conditions allow'. Pélissier said the government had no reports of civilian casualties.",
      "place": "San Salvador, El Salvador",
      "lat": null,
      "lon": null,
      "location_precision": "offmap",
      "casualties": null,
      "movement": null,
      "sources": [
        {
          "title": "Haitians protest in support of El Salvador's anti-gang troop deployment",
          "publisher": "Al Jazeera",
          "url": "https://aljazeera.com/news/2026/11/17/haitians-protest-in-support-of-el-salvadors-anti-gang-troop-deployment",
          "date": "2026-11-17",
          "type": "article"
        },
        {
          "title": "Ministro de Justicia de Haití destaca apoyo salvadoreño en operativos contra grupos armados",
          "publisher": "Infobae",
          "url": "https://www.infobae.com/el-salvador/2026/11/17/ministro-de-justicia-de-haiti-destaca-apoyo-salvadoreno-en-operativos-contra-grupos-armados/",
          "date": "2026-11-17",
          "type": "article"
        },
        {
          "title": "Haitians rally behind Bukele as Salvadoran troops battle gangs",
          "publisher": "France 24",
          "url": "https://france24.com/en/americas/20261118-haitians-rally-behind-bukele-as-salvadoran-troops-battle-gangs",
          "date": "2026-11-18",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "PM Fils-Aimé had been announced (AP, 9-10 Nov) as visiting El Salvador on 16-17 Nov; coverage I could read shows only Justice Minister Pélissier attending. I found no confirmation that Fils-Aimé travelled or met Bukele. Movement here is a ministerial trip, not a troop movement."
    },
    {
      "id": "2026-11-17-ohchr-warning",
      "date": "2026-11-17",
      "date_precision": "day",
      "category": "humanitarian",
      "actor": "UN",
      "title": "UN rights office: 4,595 killed in 2026; protect civilians",
      "summary": "OHCHR spokesperson Marta Hurtado said armed violence killed 4,595 people and injured 2,050 in Haiti from January to 31 October 2026, including 1,167 killed and 459 injured in July-September, of whom at least 514 were killed in security-force operations against gangs. High Commissioner Volker Türk urged all forces 'under the Gang Suppression Force or outside it' to prioritise protecting the population and use lethal force only as a last resort. Displacement stands at an estimated 1.49 million and 5.94 million people face acute food insecurity.",
      "place": "Geneva (OHCHR briefing on Haiti)",
      "lat": null,
      "lon": null,
      "location_precision": "offmap",
      "casualties": {
        "killed": 4595,
        "injured": 2050,
        "note": "Nationwide, 1 Jan-31 Oct 2026. Q3 2026: 1,167 killed, 459 injured; 514 killed and 235 injured in security operations; 44 alleged police extrajudicial killings; 340 women and girls subjected to sexual violence."
      },
      "movement": null,
      "sources": [
        {
          "title": "UN News story on OHCHR Haiti briefing (17 November 2026)",
          "publisher": "UN News",
          "url": "https://news.un.org/en/story/2026/11/1168823",
          "date": "2026-11-17",
          "type": "report"
        },
        {
          "title": "Haitians take to the streets in support of El Salvador troops",
          "publisher": "Jamaica Observer (CMC)",
          "url": "https://www.jamaicaobserver.com/2026/11/17/haitians-take-streets-support-el-salvador-troops/",
          "date": "2026-11-17",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Event took place in Geneva; for a Haiti-only map, re-pin to Port-au-Prince (18.5944, -72.3074) with precision 'city'. The UN text does not name El Salvador explicitly. It also reports the 'Brooklyn' gang leader in Cité Soleil allegedly prepared a municipal candidate list and two residents who denounced it were shot dead (undated)."
    },
    {
      "id": "2026-11-17-merci-bukele-march",
      "date": "2026-11-17",
      "date_precision": "day",
      "category": "people",
      "actor": "Civilians",
      "title": "Thousands march in Port-au-Prince: 'Merci Bukele'",
      "summary": "Thousands marched in Port-au-Prince and other cities with signs reading 'Merci Bukele', 'Vive Bukele' and 'Too many police officers have died', chanting 'Ba yo dwonn' ('Strike them with drones') and 'Give them the drones and the dogs!', according to AFP and AP. At the end of the march police fired tear gas to disperse demonstrators heading for the Sylvio Cator stadium where Salvadoran soldiers are based; AFP photographed an injured protester. In Jacmel, marchers asked Bukele to help reopen the roads to the south (Le Nouvelliste via UPI). Bukele replied on X: 'Mwen renmen nou tou… I hear you loud and clear.'",
      "place": "Port-au-Prince (march ended near Stade Sylvio Cator)",
      "lat": 18.5366,
      "lon": -72.342,
      "location_precision": "landmark",
      "casualties": {
        "killed": null,
        "injured": 1,
        "note": "At least one protester injured after police fired tear gas (AFP photo caption); no full count."
      },
      "movement": null,
      "sources": [
        {
          "title": "Photos: Thousands march in Haiti in support of Salvadoran troops",
          "publisher": "Al Jazeera (AFP)",
          "url": "https://www.aljazeera.com/gallery/2026/11/18/photos-thousands-march-in-haiti-in-support-of-salvadoran-troops",
          "date": "2026-11-18",
          "type": "article"
        },
        {
          "title": "Haïti: manifestation de soutien aux soldats du Salvador",
          "publisher": "France 24 (AFP)",
          "url": "https://france24.com/fr/am%C3%A9riques/20261118-haiti-manifestation-soutien-soldats-salvador-nayib-bukele-gangs",
          "date": "2026-11-18",
          "type": "article"
        },
        {
          "title": "Thousands demonstrate in Haiti's capital to praise Bukele and Salvadoran troops fighting gangs",
          "publisher": "NBC News (AP)",
          "url": "https://www.nbcnews.com/world/haiti/thousands-demonstrate-haitis-capital-praise-bukele-salvadoran-troops-f-rcna609918",
          "date": "2026-11-17",
          "type": "article"
        },
        {
          "title": "Haitians march in support of Bukele, his troops against gangs",
          "publisher": "UPI",
          "url": "https://www.upi.com/Top_News/World-News/2026/11/18/latam-haiti-bukele-marches/5511795014914/",
          "date": "2026-11-18",
          "type": "article"
        },
        {
          "title": "Nayib Bukele reply to the marches ('I hear you loud and clear')",
          "publisher": "X (@nayibbukele)",
          "url": "https://x.com/nayibbukele/status/2122852551926141400",
          "date": "2026-11-17",
          "type": "x"
        }
      ],
      "confidence": "high",
      "notes": "March route and starting point are not given in any source read; pin is the stadium where it was dispersed. Crowd size conflict: 'thousands' (AFP, AP) vs 'hundreds' (Al Jazeera 17 Nov text). Jacmel is at 18.2342, -72.5347. Al Jazeera (17 Nov) says almost 2,000 people have been displaced since the Salvadoran troops arrived (source not specified)."
    },
    {
      "id": "2026-11-17-cooperation-agreement-approved",
      "date": "2026-11-17",
      "date_precision": "day",
      "category": "politics",
      "actor": "Government of Haiti",
      "title": "Haiti's cabinet approves cooperation accord with El Salvador",
      "summary": "Haiti's Council of Ministers approved a cooperation agreement with El Salvador, which the government called 'a new stage in strengthening bilateral relations and cooperation', according to AFP via Euronews and France 24. Its terms were not disclosed; Salvadoran VP Félix Ulloa said it would stay private 'until diplomatic conditions allow', and Amnesty has demanded publication. The International Crisis Group warned the same day that Haitian authorities 'lack a strategy' for holding retaken territory.",
      "place": "Port-au-Prince",
      "lat": 18.5425,
      "lon": -72.3386,
      "location_precision": "city",
      "casualties": null,
      "movement": null,
      "sources": [
        {
          "title": "Haiti formalises security pact with El Salvador as thousands march in support of Bukele",
          "publisher": "Euronews",
          "url": "https://www.euronews.com/2026/11/18/haiti-formalises-security-pact-with-el-salvador-as-thousands-march-in-support-of-bukele",
          "date": "2026-11-18",
          "type": "article"
        },
        {
          "title": "Haïti: manifestation de soutien aux soldats du Salvador",
          "publisher": "France 24 (AFP)",
          "url": "https://france24.com/fr/am%C3%A9riques/20261118-haiti-manifestation-soutien-soldats-salvador-nayib-bukele-gangs",
          "date": "2026-11-18",
          "type": "article"
        },
        {
          "title": "Bukele says Salvadoran forces struck another gang leader's home on 'Vertières Day'",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/11/18/bukele-strikes-gang-leader-home-vertieres-day/",
          "date": "2026-11-18",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Wording varies: 'approved' (AFP), 'ratified' (France 24 English), 'signed' (Le Temps, via search excerpt). The agreement text is not public; whether it retroactively covers operations since late October is unknown."
    },
    {
      "id": "2026-11-18-canaan-jeff-mansion-strike",
      "date": "2026-11-18",
      "date_precision": "day",
      "category": "military",
      "actor": "El Salvador",
      "title": "Salvadoran helicopters strike 'Jeff' Larose's mansion in Canaan",
      "summary": "Early on Wednesday, the anniversary of the Battle of Vertières, Salvadoran helicopters fired on the mansion of Jeff Larose (alias Jeff Canaan, Jeff Gwo Lwa), leader of the 'Taliban' gang that controls Canaan, north of Port-au-Prince; residents reported several explosions. Bukele posted video on X captioned 'My gift to the Haitian people on the anniversary of the Battle of Vertières'. It is not known whether Larose was inside or killed; ICG analyst Diego Da Rin doubted he was there. The GSF said it was not involved, and it was unclear whether Haitian police or army took part.",
      "place": "Canaan (north of Port-au-Prince)",
      "lat": 18.648,
      "lon": -72.27,
      "location_precision": "neighbourhood",
      "casualties": {
        "killed": null,
        "injured": null,
        "note": "No casualty figures reported; Larose's fate unknown (one secondary report says he survived)."
      },
      "movement": null,
      "sources": [
        {
          "title": "Bukele confirms airstrike on Haitian gang leader Jeff's luxury mansion",
          "publisher": "Euronews (AP)",
          "url": "https://euronews.com/2026/11/18/bukele-confirms-airstrike-on-haitian-gang-leader-jeffs-luxury-mansion",
          "date": "2026-11-18",
          "type": "article"
        },
        {
          "title": "Bukele says Salvadoran forces struck another gang leader's home on 'Vertières Day'",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/11/18/bukele-strikes-gang-leader-home-vertieres-day/",
          "date": "2026-11-18",
          "type": "article"
        },
        {
          "title": "El Salvador's president confirms and celebrates attack on home of key Haitian gang leader",
          "publisher": "Associated Press (via WRAL)",
          "url": "https://www.wral.com/news/ap/4397a-el-salvadors-president-confirms-and-celebrates-attack-on-home-of-key-haitian-gang-leader/",
          "date": "2026-11-18",
          "type": "article"
        },
        {
          "title": "Nayib Bukele: 'My gift to the Haitian people on the anniversary of the Battle of Vertières' (video)",
          "publisher": "X (@nayibbukele)",
          "url": "https://x.com/nayibbukele/status/2123060372026331180",
          "date": "2026-11-18",
          "type": "x"
        }
      ],
      "confidence": "high",
      "notes": "Exact location of the mansion within Canaan is not published; pin is the settlement centre (approximate). Bukele did not say whether the house was destroyed or damaged; local outlets reported drone strikes destroyed it, AP says helicopters. The Haitian Times says the Taliban gang is closely allied with 5 Segonn (per a search excerpt); Jeff and Wilson Joseph control and toll the main roads north and east of the capital (AP)."
    },
    {
      "id": "2026-11-18-second-day-celebrations",
      "date": "2026-11-18",
      "date_precision": "day",
      "category": "people",
      "actor": "Civilians",
      "title": "Second day of pro-Bukele marches after Canaan strike",
      "summary": "Thousands marched through Port-au-Prince and beyond for a second consecutive day, chanting Bukele's name after the strike on Jeff Larose's house, according to AP. 'Jeff is a criminal and I hope he died… We asked for help; Bukele answered us,' said Mario Jean-Pierre, a 45-year-old vendor. Analysts from ICG and ACLED warned that gangs may retaliate against civilians seen as supporting the operations and that holding retaken territory remains the main challenge.",
      "place": "Port-au-Prince",
      "lat": 18.5425,
      "lon": -72.3386,
      "location_precision": "city",
      "casualties": null,
      "movement": null,
      "sources": [
        {
          "title": "El Salvador's president confirms and celebrates attack on home of key Haitian gang leader",
          "publisher": "Associated Press (via WRAL)",
          "url": "https://www.wral.com/news/ap/4397a-el-salvadors-president-confirms-and-celebrates-attack-on-home-of-key-haitian-gang-leader/",
          "date": "2026-11-18",
          "type": "article"
        },
        {
          "title": "Bukele confirms airstrike on Haitian gang leader Jeff's luxury mansion",
          "publisher": "Euronews (AP)",
          "url": "https://euronews.com/2026/11/18/bukele-confirms-airstrike-on-haitian-gang-leader-jeffs-luxury-mansion",
          "date": "2026-11-18",
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "No route or neighbourhood given. Single wire source (AP) for the second-day marches."
    },
    {
      "id": "2026-11-19-martissant-ti-lapli-operation",
      "date": "2026-11-19",
      "date_precision": "day",
      "category": "military",
      "actor": "PNH, FAd'H, Task Force",
      "title": "Martissant: police say 34 gang members killed at a Ti Lapli hideout",
      "summary": "On Thursday 19 November the PNH, with FAd'H units and the government's 'Task Force' (which Primicias, citing EFE, identifies as Vectus Global, the private military firm founded by Erik Prince), attacked gang positions at the southern entrance of Port-au-Prince, in Martissant 2, 4 and 23 and on the edge of Village de Dieu, including a refuge of Grand Ravine leader Renel 'Ti Lapli' Destina, using drones, attack helicopters and armoured vehicles. The PNH said 34 gang members were killed and reported no losses of its own. PNH leadership told wire services that Salvadoran soldiers did not take part directly in the raid (DR1); AlterPresse reports Salvadoran troops backed the wider push, and Caribbean National Weekly says Salvadoran personnel supported it. The same day the GSF said on X that operations were entering 'a new phase' of more pressure on gang networks and wider control of strategic areas.",
      "place": "Martissant, south Port-au-Prince",
      "lat": 18.529,
      "lon": -72.36,
      "location_precision": "neighbourhood",
      "casualties": {
        "killed": 34,
        "injured": null,
        "note": "34 'bandits' killed, according to the PNH on social media (reported by EFE/Primicias and Caribbean National Weekly). A police claim, not independently verified; Primicias says the toll could rise. No security-force casualties disclosed. Update: on 23 Nov the PNH put the toll of the Martissant operations at 'anviwon 54 bandi' (34 on 19 Nov and about 20 on 20 Nov, the latter recorded under the Village de Dieu event). AP and Africanews say police reported more than 70 killed 'since last week'. The count here stays at the 34 claimed for this day."
      },
      "movement": null,
      "sources": [
        {
          "title": "Ofensiva contra las pandillas en Haití deja 34 muertos y abre una nueva fase de operaciones",
          "publisher": "Primicias (EFE)",
          "url": "https://www.primicias.ec/internacional/operativo-pandillas-haiti-muertos-militares-salvador-empresa-eric-prince-137559/",
          "date": "2026-11-19",
          "type": "article"
        },
        {
          "title": "At least 34 killed in Haiti police operation targeting gang stronghold",
          "publisher": "Caribbean National Weekly",
          "url": "https://www.caribbeannationalweekly.com/posts/at-least-34-killed-in-haiti-police-operation-targeting-gang-stronghold",
          "date": "2026-11-23",
          "type": "article"
        },
        {
          "title": "Security forces sustain southern Port-au-Prince push amid warnings of gang regrouping",
          "publisher": "DR1",
          "url": "https://dr1.com/news/2026/11/23/security-forces-sustain-southern-port-au-prince-push-amid-warnings-of-gang-regrouping/",
          "date": "2026-11-23",
          "type": "article"
        },
        {
          "title": "Les forces de l'ordre placent la ligne de front dans les fiefs des gangs",
          "publisher": "Radio Maximum FM",
          "url": "https://www.radiomaximumfm.com/2026/11/23/les-forces-de-lordre-placent-la-ligne-de-front-dans-les-fiefs-des-gangs/",
          "date": "2026-11-23",
          "type": "article"
        },
        {
          "title": "PNH: unos 54 pandilleros muertos en operaciones en Martissant",
          "publisher": "elsalvador.com",
          "url": "https://www.elsalvador.com/?p=1305472",
          "date": "2026-11-23",
          "type": "article"
        },
        {
          "title": "Environ 54 individus armés tués lors des opérations de la PNH et de la Task Force à Martissant",
          "publisher": "Vant Bèf Info",
          "url": "https://vantbefinfo.com/haiti-securite-environ-54-individus-armes-tues-lors-des-operations-de-la-pnh-et-de-la-task-force-a-martissant/",
          "date": "2026-11-23",
          "type": "article"
        },
        {
          "title": "Haiti gang suppression force says it has killed multiple gang members",
          "publisher": "Africanews",
          "url": "https://www.africanews.com/2026/11/24/haiti-gang-suppression-force-says-it-has-killed-multiple-gang-members/",
          "date": "2026-11-24",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "PNH post in Creole: 'Operasyon PNH ak Task Force nan Matisan.' El Salvador is left out of 'actor' because the PNH says Salvadorans did not take part directly, so no Salvadoran operations zone is drawn. Gangs named by DR1: Grand Ravine, Ti Bwa and 5 Segonn (all Viv Ansanm). Radio Maximum's source says the toll is partial. Pin reuses the existing Martissant coordinates. Added 4 Dec: the PNH's 23 Nov note says the operations aim to reopen the southern road and are continuing; it does not say whether Salvadoran soldiers took part (elsalvador.com). A further PNH and Task Force push into Martissant 19 and 23 on 22 Nov gave no toll (Vant Bèf Info)."
    },
    {
      "id": "2026-11-19-assembly-extends-deployment",
      "date": "2026-11-19",
      "date_precision": "day",
      "category": "politics",
      "actor": "El Salvador",
      "title": "Salvadoran Assembly authorises the Haiti deployment for at least a year",
      "summary": "El Salvador's Legislative Assembly approved keeping Salvadoran troops in Haiti for 'at least one year', extending the authorisation it passed on 29 September, according to The Haitian Times. The terms were not disclosed; the defence minister said disclosing them could endanger the troops. Al Jazeera, the same day, reported that Salvadoran officials have said they plan to leave once the four missing technicians are found.",
      "place": "San Salvador, El Salvador",
      "lat": null,
      "lon": null,
      "location_precision": "offmap",
      "casualties": null,
      "movement": null,
      "sources": [
        {
          "title": "Is Bukele Haiti's 'savior' or newest bogeyman? | News analysis",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/11/22/bukele-haiti-savior-or-bogeyman/",
          "date": "2026-11-22",
          "type": "article"
        },
        {
          "title": "Why are Bukele's Salvadoran troops in Haiti and what have they achieved?",
          "publisher": "Al Jazeera",
          "url": "https://www.aljazeera.com/news/2026/11/19/why-are-bukeles-salvadoran-troops-in-haiti-and-what-have-they-achieved",
          "date": "2026-11-19",
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "The vote is reported in one source read (The Haitian Times); a search summary of Wikipedia says the Assembly voted to keep troops until October 2027, which I did not open. The two Salvadoran positions (a year's authorisation; leave once the technicians are found) are not reconciled in any source."
    },
    {
      "id": "2026-11-20-three-salvadoran-soldiers-killed",
      "date": "2026-11-20",
      "date_precision": "day",
      "category": "military",
      "actor": "El Salvador",
      "operation": false,
      "title": "Three Salvadoran soldiers killed by an explosion in Haiti",
      "summary": "El Salvador's Armed Forces said on Friday 20 November that an accidental detonation while troops were working with explosive material at a military camp in Haiti had affected four soldiers; two died at the scene and a third later died after being evacuated to the Dominican Republic, while the fourth is out of danger (elsalvador.com, UPI). The dead are Lt. Cristian Daniel Palacios Santos, Cpl. Emerson Alexander Zepeda Zelada and Cpl. Wilber Manuel Serrano Medina. Bukele wrote on X that 'an accidental explosion during that mission' took their lives. They are the first Salvadoran deaths reported in the deployment. The US Embassy in El Salvador sent condolences.",
      "place": "Military camp in Haiti (not named)",
      "lat": 18.5425,
      "lon": -72.3386,
      "location_precision": "unknown",
      "casualties": {
        "killed": 3,
        "injured": 1,
        "note": "Armed Forces: first 2 dead and 2 injured; one injured soldier later died in the Dominican Republic, the other is out of danger (elsalvador.com). AP: 3 died. No gang attack is reported as the cause."
      },
      "movement": null,
      "sources": [
        {
          "title": "El Salvador's leader Bukele reveals how 3 Salvadoran soldiers died fighting gangs in Haiti",
          "publisher": "Associated Press (via KSAT)",
          "url": "https://www.ksat.com/news/world/2026/11/23/el-salvadors-leader-bukele-reveals-how-3-salvadoran-soldiers-died-fighting-gangs-in-haiti/",
          "date": "2026-11-23",
          "type": "article"
        },
        {
          "title": "Estados Unidos lamenta muerte de tres soldados salvadoreños en Haití",
          "publisher": "elsalvador.com",
          "url": "https://elsalvador.com/noticias/nacional/estados-unidos-lamenta-muertes-soldados/1305417/2026",
          "date": "2026-11-23",
          "type": "article"
        },
        {
          "title": "Salvadoran Troops Killed in Haiti Blast Amid Rescue Mission",
          "publisher": "Bloomberg",
          "url": "https://www.bloomberg.com/news/articles/2026-11-20/el-salvador-troops-killed-in-haiti-blast-after-rescue-deployment",
          "date": "2026-11-20",
          "type": "article"
        },
        {
          "title": "El Salvador's Bukele announces $1M fund after 3 soldiers die in Haiti",
          "publisher": "UPI",
          "url": "https://www.upi.com/Top_News/World-News/2026/11/23/latam-elsalvador-haiti-soldiers-fund/7321795442497",
          "date": "2026-11-23",
          "type": "article"
        },
        {
          "title": "Nayib Bukele: 'Hoy quiero hablarles de tres héroes salvadoreños…'",
          "publisher": "X (@nayibbukele)",
          "url": "https://x.com/nayibbukele/status/2124679341732941992",
          "date": "2026-11-22",
          "type": "x"
        },
        {
          "title": "Bukele shares details on deaths of Salvadoran troops in Haiti intervention",
          "publisher": "Associated Press (via Al Jazeera)",
          "url": "https://www.aljazeera.com/news/2026/11/24/bukele-shares-details-on-deaths-of-salvadoran-troops-in-haiti-intervention",
          "date": "2026-11-24",
          "type": "article"
        },
        {
          "title": "Tres militares salvadoreños murieron en Haití durante opaca operación al margen de la ONU",
          "publisher": "El Faro",
          "url": "https://beta.elfaro.net/el-salvador/tres-militares-salvadorenos-murieron-en-haiti-durante-una-opaca-operacion-militar-al-margen-de-la-onu",
          "date": "2026-11-23",
          "type": "article"
        },
        {
          "title": "Sepultan en Atiquizaya a cabo salvadoreño muerto en Haití",
          "publisher": "elsalvador.com",
          "url": "https://www.elsalvador.com/noticias/nacional/sepultan-cabo-salvadoreno-haiti/1305471/2026/",
          "date": "2026-11-23",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "The camp is not named, so the pin is the Port-au-Prince placeholder. Bloomberg is cited from its headline only (paywalled). Correction (24 Nov): AP reported that the corporals died freeing a grenade from a drone. Bukele's own post tells that story as an earlier act of bravery 'durante unas pruebas en El Salvador' and says they died in an accidental explosion in Haiti; this entry follows the post and the Armed Forces. Added 4 Dec: the dead are Lt. Cristian Daniel Palacios Santos, Cpl. Emerson Alexander Zepeda Zelada and Cpl. Wilber Manuel Serrano Medina (AP, elsalvador.com). AP has since corrected its story: the corporals did not die dislodging a grenade from a drone; that was an earlier incident in El Salvador (AP via Al Jazeera, 24 Nov). El Faro reports that the Armed Forces announced two dead and two wounded at 12:07 on 20 Nov and a third death, in a Dominican hospital, at 20:02, and have not said where the camp was or why explosives were being handled. Palacios Santos was buried on 22 Nov at Olocuilta and Zepeda Zelada on 23 Nov at Atiquizaya, with the defence minister present (elsalvador.com); no report of Serrano Medina's burial was found."
    },
    {
      "id": "2026-11-20-village-de-dieu-push",
      "date": "2026-11-20",
      "date_precision": "day",
      "category": "military",
      "actor": "PNH, FAd'H, Task Force",
      "title": "Police push into Village de Dieu; at least 20 more killed, PNH says",
      "summary": "The PNH said at least 20 more suspected gang members were killed on Friday 20 November, bringing its two-day toll at the southern entrance of Port-au-Prince to 54, and reported no losses among officers or civilians (DR1). Radio Maximum, citing a well-informed source who spoke to Le Nouvelliste, says the PNH, FAd'H and the Task Force entered Village de Dieu, the 5 Segonn stronghold, with patrols covering about 60% of the neighbourhood, and paused on the third day to let residents leave and fighters surrender. The same source says police have consolidated positions in Bas-Peu-de-Chose, with forward posts at Stade Sylvio Cator and the old EDH premises, and that the front line has moved from rue Monseigneur Guilloux to Boulevard Harry Truman and out to Martissant 23, but 'there is still no decisive victory'. The GSF announced an intensification of operations.",
      "place": "Village de Dieu, Port-au-Prince",
      "lat": 18.531,
      "lon": -72.352,
      "location_precision": "neighbourhood",
      "casualties": {
        "killed": 20,
        "injured": null,
        "note": "PNH: at least 20 killed on 20 Nov, 54 over 19-20 Nov (DR1). Radio Maximum's source: the true toll is higher and the count is partial because police cannot reach every site. Police claims, not independently verified."
      },
      "movement": null,
      "sources": [
        {
          "title": "Security forces sustain southern Port-au-Prince push amid warnings of gang regrouping",
          "publisher": "DR1",
          "url": "https://dr1.com/news/2026/11/23/security-forces-sustain-southern-port-au-prince-push-amid-warnings-of-gang-regrouping/",
          "date": "2026-11-23",
          "type": "article"
        },
        {
          "title": "Les forces de l'ordre placent la ligne de front dans les fiefs des gangs",
          "publisher": "Radio Maximum FM",
          "url": "https://www.radiomaximumfm.com/2026/11/23/les-forces-de-lordre-placent-la-ligne-de-front-dans-les-fiefs-des-gangs/",
          "date": "2026-11-23",
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "Which day police first entered Village de Dieu is not stated; dated to 20 Nov with the PNH toll. The 20-killed figure comes from DR1 alone. Salvadorans are not named among the forces; Radio Maximum's source says Salvadoran soldiers help 'consolidate certain spaces'. Village de Dieu coordinates reused from data/haiti-before.js."
    },
    {
      "id": "2026-11-21-three-prisons-agreement",
      "date": "2026-11-21",
      "date_precision": "day",
      "category": "politics",
      "actor": "Government of Haiti",
      "title": "Haiti agrees with El Salvador to build three prisons",
      "summary": "Haitian Justice Minister Patrick Pélissier announced, after an official visit to El Salvador, an agreement with El Salvador to build three new prisons in Haiti (The Haitian Times); UPI says they are to be modelled on El Salvador's CECOT mega-prison. No site, cost or timetable was reported in the sources read.",
      "place": "Port-au-Prince",
      "lat": null,
      "lon": null,
      "location_precision": "offmap",
      "casualties": null,
      "movement": null,
      "sources": [
        {
          "title": "Is Bukele Haiti's 'savior' or newest bogeyman? | News analysis",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/11/22/bukele-haiti-savior-or-bogeyman/",
          "date": "2026-11-22",
          "type": "article"
        },
        {
          "title": "El Salvador's Bukele announces $1M fund after 3 soldiers die in Haiti",
          "publisher": "UPI",
          "url": "https://www.upi.com/Top_News/World-News/2026/11/23/latam-elsalvador-haiti-soldiers-fund/7321795442497",
          "date": "2026-11-23",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "The Haitian Times cites its own 21 Nov report, which I did not open. elsalvador.com carries a linked headline 'Haití acuerda construir tres cárceles con El Salvador' (headline only, not opened). Date is the Haitian Times report date."
    },
    {
      "id": "2026-11-21-southern-highway-barricades",
      "date": "2026-11-21",
      "date_precision": "approx",
      "category": "military",
      "actor": "PNH",
      "title": "Police bring in armour and bulldozers to reopen the southern highway",
      "summary": "Over the weekend of 21-22 November PNH units used roughly a dozen armoured vehicles and heavy engineering machinery to demolish barricades and reopen the southern highway out of Port-au-Prince, according to DR1. On 19 November the PNH posted video of a former school building near Martissant 23 on National Route 2, used by gangs as a lookout, being brought down with explosives (Radio Maximum). Defence Minister Mario Andrésol said PNH and FAd'H units were patrolling central Gressier and Merger and that operations would intensify to reopen the national roads.",
      "place": "National Route 2, Martissant (southern exit of Port-au-Prince)",
      "lat": 18.523,
      "lon": -72.372,
      "location_precision": "neighbourhood",
      "casualties": null,
      "movement": null,
      "sources": [
        {
          "title": "Security forces sustain southern Port-au-Prince push amid warnings of gang regrouping",
          "publisher": "DR1",
          "url": "https://dr1.com/news/2026/11/23/security-forces-sustain-southern-port-au-prince-push-amid-warnings-of-gang-regrouping/",
          "date": "2026-11-23",
          "type": "article"
        },
        {
          "title": "Les forces de l'ordre placent la ligne de front dans les fiefs des gangs",
          "publisher": "Radio Maximum FM",
          "url": "https://www.radiomaximumfm.com/2026/11/23/les-forces-de-lordre-placent-la-ligne-de-front-dans-les-fiefs-des-gangs/",
          "date": "2026-11-23",
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "The pin is Martissant 23 on Route 2 (approximate, from memory). Andrésol's statement is undated in the source. The building is named by Radio Maximum as the former Institution mixte Mikemma."
    },
    {
      "id": "2026-11-22-bukele-fallen-soldiers-may-leave",
      "date": "2026-11-22",
      "date_precision": "day",
      "category": "politics",
      "actor": "El Salvador",
      "title": "Bukele honours the fallen; any soldier may leave Haiti 'without reprisal'",
      "summary": "On Sunday evening Bukele posted a long tribute on X to the 'three Salvadoran heroes' killed in Haiti. He said Lt. Palacios Santos had taken charge and saved several lives during an earlier operation 'when some private contractors abandoned their positions', and recalled the two corporals disarming a grenade stuck in a drone during tests in El Salvador. According to AP and UPI, he announced a $1 million fund for the families ($200,000 to each family at once, the rest as monthly support) and said any soldier who wants to leave Haiti may do so immediately 'without fear of reprisal', since many comrades had volunteered to relieve them. This is an offer to individual soldiers, not an announced withdrawal or drawdown. The presidency's press office said Bukele had 'strengthened' the operation in Haiti (elsalvador.com).",
      "place": "San Salvador, El Salvador",
      "lat": null,
      "lon": null,
      "location_precision": "offmap",
      "casualties": null,
      "movement": null,
      "sources": [
        {
          "title": "El Salvador's leader Bukele reveals how 3 Salvadoran soldiers died fighting gangs in Haiti",
          "publisher": "Associated Press (via KSAT)",
          "url": "https://www.ksat.com/news/world/2026/11/23/el-salvadors-leader-bukele-reveals-how-3-salvadoran-soldiers-died-fighting-gangs-in-haiti/",
          "date": "2026-11-23",
          "type": "article"
        },
        {
          "title": "Estados Unidos lamenta muerte de tres soldados salvadoreños en Haití",
          "publisher": "elsalvador.com",
          "url": "https://elsalvador.com/noticias/nacional/estados-unidos-lamenta-muertes-soldados/1305417/2026",
          "date": "2026-11-23",
          "type": "article"
        },
        {
          "title": "Nayib Bukele: 'Hoy quiero hablarles de tres héroes salvadoreños…'",
          "publisher": "X (@nayibbukele)",
          "url": "https://x.com/nayibbukele/status/2124679341732941992",
          "date": "2026-11-22",
          "type": "x"
        },
        {
          "title": "El Salvador's Bukele announces $1M fund after 3 soldiers die in Haiti",
          "publisher": "UPI",
          "url": "https://www.upi.com/Top_News/World-News/2026/11/23/latam-elsalvador-haiti-soldiers-fund/7321795442497",
          "date": "2026-11-23",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Post read via api.fxtwitter.com: 01:40 UTC 23 Nov (19:40 on 22 Nov in El Salvador). The API returns the long post cut off part-way, so the compensation and leave passages were not read in the original; they are from AP and UPI. AP renders the drone story as the cause of death; the post does not."
    },
    {
      "date_precision": "day",
      "casualties": {
        "killed": 7,
        "injured": 1,
        "note": "GSF figures, not independently verified: at least 6 killed near the Marassa bridge; 1 killed and 1 wounded in Cité Soleil; no figure for Gros-Morne."
      },
      "movement": null,
      "id": "2026-11-22-gsf-marassa-cite-soleil-gros-morne",
      "date": "2026-11-22",
      "category": "military",
      "actor": "GSF",
      "title": "GSF reports raids at the Marassa bridge, in Cité Soleil and north of Gros-Morne",
      "summary": "The Gang Suppression Force said on X that it ran operations at three points on Sunday 22 November. Near the Marassa bridge, which links Tabarre to Croix-des-Bouquets, it said at least six suspected gang members were killed and five rifles seized (elsalvador.com, Africanews). In Cité Soleil it said one gang member was killed and one wounded, and a firearm, a grenade and a mobile phone were seized (EFE). It also reported an operation north of Gros-Morne, in Artibonite. elsalvador.com notes that the GSF statement does not say whether its Salvadoran contingent took part.",
      "place": "Marassa bridge, Tabarre (also Cité Soleil and north of Gros-Morne)",
      "lat": 18.5786,
      "lon": -72.27,
      "location_precision": "commune",
      "sources": [
        {
          "title": "Fuerza de Supresión de Pandillas lanza operación contra las bandas en tres puntos de Haití",
          "publisher": "EFE (via Diario El Mundo)",
          "url": "https://diario.elmundo.sv/el-mundo/fuerza-de-supresion-de-pandillas-lanza-operacion-contra-las-bandas-en-tres-puntos-de-haiti",
          "date": "2026-11-22",
          "type": "article"
        },
        {
          "title": "GSF reporta muertos en operativo en Haití",
          "publisher": "elsalvador.com",
          "url": "https://www.elsalvador.com/sin-categoria/gsf-muertos-operativo-haiti-militares/1305344/2026/",
          "date": "2026-11-22",
          "type": "article"
        },
        {
          "title": "Haiti gang suppression force says it has killed multiple gang members",
          "publisher": "Africanews",
          "url": "https://www.africanews.com/2026/11/24/haiti-gang-suppression-force-says-it-has-killed-multiple-gang-members/",
          "date": "2026-11-24",
          "type": "article"
        },
        {
          "title": "Bukele reveals circumstances in which 3 Salvadoran soldiers died fighting gangs in Haiti",
          "publisher": "Associated Press (via La Nación)",
          "url": "https://www.lanacion.com.ar/usa/bukele-reveals-circumstances-in-which-3-salvadoran-soldiers-died-fighting-gangs-in-haiti-nid23112026/",
          "date": "2026-11-23",
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "Several wire services carry the claims, but every figure comes from the GSF; its own post was not seen. Dated 22 Nov per EFE and AP ('on Sunday'); Africanews's 24 Nov is a publication date. One pin for three places: it reuses the Tabarre coordinates already in the data, since the bridge itself is not geocoded. El Salvador is not in 'actor' because no source says its soldiers took part. No source says ground is held: all three areas stay contested."
    },
    {
      "date_precision": "day",
      "casualties": null,
      "movement": null,
      "id": "2026-11-22-fils-aime-visits-salvadoran-base",
      "date": "2026-11-22",
      "category": "politics",
      "actor": "Government of Haiti",
      "title": "Fils-Aimé visits the Salvadoran base for the first time",
      "summary": "According to a communiqué from his office reported by elsalvador.com, Prime Minister Alix Didier Fils-Aimé visited the base of the Salvadoran troops in Port-au-Prince for the first time on Sunday 22 November. He met the general in command, discussed the security strategy and how to keep the ground gained, and expressed solidarity over the three Salvadoran soldiers killed on 20 November.",
      "place": "Salvadoran base, Port-au-Prince (not named in the source)",
      "lat": 18.5425,
      "lon": -72.3386,
      "location_precision": "unknown",
      "sources": [
        {
          "title": "Primer ministro de Haití visita base de tropas salvadoreñas",
          "publisher": "elsalvador.com",
          "url": "https://www.elsalvador.com/?p=1305365",
          "date": "2026-11-22",
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "One source. The communiqué's wording was read only in Spanish translation ('Las pandillas no tendrán tregua'), so no message card. The source does not say which base; the pin is the Port-au-Prince placeholder."
    },
    {
      "id": "2026-11-23-residents-return-lower-town",
      "date": "2026-11-23",
      "date_precision": "approx",
      "category": "people",
      "actor": "Civilians",
      "title": "'Without them we could not come back': residents return to a ruined lower town",
      "summary": "Franceinfo reported from the lower town of Port-au-Prince that residents had been able to return 'to an apocalyptic setting'. One woman, Marguerite, sitting before the rubble of her house, said 'without them we could not come back' and credited Bukele. Franceinfo describes the intervention as widely welcomed by the population, while Tabarre remains a war zone where clashes continue.",
      "place": "Lower town (bas de la ville), Port-au-Prince",
      "lat": 18.5425,
      "lon": -72.3386,
      "location_precision": "city",
      "casualties": null,
      "movement": null,
      "sources": [
        {
          "title": "REPORTAGE. 'Sans eux, on ne pourrait pas revenir' : en Haïti, l'intervention militaire salvadorienne contre les gangs largement saluée par la population",
          "publisher": "franceinfo",
          "url": "https://www.franceinfo.fr/monde/ameriques/reportage-sans-eux-on-ne-pourrait-pas-revenir-en-haiti-l-intervention-militaire-salvadorienne-contre-les-gangs-largement-saluee-par-la-population_8296398.html",
          "date": "2026-11-23",
          "type": "article"
        },
        {
          "title": "Haiti: 'Bukele has given security forces the impetus to launch operations'",
          "publisher": "France 24 Observers",
          "url": "https://www.france24.com/en/americas/20261130-haiti-bukele-has-given-security-forces-the-impetus-to-launch-operations",
          "date": "2026-11-30",
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "Her words in French: 'C'est très bien ce qu'ils font parce que sans eux, on ne pourrait pas revenir.' The neighbourhood is not named, so this is not counted as a return under security presence for any mapped area. Dated to the report's publication. Territory: the lower town is contested (downtown/centre-ville entry). Added 4 Dec: sources disagree on who freed the area around the Salomon market. A returned resident told France 24 Observers 'Thanks to Bukele, we can come back here… If he leaves, we won't be able to stay'; RNDDH's Rosy Auguste Ducena told the same outlet 'it was not the Salvadorans who liberated the market', which other security forces had already cleared, and that the Salvadorans taking the nearby stadium made residents feel safe enough to return. Both are in France 24's English."
    },
    {
      "date_precision": "day",
      "casualties": null,
      "movement": null,
      "id": "2026-11-24-fils-aime-amnesty-exchange",
      "date": "2026-11-24",
      "category": "politics",
      "actor": "Government of Haiti, Amnesty International",
      "title": "Fils-Aimé defends the agreement with El Salvador; Amnesty asks him to publish it",
      "summary": "On 24 November Prime Minister Fils-Aimé wrote on X that the agreement between Haiti and El Salvador 'doit être considéré dans le contexte de l'urgence sécuritaire nationale' and that respect for human rights and transparency must not become 'un prétexte pour ignorer le droit des Haïtiens à être protégés'. Hours later Amnesty International's Americas account replied on X, welcoming that he had answered publicly and urging him to make the bilateral agreement public and to be transparent about security operations, 'y compris l'utilisation de drones'. Amnesty named no specific incident.",
      "place": "Port-au-Prince (posts on X)",
      "lat": null,
      "lon": null,
      "location_precision": "offmap",
      "sources": [
        {
          "title": "Post by @citoyendidier",
          "publisher": "X (@citoyendidier)",
          "url": "https://x.com/citoyendidier/status/2125307647700189202",
          "date": "2026-11-24",
          "type": "x"
        },
        {
          "title": "Post by @AmnistiaOnline",
          "publisher": "X (@AmnistiaOnline)",
          "url": "https://x.com/AmnistiaOnline/status/2125379872516116525",
          "date": "2026-11-25",
          "type": "x"
        },
        {
          "title": "Human Rights Groups Finger-Wag at Haiti for Anti-Gang Deal with El Salvador",
          "publisher": "Breitbart",
          "url": "https://www.breitbart.com/latin-america/2026/11/25/human-rights-groups-finger-wag-at-haiti-for-anti-gang-deal-with-el-salvador/",
          "date": "2026-11-25",
          "type": "article"
        },
        {
          "title": "Face aux critiques d'Amnesty International, Alix Didier Fils-Aimé justifie la coopération avec le Salvador",
          "publisher": "Vant Bèf Info",
          "url": "https://vantbefinfo.com/face-aux-critiques-damnesty-international-alix-didier-fils-aime-justifie-la-cooperation-avec-le-salvador/",
          "date": "2026-11-25",
          "type": "article"
        },
        {
          "title": "Amnesty International réclame la publication de l'accord avec le Salvador",
          "publisher": "Vant Bèf Info",
          "url": "https://vantbefinfo.com/haiti-securite-amnesty-international-reclame-la-publication-de-laccord-avec-le-salvador/",
          "date": "2026-11-25",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Both posts were read through the api.fxtwitter.com mirror, not on x.com: the Prime Minister's at 19:16 UTC on 24 Nov, Amnesty's reply at 00:03 UTC on 25 Nov (the evening of 24 Nov in the Americas). The agreement itself is still unpublished."
    },
    {
      "date_precision": "day",
      "casualties": {
        "killed": 10,
        "injured": 7,
        "note": "10 killed and 7 injured: PNH communiqué citing Casec head Renold Vertus (EFE, Le Nouvelliste). 11 killed and 7 seriously wounded: Casec member Caroline Vulmé Lysias on AlterRadio, provisional (AlterPresse); France 24 also gives 11. An early Le Nouvelliste report had 3 injured."
      },
      "movement": null,
      "id": "2026-11-25-kenscoff-bongard-market-attack",
      "date": "2026-11-25",
      "category": "gang",
      "actor": "Armed group (not named)",
      "title": "Gunmen attack a market at Bongard, Kenscoff: at least ten dead",
      "summary": "Early on Wednesday 25 November armed men attacked farmers at an informal market at Bongard, in the commune of Kenscoff. The PNH, citing local official Renold Vertus, said ten people were killed and seven wounded by gunfire and machete (EFE). Caroline Vulmé Lysias, a member of the same local board, told AlterRadio the provisional toll was eleven dead, several of them women, and seven seriously wounded. The PNH said it and the Task Force were searching Bongard and Clemenceau with helicopter support. No group claimed the attack; Kenscoff's deputy mayor told France 24 that every attack in the commune since January 2025 has been by the Viv Ansanm coalition. France 24 says there have been no Salvadoran operations in Kenscoff.",
      "place": "Bongard market, Kenscoff",
      "lat": 18.45,
      "lon": -72.285,
      "location_precision": "commune",
      "sources": [
        {
          "title": "Ataque armado en Kenscoff deja diez muertos",
          "publisher": "EFE (via elsalvador.com)",
          "url": "https://www.elsalvador.com/?p=1305983",
          "date": "2026-11-26",
          "type": "article"
        },
        {
          "title": "Kenscoff : dix morts et sept blessés dans une attaque armée à Bongars",
          "publisher": "Le Nouvelliste",
          "url": "https://lenouvelliste.com/article/274275/kenscoff-dix-morts-et-sept-blesses-dans-une-attaque-armee-a-bongars",
          "date": "2026-11-25",
          "type": "article"
        },
        {
          "title": "Kenscoff : une situation sécuritaire fragile",
          "publisher": "AlterPresse",
          "url": "https://www.alterpresse.org/Kenscoff-une-situation-securitaire-fragile",
          "date": "2026-11-30",
          "type": "article"
        },
        {
          "title": "Haiti: 'Bukele has given security forces the impetus to launch operations'",
          "publisher": "France 24 Observers",
          "url": "https://www.france24.com/en/americas/20261130-haiti-bukele-has-given-security-forces-the-impetus-to-launch-operations",
          "date": "2026-11-30",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "The hour conflicts: about 4 a.m. (PNH) or about 7 a.m. (Lysias). The place is spelled Bongard, Bongars or Bonga. The pin reuses the Kenscoff coordinates already in the data; Bongard itself is not geocoded. Territory: Kenscoff stays contested; a local official told AlterPresse gangs still occupy Nouvelle Touraine and the centre of Bongard. EFE's report also says the PNH and GSF had just announced five forward bases (Kenscoff, Tabarre, Arcahaie, Gressier, Port-au-Prince); that is a plan, not ground held."
    },
    {
      "date_precision": "approx",
      "casualties": null,
      "movement": null,
      "id": "2026-11-25-haiti-says-troops-stay-until-october-2027",
      "date": "2026-11-25",
      "category": "politics",
      "actor": "Government of Haiti",
      "title": "Haitian government: Salvadoran troops stay until October 2027",
      "summary": "According to Diario El Mundo, Haitian government communications secretary Lucien Jura told a press conference that Salvadoran troops will keep operating in Haiti until October 2027, citing the cabinet resolution on cooperation with El Salvador and the Salvadoran Legislative Assembly's authorisation. He said operations had intensified at the northern and southern entrances of Port-au-Prince and that gang members can surrender through the national disarmament commission.",
      "place": "Port-au-Prince",
      "lat": null,
      "lon": null,
      "location_precision": "offmap",
      "sources": [
        {
          "title": "Tropas salvadoreñas permanecerán en Haití hasta octubre de 2027, según gobierno haitiano",
          "publisher": "Diario El Mundo",
          "url": "https://diario.elmundo.sv/el-mundo/tropas-salvadorenas-permaneceran-en-haiti-hasta-octubre-de-2027-segun-gobierno-haitiano",
          "date": "2026-11-25",
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "One outlet; Jura's words were read only in Spanish translation, so no message card. The article is dated 25 Nov and does not give the day of the press conference. October 2027 is the end of the current legal authorisation as the Haitian government states it, not an announced withdrawal (see ops/review-queue.md, withdrawal watch)."
    },
    {
      "date_precision": "day",
      "casualties": null,
      "movement": null,
      "id": "2026-11-25-cherizier-jamaica-reports",
      "date": "2026-11-25",
      "category": "gang",
      "actor": "Jimmy Chérizier (reported)",
      "title": "Reports place Chérizier in Jamaica; police do not find him",
      "summary": "The Jamaica Observer reported on 25 November that Viv Ansanm leader Jimmy 'Barbecue' Chérizier had been seen at Old Harbour, St Catherine; police searched and did not find him, and asked the public not to spread rumours (Rezo Nòdwès). On 28 November Jamaican Security Minister Horace Chang said the reports were being taken seriously, and Prime Minister Andrew Holness then warned on social media that foreign gang members should not come to Jamaica (Le Nouvelliste, Vant Bèf Info). His whereabouts are unverified.",
      "place": "Old Harbour, Jamaica (reported)",
      "lat": null,
      "lon": null,
      "location_precision": "offmap",
      "sources": [
        {
          "title": "Jamaïque : la police n'a pas retrouvé Barbecue, le ministre de la Sécurité prend les signalements au sérieux",
          "publisher": "Rezo Nòdwès",
          "url": "https://rezonodwes.com/2026/11/jamaique-la-police-na-pas-retrouve-barbecue-le-ministre-de-la-securite-prend-les-signalements-au-serieux/",
          "date": "2026-11-28",
          "type": "article"
        },
        {
          "title": "« Ne venez pas en Jamaïque », prévient le PM jamaïcain Andrew Holness sur fond de rumeurs de fuite de Jimmy Chérizier",
          "publisher": "Le Nouvelliste",
          "url": "https://lenouvelliste.com/article/274451/ne-venez-pas-en-jamaique-previent-le-pm-jamaicain-andrew-holness-sur-fond-de-rumeurs-de-fuite-de-jimmy-cherizier",
          "date": "2026-11-30",
          "type": "article"
        },
        {
          "title": "Jamaïque : Andrew Holness promet de traquer les membres des gangs haïtiens",
          "publisher": "Vant Bèf Info",
          "url": "https://vantbefinfo.com/jamaique-andrew-holness-promet-de-traquer-les-membres-des-gangs-haitiens-qui-tenteraient-de-trouver-refuge-sur-son-territoire/",
          "date": "2026-11-30",
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "The official statements are well reported; the sighting is a rumour and is recorded as one. Holness's post is dated 30 Nov by Le Nouvelliste and 29 Nov by Vant Bèf Info. The Jamaica Observer original was not opened. No statement or video from Chérizier himself was found for this period."
    },
    {
      "date_precision": "day",
      "casualties": null,
      "movement": null,
      "id": "2026-11-26-martissant-2b-depot-strike",
      "date": "2026-11-26",
      "category": "military",
      "actor": "PNH, Task Force",
      "title": "Police and the Task Force reported to hit a weapons depot in Martissant 2B",
      "summary": "According to France 24 Observers, at about 2 a.m. on 26 November the PNH and the Task Force, which includes the private military company Vectus Global, 'reportedly' struck Viv Ansanm positions in Martissant 2B with explosive drones and destroyed a weapons and ammunition depot. France 24 says Salvadoran troops were reportedly not involved; the same day they patrolled around the Sylvio Cator stadium.",
      "place": "Martissant 2B, Port-au-Prince",
      "lat": 18.529,
      "lon": -72.36,
      "location_precision": "neighbourhood",
      "sources": [
        {
          "title": "Haiti: 'Bukele has given security forces the impetus to launch operations'",
          "publisher": "France 24 Observers",
          "url": "https://www.france24.com/en/americas/20261130-haiti-bukele-has-given-security-forces-the-impetus-to-launch-operations",
          "date": "2026-11-30",
          "type": "article"
        }
      ],
      "confidence": "low",
      "notes": "A single source, and it hedges ('reportedly'). No casualties given. The pin reuses the Martissant coordinates already in the data. Martissant stays contested."
    },
    {
      "date_precision": "day",
      "casualties": null,
      "movement": null,
      "id": "2026-11-29-bukele-ultimatum-to-gangs",
      "date": "2026-11-29",
      "category": "politics",
      "actor": "El Salvador",
      "title": "Bukele to the gangs: hand back our technicians alive 'and we will leave'",
      "summary": "On Sunday 29 November Bukele posted a video on X with a message in Haitian Creole calling Haiti's gangs 'yon bann kapon' (a bunch of cowards) who fight only civilians, children and the elderly and are hiding until the Salvadorans leave. He made what he called a proposal: lay down your weapons, leave the gangs, run, hand back the four missing technicians alive, 'epi n ap ale' (and we will leave); otherwise 'what comes next won't be pretty' (Al Jazeera's translation). The four technicians, missing since the Santo ambush of 18 October, have not been found; Al Jazeera says it is unclear whether they are alive.",
      "place": "San Salvador, El Salvador (post on X)",
      "lat": null,
      "lon": null,
      "location_precision": "offmap",
      "sources": [
        {
          "title": "Post by @nayibbukele",
          "publisher": "X (@nayibbukele)",
          "url": "https://x.com/nayibbukele/status/2127053446708691197",
          "date": "2026-11-29",
          "type": "x"
        },
        {
          "title": "Bukele threatens Haitian gang members if they do not surrender",
          "publisher": "Al Jazeera",
          "url": "https://aljazeera.com/news/2026/11/29/bukele-threatens-haitian-gang-members-if-they-do-not-surrender",
          "date": "2026-11-29",
          "type": "article"
        },
        {
          "title": "Bukele califica de cobardes a las pandillas de Haití y les ofrece soltar las armas y huir",
          "publisher": "EFE (via Listín Diario)",
          "url": "https://listindiario.com/las-mundiales/haiti/20261129/bukele-califica-cobardes-pandillas-haiti-les-ofrece-soltar-armas-huir_931935.html",
          "date": "2026-11-29",
          "type": "article"
        },
        {
          "title": "Bukele Urges Haiti Gangs to Disarm, Hand Over Missing Salvadoran Personnel",
          "publisher": "Latin Times",
          "url": "https://www.latintimes.com/bukele-haiti-gangs-disarm-missing-salvadoran-personnel-602021",
          "date": "2026-11-30",
          "type": "article"
        },
        {
          "title": "Le président salvadorien Bukele met de nouveau en garde les gangs haïtiens",
          "publisher": "Le Nouvelliste",
          "url": "https://lenouvelliste.com/article/274384/le-president-salvadorien-bukele-met-de-nouveau-en-garde-les-gangs-haitiens",
          "date": "2026-11-29",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "This is a conditional offer to leave, the condition he first gave on 29 Oct; it is not a withdrawal or a date (see ops/review-queue.md). The post was read through the api.fxtwitter.com mirror (14:53 UTC). The video was not viewed; press reports say it shows soldiers and armoured vehicles patrolling Port-au-Prince. No gang reply was found."
    },
    {
      "date_precision": "day",
      "casualties": {
        "killed": null,
        "injured": null,
        "note": "PNH: 'several' killed and others seriously wounded, no number; no police casualties. Juno7: at least 31, unsourced and by its own account unconfirmed. RNDDH director Pierre Espérance: about thirty, 15 on the spot and the rest in hospital. No well-sourced number, so none is entered."
      },
      "movement": null,
      "id": "2026-11-30-grand-ravine-maranatha-raid",
      "date": "2026-11-30",
      "category": "military",
      "actor": "PNH, Task Force",
      "title": "Police storm Ti Lapli's base at the Maranatha school, Grand-Ravine",
      "summary": "From about 3 a.m. on Monday 30 November, after moving in late on Sunday, PNH units and the Task Force raided the Maranatha school on Avenue Bolosse in Grand-Ravine, which Le Nouvelliste describes as the headquarters of gang leader Renel 'Ti Lapli' Destina and a place where kidnap victims were held. The PNH said it met heavy resistance, breached a fortified room, killed several gang members and seriously wounded others, with no police casualties, and seized 25 firearms, 22 of them long guns, and nearly 4,500 rounds (The Haitian Times). Prime Minister Fils-Aimé wrote on X that forces had taken control of the 'Blòk Maranata'. Sources disagree on whether Salvadoran soldiers took part.",
      "place": "Maranatha school, Avenue Bolosse, Grand-Ravine (Martissant)",
      "lat": 18.529,
      "lon": -72.36,
      "location_precision": "neighbourhood",
      "sources": [
        {
          "title": "Haiti Police Seize Cache of Weapons, Kill Bandits in Raid on Gang Stronghold",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/11/30/haiti-police-seize-25-firearms-martissant-grand-ravine-raid/",
          "date": "2026-11-30",
          "type": "article"
        },
        {
          "title": "Grand-Ravine : la police frappe le fief de Ti Lapli",
          "publisher": "Le Nouvelliste",
          "url": "https://lenouvelliste.com/article/274423/grand-ravine-police-strikes-at-ti-laplis-stronghold",
          "date": "2026-11-30",
          "type": "article"
        },
        {
          "title": "Plusieurs membres du gang de Ti Lapli tués et 22 armes saisies lors d'une opération à Gran Ravin",
          "publisher": "AlterPresse",
          "url": "https://www.alterpresse.org/Haiti-Plusieurs-membres-du-gang-de-Ti-Lapli-tues-et-22-armes-saisies-lors-d-une-operation-a-Gran-Ravin",
          "date": "2026-11-30",
          "type": "article"
        },
        {
          "title": "Maranatha : armes saisies par la PNH à Grand-Ravine",
          "publisher": "Juno7",
          "url": "https://www.juno7.ht/maranatha-49-armes-saisies-pnh-grand-ravine/",
          "date": "2026-11-30",
          "type": "article"
        },
        {
          "title": "Haiti's security forces raid notorious gang stronghold",
          "publisher": "BBC (via The Star, Kenya)",
          "url": "https://www.the-star.co.ke/news/world/2026-12-01-haitis-security-forces-raid-notorious-gang-stronghold",
          "date": "2026-12-01",
          "type": "article"
        },
        {
          "title": "Post by @citoyendidier",
          "publisher": "X (@citoyendidier)",
          "url": "https://x.com/citoyendidier/status/2127376865450926588",
          "date": "2026-11-30",
          "type": "x"
        }
      ],
      "confidence": "high",
      "notes": "High for the raid and the seizure; low for any toll. Salvadoran part: the PNH's notes and Juno7 name only the police and the Task Force; the BBC says it is unclear; the Prime Minister's post lists 'militè Salvadoryen yo' among the forces hunting gangs across the country, not in this raid; a HaitiLibre headline (page not opened) names them. El Salvador is therefore left out of 'actor' and no operations zone is drawn. Weapons: 22 long guns (PNH via AlterPresse) or 25 firearms including 22 long guns (The Haitian Times). Territory: the Prime Minister says control was taken, but no source reports a post or forces staying, so Martissant stays contested (see ops/review-queue.md). The pin reuses the Martissant coordinates; Grand-Ravine is not separately geocoded. Le Nouvelliste was paywalled after its opening."
    },
    {
      "date_precision": "day",
      "casualties": null,
      "movement": null,
      "id": "2026-11-30-96-soldiers-relieved",
      "date": "2026-11-30",
      "category": "military",
      "actor": "El Salvador",
      "operation": false,
      "title": "Bukele: 96 soldiers chose to go home and 96 volunteers replaced them",
      "summary": "Bukele said on X on 30 November that every Salvadoran soldier in Haiti had been told again that the mission is voluntary and that returning would bring no sanction. Of the 2,500 deployed, he said, 96 chose to return and are already in El Salvador; 5,119 soldiers volunteered for their places, and the 96 chosen 'ya están en Haití junto a sus compañeros'. AP reports that presidency footage shows the replacements arriving at night. By his account the strength of the force is unchanged.",
      "place": "El Salvador and Haiti (announcement on X)",
      "lat": null,
      "lon": null,
      "location_precision": "offmap",
      "sources": [
        {
          "title": "Post by @nayibbukele",
          "publisher": "X (@nayibbukele)",
          "url": "https://x.com/nayibbukele/status/2127509378894844008",
          "date": "2026-11-30",
          "type": "x"
        },
        {
          "title": "Gobierno salvadoreño releva a 96 militares de la misión en Haití",
          "publisher": "Diario El Mundo",
          "url": "https://diario.elmundo.sv/nacionales/gobierno-salvadoreno-releva-a-96-militares-de-la-mision-en-haiti",
          "date": "2026-11-30",
          "type": "article"
        },
        {
          "title": "Bukele: militares que regresaron de Haití no serán sancionados",
          "publisher": "elsalvador.com",
          "url": "https://www.elsalvador.com/noticias/nacional/haiti-militares-bukele-sancion/1306527/2026/",
          "date": "2026-11-30",
          "type": "article"
        },
        {
          "title": "Nearly 100 Salvadoran troops have chosen to return home from Haiti",
          "publisher": "Associated Press (via Africanews)",
          "url": "https://www.africanews.com/2026/12/01/nearly-100-salvadoran-troops-have-chosen-to-return-home-from-haiti/",
          "date": "2026-12-01",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "High that it was announced; every figure is Bukele's own and none is independently counted. It follows his 22 Nov promise (event 2026-11-22-bukele-fallen-soldiers-may-leave). A one-for-one relief, not a drawdown (see ops/review-queue.md). The dates of the flights are not given. Troop total: 2,500 per Bukele, AP and AFP; 'more than 2,000' per EFE."
    },
    {
      "date_precision": "day",
      "casualties": null,
      "movement": null,
      "id": "2026-12-01-iom-1-5-million-displaced",
      "date": "2026-12-01",
      "category": "humanitarian",
      "actor": "UN (IOM)",
      "title": "IOM: about 1.5 million people displaced inside Haiti, the most it has recorded",
      "summary": "IOM's Grégoire Goodstein told reporters in Geneva on 1 December that about 1.5 million people are displaced inside Haiti, the highest figure the agency has recorded there, and that more than 283,000 Haitians were forcibly returned to the country in 2026 (UN News). Separately, AlterPresse reported IOM figures that violence between 16 and 25 November in Martissant, Cité de l'Éternel and Village de Dieu, where security forces have been operating, displaced more than 2,000 people, about three quarters of them to host families.",
      "place": "Geneva (IOM briefing on Haiti)",
      "lat": null,
      "lon": null,
      "location_precision": "offmap",
      "sources": [
        {
          "title": "Haiti: displacement reaches record 1.5 million, IOM says",
          "publisher": "UN News",
          "url": "https://news.un.org/en/story/2026/12/1168907",
          "date": "2026-12-01",
          "type": "report"
        },
        {
          "title": "Plus de 283 mille Haïtiens expulsés depuis janvier 2026, selon l'OIM",
          "publisher": "AlterPresse",
          "url": "https://www.alterpresse.org/Haiti-Plus-de-283-mille-Haitiens-expulses-depuis-janvier-2026-selon-l-Oim",
          "date": "2026-12-01",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "The 2,000 displaced from Martissant and Village de Dieu is IOM's figure as carried by AlterPresse on 30 Nov; IOM's own report could not be opened and that AlterPresse article's address was not kept, so the figure rests on the researcher's reading. No IOM figure yet for the Carrefour fighting of 2 to 4 Dec. The UN News headline here is a description, not the page's exact title."
    },
    {
      "date_precision": "day",
      "casualties": null,
      "movement": null,
      "id": "2026-12-01-electoral-calendar-revised",
      "date": "2026-12-01",
      "category": "politics",
      "actor": "Government of Haiti (CEP)",
      "title": "Electoral council extends candidate filing; first round stays 18 July 2027",
      "summary": "On the evening of 1 December Haiti's Provisional Electoral Council revised its calendar: candidates for president and parliament have until 10 December to file their papers, and the first round remains set for 18 July 2027, according to Le Nouvelliste. It said 27 of 33 presidential candidates had filed.",
      "place": "Port-au-Prince",
      "lat": null,
      "lon": null,
      "location_precision": "offmap",
      "sources": [
        {
          "title": "Le CEP modifie le calendrier électoral",
          "publisher": "Le Nouvelliste",
          "url": "https://lenouvelliste.com/article/274480/le-cep-modifie-le-calendrier-electoral",
          "date": "2026-12-01",
          "type": "article"
        },
        {
          "title": "Haiti extends candidate registration deadline",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/12/02/haiti-extends-candidate-registration-deadline-elections/",
          "date": "2026-12-02",
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "The Haitian Times piece was seen as a feed summary only; its title here is a description. Recorded because Haitian officials have tied how long the Salvadorans stay to the electoral period (Justice Minister Pélissier, 16 Nov)."
    },
    {
      "date_precision": "day",
      "casualties": {
        "killed": null,
        "injured": null,
        "note": "No figures from either government. Reuters: Bukele 'did not say how many people, if any, were killed'. Rezo Nòdwès reports arrests in hospitals of people suspected of gang ties, number unclear."
      },
      "movement": {
        "from_place": "Port of Port-au-Prince (Autorité portuaire nationale)",
        "from": [
          18.554,
          -72.349
        ],
        "to_place": "Base Amiral Killick, Bizoton",
        "to": [
          18.533,
          -72.386
        ]
      },
      "id": "2026-12-02-carrefour-sea-landing-killick-base",
      "date": "2026-12-02",
      "category": "military",
      "actor": "El Salvador, PNH, Haitian Coast Guard, Task Force",
      "title": "Salvadoran troops land by sea at Carrefour: Coast Guard base and a power plant",
      "summary": "On Wednesday 2 December the PNH said it had carried Salvadoran soldiers by sea from the port of Port-au-Prince to the Amiral Killick coast guard base at Bizoton, in gang-held Carrefour, where its coast guard was coordinating their installation. On 3 December Bukele wrote on X that the PNH, the Task Force, the Coast Guard and Salvadoran forces had made 'yon asò pa lanmè' (an assault by sea) to take and secure the power plant and the Coast Guard headquarters in Carrefour, that 'the enemy opened fire on us, but we neutralized all threats', and 'Nou fèk kòmanse…' (we're just getting started). Reuters, which verified only the location of his video, says the base can be reached only by sea and was 'the last remaining enclave of state authority in Carrefour': it was reinforced, not recaptured. No source independently confirms that forces hold the power plant. That morning gangs burned the Oméga police station and the Saint-Charles sub-station; the PNH said no officer had been posted at the station for more than three years. Neither government gave casualty figures.",
      "place": "Base Amiral Killick (Coast Guard headquarters), Bizoton, Carrefour",
      "lat": 18.533,
      "lon": -72.386,
      "location_precision": "landmark",
      "sources": [
        {
          "title": "Sécurité : la PNH assure le transport des troupes salvadoriennes vers la base Amiral Killick à Carrefour",
          "publisher": "Le Nouvelliste",
          "url": "https://lenouvelliste.com/article/274490/securite-la-pnh-assure-le-transport-des-troupes-salvadoriennes-vers-la-base-amiral-killick-a-carrefour",
          "date": "2026-12-02",
          "type": "article"
        },
        {
          "title": "Carrefour : des soldats salvadoriens installés à la base Amiral Killick",
          "publisher": "Juno7",
          "url": "https://www.juno7.ht/carrefour-soldats-salvadoriens-base-amiral-killick/",
          "date": "2026-12-02",
          "type": "article"
        },
        {
          "title": "Haiti and El Salvador forces secure base near Port-au-Prince in win against gangs",
          "publisher": "Reuters (via Yahoo News)",
          "url": "https://www.yahoo.com/news/articles/salvadoran-troops-haiti-secure-strategic-201725114.html",
          "date": "2026-12-03",
          "type": "article"
        },
        {
          "title": "Forces snatch critical territory back from Haitian gangs as many celebrate",
          "publisher": "Associated Press (via WSLS)",
          "url": "https://www.wsls.com/news/world/2026/12/03/forces-snatch-critical-territory-back-from-haitian-gangs-as-many-celebrate/",
          "date": "2026-12-03",
          "type": "article"
        },
        {
          "title": "Haiti deploys Salvadoran soldiers in push to retake gang-controlled territory",
          "publisher": "France 24 (with AFP)",
          "url": "https://www.france24.com/en/americas/20261203-haiti-deploys-salvadoran-soldiers-in-push-to-retake-gang-controlled-territory",
          "date": "2026-12-03",
          "type": "article"
        },
        {
          "title": "La Police nationale d'Haïti déplore l'incendie criminel du commissariat de police de Carrefour",
          "publisher": "AlterPresse",
          "url": "https://www.alterpresse.org/La-Police-nationale-d-Haiti-deplore-l-incendie-criminel-du-commissariat-de-police-de-Carrefour",
          "date": "2026-12-02",
          "type": "article"
        },
        {
          "title": "Nayib Bukele annonce la prise de contrôle de la centrale électrique et de la garde côtière à Carrefour",
          "publisher": "Le Nouvelliste",
          "url": "https://lenouvelliste.com/article/274530/nayib-bukele-annonce-la-prise-de-controle-de-la-centrale-electrique-et-de-la-garde-cotiere-a-carrefour",
          "date": "2026-12-03",
          "type": "article"
        },
        {
          "title": "Salvadoran troops in Haiti seize critical infrastructure from gangs",
          "publisher": "Al Jazeera",
          "url": "https://www.aljazeera.com/news/2026/12/4/salvadoran-troops-in-haiti-seize-critical-infrastructure-from-gangs",
          "date": "2026-12-04",
          "type": "article"
        },
        {
          "title": "Post by @nayibbukele",
          "publisher": "X (@nayibbukele)",
          "url": "https://x.com/nayibbukele/status/2128474655497371762",
          "date": "2026-12-03",
          "type": "x"
        },
        {
          "title": "Post by @nayibbukele",
          "publisher": "X (@nayibbukele)",
          "url": "https://x.com/nayibbukele/status/2128606310879162774",
          "date": "2026-12-03",
          "type": "x"
        },
        {
          "title": "Post by @citoyendidier",
          "publisher": "X (@citoyendidier)",
          "url": "https://x.com/citoyendidier/status/2128194852626092535",
          "date": "2026-12-02",
          "type": "x"
        }
      ],
      "confidence": "high",
      "notes": "High that Salvadoran troops were moved by sea to the base on 2 Dec (PNH communiqué plus Reuters, AP and AFP); the power plant and 'all threats neutralized' are Bukele's claims. Date: his 3 Dec post opens 'Yè a' (yesterday) and the PNH communiqué is dated Wednesday; outlets that say 3 Dec mistranslate it as 'today'. Which plant: no wire names it. Our reading, not in any source: it is probably the EDH site at Thorland, which Haitian outlets reported seized by armed men in late May 2026. Vectus Global: AP lists it as a participant; Bukele's post says only 'Task Force la'. Al Jazeera's 'retook' the base contradicts Reuters and the PNH and is not followed. Territory: Carrefour moves from gang-held to contested; no liberated outline, because the base was never lost and nobody independent reports the plant held (see ops/review-queue.md). Coordinates of the base and the port are approximate, not geocoded; the line shows the sea crossing only roughly. Gang-held Carrefour: 'more than two years' (Reuters, AP), 'three years' (AFP)."
    },
    {
      "date_precision": "day",
      "casualties": {
        "killed": null,
        "injured": null,
        "note": "No toll available, per AlterPresse's source."
      },
      "movement": null,
      "id": "2026-12-02-thor-boats-helicopter-strike-report",
      "date": "2026-12-02",
      "category": "military",
      "actor": "El Salvador (reported)",
      "operation": false,
      "title": "Unconfirmed: Salvadoran helicopters said to destroy two boats off Thor",
      "summary": "AlterPresse reports, from one unnamed 'source bien informée', that on the evening of 2 December two boats carrying armed men towards Thor, on the Carrefour shore, 'auraient' been struck and destroyed by Salvadoran helicopters. There is no official confirmation, nothing on who was aboard, and no toll: 'Aucun bilan de ces frappes n'était encore disponible'.",
      "place": "Off Thor, Carrefour",
      "lat": 18.534,
      "lon": -72.409,
      "location_precision": "commune",
      "sources": [
        {
          "title": "Des hélicoptères salvadoriens frappent deux embarcations transportant des hommes armés près de Thor",
          "publisher": "AlterPresse",
          "url": "https://www.alterpresse.org/Haiti-Securite-Des-helicopteres-salvadoriens-frappent-deux-embarcations-transportant-des-hommes-armes-pres-de-Thor",
          "date": "2026-12-02",
          "type": "article"
        }
      ],
      "confidence": "low",
      "notes": "One anonymous source, in the conditional. Recorded so it is not lost, and so that any later account of who was in the boats has somewhere to go. 'operation' is set to false so the map does not draw an operations zone on an unconfirmed report. The pin reuses the Carrefour coordinates."
    },
    {
      "date_precision": "day",
      "casualties": {
        "killed": null,
        "injured": null,
        "note": "None; she said they were not beaten."
      },
      "movement": null,
      "id": "2026-12-02-rai-crew-held-carrefour",
      "date": "2026-12-02",
      "category": "gang",
      "actor": "Armed group in Carrefour (not named)",
      "title": "Italian RAI crew held overnight by gunmen in Carrefour, released at dawn",
      "summary": "RAI Tg1 correspondent Stefania Battistini, cameraman Badreddine Naceur and two Haitian journalists went to Carrefour on Wednesday 2 December to cover the offensive. By her account on Tg1, relayed by Il Post, armed men stopped them near barricades, took their phones and passports and held them under guard overnight, fearing they were special forces or police, then released them unharmed at dawn on 3 December: «hanno creduto che fossimo davvero soltanto giornalisti».",
      "place": "Carrefour",
      "lat": 18.534,
      "lon": -72.409,
      "location_precision": "commune",
      "sources": [
        {
          "title": "Stefania Battistini è stata trattenuta per una notte da una gang ad Haiti",
          "publisher": "Il Post",
          "url": "https://www.ilpost.it/2026/12/03/stefania-battistini-gang-haiti/",
          "date": "2026-12-03",
          "type": "article"
        },
        {
          "title": "Battistini trattenuta ad Haiti",
          "publisher": "Sbircia la Notizia",
          "url": "https://www.sbircialanotizia.it/articoli/2026/12/04/battistini-haiti-wwxkm/",
          "date": "2026-12-04",
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "A first-person account on national television, relayed by Italian outlets; no Haitian or wire report of it was found. Which gang is not stated; the area is Ti Bwa territory (Krisla) in the existing data. Article titles here are descriptions. Exact spot not given; the pin reuses the Carrefour coordinates."
    },
    {
      "date_precision": "day",
      "casualties": null,
      "movement": null,
      "id": "2026-12-02-fadh-national-penitentiary",
      "date": "2026-12-02",
      "category": "military",
      "actor": "FAd'H",
      "title": "Haitian army says it has taken back the National Penitentiary",
      "summary": "The Haitian army said on social media on 3 December that it carried out an operation on Wednesday 2 December to recover the National Penitentiary in central Port-au-Prince, that its forces are on the ground 'pour poursuivre le travail de consolidation', and that a forward post will be set up inside (EFE, Rezo Nòdwès). Vant Bèf Info reports that soldiers 'maintiennent leur présence sur le site'. The prison has been out of state hands since the mass escape of 2 March 2024. No source says Salvadoran forces took part.",
      "place": "National Penitentiary, central Port-au-Prince",
      "lat": 18.5445,
      "lon": -72.3405,
      "location_precision": "landmark",
      "sources": [
        {
          "title": "Las Fuerzas Armadas de Haití recuperan el control de la principal cárcel de Puerto Príncipe",
          "publisher": "EFE (via Infobae)",
          "url": "https://www.infobae.com/america/agencias/2026/12/03/las-fuerzas-armadas-de-haiti-recuperan-el-control-de-principal-carcel-de-puerto-principe/",
          "date": "2026-12-03",
          "type": "article"
        },
        {
          "title": "Haïti : les autorités investissent le Pénitencier national à l'abandon",
          "publisher": "Le Nouvelliste",
          "url": "https://lenouvelliste.com/article/274545/haiti-les-autorites-investissent-le-penitencier-national-a-labandon",
          "date": "2026-12-03",
          "type": "article"
        },
        {
          "title": "Les Forces armées d'Haïti prennent le contrôle du Pénitencier national",
          "publisher": "AlterPresse",
          "url": "https://www.alterpresse.org/Les-Forces-armees-d-Haiti-prennent-le-controle-du-Penitencier-national",
          "date": "2026-12-03",
          "type": "article"
        },
        {
          "title": "Les Forces armées d'Haïti reprennent le contrôle du Pénitencier national, 21 mois après sa chute",
          "publisher": "Vant Bèf Info",
          "url": "https://vantbefinfo.com/les-forces-armees-dhaiti-reprennent-le-controle-du-penitencier-national-21-mois-apres-sa-chute/",
          "date": "2026-12-03",
          "type": "article"
        },
        {
          "title": "Haiti and El Salvador forces secure base near Port-au-Prince in win against gangs",
          "publisher": "Reuters (via Yahoo News)",
          "url": "https://www.yahoo.com/news/articles/salvadoran-troops-haiti-secure-strategic-201725114.html",
          "date": "2026-12-03",
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "The army's own statement, relayed by several outlets; its post was not seen and the outlets largely repeat it. Territory: entered as contested, not retaken, until a report independent of the army describes the site held (see ops/review-queue.md). Coordinates approximate, not geocoded."
    },
    {
      "date_precision": "day",
      "casualties": {
        "killed": 1,
        "injured": 1,
        "note": "1 gang member killed and 1 GSF soldier injured, per the GSF; about 40 people detained. Not independently verified."
      },
      "movement": null,
      "id": "2026-12-02-gsf-sarthe-operation",
      "date": "2026-12-02",
      "category": "military",
      "actor": "GSF",
      "title": "GSF operation at Sarthe, north of the airport: about 40 people detained",
      "summary": "The Gang Suppression Force said it carried out a targeted operation early on 2 December in Sarthe, north of Toussaint Louverture International Airport: one gang member was killed, two firearms were seized and 40 people suspected of gang involvement were apprehended, with a minor handed to Haitian authorities; one GSF soldier was injured (GSF statement as carried by Le Nouvelliste and AP). No source mentions Salvadoran soldiers.",
      "place": "Sarthe, north of Toussaint Louverture International Airport",
      "lat": 18.6,
      "lon": -72.305,
      "location_precision": "neighbourhood",
      "sources": [
        {
          "title": "Post by @GSForceHaiti",
          "publisher": "X (@GSForceHaiti)",
          "url": "https://x.com/GSForceHaiti/status/2128276090095333430",
          "date": "2026-12-02",
          "type": "x"
        },
        {
          "title": "Opération de la FRG à Sarthe : un mort, deux fusils saisis et environ 40 individus interpellés",
          "publisher": "Le Nouvelliste",
          "url": "https://lenouvelliste.com/article/274519/operation-de-la-frg-a-sarthe-un-mort-deux-fusils-saisis-et-environ-40-individus-interpelles",
          "date": "2026-12-02",
          "type": "article"
        },
        {
          "title": "Forces snatch critical territory back from Haitian gangs as many celebrate",
          "publisher": "Associated Press (via WSLS)",
          "url": "https://www.wsls.com/news/world/2026/12/03/forces-snatch-critical-territory-back-from-haitian-gangs-as-many-celebrate/",
          "date": "2026-12-03",
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "Every figure traces to the GSF. Its post was seen only as a truncated search result, not opened. Who the 40 are and what became of them is not reported. Coordinates approximate, not geocoded. On 1 Dec the GSF commander inspected a base under construction at Sarthe (Le Nouvelliste); no holding claim."
    },
    {
      "date_precision": "day",
      "casualties": null,
      "movement": null,
      "id": "2026-12-02-general-hospital-partly-reopens",
      "date": "2026-12-02",
      "category": "humanitarian",
      "actor": "Government of Haiti",
      "title": "The General Hospital partly reopens after more than two years",
      "summary": "Haiti's State University Hospital (the General Hospital), closed since gang attacks in early 2024, began a partial reopening on 2 December with Prime Minister Fils-Aimé present under heavy police guard (AFP). Consultations resumed at the neighbouring Military Hospital site rather than the wrecked main building, and the PNH set up a first security perimeter (The Haitian Times, AlterPresse). Journalists had toured the looted, fire-damaged hospital on 23 November (Miami Herald, as relayed by elsalvador.com). A doctor told The Haitian Times: 'Gangs have a history of returning.'",
      "place": "Hôpital de l'Université d'État d'Haïti (General Hospital), central Port-au-Prince",
      "lat": 18.5405,
      "lon": -72.3395,
      "location_precision": "landmark",
      "sources": [
        {
          "title": "Haiti's largest hospital reopens after nearly three years of gang-imposed shutdown",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/12/02/haitis-largest-hospital-reopens-after-nearly-three-years-of-gang-imposed-shutdown/",
          "date": "2026-12-02",
          "type": "article"
        },
        {
          "title": "La PNH déploie un premier dispositif de sécurité pour la réouverture de l'Hôpital général",
          "publisher": "AlterPresse",
          "url": "https://www.alterpresse.org/Haiti-La-Pnh-deploie-un-premier-dispositif-de-securite-pour-la-reouverture-de-l-Hopital-general",
          "date": "2026-12-02",
          "type": "article"
        },
        {
          "title": "Réouverture partielle de l'HUEH après plus de deux ans de fermeture",
          "publisher": "Le Nouvelliste",
          "url": "https://lenouvelliste.com/article/274513/reouverture-partielle-de-lhueh-apres-plus-de-deux-ans-de-fermeture",
          "date": "2026-12-02",
          "type": "article"
        },
        {
          "title": "Haiti deploys Salvadoran soldiers in push to retake gang-controlled territory",
          "publisher": "France 24 (with AFP)",
          "url": "https://www.france24.com/en/americas/20261203-haiti-deploys-salvadoran-soldiers-in-push-to-retake-gang-controlled-territory",
          "date": "2026-12-03",
          "type": "article"
        },
        {
          "title": "Anuncian reapertura del Hospital General de Haití",
          "publisher": "EFE (via elsalvador.com)",
          "url": "https://elsalvador.com/noticias/internacional/reapertura-hospital-general-de-haiti/1306084/2026",
          "date": "2026-11-26",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Conflict: France 24 Observers (30 Nov) says Salvadoran and Haitian forces 'regained control of the General Hospital' on 25 Nov; no second source reports that, journalists were already inside on 23 Nov, and no source names a force based there, so it is not shown as retaken (see ops/review-queue.md). At the reopening the Prime Minister said 'We're beginning to retake control of the city centre' (AFP's English; original not seen). Territory: downtown stays contested. Coordinates approximate, not geocoded."
    },
    {
      "date_precision": "day",
      "casualties": {
        "killed": null,
        "injured": null,
        "note": "No official toll. 'Several' people hit by stray bullets on 3 Dec per Vant Bèf Info and Le Quotidien 509: no number, no source named, and who fired is not stated."
      },
      "movement": null,
      "id": "2026-12-03-carrefour-road-reopened-fontamara-operation",
      "date": "2026-12-03",
      "category": "military",
      "actor": "PNH, Task Force",
      "title": "Police say the Lamantin road is reopened; heavy operation in Fontamara and Bizoton",
      "summary": "The PNH said that on Thursday 3 December its units and the Task Force restored the road link between Lamantin and Port-au-Prince and 'ont éliminé les barricades et les postes de péage', while warning that forces 'continuent de faire face à des groupes armés' there (AlterPresse). From about 2 p.m. Vant Bèf Info reported more than a dozen armoured vehicles, helicopters, heavy fire and blasts 'linked to explosive drones' in Fontamara and Bizoton, with clashes again on 4 December. Le Nouvelliste reported the same day that no public transport was running, schools were shut and gang tolls remained. Vant Bèf Info and Le Quotidien 509 say several people were hit by stray bullets on Thursday afternoon; neither says how many or who fired. Residents told AlterPresse armed groups were stopping them from leaving. No source names Salvadoran soldiers in this action.",
      "place": "Carrefour (Lamantin, Fontamara, Bizoton)",
      "lat": 18.534,
      "lon": -72.409,
      "location_precision": "commune",
      "sources": [
        {
          "title": "La PNH annonce le rétablissement de la liaison routière entre Lamantin et Port-au-Prince",
          "publisher": "AlterPresse",
          "url": "https://www.alterpresse.org/Securite-La-PNH-annonce-le-retablissement-de-la-liaison-routiere-entre-Lamantin-et-Port-au-Prince",
          "date": "2026-12-03",
          "type": "article"
        },
        {
          "title": "Fortes tensions à Fontamara et Bizoton : une importante opération policière en cours",
          "publisher": "Vant Bèf Info",
          "url": "https://vantbefinfo.com/haiti-fortes-tensions-a-fontamara-et-bizoton-une-importante-operation-policiere-en-cours/",
          "date": "2026-12-03",
          "type": "article"
        },
        {
          "title": "Carrefour : circulation fortement perturbée après une situation de tension",
          "publisher": "Le Nouvelliste",
          "url": "https://lenouvelliste.com/article/274535/carrefour-circulation-fortement-perturbee-apres-une-situation-de-tension",
          "date": "2026-12-03",
          "type": "article"
        },
        {
          "title": "Des familles contraintes de vivre enfermées à Carrefour sous la menace des gangs",
          "publisher": "AlterPresse",
          "url": "https://www.alterpresse.org/Haiti-Des-familles-contraintes-de-vivre-enfermees-a-Carrefour-sous-la-menace-des-gangs",
          "date": "2026-12-04",
          "type": "article"
        },
        {
          "title": "Kafou anba gwo tansyon akòz operasyon lapolis",
          "publisher": "Le Quotidien 509",
          "url": "https://lequotidien509.com/kafou-anba-gwo-tansyon-akoz-operasyon-lapolis-pri-pwodwi-yo-monte-preske-1-5-milyon-moun-oblije-kite-kay-yo/",
          "date": "2026-12-04",
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "The road claim is the PNH's and Le Nouvelliste's same-day report contradicts it; not a holding claim. The stray-bullet injuries are unattributed and are recorded as reported, without a count. Carrefour stays contested. The pin reuses the Carrefour coordinates. AlterPresse also says MSF suspended its Carrefour emergency centre over the weekend of 28 to 29 Nov; no MSF statement was found."
    },
    {
      "date_precision": "approx",
      "casualties": {
        "killed": null,
        "injured": null,
        "note": "More than 120 presumed gang members killed, 20 Oct to 30 Nov, per Espérance (AlterPresse's headline says 'plus de 100'). A running tally, not entered as a count for this date."
      },
      "movement": null,
      "id": "2026-12-03-rnddh-tally-and-call-to-hold-ground",
      "date": "2026-12-03",
      "category": "humanitarian",
      "actor": "RNDDH",
      "title": "RNDDH: more than 120 gang members killed since 20 October; hold the ground retaken",
      "summary": "Pierre Espérance, director of the rights group RNDDH, said on AlterRadio that more than 120 presumed gang members were killed in operations in the Port-au-Prince area between 20 October and 30 November, crediting the PNH, the army, the Task Force, the Salvadoran soldiers and the GSF (AlterPresse). He said: 'Durant ces offensives contre les gangs, aucune perte de civils innocents n'a été déplorée', which is his claim and has not been verified, and called for better planning and for forces to stay in the areas recovered so that gangs cannot return and take reprisals. A police union coordinator warned the situation could worsen after the Salvadorans leave.",
      "place": "Port-au-Prince (radio interview)",
      "lat": null,
      "lon": null,
      "location_precision": "offmap",
      "sources": [
        {
          "title": "Plus de 100 présumés bandits tués à Port-au-Prince depuis le 20 octobre, selon le RNDDH",
          "publisher": "AlterPresse",
          "url": "https://www.alterpresse.org/Haiti-Securite-Plus-de-100-presumes-bandits-tues-a-Port-au-Prince-depuis-le-20-octobre-selon-le-Rnddh",
          "date": "2026-12-04",
          "type": "article"
        },
        {
          "title": "Le RNDDH salue les avancées des opérations antigangs et réclame la consolidation des territoires reconquis",
          "publisher": "RHINEWS",
          "url": "https://www.rhinews.com/politique/haiti-le-rnddh-salue-les-avancees-des-operations-antigangs-et-reclame-la-consolidation-des-territoires-reconquis/",
          "date": "2026-12-03",
          "type": "article"
        },
        {
          "title": "Pierre Espérance applaudit les opérations anti-gangs, appelle à la consolidation des territoires récupérés",
          "publisher": "Rezo Nòdwès",
          "url": "https://rezonodwes.com/2026/12/pierre-esperance-applaudit-les-operations-anti-gangs-appelle-a-la-consolidation-des-territoires-recuperes/",
          "date": "2026-12-04",
          "type": "article"
        },
        {
          "title": "Haiti: 'Bukele has given security forces the impetus to launch operations'",
          "publisher": "France 24 Observers",
          "url": "https://www.france24.com/en/americas/20261130-haiti-bukele-has-given-security-forces-the-impetus-to-launch-operations",
          "date": "2026-11-30",
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "Said on 3 or 4 Dec; no written RNDDH report was found. His words may have been spoken in Creole and printed in French, so no message card. In France 24 (30 Nov) RNDDH's Rosy Auguste Ducena said 'Bukele has given the security forces on the ground the impetus to launch operations'. In the same France 24 piece a man described as spokesperson for 400 Mawozo's leader called the campaign 'merely a cosmetic operation' and urged the Salvadorans 'to go home'; that is a gang's claim, seen in English only. No source in this period alleges a specific abuse by Salvadoran, Haitian or GSF forces or by Vectus Global."
    },
    {
      "date_precision": "day",
      "casualties": null,
      "movement": null,
      "id": "2026-12-04-gsf-route-5-reopened",
      "date": "2026-12-04",
      "category": "military",
      "actor": "GSF",
      "title": "GSF says about 22 km of National Route 5 reopened north of Gros-Morne",
      "summary": "The GSF said on 4 December that it had reopened about 22 km of National Route 5 between Carnifice and Bassin-Bleu and removed six gang toll points, according to Le Nouvelliste. Residents quoted by AlterPresse spoke of both hope and mistrust: one said 'Des espaces ont été récupérés aux gangs', with fear of reprisals.",
      "place": "National Route 5, Carnifice to Bassin-Bleu (Artibonite / Nord-Ouest)",
      "lat": 19.671,
      "lon": -72.678,
      "location_precision": "commune",
      "sources": [
        {
          "title": "Artibonite : la FRG annonce la réouverture de près de 22 km de la route nationale numéro 5",
          "publisher": "Le Nouvelliste",
          "url": "https://lenouvelliste.com/article/274577/artibonite-la-frg-annonce-la-reouverture-de-pres-de-22-km-de-la-route-nationale-numero-5",
          "date": "2026-12-04",
          "type": "article"
        },
        {
          "title": "Opérations de la FRG à Gros-Morne : entre méfiance et espoir",
          "publisher": "AlterPresse",
          "url": "https://www.alterpresse.org/Haiti-Operations-de-la-Frg-a-Gros-Morne-entre-mefiance-et-espoir",
          "date": "2026-12-04",
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "A GSF claim, dated to its announcement; when the road was cleared is not stated. The same statement reports five suspected gang members killed at Carnifice, undated and possibly the 15 Nov operation already in the data, so no toll is entered. The pin reuses the Carnifice coordinates. Not a holding claim."
    },
    {
      "id": "2026-12-05-carrefour-gangs-bar-residents",
      "date": "2026-12-05",
      "date_precision": "approx",
      "category": "gang",
      "actor": "Krisla's gang (Ti Bwa), Carrefour",
      "title": "Carrefour: gangs stop residents fleeing and take over their homes",
      "summary": "As security forces advanced into Carrefour, gangs led by Christ-Roi 'Krisla' Chéry stopped residents from leaving, used their houses as bases and broke through walls between homes to move unseen, according to residents quoted by The Haitian Times. On 5 December gang members beat a woman in front of her children after stopping her as she tried to leave; on 7 December neighbours trying to flee towards Martissant were driven back with stones. AP residents said gangs beat people trying to leave and charged them more than US$200 to pass. The Haitian League for Human Rights (LHDDH) said eight armed men were killed and three gang-held properties destroyed on 3-4 December, and urged authorities and their partners to 'step up security operations, protect civilians and restore essential services in Carrefour'.",
      "place": "Carrefour",
      "lat": 18.534,
      "lon": -72.409,
      "location_precision": "commune",
      "casualties": {
        "killed": null,
        "injured": null,
        "note": "No civilian toll reported. LHDDH: 8 armed men killed on 3-4 Dec (security operations, not the reprisals)."
      },
      "movement": null,
      "sources": [
        {
          "title": "Gangs in Carrefour bar residents from fleeing, take over properties as special forces advance",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/12/07/carrefour-residents-face-gang-reprisals-as-security-forces-advance/",
          "date": "2026-12-07",
          "type": "article"
        },
        {
          "title": "Haiti intensifies attack on gangs",
          "publisher": "Associated Press (via Taipei Times)",
          "url": "https://www.taipeitimes.com/News/world/archives/2026/12/11/2003869285",
          "date": "2026-12-10",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Dated to the first specific incident (5 Dec); the reports run 5-9 Dec. The Haitian Times says the escalation 'began Dec. 2' while calling it Monday's escalation (Monday was 7 Dec). AP calls Krisla's group the Ti Bois gang. UPI, citing AyiboPost, adds forced recruitment of young men; that report could not be read. Pin is the existing Carrefour point."
    },
    {
      "id": "2026-12-07-martissant-hideout-destroyed",
      "date": "2026-12-07",
      "date_precision": "day",
      "category": "military",
      "actor": "PNH, Task Force",
      "title": "Martissant: police and Task Force destroy a gang hideout",
      "summary": "On the morning of Monday 7 December the PNH and the Task Force carried out an operation against armed gangs in Martissant which, the PNH said on social media, destroyed a residence used as a hideout by gang members. The human toll was not known, according to Le Nouvelliste.",
      "place": "Martissant, south Port-au-Prince",
      "lat": 18.529,
      "lon": -72.36,
      "location_precision": "neighbourhood",
      "casualties": {
        "killed": null,
        "injured": null,
        "note": "No toll given ('remains, for now, unknown', Le Nouvelliste)."
      },
      "movement": null,
      "sources": [
        {
          "title": "PNH and Task Force Conduct Operation Against Gangs in Martissant",
          "publisher": "Le Nouvelliste",
          "url": "https://lenouvelliste.com/en/article/274677/pnh-and-task-force-conduct-operation-against-gangs-in-martissant",
          "date": "2026-12-07",
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "Only the first two paragraphs were readable (paywall). The PNH post itself was not found. Pin reuses the existing Martissant coordinates."
    },
    {
      "id": "2026-12-09-carrefour-exodus",
      "date": "2026-12-09",
      "date_precision": "day",
      "category": "humanitarian",
      "actor": "Civilians",
      "title": "Hundreds flee Carrefour on foot; many shelter on the Champ de Mars",
      "summary": "Hundreds of people were fleeing Carrefour on Wednesday 9 December, some walking for several days to escape heavy shooting and drone attacks, and many were settling in the Champ de Mars park downtown, AP reported. Residents said gangs beat people and charged them money to leave; one said 'No hospitals or ambulances are operating' and families cannot leave their houses to bury relatives. Pierre Espérance of the RNDDH asked why, a week after the Salvadoran troops landed, forces had not retaken the area: 'The population is left on their own.' Human Rights Watch's Nathalye Cotrino said 'People should not have to risk their lives to reach safety' and warned of forced gang recruitment. Le Nouvelliste reported people arriving on foot at Laboule 12 (per elsalvador.com).",
      "place": "Carrefour to the Champ de Mars, Port-au-Prince",
      "lat": 18.534,
      "lon": -72.409,
      "location_precision": "commune",
      "casualties": {
        "killed": null,
        "injured": null,
        "note": "No figures. 'Hundreds' fleeing (AP); no count from IOM or the authorities was found."
      },
      "movement": {
        "from_place": "Carrefour",
        "from": [
          18.534,
          -72.409
        ],
        "to_place": "Champ de Mars, downtown Port-au-Prince",
        "to": [
          18.5435,
          -72.338
        ]
      },
      "sources": [
        {
          "title": "Haiti intensifies attack on gangs",
          "publisher": "Associated Press (via Taipei Times)",
          "url": "https://www.taipeitimes.com/News/world/archives/2026/12/11/2003869285",
          "date": "2026-12-10",
          "type": "article"
        },
        {
          "title": "Bukele acusa a pandillas de usar a civiles como escudos en Haití",
          "publisher": "elsalvador.com",
          "url": "https://www.elsalvador.com/noticias/internacional/bukele-pandillas-escudos-humanos-haiti/1307973/2026",
          "date": "2026-12-10",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "The AP original ('Hundreds flee critical crossroads in Haiti as forces intensify attack on gangs') could not be opened; the Taipei Times carries the AP text. The movement line shows the direction of flight, not a counted flow. Champ de Mars coordinates approximate. Territory: Carrefour stays contested; no source says forces hold it."
    },
    {
      "id": "2026-12-09-rubio-praises-salvadoran-troops",
      "date": "2026-12-09",
      "date_precision": "day",
      "category": "politics",
      "actor": "United States",
      "title": "Rubio: 'the only way to save Haiti is to go after these gangs'",
      "summary": "US Secretary of State Marco Rubio told a press conference on Wednesday 9 December that 'the only way to save Haiti is to go after these gangs', that El Salvador had become 'aggressively' involved with additional troops alongside the international mission, and that coordination had 'improved dramatically'. He said forces had recovered a symbolic stadium and a key hospital, and warned that if forces drive the gangs out and then leave, the gangs return and kill those who cooperated. He said three or four Salvadoran soldiers had been 'kidnapped or captured, possibly even killed; we still don't know'. On 7 December the US ambassador to the OAS, Leandro Rizzuto, told NTN24 that Bukele had done 'a great job'.",
      "place": "Press conference (venue not reported)",
      "lat": null,
      "lon": null,
      "location_precision": "offmap",
      "casualties": null,
      "movement": null,
      "sources": [
        {
          "title": "Secretario Marco Rubio destacó la intervención de El Salvador en Haití y pidió sostener la ofensiva contra las pandillas",
          "publisher": "Infobae",
          "url": "https://infobae.com/el-salvador/2026/12/09/secretario-marco-rubio-destaco-la-intervencion-de-el-salvador-en-haiti-y-pidio-sostener-la-ofensiva-contra-las-pandillas",
          "date": "2026-12-09",
          "type": "article"
        },
        {
          "title": "Marco Rubio destaca despliegue de tropas salvadoreñas en Haití",
          "publisher": "elsalvador.com",
          "url": "https://www.elsalvador.com/noticias/internacional/marco-rubio-tropas-salvadorenas-haiti/1307880/2026/",
          "date": "2026-12-09",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Rubio's words are English translations of the Spanish renderings in both sources; his English original was not found, so no message card. The venue is not named in either source. Rizzuto's interview was broadcast 7 Dec (elsalvador.com)."
    },
    {
      "id": "2026-12-10-bukele-human-shields",
      "date": "2026-12-10",
      "date_precision": "day",
      "category": "politics",
      "actor": "El Salvador",
      "title": "Bukele: Carrefour gangs use civilians as shields; 'new techniques' coming",
      "summary": "In a post in Haitian Creole on Thursday 10 December, Bukele accused the gangs in Carrefour of deliberately using civilians as human shields, said the media and people on the ground confirmed it, and announced that his forces would introduce 'several new techniques' to act 'with greater precision'. He attached video of aerial surveillance and strikes and closed with 'you can run, but you cannot hide', according to UPI, elsalvador.com and EFE. He did not say what the techniques are. No independent investigation of the claim was reported.",
      "place": "San Salvador, El Salvador",
      "lat": null,
      "lon": null,
      "location_precision": "offmap",
      "casualties": null,
      "movement": null,
      "sources": [
        {
          "title": "Bukele announces new tactics against gangs in Haiti",
          "publisher": "UPI",
          "url": "https://www.upi.com/Top_News/World-News/2026/12/10/latam-haiti-bukele-gang-tactics/1331796927058/",
          "date": "2026-12-10",
          "type": "article"
        },
        {
          "title": "Bukele acusa a pandillas de usar a civiles como escudos en Haití",
          "publisher": "elsalvador.com",
          "url": "https://www.elsalvador.com/noticias/internacional/bukele-pandillas-escudos-humanos-haiti/1307973/2026",
          "date": "2026-12-10",
          "type": "article"
        },
        {
          "title": "Bukele Says Haiti Gangs Use Human Shields",
          "publisher": "The Rio Times",
          "url": "https://www.riotimesonline.com/bukele-says-haiti-gangs-use-human-shields",
          "date": "2026-12-10",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "The post link UPI gives (x.com/nayibbukele/status/2131000871798624733) returns 'not found' on the X mirror, so the Creole original was not read and no message card was made; see ops/review-queue.md. The Rio Times says its article was produced by an automated newsroom; it is cited only for the closing phrase, which elsalvador.com also quotes ('Puedes correr, pero no puedes esconderte')."
    }
  ],
  "messages": [
    {
      "id": "2026-10-21-bukele-operation-announcement",
      "date": "2026-10-21",
      "speaker": "Nayib Bukele",
      "role": "President of El Salvador",
      "side": "el-salvador",
      "platform": "x",
      "media": "video",
      "lang": "ht",
      "text": "Pou chèf gang yo ak manm gang yo k ap kenbe kat konpatriyòt nou yo an otaj ann Ayiti:\n\nMesye nou kidnape yo pa konbatan. Yo se teknisyen nan domèn avyasyon ki fè pati misyon nou ann Ayiti, nan kad yon misyon entènasyonal. Misyon nou an gen sèlman pilòt ak pèsonèl teknik, ki gen kòm travay prensipal fè evakyasyon medikal epi sove lavi moun, pa fè lagè.\n\nMen, nou te kidnape yo yon fason lach pandan yo t ap retounen apre yo te fin achte manje nan yon makèt nan zòn nan.\n\nSe poutèt sa, jodi a nou te lanse yon operasyon militè pou pote yo sekou. Nou gen yon sèl objektif: fè kat konpatriyòt nou yo retounen lakay yo vivan, san okenn mal.\n\nMen, mwen vle pou nou menm, chèf gang yo, konprann yon bagay byen klè: atak jodi a pa anyen devan sa k ap vini si nou pa remèt toule kat otaj yo vivan.\n\nEpi pa pran pawòl nou yo pou menas san fondman. Nou deja fini ak gang yo nan El Salvador, e nou kapab fini ak nou tou.\n\nNou toujou gen tan pou evite sa.\n\nRemèt nou kat konpatriyòt nou yo vivan, san okenn mal, epi tout bagay ap retounen jan sa te ye anvan kidnaping lan.\n\nDesizyon an nan men nou.",
      "translation": "To the gang leaders and gang members holding our four compatriots hostage in Haiti:\n\nThe men you kidnapped are not combatants. They are aviation technicians who are part of our mission in Haiti, within the framework of an international mission. Our mission has only pilots and technical personnel, whose main work is carrying out medical evacuations and saving lives, not making war.\n\nBut you kidnapped them in a cowardly way while they were returning after buying food at a market in the area.\n\nThat is why today we launched a military operation to rescue them. We have a single objective: to bring our four compatriots home alive, without any harm.\n\nBut I want you, the gang leaders, to understand one thing very clearly: today's attack is nothing compared to what is coming if you do not hand back all four hostages alive.\n\nAnd do not take our words as empty threats. We have already finished with the gangs in El Salvador, and we can finish with you too.\n\nWe still have time to avoid this.\n\nReturn our four compatriots to us alive, without any harm, and everything will go back to the way it was before the kidnapping.\n\nThe decision is in your hands.",
      "translation_by": "map editors (checked against AP's English excerpts and Emol/El Diario de Hoy Spanish renderings)",
      "url": "https://x.com/nayibbukele/status/2112981920741310695",
      "event_id": "2026-10-21-bukele-announces-operation",
      "sources": [
        {
          "title": "Post by @nayibbukele",
          "publisher": "X (@nayibbukele)",
          "url": "https://x.com/nayibbukele/status/2112981920741310695",
          "date": "2026-10-21",
          "type": "x"
        },
        {
          "title": "Bukele says military operation launched to rescue Salvadorans held by gangs in Haiti",
          "publisher": "AP via ClickOrlando",
          "url": "https://www.clickorlando.com/news/world/2026/10/21/bukele-says-military-operation-launched-to-rescue-salvadorans-held-by-gangs-in-haiti/",
          "date": "2026-10-21",
          "type": "article"
        },
        {
          "title": "Bukele a pandillas de Haití «Devuélvannos a los soldados vivos, sin ningún daño»",
          "publisher": "El Diario de Hoy",
          "url": "https://www.elsalvador.com/?p=1299816",
          "date": "2026-10-21",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Full text read from the post itself via fxtwitter API (api.fxtwitter.com), which returns the post's own text; posted 18:58 UTC 21 Oct with a 60-second video. The post is in Haitian Creole; the Spanish and English wordings in the press are translations. Telemetro and El Diario de Hoy reproduce the Creole opening line."
    },
    {
      "id": "2026-10-22-paliza-border",
      "date": "2026-10-22",
      "speaker": "José Ignacio Paliza",
      "role": "Minister of the Presidency, Dominican Republic",
      "side": "international",
      "platform": "press-conference",
      "media": "text",
      "lang": "es",
      "text": "Cualquier elemento que pueda necesitarse adicionalmente en el transcurso de los próximos días, semanas y meses el Gobierno dominicano lo hará para proteger nuestra integridad. … hasta ahora en el trayecto de este conflicto haitiano, de la seguridad haitiana, la República Dominicana no ha tenido ningún incidente que reportar sobre la integridad de la seguridad del Estado dominicano.",
      "translation": "Any additional element that may be needed over the coming days, weeks and months, the Dominican government will provide to protect our integrity. … so far in the course of this Haitian conflict, of Haitian security, the Dominican Republic has had no incident to report concerning the integrity of the security of the Dominican State.",
      "translation_by": "map editors",
      "url": "https://www.infobae.com/america/agencias/2026/10/24/republica-dominicana-envia-militares-a-frontera-en-medio-de-la-creciente-tension-en-haiti/",
      "event_id": "2026-10-24-dominican-border-reinforced",
      "sources": [
        {
          "title": "República Dominicana envía militares a frontera en medio de la creciente tensión en Haití",
          "publisher": "EFE via Infobae",
          "url": "https://www.infobae.com/america/agencias/2026/10/24/republica-dominicana-envia-militares-a-frontera-en-medio-de-la-creciente-tension-en-haiti/",
          "date": "2026-10-24",
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "Remarks on Thursday 22 Oct as quoted by EFE; context not recorded (press briefing assumed)."
    },
    {
      "id": "2026-10-23-bukele-god-will-grant-victory",
      "date": "2026-10-23",
      "speaker": "Nayib Bukele",
      "role": "President of El Salvador",
      "side": "el-salvador",
      "platform": "x",
      "media": "text",
      "lang": "es",
      "text": "Muchos mensajes, análisis y comentarios como este, asegurando que las pandillas de Haití no son como las de El Salvador; que son sanguinarias, que están fuertemente armadas, que nadie ha podido vencerlas, que todas las misiones han fracasado, que estamos cayendo en una trampa, que no sabemos a lo que nos enfrentamos, que será nuestra ruina, que vamos camino a nuestro Waterloo.\n\nPero cuando Dios nos conceda la victoria, los mismos que hoy dicen todo eso cambiarán su discurso. Dirán que siempre fue fácil, que cualquiera podía hacerlo, que las pandillas de Haití no eran tan peligrosas como se pensaba.\n\nEn fin, nunca los hemos escuchado y no vamos a empezar ahora.\n\nTodos los que se han enlistado son creyentes y hemos encomendado esta misión a Dios, mientras que las pandillas de Haití son satánicas y es de conocimiento público que hacen sacrificios humanos.\n\nDios nos concederá la victoria. El Creador del Universo está con nosotros.\n\nDeuteronomio 28:7\n“Jehová derrotará a tus enemigos que se levantaren contra ti; por un camino saldrán contra ti, y por siete caminos huirán de delante de ti”.",
      "translation": "Many messages, analyses and comments like this one, insisting that Haiti's gangs are not like El Salvador's; that they are bloodthirsty, heavily armed, that no one has been able to defeat them, that every mission has failed, that we are falling into a trap, that we do not know what we are up against, that it will be our ruin, that we are heading for our Waterloo.\n\nBut when God grants us victory, the same people saying all this today will change their tune. They will say it was always easy, that anyone could have done it, that Haiti's gangs were not as dangerous as people thought.\n\nAnyway, we have never listened to them and we are not going to start now.\n\nEveryone who has enlisted is a believer and we have entrusted this mission to God, while Haiti's gangs are satanic and it is public knowledge that they carry out human sacrifices.\n\nGod will grant us victory. The Creator of the Universe is with us.\n\nDeuteronomy 28:7\n\"The Lord shall cause thine enemies that rise up against thee to be smitten before thy face: they shall come out against thee one way, and flee before thee seven ways.\"",
      "translation_by": "map editors (Bible verse: King James Version)",
      "url": "https://x.com/nayibbukele/status/2113691868424740980",
      "event_id": "2026-10-23-lanmo-san-jou-video",
      "sources": [
        {
          "title": "Post by @nayibbukele (quoting @drhsalazar, 'Bukele y su Waterloo')",
          "publisher": "X (@nayibbukele)",
          "url": "https://x.com/nayibbukele/status/2113691868424740980",
          "date": "2026-10-23",
          "type": "x"
        },
        {
          "title": "Wilson Joseph 'Lanmò San Jou' ... se dirige al presidente salvadoreño",
          "publisher": "La Prensa Gráfica",
          "url": "https://www.laprensagrafica.com/internacional/wilson-joseph-conocido-como-lanm-san-jou-y-senalado-de-ser-lider-de-pandilla-haitiana-dice-estar-esperando-a-presidente-salvadoreno-20261023-0028.html",
          "date": "2026-10-23",
          "type": "article"
        },
        {
          "title": "Bukele confía en vencer pandillas haitianas y rescatar a militares desaparecidos",
          "publisher": "Diario El Mundo",
          "url": "https://diario.elmundo.sv/nacionales/bukele-confia-en-vencer-pandillas-haitianas-y-rescatar-a-militares-desaparecidos",
          "date": "2026-10-23",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Text read from the post itself via fxtwitter API (api.fxtwitter.com), which returns the post's own text; 17:59 UTC 23 Oct. It quotes a commentator's 'Waterloo' column, not the Lanmò San Jou video directly, though La Prensa Gráfica presented it as Bukele's reaction to that video. Linked to the video event for timing."
    },
    {
      "id": "2026-10-24-bukele-not-our-men",
      "date": "2026-10-24",
      "speaker": "Nayib Bukele",
      "role": "President of El Salvador",
      "side": "el-salvador",
      "platform": "x",
      "media": "text",
      "lang": "es",
      "text": "No son nuestros hombres.\n\nUna ONG entregó restos humanos en el aeropuerto, asegurando que pertenecían a nuestros cuatro aerotécnicos.\n\nSin embargo, los restos corresponden a un niño, a un hombre de una estatura considerablemente mayor que la de nuestros aerotécnicos y a una persona que portaba parte de un uniforme de un ejército que no es el nuestro.\n\nEntre los restos también se encontraron carnets de identificación y uniformes militares de otros países.",
      "translation": "They are not our men.\n\nAn NGO delivered human remains at the airport, claiming they belonged to our four aviation technicians.\n\nHowever, the remains correspond to a child, a man of considerably greater height than our aviation technicians, and a person who was wearing part of a uniform of an army that is not ours.\n\nAmong the remains, identity cards and military uniforms from other countries were also found.",
      "translation_by": "map editors (first two sentences of the third paragraph match the Haitian Times' English rendering)",
      "url": "https://x.com/nayibbukele/status/2114148021910765740",
      "event_id": "2026-10-24-remains-handed-over",
      "sources": [
        {
          "title": "Post by @nayibbukele (quoting @FrancesRobles / NYT)",
          "publisher": "X (@nayibbukele)",
          "url": "https://x.com/nayibbukele/status/2114148021910765740",
          "date": "2026-10-24",
          "type": "x"
        },
        {
          "title": "Bukele denies bodies found in Haiti are those of Salvadoran soldiers",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/10/25/bukele-denies-bodies-haiti-anti-gang-force-salvadoran-soldiers/",
          "date": "2026-10-25",
          "type": "article"
        },
        {
          "title": "'No son nuestros hombres': Bukele niega ...",
          "publisher": "Meganoticias",
          "url": "https://www.meganoticias.cl/mundo/534767-bukele-niega-que-encuentren-muertos-a-salvadorenos-emboscados-en-haiti-25-10-2026.html",
          "date": "2026-10-25",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Text read from the post itself via fxtwitter API (api.fxtwitter.com), which returns the post's own text; 00:12 UTC 25 Oct = evening of 24 Oct in El Salvador. Quote-posts a New York Times reporter's 'BREAKING' post saying the bodies were believed to be the four soldiers. Two photos attached."
    },
    {
      "id": "2026-10-25-gsf-remains-statement",
      "date": "2026-10-25",
      "speaker": "Gang Suppression Force",
      "role": "UN-authorized multinational force in Haiti (official account)",
      "side": "security-forces",
      "platform": "x",
      "media": "text",
      "lang": "en",
      "text": "The #GSF confirms that it has received, through a third-party humanitarian organization, remains suspected of being those of the four personnel from the Salvadoran contingent currently missing.\nAt this stage, the GSF is not in a position to confirm that the remains are those of the missing personnel.\n\nThe GSF stands firm and determined and will communicate further information through its official channels once verified information becomes available.\n\nFull statement:",
      "translation": null,
      "translation_by": null,
      "url": "https://x.com/GSForceHaiti/status/2114329667536580968",
      "event_id": "2026-10-24-remains-handed-over",
      "sources": [
        {
          "title": "Post by @GSForceHaiti",
          "publisher": "X (@GSForceHaiti)",
          "url": "https://x.com/GSForceHaiti/status/2114329667536580968",
          "date": "2026-10-25",
          "type": "x"
        },
        {
          "title": "Bukele denies bodies found in Haiti are those of Salvadoran soldiers",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/10/25/bukele-denies-bodies-haiti-anti-gang-force-salvadoran-soldiers/",
          "date": "2026-10-25",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Text read from the post itself via fxtwitter API (api.fxtwitter.com), which returns the post's own text; 12:14 UTC 25 Oct. Full statement attached as an image (not read)."
    },
    {
      "id": "2026-10-29-bukele-not-an-invasion",
      "date": "2026-10-29",
      "speaker": "Nayib Bukele",
      "role": "President of El Salvador",
      "side": "el-salvador",
      "platform": "x",
      "media": "video",
      "lang": "ht",
      "text": "Pèp ayisyen,\n\nNou prèske fin deplwaye sòlda nou yo ak ekipman nou yo sou tè Ayiti. Sa a se pa yon operasyon kont pèp ayisyen an, ni yon envazyon peyi Ayiti. Nou pa yon gwo pisans. Nou pa gen okenn enterè ni pou nou vin domine pèp ayisyen an, ni pou nou mete men sou richès Ayiti.\n\nNou se yon peyi modès k ap devlope. Sèl sa nou vle, se pou kat teknisyen avyasyon nou yo tounen lakay yo. Epi n ap bay gang yo yon leson, gang sa yo k ap fè pèp ayisyen an soufri, ki touye moun pèp la renmen yo, k ap anpeche l viv yon lavi nòmal, lib, san laperèz.\n\nSe prèske nou menm sèl k ap peye pou operasyon sa a. Menmsi nou resevwa yon ti èd lojistik nan men kèk lòt peyi, se ak pwòp ti kès nou n ap kouvri 90% nan depans yo.\n\nSa koute nou chè, men nou te aprann nan pwòp soufrans nou: jistis ak lapè pa gen pri. Nou te pase nan menm soufrans Ayiti ap travèse jodi a. Nou te viv yon beny san ki te pi terib toujou pase sa pèp ayisyen an ap sibi kounye a. Nou konnen sa sa vle di: viv nan laperèz, pa fè politisyen konfyans, pa kwè okenn moun ki pwomèt l ap ede w. Paske pèsonn pa t vin ede nou, e moun ki te vini yo pa t gen bon entansyon nan kè yo.\n\nMen nou te rive chape anba sa. Apre 200 lane soufrans, finalman n ap viv nan lapè, e jodi a nou se peyi ki gen plis sekirite sou kontinan an.\n\nNou pa vin ann Ayiti pou nou touche lajan, paske pèsonn pa peye nou pou sa. Nou vin ann Ayiti pou nou goumen kont mechan yo.\n\nMen sa m ap mande nou: fè nou konfyans, lapriyè sèl vrè Bondye a, epi mande L pou L geri Ayiti.\n\n“Lè sa a si pèp ki pote non m lan lapriyè nan pye m, si yo soumèt devan mwen, si yo pran chache m ankò, si yo vire do bay vye peche yo t'ap fè yo, m'ap tande yo nan syèl kote m ye a, m'ap padonnen peche yo, m'ap fè peyi a kanpe ankò.”\n\n2 Kwonik 7:14\n\nEde nou ede Ayiti.\n\nEpi lè misyon nou an fini, n ap tounen lakay nou. Petèt jenerasyon Ayisyen k ap vini yo ap sonje nou kòm zanmi ki te vin ede yon lè.",
      "translation": "People of Haiti,\n\nWe have almost finished deploying our soldiers and our equipment on Haitian soil. This is not an operation against the Haitian people, nor an invasion of Haiti. We are not a great power. We have no interest in coming to dominate the Haitian people, nor in laying hands on Haiti's wealth.\n\nWe are a modest, developing country. All we want is for our four aviation technicians to come home. And we are going to teach the gangs a lesson, these gangs that make the Haitian people suffer, that kill the people they love, that stop them living a normal, free life without fear.\n\nWe are almost alone in paying for this operation. Even though we receive a little logistical help from a few other countries, we are covering 90% of the costs from our own small treasury.\n\nIt costs us dearly, but we learned from our own suffering: justice and peace have no price. We went through the same suffering Haiti is going through today. We lived through a bloodbath even more terrible than what the Haitian people are enduring now. We know what it means: living in fear, not trusting politicians, not believing anyone who promises to help you. Because nobody came to help us, and those who did come did not have good intentions in their hearts.\n\nBut we managed to escape it. After 200 years of suffering, we are finally living in peace, and today we are the safest country on the continent.\n\nWe did not come to Haiti to make money, because nobody is paying us for this. We came to Haiti to fight the wicked.\n\nHere is what I ask of you: trust us, pray to the one true God, and ask Him to heal Haiti.\n\n\"If my people, which are called by my name, shall humble themselves, and pray, and seek my face, and turn from their wicked ways; then will I hear from heaven, and will forgive their sin, and will heal their land.\"\n\n2 Chronicles 7:14\n\nHelp us help Haiti.\n\nAnd when our mission is over, we will go back home. Perhaps the coming generations of Haitians will remember us as friends who once came to help.",
      "translation_by": "map editors (Bible verse: King James Version)",
      "url": "https://x.com/nayibbukele/status/2115915319134855447",
      "event_id": "2026-10-28-el-salvador-confirms-2000-troops",
      "sources": [
        {
          "title": "Post by @nayibbukele",
          "publisher": "X (@nayibbukele)",
          "url": "https://x.com/nayibbukele/status/2115915319134855447",
          "date": "2026-10-29",
          "type": "x"
        },
        {
          "title": "Bukele a haitianos: 'Esto no es una operación contra el pueblo haitiano ni una invasión a Haití'",
          "publisher": "Diario El Mundo",
          "url": "https://diario.elmundo.sv/politica/bukele-a-haitianos-esto-no-es-una-operacion-contra-el-pueblo-haitiano-ni-una-invasion-a-haiti",
          "date": "2026-10-29",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Full text read from the post itself via fxtwitter API (api.fxtwitter.com), which returns the post's own text; 21:14 UTC 29 Oct, with a 50-second video. Source of the '90% of the cost' line in the events file."
    },
    {
      "id": "2026-10-29-bukele-press-conference-we-leave-that-day",
      "date": "2026-10-29",
      "speaker": "Nayib Bukele",
      "role": "President of El Salvador",
      "side": "el-salvador",
      "platform": "press-conference",
      "media": "video",
      "lang": "es",
      "text": "¿Cuánto tiempo vamos a pasar ahí? Pues, lo que dure la misión, nosotros no tenemos ninguna intención de quedarnos permanentemente ahí y, si se nos entregan los cuatro aerotécnicos mañana, nosotros mañana mismo nos vamos en la tarde. Pero, si no, vamos a ir entrando poco a poco y, así como les dije en el primer mensaje, si acabamos con las pandillas de acá, podemos acabar con ellos, es decisión de ellos si quieren que los acabemos o no. … Ahora bien, si no los entregan por las buenas, los vamos a rescatar por las malas y en el camino los vamos a ir acabando. … Nosotros vamos a llegar a cumplir nuestra misión y luego nos vamos a ir como vinimos, sin nada. Nosotros no tenemos interés en controlar Haití, ni en sus recursos naturales, ni en sus riquezas, vamos a ir como llegamos, con nuestras cosas.",
      "translation": "How long are we going to spend there? Well, as long as the mission lasts. We have no intention of staying there permanently, and if the four aviation technicians are handed over to us tomorrow, we leave tomorrow afternoon. But if not, we will go in little by little and, as I told them in the first message, if we finished off the gangs here, we can finish them off; it is their decision whether they want us to finish them off or not. … Now, if they do not hand them over the easy way, we will rescue them the hard way, and along the way we will be finishing them off. … We are going to accomplish our mission and then leave the way we came, with nothing. We have no interest in controlling Haiti, nor its natural resources, nor its wealth; we will leave as we arrived, with our own things.",
      "translation_by": "map editors",
      "url": "https://diario.elmundo.sv/politica/bukele-si-nos-entregan-a-nuestros-aerotecnicos-vivos-ese-mismo-dia-nos-regresamos-de-haiti",
      "event_id": "2026-10-28-el-salvador-confirms-2000-troops",
      "sources": [
        {
          "title": "Bukele: 'Si nos entregan a nuestros aerotécnicos vivos, ese mismo día nos regresamos' de Haití",
          "publisher": "Diario El Mundo",
          "url": "https://diario.elmundo.sv/politica/bukele-si-nos-entregan-a-nuestros-aerotecnicos-vivos-ese-mismo-dia-nos-regresamos-de-haiti",
          "date": "2026-10-29",
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "Spoken at a joint press conference with Peru's president Keiko Fujimori at Casa Presidencial, San Salvador, evening of 29 Oct. Wording as transcribed by Diario El Mundo (three separate quoted passages, joined here with …); not checked against video."
    },
    {
      "id": "2026-10-31-bukele-bombs-denial",
      "date": "2026-10-31",
      "speaker": "Nayib Bukele",
      "role": "President of El Salvador",
      "side": "el-salvador",
      "platform": "x",
      "media": "text",
      "lang": "en",
      "text": "Bombs?\n\nOur mission doesn't even have bombs at its disposal.\n\nAerial bombardments? Helicopter gunship attacks?\n\nOur attack helicopters didn't arrive in Haiti until October 29. Their arrival was widely covered by the media, with plenty of videos and social media posts documenting it.\n\nYet this “report” was published a day before our helicopters even arrived. And as of today, they haven't flown a single mission.\n\nThese NGOs lie with impunity, while wielding enormous influence over international organizations.\n\nThey are nothing more than lobbying firms for criminals and cartels, masquerading as humanitarian organizations.",
      "translation": null,
      "translation_by": null,
      "url": "https://x.com/nayibbukele/status/2116635646739554417",
      "event_id": "2026-10-28-una-haiti-letter",
      "sources": [
        {
          "title": "Post by @nayibbukele (quoting @DropSiteNews on the UNA-Haiti letter)",
          "publisher": "X (@nayibbukele)",
          "url": "https://x.com/nayibbukele/status/2116635646739554417",
          "date": "2026-10-31",
          "type": "x"
        },
        {
          "title": "Bukele desmiente a ONG que denunció que fuerzas salvadoreñas bombardean civiles en Haití",
          "publisher": "Diario El Mundo",
          "url": "https://diario.elmundo.sv/politica/bukele-desmiente-a-ong-que-denuncio-que-fuerzas-salvadorenas-bombardean-civiles-en-haiti",
          "date": "2026-10-31",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Text read from the post itself via fxtwitter API (api.fxtwitter.com), which returns the post's own text; 20:57 UTC 31 Oct. Written in English. Quote-posts Drop Site News' summary of UNA-Haiti's open letter to Guterres."
    },
    {
      "id": "2026-10-31-trump-do-what-you-have-to-do",
      "date": "2026-10-31",
      "speaker": "Donald Trump",
      "role": "President of the United States",
      "side": "international",
      "platform": "interview",
      "media": "video",
      "lang": "en",
      "text": "I did speak to him. He said that he has a big problem with Haiti... They killed some of his people. I said, 'You're running your country. You have to do what you have to do.'",
      "translation": null,
      "translation_by": null,
      "url": "https://x.com/nayibbukele/status/2116700531779637748",
      "event_id": null,
      "sources": [
        {
          "title": "Bukele quote-post 'Can confirm.' of @RapidResponse47 clip",
          "publisher": "X (@nayibbukele)",
          "url": "https://x.com/nayibbukele/status/2116700531779637748",
          "date": "2026-10-31",
          "type": "x"
        },
        {
          "title": "Trump dice a Bukele 'haz lo que tengas que hacer' en Haití",
          "publisher": "Diario El Mundo",
          "url": "https://diario.elmundo.sv/politica/trump-dice-a-bukele-haz-lo-que-tengas-que-hacer-en-haiti",
          "date": "2026-10-31",
          "type": "article"
        },
        {
          "title": "Scoop: Trump blesses El Salvador strongman's troop surge in Haiti",
          "publisher": "Axios",
          "url": "https://www.axios.com/2026/10/30/trump-bukele-haiti-troop-surge",
          "date": "2026-10-30",
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "Remarks to reporters (Diario El Mundo says published by Fox). Wording is the White House @RapidResponse47 transcription of the clip, seen via the embedded quote in Bukele's post (01:15 UTC 1 Nov = evening 31 Oct in the Americas), to which Bukele replied 'Can confirm.' The ellipsis is RapidResponse47's. The URL of the RapidResponse47 post itself is not known; the url field points to Bukele's quote-post. Later (Axios, 10 Nov) a source quoted Bukele privately: 'I checked with Trump. He told me to do what we have to do, and now a bureaucrat is opposing it?' — not a public statement, so not entered separately."
    },
    {
      "id": "2026-11-01-lanmo-san-jou-letter-un",
      "date": "2026-11-01",
      "speaker": "Wilson Joseph ('Lanmò San Jou')",
      "role": "Leader of the 400 Mawozo gang",
      "side": "gang",
      "platform": "letter",
      "media": "text",
      "lang": "fr",
      "text": null,
      "translation": "Given Mr. Nayib Bukele's vengeful remarks, expectations, and threats, I fear this situation will lead to an escalation of violence and a logic of reprisals, of which the Haitian people would be the first victims. … I remain convinced that dialogue must prevail over force. … The protection of civilians, particularly children and vulnerable families, must be at the heart of any international initiative.",
      "translation_by": "AP",
      "url": "https://apnews.com/article/lanmo-sanjou-letter-un-gang-violence-wilson-josph-374dfb531e5c919c3139649c7d63cefe",
      "event_id": "2026-11-01-joseph-letter-un",
      "sources": [
        {
          "title": "Powerful Haitian gang leader tells AP he wrote UN seeking dialogue as clashes intensify",
          "publisher": "AP",
          "url": "https://apnews.com/article/lanmo-sanjou-letter-un-gang-violence-wilson-josph-374dfb531e5c919c3139649c7d63cefe",
          "date": "2026-11-02",
          "type": "article"
        },
        {
          "title": "UN confirms it received Lanmò San Jou's letter, without endorsing it",
          "publisher": "NAGO News",
          "url": "https://nago.tv/en/news/lettre-attribuee-a-lanmo-san-jou-400-mawozo-demande-mediation-onu",
          "date": "2026-11-02",
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "Original-language wording not found (the letter circulated as an image on social media; language assumed French, not confirmed). 'translation' holds AP's English quotations, three separate passages joined with …. Also: 'officially raised the white flag' since 20 Aug. In his AP interview Joseph said: 'The Haitian politicians are the father of the gangs and the rebels. ... The politicians don't want this to stop.' (AP's English; interview language unknown). Kept because it is the main gang message of the period; text is null by rule."
    },
    {
      "id": "2026-11-02-dujarric-letter-received",
      "date": "2026-11-02",
      "speaker": "Stéphane Dujarric",
      "role": "Spokesperson for the UN Secretary-General",
      "side": "international",
      "platform": "statement",
      "media": "text",
      "lang": "en",
      "text": "However, receipt of such a letter does not constitute endorsement of its contents, recognition of its author, or a position by the United Nations. … We want to underscore that the United Nations remains concerned that communities continue to bear the brunt of the situation in Haiti.",
      "translation": null,
      "translation_by": null,
      "url": "https://apnews.com/article/lanmo-sanjou-letter-un-gang-violence-wilson-josph-374dfb531e5c919c3139649c7d63cefe",
      "event_id": "2026-11-01-joseph-letter-un",
      "sources": [
        {
          "title": "Powerful Haitian gang leader tells AP he wrote UN seeking dialogue as clashes intensify",
          "publisher": "AP",
          "url": "https://apnews.com/article/lanmo-sanjou-letter-un-gang-violence-wilson-josph-374dfb531e5c919c3139649c7d63cefe",
          "date": "2026-11-02",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Statement late Monday 2 Nov, as quoted by AP. The same statement said most Salvadoran personnel are not deployed under the GSF 'and therefore fall outside' the UN mandate and reporting, and that any security operation 'must be carried out in full accordance with applicable international law.' On 3 Nov he told reporters: 'People's rights need to be respected as you conduct security operations.'"
    },
    {
      "id": "2026-11-03-bukele-helicopters-chad",
      "date": "2026-11-03",
      "speaker": "Nayib Bukele",
      "role": "President of El Salvador",
      "side": "el-salvador",
      "platform": "x",
      "media": "text",
      "lang": "en",
      "text": "Gangs were attacking GSF soldiers from Chad. We arrived quickly and repelled the attackers with our attack helicopters.\n\nThe gangs no longer have the upper hand.",
      "translation": null,
      "translation_by": null,
      "url": "https://x.com/nayibbukele/status/2117773416094994924",
      "event_id": "2026-11-03-helicopters-defend-chadian-gsf",
      "sources": [
        {
          "title": "Post by @nayibbukele (quoting @infospartagesos)",
          "publisher": "X (@nayibbukele)",
          "url": "https://x.com/nayibbukele/status/2117773416094994924",
          "date": "2026-11-03",
          "type": "x"
        },
        {
          "title": "Bukele afirma que helicópteros salvadoreños repelieron ataque...",
          "publisher": "La Noticia SV",
          "url": "https://lanoticiasv.com/bukele-afirma-que-helicopteros-salvadorenos-repelieron-ataque-de-pandillas-contra-soldados-del-gsf-en-haiti/",
          "date": "2026-11-04",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Text read from the post itself via fxtwitter API (api.fxtwitter.com), which returns the post's own text; 00:18 UTC 4 Nov = evening of 3 Nov in Haiti/El Salvador (the events file dates the source post 4 Nov). Written in English. Quote-posts a French-language Haitian account describing a helicopter firing over Croix-des-Bouquets at 18:16. Note the wording is 'upper hand', not 'advantage'."
    },
    {
      "id": "2026-11-03-bukele-dessalines-traitors",
      "date": "2026-11-03",
      "speaker": "Nayib Bukele",
      "role": "President of El Salvador",
      "side": "el-salvador",
      "platform": "x",
      "media": "text",
      "lang": "ht",
      "text": "Pèp ayisyen,\n\nDessalines te libere Ayiti, men kèk moun ki te bò kote l te trayi l epi touye l. Moun ki te sanble avè l, ki te pale menm lang avè l, men ki pa t gen menm prensip avè l. Se te trèt ki t ap chèche sèlman avantaj pèsonèl yo, e ki te plonje Ayiti nan plizyè jenerasyon soufrans ak mizè.\n\nTrèt sa yo toujou egziste ann Ayiti. Yo pa eritye Dessalines, yo se eritye trèt ki te asasinen l yo e ki te detwi eritaj li. Genyen ki manm gang, gen lòt ki finanse gang yo oswa ki ba yo zam, e gen kèk ladan yo k ap fè tout sa yo kapab pou anpeche pèp ayisyen an jwenn libète li.\n\nWi, anpil etranje te piye Ayiti, men anpil Ayisyen te fè menm bagay la tou. Yo te kolabore ak etranje sa yo, sèvi ak zam yo, vann dwòg yo, kontwole teritwa pou yo, epi fè pèp la sibi soufrans moun pa menm ka imajine.\n\nÈske nou panse etranje sa yo t ap kapab fè tout bagay sa yo san èd moun sa yo? Kiyès k ap lonje zam sou nou? Kiyès k ap touye moun nou renmen yo? Kiyès ki vòlè kay nou ak byen nou yo, si se pa menm kalite bandi trèt ak sa yo ki te trayi epi asasinen Dessalines?\n\nNou kapab ede nou bat yo, men nou pa anvayisè. Nou se moun ki gen kouraj menm jan ak nou. Fòk nou leve kanpe, reprann kontwòl kominote nou yo, epi mete moun k ap fè nou sibi tout doulè sa yo, tout soufrans sa yo, anba kontwòl nou.\n\nN ap la menm bò kote nou. N ap ede nou reprann peyi nou anba men trèt ki trayi eritaj Dessalines yo.\n\nEpi, finalman, Ayiti ap lib.",
      "translation": "People of Haiti,\n\nDessalines liberated Haiti, but some people who were at his side betrayed him and killed him. People who looked like him, who spoke the same language as him, but who did not have the same principles as him. They were traitors seeking only their personal advantage, and who plunged Haiti into generations of suffering and misery.\n\nThose traitors still exist in Haiti. They are not Dessalines' heirs; they are the heirs of the traitors who murdered him and destroyed his legacy. Some are gang members, others finance the gangs or give them weapons, and some of them are doing everything they can to stop the Haitian people from gaining their freedom.\n\nYes, many foreigners plundered Haiti, but many Haitians did the same thing too. They collaborated with those foreigners, used their weapons, sold their drugs, controlled territory for them, and made the people endure suffering no one can even imagine.\n\nDo you think those foreigners could have done all this without the help of these people? Who is pointing guns at you? Who is killing the people you love? Who stole your houses and your property, if not the same kind of traitorous bandits as those who betrayed and murdered Dessalines?\n\nWe can help you defeat them, but we are not invaders. We are people with courage, just like you. You must rise up, take back control of your communities, and bring under your control those who are making you endure all this pain, all this suffering.\n\nWe will be right there beside you. We will help you take back your country from the traitors who betrayed Dessalines' legacy.\n\nAnd, finally, Haiti will be free.",
      "translation_by": "map editors (key lines match Fox News' English rendering)",
      "url": "https://x.com/nayibbukele/status/2117793195639570570",
      "event_id": "2026-11-03-kenscoff-residents-welcome",
      "sources": [
        {
          "title": "Post by @nayibbukele",
          "publisher": "X (@nayibbukele)",
          "url": "https://x.com/nayibbukele/status/2117793195639570570",
          "date": "2026-11-03",
          "type": "x"
        },
        {
          "title": "Bukele ofrece ayuda a Haití y cuestiona a los aliados de las pandillas",
          "publisher": "El Diario de Hoy",
          "url": "https://www.elsalvador.com/?p=1302166",
          "date": "2026-11-04",
          "type": "article"
        },
        {
          "title": "Bukele warns Haitian gang leaders that his forces will 'finish' them",
          "publisher": "Fox News",
          "url": "https://www.foxnews.com/world/bukeles-warning-haitian-gang-leaders-forces-finish-el-salvador.print",
          "date": "2026-11-04",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Text read from the post itself via fxtwitter API (api.fxtwitter.com), which returns the post's own text; 01:36 UTC 4 Nov = evening of 3 Nov locally (NAGO dates it Tuesday 3 Nov). This is the post the events file quotes as 'We are on the same side as you... We must rise up, retake control of our communities' — those English words are a press translation, not a separate post. In Creole 'nou' is both 'we/us' and 'you'; the reading 'you must rise up … your communities' follows the context."
    },
    {
      "id": "2026-11-03-waltz-mediation",
      "date": "2026-11-03",
      "speaker": "Mike Waltz",
      "role": "US Ambassador to the United Nations",
      "side": "international",
      "platform": "x",
      "media": "text",
      "lang": "en",
      "text": "Not on my bingo card: A brutal Haitian gang kingpin begging the UN for mediation because the heat got turned up by Bukele.  \n\nHow about gang leaders stop ambushing international forces, terrorizing the police, and abusing the Haitian people, and maybe then we can talk mediation.",
      "translation": null,
      "translation_by": null,
      "url": "https://x.com/USAmbUN/status/2117701548767625305",
      "event_id": "2026-11-01-joseph-letter-un",
      "sources": [
        {
          "title": "Post by @USAmbUN",
          "publisher": "X (@USAmbUN)",
          "url": "https://x.com/USAmbUN/status/2117701548767625305",
          "date": "2026-11-03",
          "type": "x"
        },
        {
          "title": "EEUU cuestiona petición de mediación de jefe pandillero haitiano y destaca presión de Bukele sobre bandas",
          "publisher": "Diario El Mundo",
          "url": "https://diario.elmundo.sv/el-mundo/eeuu-cuestiona-peticion-de-mediacion-de-jefe-pandillero-haitiano-y-destaca-presion-de-bukele-sobre-bandas",
          "date": "2026-11-03",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Text read from the post itself via fxtwitter API (api.fxtwitter.com), which returns the post's own text; 19:32 UTC 3 Nov. Trailing link to the AP story removed."
    },
    {
      "id": "2026-11-03-fils-aime-press-conference",
      "date": "2026-11-03",
      "speaker": "Alix Didier Fils-Aimé",
      "role": "Prime Minister of Haiti",
      "side": "haiti-government",
      "platform": "press-conference",
      "media": "video",
      "lang": "fr",
      "text": null,
      "translation": "The international force is not here to replace the state. They're here to support us. … He understands our fight. … He came to stand on the side of the Haitian people. … We are leading this fight with determination against the gangs to eradicate them. With reinforcement, the gangs won't have time to sleep. … Every armed group that is causing terror in the country, your time has almost expired.",
      "translation_by": "AP",
      "url": "https://www.clickondetroit.com/news/world/2026/11/03/haitis-prime-minister-fils-aime-speaks-out-as-concerns-over-el-salvadors-troops-deepen/",
      "event_id": "2026-11-03-fils-aime-villa-accueil",
      "sources": [
        {
          "title": "Haiti's prime minister Fils-Aimé speaks out as concerns over El Salvador's troops deepen",
          "publisher": "AP via ClickOnDetroit",
          "url": "https://www.clickondetroit.com/news/world/2026/11/03/haitis-prime-minister-fils-aime-speaks-out-as-concerns-over-el-salvadors-troops-deepen/",
          "date": "2026-11-03",
          "type": "article"
        },
        {
          "title": "Primer ministro haitiano agradece a Bukele y confirma apoyo de fuerzas especiales salvadoreñas contra pandillas",
          "publisher": "Diario El Mundo",
          "url": "https://diario.elmundo.sv/politica/primer-ministro-haitiano-agradece-a-bukele-y-confirma-apoyo-de-fuerzas-especiales-salvadorenas-contra-pandillas",
          "date": "2026-11-03",
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "Original French/Creole wording not found; language of delivery assumed French (possibly mixed with Creole, e.g. the slogan 'Gang yo pap gen dòmi nan je'). AP's English quotations in 'translation'. Diario El Mundo's Spanish adds: «¡Las bandas no podrán dormir! Gánsteres con corbata, gánsteres en sandalias: todos ellos serán objeto de sanciones» and «Nuestro objetivo es claro: acabar con el dominio de las pandillas y restaurar la autoridad del Estado». Text null by rule; kept as the Haitian government's main public endorsement."
    },
    {
      "id": "2026-11-06-bukele-where-is-this-house",
      "date": "2026-11-06",
      "speaker": "Nayib Bukele",
      "role": "President of El Salvador",
      "side": "el-salvador",
      "platform": "x",
      "media": "text",
      "lang": "ht",
      "text": "Kote kay sa a ye? \n\nBan nou adrès egzak la, n ap detwi l.",
      "translation": "Where is this house?\n\nGive us the exact address, and we will destroy it.",
      "translation_by": "The Haitian Times",
      "url": "https://x.com/nayibbukele/status/2118798429434343447",
      "event_id": "2026-11-06-400-mawozo-disarmament-offer",
      "sources": [
        {
          "title": "Post by @nayibbukele",
          "publisher": "X (@nayibbukele)",
          "url": "https://x.com/nayibbukele/status/2118798429434343447",
          "date": "2026-11-06",
          "type": "x"
        },
        {
          "title": "Mansion linked to Haiti gang leader reportedly destroyed",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/11/10/mansion-linked-haiti-gang-leader-reportedly-destroyed/",
          "date": "2026-11-10",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Text read from the post itself via fxtwitter API (api.fxtwitter.com), which returns the post's own text; 20:11 UTC 6 Nov. The API returned no quoted post or image, so the post showing Joseph's house that Bukele was answering is not identified here (it may have been a reply/quote the API did not expose)."
    },
    {
      "id": "2026-11-06-fils-aime-one-less-gang-leader",
      "date": "2026-11-06",
      "speaker": "Alix Didier Fils-Aimé",
      "role": "Prime Minister of Haiti",
      "side": "haiti-government",
      "platform": "x",
      "media": "text",
      "lang": "fr",
      "text": "Un chef de gang en moins. \nLa lutte pour libérer le pays de l’emprise des bandits se poursuit avec détermination.\n\nGang yo pap gen dòmi nan je !",
      "translation": "One less gang leader.\nThe fight to free the country from the grip of the bandits continues with determination.\n\nThe gangs will get no sleep!",
      "translation_by": "map editors (Haitian Times gives a near-identical English version)",
      "url": "https://x.com/citoyendidier/status/2118853047925551366",
      "event_id": "2026-11-05-mathias-saintil-killed",
      "sources": [
        {
          "title": "Post by @citoyendidier",
          "publisher": "X (@citoyendidier)",
          "url": "https://x.com/citoyendidier/status/2118853047925551366",
          "date": "2026-11-06",
          "type": "x"
        },
        {
          "title": "Mansion linked to Haiti gang leader reportedly destroyed",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/11/10/mansion-linked-haiti-gang-leader-reportedly-destroyed/",
          "date": "2026-11-10",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Text read from the post itself via fxtwitter API (api.fxtwitter.com), which returns the post's own text; 23:48 UTC 6 Nov. French with a closing line in Creole ('Gang yo pap gen dòmi nan je !'). Does not name Mathias Saintil; police later confirmed he was the leader killed."
    },
    {
      "id": "2026-11-09-amnesty-piquer",
      "date": "2026-11-09",
      "speaker": "Ana Piquer",
      "role": "Americas Director, Amnesty International",
      "side": "civil-society",
      "platform": "statement",
      "media": "text",
      "lang": "en",
      "text": "The Prime Minister of Haiti, Alix Didier Fils-Aimé, and the President of El Salvador, Nayib Bukele, must ensure that all operations conducted by Salvadoran forces in Haiti comply with international human rights law. The Haitian Prime Minister’s commitment not to tolerate violations must translate into effective safeguards. Both governments must make public the agreement governing the deployment and explain how they oversee the deployed forces, what rules govern the use of force, to whom they are accountable, and how people can report possible violations without fear of reprisals. … The response to gang violence must not replicate the abuses and impunity that have characterized previous interventions in Haiti.",
      "translation": null,
      "translation_by": null,
      "url": "https://www.amnesty.org/en/latest/news/2026/11/haiti-los-gobiernos-de-haiti-y-el-salvador-deben-garantizar-que-el-despliegue-militar-salvadoreno-respete-los-derechos-humanos",
      "event_id": "2026-11-09-amnesty-statement",
      "sources": [
        {
          "title": "Haiti: The governments of Haiti and El Salvador must ensure that the deployment of Salvadoran military personnel respects human rights",
          "publisher": "Amnesty International",
          "url": "https://www.amnesty.org/en/latest/news/2026/11/haiti-los-gobiernos-de-haiti-y-el-salvador-deben-garantizar-que-el-despliegue-militar-salvadoreno-respete-los-derechos-humanos",
          "date": "2026-11-09",
          "type": "report"
        }
      ],
      "confidence": "high",
      "notes": "Read on Amnesty's own English page (a Spanish version also exists; the Spanish URL slug suggests Spanish may be the drafting language). Two passages joined with …."
    },
    {
      "id": "2026-11-10-bukele-we-kept-our-promise",
      "date": "2026-11-10",
      "speaker": "Nayib Bukele",
      "role": "President of El Salvador",
      "side": "el-salvador",
      "platform": "x",
      "media": "video",
      "lang": "ht",
      "text": "Nou kenbe pwomès nou…\n\nNou detwi kay Lanmò San Jou ak katye jeneral gang 400 Mawozo a.\n\nPifò ladan yo kouri ale san yo pa menm eseye goumen.\n\nAla lach yo lach! 🥲",
      "translation": "We kept our promise…\n\nWe destroyed Lanmò San Jou's house and the headquarters of the 400 Mawozo gang.\n\nMost of them fled without even trying to fight.\n\nWhat cowards! 🥲",
      "translation_by": "The Haitian Times",
      "url": "https://x.com/nayibbukele/status/2120182485015474372",
      "event_id": "2026-11-08-400-mawozo-hq-strike",
      "sources": [
        {
          "title": "Post by @nayibbukele",
          "publisher": "X (@nayibbukele)",
          "url": "https://x.com/nayibbukele/status/2120182485015474372",
          "date": "2026-11-10",
          "type": "x"
        },
        {
          "title": "Nayib Bukele defends Haiti gang operations, blasts US diplomat over coordination concerns",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/11/11/bukele-defends-haiti-gang-operations-amid-pressure/",
          "date": "2026-11-11",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Text read from the post itself via fxtwitter API (api.fxtwitter.com), which returns the post's own text and in the Haitian Times' embed; 15:51 UTC 10 Nov, 48-second helicopter video. Instagram version reportedly captioned 'Promesas cumplidas' (search snippet only)."
    },
    {
      "id": "2026-11-10-fils-aime-hats-off",
      "date": "2026-11-10",
      "speaker": "Alix Didier Fils-Aimé",
      "role": "Prime Minister of Haiti",
      "side": "haiti-government",
      "platform": "x",
      "media": "text",
      "lang": "ht",
      "text": "Mwen salye angajman fòs salvadoryèn yo nan batay kont gang yo. Kontribisyon GSF, PNH, Fòs Lame Dayiti ak patnè entènasyonal yo pèmèt nou ranfòse operasyon sou teren an, reprann kontwòl teritwa a epi retabli otorite Leta. Chapo Prezidan Nayib Bukele @nayibbukele pou soutyen ak angajman w nan konbit nasyonal kont gang yo.\nAyiti, Salvador, GSF : menm konba, menm detèminasyon! Kolaborasyon an ap kontinye. \n\nGANG YO PAP GEN DOMI NAN JE !",
      "translation": "I salute the commitment of the Salvadoran forces in the fight against the gangs. The contribution of the GSF, the PNH, the Armed Forces of Haiti and the international partners allows us to strengthen operations on the ground, retake control of territory and restore State authority. Hats off to President Nayib Bukele @nayibbukele for your support and commitment in the national konbit against the gangs.\nHaiti, El Salvador, GSF: same fight, same determination! The collaboration will continue.\n\nTHE GANGS WILL GET NO SLEEP!",
      "translation_by": "map editors (Haitian Times gives part of it in English)",
      "url": "https://x.com/citoyendidier/status/2120280023399637493",
      "event_id": "2026-11-08-400-mawozo-hq-strike",
      "sources": [
        {
          "title": "Post by @citoyendidier",
          "publisher": "X (@citoyendidier)",
          "url": "https://x.com/citoyendidier/status/2120280023399637493",
          "date": "2026-11-10",
          "type": "x"
        },
        {
          "title": "Nayib Bukele defends Haiti gang operations, blasts US diplomat over coordination concerns",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/11/11/bukele-defends-haiti-gang-operations-amid-pressure/",
          "date": "2026-11-11",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Text read from the post itself via fxtwitter API (api.fxtwitter.com), which returns the post's own text; 22:18 UTC 10 Nov, posted after Bukele's 'Nou kenbe pwomès nou' video. 'Konbit' = collective work effort."
    },
    {
      "id": "2026-11-10-abinader-coordinate",
      "date": "2026-11-10",
      "speaker": "Luis Abinader",
      "role": "President of the Dominican Republic",
      "side": "international",
      "platform": "press-conference",
      "media": "text",
      "lang": "es",
      "text": "Creemos que, ante la polémica que se ha presentado entre la Fuerza de Supresión de Pandillas y el Ejército salvadoreño, tienen que ponerse de acuerdo, coordinar y apoyar decididamente al Ejército salvadoreño y la actitud del presidente Bukele. … Nosotros estamos colaborando con el presidente Bukele y lo apoyamos en toda la parte de logística y de inteligencia, y lo seguiremos apoyando por el trabajo que están haciendo.",
      "translation": "We believe that, given the controversy that has arisen between the Gang Suppression Force and the Salvadoran Army, they have to reach agreement, coordinate and decisively support the Salvadoran Army and President Bukele's stance. … We are collaborating with President Bukele and supporting him in all logistics and intelligence matters, and we will keep supporting him for the work they are doing.",
      "translation_by": "map editors",
      "url": "https://presidencia.gob.do/noticias/presidente-luis-abinader-expresa-respaldo-su-homologo-nayib-bukele-respecto-al-tema",
      "event_id": null,
      "sources": [
        {
          "title": "Presidente Luis Abinader expresa respaldo a su homólogo Nayib Bukele respecto al tema haitiano...",
          "publisher": "Presidencia de la República Dominicana",
          "url": "https://presidencia.gob.do/noticias/presidente-luis-abinader-expresa-respaldo-su-homologo-nayib-bukele-respecto-al-tema",
          "date": "2026-11-10",
          "type": "article"
        },
        {
          "title": "Presidente dominicano reitera respaldo a presencia salvadoreña en Haití pero pide coordinación con Fuerza multinacional",
          "publisher": "Diario El Mundo",
          "url": "https://diario.elmundo.sv/politica/presidente-dominicano-reitera-respaldo-a-presencia-salvadorena-en-haiti-pero-pide-coordinacion-con-fuerza-multinacional",
          "date": "2026-11-10",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Remarks to presidential-beat reporters in Santo Domingo, 10 Nov. First sentence from Diario El Mundo; second from the Dominican presidency's own release (El Mundo has a slightly different transcription: 'colaborando al presidente (Nayib) Bukele … toda la parte logística'). No matching event in events.js."
    },
    {
      "id": "2026-11-10-ulloa-mediation-unacceptable",
      "date": "2026-11-10",
      "speaker": "Félix Ulloa",
      "role": "Vice President of El Salvador",
      "side": "el-salvador",
      "platform": "interview",
      "media": "text",
      "lang": "es",
      "text": "O sea, es darle titularidad a la delincuencia, porque con eso lo que estás haciendo es legitimándolos cuando lo que debés hacer es decirles: ustedes lo que deben hacer es irse a la cárcel y pagar por todos los delitos que han cometido y no decirles 'bueno, vamos a ver en qué condiciones podemos hablar', eso es inaceptable. … Si no nos lo entregan, vamos a continuar ahí.",
      "translation": "In other words, it is giving standing to crime, because by doing that you are legitimising them, when what you should do is tell them: what you must do is go to prison and pay for all the crimes you have committed — not tell them 'well, let's see under what conditions we can talk'. That is unacceptable. … If they do not hand them over to us, we will stay there.",
      "translation_by": "map editors",
      "url": "https://diario.elmundo.sv/politica/vicepresidente-de-el-salvador-ve-inaceptable-considerar-mediacion-de-la-onu-con-pandillas-en-haiti",
      "event_id": null,
      "sources": [
        {
          "title": "Vicepresidente de El Salvador ve 'inaceptable' considerar mediación de la ONU con pandillas en Haití",
          "publisher": "Diario El Mundo",
          "url": "https://diario.elmundo.sv/politica/vicepresidente-de-el-salvador-ve-inaceptable-considerar-mediacion-de-la-onu-con-pandillas-en-haiti",
          "date": "2026-11-10",
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "Interview with Elena Berberana, reported 10 Nov (interview date may be earlier). Ulloa was answering Waltz's 3 Nov post on Lanmò San Jou's request for UN mediation. Wording as transcribed by Diario El Mundo."
    },
    {
      "id": "2026-11-12-bukele-stadium-base",
      "date": "2026-11-12",
      "speaker": "Nayib Bukele",
      "role": "President of El Salvador",
      "side": "el-salvador",
      "platform": "tiktok",
      "media": "video",
      "lang": "es",
      "text": "En el marco del acuerdo bilateral entre los gobiernos de Haití y El Salvador, se realizó una operación conjunta entre la Policía Nacional de Haití, las Fuerzas Armadas de Haití (FAd’H), la Task Force y las Fuerzas Especiales salvadoreñas, mediante la cual se logró recuperar el control del Estadio Sylvio Cator y asegurar sus instalaciones.\n\nDurante la operación, se descubrieron varias osamentas humanas dentro del estadio.\n\nEstableceremos una base de operaciones en el estadio para avanzar desde allí hacia los territorios controlados por las pandillas. Ahora tenemos la ventaja sobre el terreno.\n\nLes aconsejo a todos los miembros de las pandillas que abandonen la zona antes de que comience la ofensiva. Quienes elijan permanecer y combatir a nuestras fuerzas tendrán que asumir las consecuencias.",
      "translation": "Within the framework of the bilateral agreement between the governments of Haiti and El Salvador, a joint operation was carried out by the Haitian National Police, the Armed Forces of Haiti (FAd'H), the Task Force and Salvadoran Special Forces, through which control of the Sylvio Cator Stadium was recovered and its facilities secured.\n\nDuring the operation, several human skeletal remains were discovered inside the stadium.\n\nWe will establish a base of operations at the stadium to advance from there into gang-controlled territories. We now have the advantage on the ground.\n\nI advise all gang members to leave the area before the offensive begins. Those who choose to remain and fight our forces will have to assume the consequences.",
      "translation_by": "map editors (last two paragraphs match the Haitian Times' English translation)",
      "url": "https://www.tiktok.com/@nayibbukele/video/7707453316774513972",
      "event_id": "2026-11-12-stade-sylvio-cator-retaken",
      "sources": [
        {
          "title": "TikTok video by @nayibbukele",
          "publisher": "TikTok (@nayibbukele)",
          "url": "https://www.tiktok.com/@nayibbukele/video/7707453316774513972",
          "date": "2026-11-12",
          "type": "video"
        },
        {
          "title": "Haiti, Salvadoran forces retake Sylvio Cator Stadium from gangs, Bukele says",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/11/12/haiti-el-salvador-forces-retake-sylvio-cator-stadium/",
          "date": "2026-11-12",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Caption read from the TikTok page's own data (the short link tiktok.com/t/ZPL7p2VRA resolves to this video); createTime 00:55 UTC 13 Nov = evening of 12 Nov locally. Paragraph breaks added by map editors. The same text was probably also posted on X (the Haitian Times says 'social media'); no X post ID found. Spoken audio of the video not checked."
    },
    {
      "id": "2026-11-16-ulloa-agreement-not-public",
      "date": "2026-11-16",
      "speaker": "Félix Ulloa",
      "role": "Vice President of El Salvador",
      "side": "el-salvador",
      "platform": "press-conference",
      "media": "video",
      "lang": "es",
      "text": "Un operativo militar, por su propia naturaleza no se discute públicamente, no se puede revelar cuáles son las tácticas, las estrategias de las operaciones militares. … Así que no, no te vamos a decir cuál es ese convenio, no lo vamos a revelar hasta que las condiciones diplomáticas lo permitan para hacerlo público. … toda la estrategia y todo el operativo tiene una sola finalidad, traer a nuestros compatriotas.",
      "translation": "A military operation, by its very nature, is not discussed publicly; you cannot reveal the tactics or strategies of military operations. … So no, we are not going to tell you what that agreement is; we will not reveal it until diplomatic conditions allow it to be made public. … the whole strategy and the whole operation has a single purpose: to bring our compatriots home.",
      "translation_by": "map editors",
      "url": "https://diario.elmundo.sv/politica/vicepresidente-de-el-salvador-dice-no-divulgaran-acuerdo-bilateral-con-haiti-hasta-que-haya-condiciones-diplomaticas",
      "event_id": "2026-11-16-pelissier-san-salvador",
      "sources": [
        {
          "title": "Vicepresidente de El Salvador dice no divulgarán acuerdo bilateral con Haití hasta que haya condiciones diplomáticas",
          "publisher": "Diario El Mundo",
          "url": "https://diario.elmundo.sv/politica/vicepresidente-de-el-salvador-dice-no-divulgaran-acuerdo-bilateral-con-haiti-hasta-que-haya-condiciones-diplomaticas",
          "date": "2026-11-16",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Press conference after the opening of the Conferencia Internacional sobre Estado y Democracia, San Salvador, morning of 16 Nov, as transcribed by Diario El Mundo. He also said: «No era el objetivo ir a combatir las pandillas. El objetivo era ir a rescatar a nuestros compatriotas … hemos ocupado el Estadio» and «Cuando se expresan estas preocupaciones hay una agenda oculta de querer criticar a la operación nuestra»."
    },
    {
      "id": "2026-11-16-villatoro-we-leave",
      "date": "2026-11-16",
      "speaker": "Gustavo Villatoro",
      "role": "Minister of Justice and Public Security, El Salvador",
      "side": "el-salvador",
      "platform": "press-conference",
      "media": "text",
      "lang": "es",
      "text": "Si el día de mañana aparecen [los aerotécnicos desaparecidos], como lo decía el presidente Bukele, nosotros nos venimos.",
      "translation": "If tomorrow they [the missing aviation technicians] reappear, as President Bukele said, we come home.",
      "translation_by": "map editors",
      "url": "https://www.laprensani.com/2026/11/16/ultima-hora/3813165-el-salvador-retirara-sus-tropas-de-haiti-cuando-terminen-su-mision",
      "event_id": "2026-11-16-pelissier-san-salvador",
      "sources": [
        {
          "title": "El Salvador retirará sus tropas de Haití cuando terminen su misión",
          "publisher": "Deutsche Welle via La Prensa (Nicaragua)",
          "url": "https://www.laprensani.com/2026/11/16/ultima-hora/3813165-el-salvador-retirara-sus-tropas-de-haiti-cuando-terminen-su-mision",
          "date": "2026-11-16",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Said to reporters at the same San Salvador event attended by Haitian Justice Minister Patrick Pélissier. Bracketed words are DW's insertion. Pélissier's own remarks (YSKL interview, Infobae) are reported only in Spanish rendering ('La situación está cambiando'; 'Hasta ahora no hay bajas reportadas por el Gobierno'), original language unknown, so not entered."
    },
    {
      "id": "2026-11-17-bukele-i-hear-you",
      "date": "2026-11-17",
      "speaker": "Nayib Bukele",
      "role": "President of El Salvador",
      "side": "el-salvador",
      "platform": "x",
      "media": "video",
      "lang": "ht",
      "text": "Mwen pa t janm atann yon bagay konsa.\n\nMwen tande nou byen fò, byen klè.\n\nMwen renmen nou tou.\n\nN ap triyonfe. Bondye ap ban nou laviktwa.",
      "translation": "I never expected something like this.\n\nI hear you loud and clear.\n\nI love you too.\n\nWe will triumph. God will give us victory.",
      "translation_by": "The Haitian Times",
      "url": "https://x.com/nayibbukele/status/2122852551926141400",
      "event_id": "2026-11-17-merci-bukele-march",
      "sources": [
        {
          "title": "Post by @nayibbukele",
          "publisher": "X (@nayibbukele)",
          "url": "https://x.com/nayibbukele/status/2122852551926141400",
          "date": "2026-11-17",
          "type": "x"
        },
        {
          "title": "Bukele strikes gang leader's home on Vertières Day",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/11/18/bukele-strikes-gang-leader-home-vertieres-day/",
          "date": "2026-11-18",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Text read from the post itself via fxtwitter API (api.fxtwitter.com), which returns the post's own text; 00:41 UTC 18 Nov = evening of 17 Nov locally, with a 90-second video of the marches. The post does NOT contain 'Mwen renmen nou tou…' as its opening as the events file implies; the exact order is 'Mwen pa t janm atann…', 'Mwen tande nou byen fò, byen klè', 'Mwen renmen nou tou'."
    },
    {
      "id": "2026-11-17-ohchr-hurtado",
      "date": "2026-11-17",
      "speaker": "Marta Hurtado",
      "role": "Spokesperson, UN Office of the High Commissioner for Human Rights",
      "side": "international",
      "platform": "press-conference",
      "media": "video",
      "lang": "en",
      "text": "The Government needs to ensure that all security operations are firmly grounded in and conducted in compliance with international human rights law.",
      "translation": null,
      "translation_by": null,
      "url": "https://news.un.org/en/story/2026/11/1168823",
      "event_id": "2026-11-17-ohchr-warning",
      "sources": [
        {
          "title": "UN News story on OHCHR Haiti briefing",
          "publisher": "UN News",
          "url": "https://news.un.org/en/story/2026/11/1168823",
          "date": "2026-11-17",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Geneva briefing as quoted by UN News. High Commissioner Volker Türk's call to forces 'whether under the Gang Suppression Force – or outside its framework' is reported by UN News only in indirect speech, so not entered as text."
    },
    {
      "id": "2026-11-18-bukele-vertieres-gift",
      "date": "2026-11-18",
      "speaker": "Nayib Bukele",
      "role": "President of El Salvador",
      "side": "el-salvador",
      "platform": "x",
      "media": "video",
      "lang": "ht",
      "text": "Kado mwen pou pèp ayisyen an nan anivèsè Batay Vètyè a ❤️",
      "translation": "My gift to the Haitian people on the anniversary of the Battle of Vertières ❤️",
      "translation_by": "AP / The Haitian Times",
      "url": "https://x.com/nayibbukele/status/2123060372026331180",
      "event_id": "2026-11-18-canaan-jeff-mansion-strike",
      "sources": [
        {
          "title": "Post by @nayibbukele",
          "publisher": "X (@nayibbukele)",
          "url": "https://x.com/nayibbukele/status/2123060372026331180",
          "date": "2026-11-18",
          "type": "x"
        },
        {
          "title": "El Salvador's president confirms and celebrates attack on home of key Haitian gang leader",
          "publisher": "AP via WRAL",
          "url": "https://www.wral.com/news/ap/4397a-el-salvadors-president-confirms-and-celebrates-attack-on-home-of-key-haitian-gang-leader/",
          "date": "2026-11-18",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Text read from the post itself via fxtwitter API (api.fxtwitter.com), which returns the post's own text; 14:26 UTC 18 Nov, 49-second strike video. The caption names neither Jeff Larose nor Canaan."
    },
    {
      "id": "2026-11-22-bukele-three-heroes",
      "date": "2026-11-22",
      "speaker": "Nayib Bukele",
      "role": "President of El Salvador",
      "side": "el-salvador",
      "platform": "x",
      "media": "text",
      "lang": "es",
      "text": "Hoy quiero hablarles de tres héroes salvadoreños que perdieron la vida mientras cumplían una misión lejos de nuestra patria. Tres miembros de nuestra Fuerza Armada que viajaron a Haití con un propósito: rescatar a cuatro de sus compañeros que habían sido secuestrados por pandillas haitianas. Lamentablemente, una explosión accidental durante esa misión les arrebató la vida.",
      "translation": "Today I want to tell you about three Salvadoran heroes who lost their lives while carrying out a mission far from our homeland. Three members of our Armed Forces who travelled to Haiti with one purpose: to rescue four of their comrades who had been kidnapped by Haitian gangs. Sadly, an accidental explosion during that mission took their lives.",
      "translation_by": "map editors",
      "url": "https://x.com/nayibbukele/status/2124679341732941992",
      "event_id": "2026-11-22-bukele-fallen-soldiers-may-leave",
      "sources": [
        {
          "title": "Post by @nayibbukele",
          "publisher": "X (@nayibbukele)",
          "url": "https://x.com/nayibbukele/status/2124679341732941992",
          "date": "2026-11-22",
          "type": "x"
        },
        {
          "title": "Estados Unidos lamenta muerte de tres soldados salvadoreños en Haití",
          "publisher": "elsalvador.com",
          "url": "https://elsalvador.com/noticias/nacional/estados-unidos-lamenta-muertes-soldados/1305417/2026",
          "date": "2026-11-23",
          "type": "article"
        },
        {
          "title": "El Salvador's leader Bukele reveals how 3 Salvadoran soldiers died fighting gangs in Haiti",
          "publisher": "Associated Press (via KSAT)",
          "url": "https://www.ksat.com/news/world/2026/11/23/el-salvadors-leader-bukele-reveals-how-3-salvadoran-soldiers-died-fighting-gangs-in-haiti/",
          "date": "2026-11-23",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Opening of a long post (about 4,000 characters), read from the post itself via api.fxtwitter.com; 01:40 UTC 23 Nov, 19:40 on 22 Nov in El Salvador, with one photo. Corrected 24 Nov: the earlier card joined excerpts that, in the post, belong to the corporals' earlier drone test in El Salvador, not to their deaths."
    },
    {
      "id": "2026-11-24-fils-aime-right-to-be-protected",
      "date": "2026-11-24",
      "speaker": "Alix Didier Fils-Aimé",
      "role": "Prime Minister of Haiti",
      "side": "haiti-government",
      "platform": "x",
      "media": "text",
      "lang": "fr",
      "text": "L'accord entre Haïti et le Salvador doit être considéré dans le contexte de l'urgence sécuritaire nationale. Le respect des droits humains et la transparence doivent accompagner toute opération, mais ils ne doivent pas devenir un prétexte pour ignorer le droit des Haïtiens à être protégés et à retrouver leur liberté. La population haïtienne a aussi droit à une vie sans peur, sans terreur et sans domination des gangs.",
      "translation": "The agreement between Haiti and El Salvador must be seen in the context of the national security emergency. Respect for human rights and transparency must accompany every operation, but they must not become a pretext for ignoring Haitians' right to be protected and to regain their freedom. The Haitian people also have the right to a life without fear, without terror and without the rule of the gangs.",
      "translation_by": "map editors",
      "url": "https://x.com/citoyendidier/status/2125307647700189202",
      "event_id": "2026-11-24-fils-aime-amnesty-exchange",
      "sources": [
        {
          "title": "Post by @citoyendidier",
          "publisher": "X (@citoyendidier)",
          "url": "https://x.com/citoyendidier/status/2125307647700189202",
          "date": "2026-11-24",
          "type": "x"
        },
        {
          "title": "Human Rights Groups Finger-Wag at Haiti for Anti-Gang Deal with El Salvador",
          "publisher": "Breitbart",
          "url": "https://www.breitbart.com/latin-america/2026/11/25/human-rights-groups-finger-wag-at-haiti-for-anti-gang-deal-with-el-salvador/",
          "date": "2026-11-25",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Read through the api.fxtwitter.com mirror of the post, not on x.com (19:16 UTC), and embedded in the Breitbart page. The closing sentences of a longer post, complete as quoted."
    },
    {
      "id": "2026-11-24-amnesty-publish-the-agreement",
      "date": "2026-11-24",
      "speaker": "Amnesty International (Americas)",
      "role": "Human rights organisation",
      "side": "civil-society",
      "platform": "x",
      "media": "text",
      "lang": "fr",
      "text": "Monsieur le Premier ministre, Nous nous réjouissons de constater que vous répondez publiquement à nos appels en faveur de la protection de la population haïtienne, en particulier des enfants. Nous vous exhortons à rendre public l'accord de coopération bilatéral conclu avec le Salvador. … La sécurité et les droits humains ne sont pas opposés, mais complémentaires et indissociables. … La transparence des opérations de sécurité, y compris l'utilisation de drones, la participation de la société civile, l'accès à la justice et la fin de l'impunité sont des conditions indispensables pour garantir une sécurité durable.",
      "translation": "Prime Minister, we are glad to see you answer publicly our calls for the protection of the Haitian people, children in particular. We urge you to make public the bilateral cooperation agreement concluded with El Salvador. … Security and human rights are not opposed; they are complementary and inseparable. … Transparency of security operations, including the use of drones, the participation of civil society, access to justice and an end to impunity are indispensable conditions for lasting security.",
      "translation_by": "map editors",
      "url": "https://x.com/AmnistiaOnline/status/2125379872516116525",
      "event_id": "2026-11-24-fils-aime-amnesty-exchange",
      "sources": [
        {
          "title": "Post by @AmnistiaOnline",
          "publisher": "X (@AmnistiaOnline)",
          "url": "https://x.com/AmnistiaOnline/status/2125379872516116525",
          "date": "2026-11-25",
          "type": "x"
        },
        {
          "title": "Human Rights Groups Finger-Wag at Haiti for Anti-Gang Deal with El Salvador",
          "publisher": "Breitbart",
          "url": "https://www.breitbart.com/latin-america/2026/11/25/human-rights-groups-finger-wag-at-haiti-for-anti-gang-deal-with-el-salvador/",
          "date": "2026-11-25",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Read through the api.fxtwitter.com mirror of the post, not on x.com. Posted 00:03 UTC on 25 Nov, the evening of 24 Nov in the Americas, as a reply quoting the Prime Minister's post. Excerpt; cuts marked."
    },
    {
      "id": "2026-11-29-bukele-bann-kapon-ultimatum",
      "date": "2026-11-29",
      "speaker": "Nayib Bukele",
      "role": "President of El Salvador",
      "side": "el-salvador",
      "platform": "x",
      "media": "video",
      "lang": "ht",
      "text": "Sanble gang yo ann Ayiti se jis yon bann kapon ki sèlman goumen ak sivil inosan, timoun ak granmoun aje. Yo pa vle goumen ak vrè gèrye.\n\nYo jis ap kache, ap tann nou ale.\n\nMen yon pwopozisyon: lage zam nou, kite gang yo, kouri, remèt nou teknisyen nou yo vivan, epi n ap ale.\n\nSinon, sa ki vini apre a p ap bèl.",
      "translation": "It seems the gangs in Haiti are just a bunch of cowards who only fight innocent civilians, children and the elderly. They don't want to fight real warriors.\n\nThey are just hiding, waiting for us to leave.\n\nHere is a proposal: lay down your weapons, leave the gangs, run, hand over our technicians alive, and we will leave.\n\nOtherwise, what comes next won't be pretty.",
      "translation_by": "Al Jazeera and Breitbart, joined by the map editors",
      "url": "https://x.com/nayibbukele/status/2127053446708691197",
      "event_id": "2026-11-29-bukele-ultimatum-to-gangs",
      "sources": [
        {
          "title": "Post by @nayibbukele",
          "publisher": "X (@nayibbukele)",
          "url": "https://x.com/nayibbukele/status/2127053446708691197",
          "date": "2026-11-29",
          "type": "x"
        },
        {
          "title": "Bukele threatens Haitian gang members if they do not surrender",
          "publisher": "Al Jazeera",
          "url": "https://aljazeera.com/news/2026/11/29/bukele-threatens-haitian-gang-members-if-they-do-not-surrender",
          "date": "2026-11-29",
          "type": "article"
        },
        {
          "title": "Bukele Urges Haiti Gangs to Disarm, Hand Over Missing Salvadoran Personnel",
          "publisher": "Latin Times",
          "url": "https://www.latintimes.com/bukele-haiti-gangs-disarm-missing-salvadoran-personnel-602021",
          "date": "2026-11-30",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Read through the api.fxtwitter.com mirror of the post, not on x.com (14:53 UTC). The complete post. Press embeds cut off before the last line ('Sinon…'), which was read only on the mirror; it matches EFE's Spanish ('de lo contrario, lo que viene después no será bonito'). 'Here is a proposal' is the map editors' rendering. The video was not viewed."
    },
    {
      "id": "2026-11-30-bukele-96-relieved",
      "date": "2026-11-30",
      "speaker": "Nayib Bukele",
      "role": "President of El Salvador",
      "side": "el-salvador",
      "platform": "x",
      "media": "video",
      "lang": "es",
      "text": "Como lo prometimos:\n\nSe les explicó a todos nuestros militares desplegados en Haití que la misión era voluntaria. … De los 2,500 militares desplegados en Haití, 96 decidieron regresar y todos ellos ya están en El Salvador.\n\nAsimismo, preguntamos quiénes querían ser desplegados en Haití. Se presentaron 5,119 voluntarios de todas las ramas de nuestra Fuerza Armada. … Los 96 relevos ya están en Haití junto a sus compañeros.\n\nDios los bendiga y los proteja a todos.",
      "translation": "As we promised:\n\nIt was explained to all our soldiers deployed in Haiti that the mission was voluntary. … Of the 2,500 soldiers deployed in Haiti, 96 decided to return and all of them are already in El Salvador.\n\nWe also asked who wanted to be deployed to Haiti. 5,119 volunteers from all branches of our Armed Forces came forward. … The 96 replacements are already in Haiti with their comrades.\n\nGod bless and protect them all.",
      "translation_by": "map editors",
      "url": "https://x.com/nayibbukele/status/2127509378894844008",
      "event_id": "2026-11-30-96-soldiers-relieved",
      "sources": [
        {
          "title": "Post by @nayibbukele",
          "publisher": "X (@nayibbukele)",
          "url": "https://x.com/nayibbukele/status/2127509378894844008",
          "date": "2026-11-30",
          "type": "x"
        },
        {
          "title": "Gobierno salvadoreño releva a 96 militares de la misión en Haití",
          "publisher": "Diario El Mundo",
          "url": "https://diario.elmundo.sv/nacionales/gobierno-salvadoreno-releva-a-96-militares-de-la-mision-en-haiti",
          "date": "2026-11-30",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Read through the api.fxtwitter.com mirror of the post, not on x.com (21:05 UTC); the same text is embedded by elsalvador.com and Diario El Mundo. Excerpt of a longer post; cuts marked."
    },
    {
      "id": "2026-11-30-fils-aime-blok-maranata",
      "date": "2026-11-30",
      "speaker": "Alix Didier Fils-Aimé",
      "role": "Prime Minister of Haiti",
      "side": "haiti-government",
      "platform": "x",
      "media": "text",
      "lang": "ht",
      "text": "Fòs lòd yo lanse yon gwo operasyon maten an. Depi 3zè Nou pran kontwòl Blòk Maranata anndan fyèf Chèf Gang Ti Lapli.\nOperasyon yo pap kanpe\nLapolis, Lame, FRG ak militè Salvadoryen yo ap kontinye trake bandi nan tout rakwen nan peyi a.\n\nGang yo pap gen dòmi nan Je.",
      "translation": "The forces of order launched a major operation this morning. Since 3 o'clock we have taken control of the Maranata block inside the stronghold of gang chief Ti Lapli. The operations will not stop. The police, the army, the GSF and the Salvadoran soldiers are continuing to track down bandits in every corner of the country. The gangs will get no sleep.",
      "translation_by": "map editors",
      "url": "https://x.com/citoyendidier/status/2127376865450926588",
      "event_id": "2026-11-30-grand-ravine-maranatha-raid",
      "sources": [
        {
          "title": "Post by @citoyendidier",
          "publisher": "X (@citoyendidier)",
          "url": "https://x.com/citoyendidier/status/2127376865450926588",
          "date": "2026-11-30",
          "type": "x"
        },
        {
          "title": "Haiti Police Seize Cache of Weapons, Kill Bandits in Raid on Gang Stronghold",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/11/30/haiti-police-seize-25-firearms-martissant-grand-ravine-raid/",
          "date": "2026-11-30",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Read through the api.fxtwitter.com mirror of the post, not on x.com (12:19 UTC). The complete post, as posted."
    },
    {
      "id": "2026-12-02-fils-aime-batay-la-chanje-faz",
      "date": "2026-12-02",
      "speaker": "Alix Didier Fils-Aimé",
      "role": "Prime Minister of Haiti",
      "side": "haiti-government",
      "platform": "x",
      "media": "text",
      "lang": "ht",
      "text": "PNH, LAME, TAS FÒS LA AK SOLDA SALVADORYEN YO AP MACHE SOU BANDI YO NAN KAFOU.\nkonsolidasyon espas ke nou rekipere yo se kle batay la.\n…\nMwen pran angajman poum batay bò kote popilasyon an, pou Leta eradike tout gang ki nan peyi a.\nKomanse nan G1, G9 rive sou viv ansanm map di nou batay la chanje faz.\nGang pa dwe alèz\nGang pap gen domi nan Je",
      "translation": "The PNH, the Army, the Task Force and the Salvadoran soldiers are marching on the bandits in Carrefour. Consolidating the areas we have recovered is the key to the battle. … I commit to fighting alongside the population, so that the State eradicates every gang in the country. From G1 and G9 through to Viv Ansanm, I tell you the battle is changing phase. Gangs must not be at ease. Gangs will get no sleep.",
      "translation_by": "map editors",
      "url": "https://x.com/citoyendidier/status/2128194852626092535",
      "event_id": "2026-12-02-carrefour-sea-landing-killick-base",
      "sources": [
        {
          "title": "Post by @citoyendidier",
          "publisher": "X (@citoyendidier)",
          "url": "https://x.com/citoyendidier/status/2128194852626092535",
          "date": "2026-12-02",
          "type": "x"
        },
        {
          "title": "Haiti launches new operation in gang-controlled territory",
          "publisher": "AFP (via Jamaica Observer)",
          "url": "https://www.jamaicaobserver.com/2026/12/02/haiti-launches-new-operation-gang-controlled-territory/",
          "date": "2026-12-02",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Read through the api.fxtwitter.com mirror of the post, not on x.com (18:29 UTC). Two lines on police and army recruitment programmes are cut, marked …. AFP renders 'TAS FÒS LA' (the Task Force) as 'foreign mercenaries' and 'batay la chanje faz' as 'The battle has entered a new phase'; those are AFP's renderings."
    },
    {
      "id": "2026-12-03-bukele-nou-fek-komanse",
      "date": "2026-12-03",
      "speaker": "Nayib Bukele",
      "role": "President of El Salvador",
      "side": "el-salvador",
      "platform": "x",
      "media": "video",
      "lang": "ht",
      "text": "Yè a, nan yon operasyon konjwen ant Polis Nasyonal Dayiti, Task Force la, Gad Kòt Dayiti ak fòs Salvadò yo, nou te fè yon asò pa lanmè pou pran epi sekirize santral elektrik la ak katye jeneral Gad Kòt la nan zòn Kafou.\n\nLènmi yo te louvri dife sou nou, men nou te netralize tout menas yo.\n\nYo te di pèsonn pa t ka antre nan baz gang yo nan Kafou, men kounye a li klè yo pa ka kenbe tèt ak fòs nou yo.\n\nNou fèk kòmanse…",
      "translation": "Yesterday, in a joint operation between the Haitian National Police, the Task Force, the Haitian Coast Guard and Salvadoran forces, we carried out an assault by sea to take and secure the power plant and the Coast Guard headquarters in the Carrefour area.\n\nThe enemy opened fire on us, but we neutralized all threats.\n\nThey said no one could enter their gang base in Carrefour, but now it's clear they can't stand up to our forces.\n\nWe're just getting started…",
      "translation_by": "Associated Press; first sentence by the map editors",
      "url": "https://x.com/nayibbukele/status/2128474655497371762",
      "event_id": "2026-12-02-carrefour-sea-landing-killick-base",
      "sources": [
        {
          "title": "Post by @nayibbukele",
          "publisher": "X (@nayibbukele)",
          "url": "https://x.com/nayibbukele/status/2128474655497371762",
          "date": "2026-12-03",
          "type": "x"
        },
        {
          "title": "Bukele anuncia operativo conjunto en Haití",
          "publisher": "elsalvador.com",
          "url": "https://www.elsalvador.com/noticias/internacional/haiti-operativo-pandillas-nayib-bukele/1306919/2026/",
          "date": "2026-12-03",
          "type": "article"
        },
        {
          "title": "Forces snatch critical territory back from Haitian gangs as many celebrate",
          "publisher": "Associated Press (via WSLS)",
          "url": "https://www.wsls.com/news/world/2026/12/03/forces-snatch-critical-territory-back-from-haitian-gangs-as-many-celebrate/",
          "date": "2026-12-03",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Read through the api.fxtwitter.com mirror of the post, not on x.com (13:01 UTC); the same text is embedded by elsalvador.com. The complete post. There is no Spanish original: 'Apenas comenzamos' in the press is a translation. The post says 'Task Force la' and does not name Vectus Global. These are his claims; no casualty figures were given."
    },
    {
      "id": "2026-12-03-bukele-what-we-did-yesterday",
      "date": "2026-12-03",
      "speaker": "Nayib Bukele",
      "role": "President of El Salvador",
      "side": "el-salvador",
      "platform": "x",
      "media": "video",
      "lang": "ht",
      "text": "Sa a se sa nou te fè yè.",
      "translation": "This is what we did yesterday.",
      "translation_by": "map editors",
      "url": "https://x.com/nayibbukele/status/2128606310879162774",
      "event_id": "2026-12-02-carrefour-sea-landing-killick-base",
      "sources": [
        {
          "title": "Post by @nayibbukele",
          "publisher": "X (@nayibbukele)",
          "url": "https://x.com/nayibbukele/status/2128606310879162774",
          "date": "2026-12-03",
          "type": "x"
        },
        {
          "title": "Bukele publica video del operativo en Haití",
          "publisher": "elsalvador.com",
          "url": "https://www.elsalvador.com/noticias/nacional/bukele-video-operativo-haiti/1307054/2026/",
          "date": "2026-12-03",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Read through the api.fxtwitter.com mirror of the post, not on x.com (21:44 UTC), quoting his earlier post. The video was not viewed; the press describes an animated reconstruction of troops and armoured vehicles leaving the Sylvio Cator stadium for the port and landing at Carrefour."
    }
  ],
  "control_areas": [
    {
      "name": "Downtown: Stade Sylvio Cator",
      "as_of": "2026-11-12",
      "status": "liberated",
      "share": null,
      "polygon": [
        [
          [
            18.5393,
            -72.3445
          ],
          [
            18.5395,
            -72.3395
          ],
          [
            18.534,
            -72.3393
          ],
          [
            18.5338,
            -72.3443
          ]
        ]
      ],
      "sources": [
        {
          "title": "Haiti, El Salvador forces retake Sylvio Cator stadium",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/11/12/haiti-el-salvador-forces-retake-sylvio-cator-stadium/",
          "date": "2026-11-12",
          "type": "article"
        },
        {
          "title": "Haitian police retake national stadium from gangs after two years",
          "publisher": "France 24",
          "url": "https://www.france24.com/en/americas/20261113-haitian-police-retake-national-stadium-from-gangs-after-two-years",
          "date": "2026-11-13",
          "type": "article"
        },
        {
          "title": "Salvadoran soldiers take position at the Sylvio Cator stadium",
          "publisher": "Le Nouvelliste",
          "url": "https://lenouvelliste.com/article/273831/salvadoran-soldiers-take-position-at-the-sylvio-cator-stadium",
          "date": "2026-11-13",
          "type": "article"
        }
      ],
      "confidence": "high",
      "notes": "Retaken on 12 Nov by the PNH, Task Force, FAd'H and Salvadoran special forces after gangs had held it since February 2024; police said they took 'full control' and handed security to Salvadoran soldiers, who use it as a forward base. Outline covers the stadium and its immediate blocks only; the rest of downtown is still contested."
    },
    {
      "name": "Downtown: Stade Sylvio Cator",
      "as_of": "2026-11-18",
      "status": "liberated",
      "share": null,
      "polygon": [
        [
          [
            18.543,
            -72.3475
          ],
          [
            18.5432,
            -72.3425
          ],
          [
            18.5395,
            -72.3395
          ],
          [
            18.534,
            -72.3393
          ],
          [
            18.5338,
            -72.3443
          ],
          [
            18.5395,
            -72.348
          ]
        ]
      ],
      "sources": [
        {
          "title": "Haiti, El Salvador forces retake Sylvio Cator stadium",
          "publisher": "The Haitian Times",
          "url": "https://haitiantimes.com/2026/11/12/haiti-el-salvador-forces-retake-sylvio-cator-stadium/",
          "date": "2026-11-12",
          "type": "article"
        },
        {
          "title": "Haitian police retake national stadium from gangs after two years",
          "publisher": "France 24",
          "url": "https://www.france24.com/en/americas/20261113-haitian-police-retake-national-stadium-from-gangs-after-two-years",
          "date": "2026-11-13",
          "type": "article"
        }
      ],
      "confidence": "medium",
      "notes": "Extended to the Électricité d'Haïti headquarters, which The Haitian Times says Salvadoran forces helped retake alongside the PNH, Task Force and FAd'H (no date given; dated here to the report). The EDH coordinates are approximate and unverified. Outline approximate."
    }
  ],
  "territory": [
    {
      "name": "Santo / Croix-des-Missions corridor (incl. 'Las Vegas' and 'Dyo' corridors)",
      "gang": "Chen Mechan (leader Claudy Célestin), Viv Ansanm",
      "status": "contested",
      "lat": 18.583,
      "lon": -72.248,
      "radius_km": 2.5,
      "as_of": "2026-11-05",
      "source_url": "https://www.latintimes.com/haiti-salvadoran-technicians-missing-vehicle-found-600954",
      "notes": "Site of the 18 Oct ambush. PNH/GSF offensive from 18-21 Oct; PNH, GSF and Salvadoran troops searched Santo on 2 Nov and reported no resistance, but no source says the state holds the area permanently. 'Las Vegas' is described as Chen Mechan's bastion (El Mundo/EFE, 22 Oct); its exact location is not known to me."
    },
    {
      "name": "Croix-des-Bouquets (400 Mawozo stronghold)",
      "gang": "400 Mawozo (leader Wilson Joseph, 'Lanmò San Jou'), Viv Ansanm",
      "status": "contested",
      "lat": 18.5768,
      "lon": -72.2263,
      "radius_km": 4,
      "as_of": "2026-11-10",
      "source_url": "https://haitiantimes.com/2026/11/10/mansion-linked-haiti-gang-leader-reportedly-destroyed/",
      "notes": "Joseph's mansion / gang HQ struck on 8 Nov (up to 20 killed). Gang members including Joseph reportedly fled to Carrefour afterwards (unconfirmed). Gang has offered dialogue/disarmament. 400 Mawozo also taxes the main road east of the capital (AP, 18 Nov). InSight Crime estimate: ~300 members (via Latin Times)."
    },
    {
      "name": "Plaine du Cul-de-Sac (wider plain)",
      "gang": "400 Mawozo, Chen Mechan, Taliban (Viv Ansanm factions)",
      "status": "contested",
      "lat": 18.6,
      "lon": -72.2,
      "radius_km": 8,
      "as_of": "2026-11-11",
      "source_url": "https://acleddata.com/expert-comment/el-salvadors-military-deployment-haiti-boosting-anti-gang-efforts",
      "notes": "Main theatre of operations since 18 Oct. Per Wikipedia (Territory of Viv Ansanm), at least 613 people died in intra-gang fighting over the plain between 6 March and 31 July 2026."
    },
    {
      "name": "Canaan",
      "gang": "Taliban / Canaan gang (leader Jeff Larose, 'Jeff Gwo Lwa'), Viv Ansanm; allied with 5 Segonn and 400 Mawozo",
      "status": "gang-held",
      "lat": 18.648,
      "lon": -72.27,
      "radius_km": 4,
      "as_of": "2026-11-18",
      "source_url": "https://www.wral.com/news/ap/4397a-el-salvadors-president-confirms-and-celebrates-attack-on-home-of-key-haitian-gang-leader/",
      "notes": "Larose's mansion hit by Salvadoran helicopters on 18 Nov; no ground presence reported ('hard to reach by land', per ICG's Diego Da Rin). Gang has 'a couple hundred members' and tolls the main road north of the capital (RN1). Canaan-based groups attacked Arcahaie in early November."
    },
    {
      "name": "Cité Soleil – Boston sector / Carrefour Drouillard",
      "gang": "Boston gang (leader Mathias Saintil, killed 5 Nov 2026), Viv Ansanm",
      "status": "contested",
      "lat": 18.5786,
      "lon": -72.3353,
      "radius_km": 1.5,
      "as_of": "2026-11-06",
      "source_url": "https://diario.elmundo.sv/el-mundo/muere-poderoso-jefe-pandillero-durante-operativo-con-drones-en-haiti",
      "notes": "Leader and ~26 members reportedly killed in drone operations around 5 Nov (ACLED). No source reports state forces holding ground here; gang reportedly ~100 members per a 2024 UN report."
    },
    {
      "name": "Cité Soleil – Brooklyn",
      "gang": "'Brooklyn' gang (leader not named in source)",
      "status": "gang-held",
      "lat": 18.583,
      "lon": -72.34,
      "radius_km": 1.2,
      "as_of": "2026-11-17",
      "source_url": "https://news.un.org/en/story/2026/11/1168823",
      "notes": "OHCHR: the gang's leader allegedly prepared a municipal candidate list; two residents who denounced it were shot dead. Coordinates approximate."
    },
    {
      "name": "Cité Soleil – Route Soleil 9",
      "gang": "Unnamed gang positions",
      "status": "contested",
      "lat": 18.588,
      "lon": -72.32,
      "radius_km": 0.8,
      "as_of": "2026-10-06",
      "source_url": "https://gangsuppressionforce.org/",
      "notes": "GSF search-and-clear raid on 6 Oct 2026 (2 killed, 2 arrested). Coordinates approximate."
    },
    {
      "name": "Tabarre (Kraze Baryè-influenced areas)",
      "gang": "Kraze Baryè (leader Vitel'Homme Innocent)",
      "status": "contested",
      "lat": 18.5786,
      "lon": -72.27,
      "radius_km": 2.5,
      "as_of": "2026-10-31",
      "source_url": "https://gangsuppressionforce.org/",
      "notes": "GSF patrol fired on at an illegal checkpoint in Kraze Baryè territory on 22 Jul; large GSF barricade-clearing operation on 5 Oct. Since 30 Oct the Salvadoran contingent has an encampment in Tabarre near the US embassy; the GSF's Camp Vertières is on Boulevard du 15 Octobre."
    },
    {
      "name": "Stade Sylvio Cator",
      "gang": "Previously gang-held since February 2024 (gang not named in sources read)",
      "status": "retaken",
      "lat": 18.5366,
      "lon": -72.342,
      "radius_km": 0.3,
      "as_of": "2026-11-12",
      "source_url": "https://haitiantimes.com/2026/11/12/haiti-el-salvador-forces-retake-sylvio-cator-stadium/",
      "notes": "Retaken 12 Nov by PNH, Task Force, FAd'H and Salvadoran special forces; now a Salvadoran forward base with 20+ armoured vehicles."
    },
    {
      "name": "Électricité d'Haïti (EDH) headquarters",
      "gang": "Previously gang-held (gang not named)",
      "status": "retaken",
      "lat": 18.541,
      "lon": -72.345,
      "radius_km": 0.2,
      "as_of": "2026-11-18",
      "source_url": "https://haitiantimes.com/2026/11/18/bukele-strikes-gang-leader-home-vertieres-day/",
      "notes": "The Haitian Times says Salvadoran forces helped retake the EDH headquarters alongside PNH, Task Force and FAd'H; no date given. Coordinates are my approximate recollection of the downtown head office and should be verified before plotting as a landmark."
    },
    {
      "name": "Downtown Port-au-Prince (centre-ville)",
      "gang": "Viv Ansanm coalition (leader Jimmy 'Barbecue' Chérizier)",
      "status": "contested",
      "lat": 18.543,
      "lon": -72.339,
      "radius_km": 1.5,
      "as_of": "2026-11-12",
      "source_url": "https://ticotimes.net/2026/11/13/bukele-haiti-stadium-base-sylvio-cator",
      "notes": "Described as gang-controlled in a CNN report of 15 Oct 2026 (via Wikipedia). Since 12 Nov Salvadoran troops hold the stadium and Bukele has announced an offensive 'into gang-controlled territories' from there, warning gang members to leave. Estimates of gang control of the metro area vary: ~90% (UN/GSF), 'more than 80%' (Al Jazeera, Haitian justice minister), ~70% (AP, Nov 2026)."
    },
    {
      "name": "Martissant",
      "gang": "Not named in sources read",
      "status": "contested",
      "lat": 18.529,
      "lon": -72.36,
      "radius_km": 1.5,
      "as_of": "2026-11-10",
      "source_url": "https://haitiantimes.com/2026/11/11/bukele-defends-haiti-gang-operations-amid-pressure/",
      "notes": "Security operations reported on 10 Nov, no detail. Which gang holds the area was not stated in any source I read for this period."
    },
    {
      "name": "Carrefour",
      "gang": "Ti Bwa / gang of Christ-Roi 'Krisla' Chéry, Viv Ansanm",
      "status": "gang-held",
      "lat": 18.534,
      "lon": -72.409,
      "radius_km": 4,
      "as_of": "2026-11-10",
      "source_url": "https://haitiantimes.com/2026/11/10/mansion-linked-haiti-gang-leader-reportedly-destroyed/",
      "notes": "Haitian Times: Carrefour 'is controlled by Christ-Roi Krisla Chéry'; 400 Mawozo members reportedly fled there after 8 Nov (unconfirmed). Krisla posted a defiant video on 21 Oct."
    },
    {
      "name": "Kenscoff / Furcy",
      "gang": "Viv Ansanm-linked groups (not named)",
      "status": "contested",
      "lat": 18.45,
      "lon": -72.285,
      "radius_km": 5,
      "as_of": "2026-11-06",
      "source_url": "https://haitiantimes.com/2026/11/07/haitians-rally-behind-bukele-salvadoran-troops-gangs/",
      "notes": "Gang attack on 23 Aug 2026 killed at least 47. PM said on 3 Nov that interventions were under way in Kenscoff and Gressier; displaced residents at the 6 Nov march asked Bukele to 'go to Furcy, go to Kenscoff, go to Ti Miska, Kay Jak'."
    },
    {
      "name": "Gressier",
      "gang": "Not named in sources read",
      "status": "contested",
      "lat": 18.54,
      "lon": -72.527,
      "radius_km": 4,
      "as_of": "2026-11-03",
      "source_url": "https://diario.elmundo.sv/politica/primer-ministro-haitiano-agradece-a-bukele-y-confirma-apoyo-de-fuerzas-especiales-salvadorenas-contra-pandillas",
      "notes": "PM Fils-Aimé named Gressier as an area where security interventions were already under way (3 Nov)."
    },
    {
      "name": "Arcahaie / Bercy / Cabaret",
      "gang": "Local Cabaret-Bercy gang (chief 'Galaxie', reportedly killed 29 Oct) and Canaan-based groups",
      "status": "contested",
      "lat": 18.75,
      "lon": -72.455,
      "radius_km": 7,
      "as_of": "2026-11-07",
      "source_url": "https://nago.tv/en/news/l-operation-policiere-tue-le-chef-d-une-bande-criminelle-a-bercy",
      "notes": "PNH and the Arcahaie self-defence brigade hit Bercy on 29 Oct; gangs attacked Arcahaie 31 Oct-2 Nov (16 reported killed, low confidence). OHCHR projects critical acute malnutrition in Cabaret by May 2027."
    },
    {
      "name": "Lower Artibonite (RN1 section, Pont-Sondé, Petite-Rivière-de-l'Artibonite)",
      "gang": "Gran Grif (allied with Viv Ansanm)",
      "status": "gang-held",
      "lat": 19.1247,
      "lon": -72.4797,
      "radius_km": 12,
      "as_of": "2026-03-29",
      "source_url": "https://en.wikipedia.org/wiki/Territory_of_Viv_Ansanm",
      "notes": "Stale: latest dated item is the 29 Mar 2026 attack on Petite-Rivière. Wikipedia says Viv Ansanm holds ~50% of Artibonite. No Salvadoran or GSF operation reported here in Oct-Nov 2026; PM said operations would expand to Artibonite and Centre."
    },
    {
      "name": "Mirebalais and Saut-d'Eau (Centre)",
      "gang": "Viv Ansanm",
      "status": "gang-held",
      "lat": 18.834,
      "lon": -72.105,
      "radius_km": 10,
      "as_of": "2025-04-30",
      "source_url": "https://en.wikipedia.org/wiki/Territory_of_Viv_Ansanm",
      "notes": "Stale: taken over in April 2025 per Wikipedia; no 2026 update found. Included for context only."
    },
    {
      "name": "Village de Dieu",
      "gang": "5 Segonn (Izo)",
      "status": "contested",
      "lat": 18.531,
      "lon": -72.352,
      "radius_km": 0.7,
      "as_of": "2026-11-20",
      "source_url": "https://www.radiomaximumfm.com/2026/11/23/les-forces-de-lordre-placent-la-ligne-de-front-dans-les-fiefs-des-gangs/",
      "notes": "Police, FAd'H and the Task Force entered and patrolled about 60% of the neighbourhood, per an anonymous source quoted by Radio Maximum / Le Nouvelliste. No report that the state holds it."
    },
    {
      "name": "Bas-Peu-de-Chose",
      "gang": "Not named in sources read",
      "status": "contested",
      "lat": 18.535,
      "lon": -72.336,
      "radius_km": 0.6,
      "as_of": "2026-11-23",
      "source_url": "https://www.radiomaximumfm.com/2026/11/23/les-forces-de-lordre-placent-la-ligne-de-front-dans-les-fiefs-des-gangs/",
      "notes": "One anonymous source (via Radio Maximum / Le Nouvelliste) says police 'conquered and consolidated' positions here. That is a holding claim from a single source, so it stays contested until confirmed (see ops/review-queue.md). Coordinates approximate."
    },
    {
      "name": "Carrefour",
      "gang": "Ti Bwa / gang of Christ-Roi 'Krisla' Chéry, Viv Ansanm",
      "status": "contested",
      "lat": 18.534,
      "lon": -72.409,
      "radius_km": 4,
      "as_of": "2026-12-02",
      "source_url": "https://www.yahoo.com/news/articles/salvadoran-troops-haiti-secure-strategic-201725114.html",
      "notes": "Salvadoran troops were landed at the Amiral Killick coast guard base at Bizoton on 2 Dec (PNH; Reuters, AP, AFP) and police operated in Fontamara, Bizoton and towards Lamantin on 3 and 4 Dec. The base was the state's last enclave here and was reinforced, not recaptured; Bukele's claim that a power plant was secured is not independently confirmed; the PNH itself says its forces still face armed groups on the road. Contested, not liberated."
    },
    {
      "name": "National Penitentiary",
      "gang": "Out of state hands since the mass escape of 2 March 2024 (gang not named in sources read)",
      "status": "contested",
      "lat": 18.5445,
      "lon": -72.3405,
      "radius_km": 0.2,
      "as_of": "2026-12-02",
      "source_url": "https://www.infobae.com/america/agencias/2026/12/03/las-fuerzas-armadas-de-haiti-recuperan-el-control-de-principal-carcel-de-puerto-principe/",
      "notes": "The Haitian army says it took the prison back on 2 Dec and is setting up a forward post; Vant Bèf Info says soldiers remain on site. Held at contested until a report independent of the army describes it held (see ops/review-queue.md). Coordinates approximate."
    }
  ]
};
