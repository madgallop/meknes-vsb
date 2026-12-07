// Generated proposals for review. Do not edit by hand; the review page saves your decisions separately.
const SITES = [
 {
  "id": "mazilla",
  "name": "Mazilla",
  "role": "bidonville",
  "outcome": "cleared",
  "era": "vsb",
  "case_study": "yes",
  "households": "905",
  "notes": "Grew from 378 to 905 households between census and clearance (Mechkouri p.66)",
  "sources": "Mazila before/after image (source report TBC); Mechkouri 2011 p.80"
 },
 {
  "id": "genie",
  "name": "Hay Génie",
  "role": "bidonville",
  "outcome": "partly_cleared",
  "era": "vsb",
  "case_study": "yes",
  "households": "623",
  "notes": "Residents rehoused at El Bassatine 7; post-Marjane map places it north of the airfield; Wislane News video (c.2025, S024) suggests shacks still inhabited - verify",
  "sources": "Mechkouri 2011 p.80",
  "proposal": {
   "point": [
    -5.512377,
    33.888029
   ],
   "polys": [
    [
     [
      -5.514,
      33.889382
     ],
     [
      -5.510754,
      33.889382
     ],
     [
      -5.510754,
      33.886676
     ],
     [
      -5.514,
      33.886676
     ],
     [
      -5.514,
      33.889382
     ]
    ]
   ],
   "conf": "medium",
   "kind": "dot",
   "evidence": "Dot on Mechkouri carte 7 'Bidonvilles existants après l'opération Marjane' (p. 68). Carte 7 is a topo map without a grid; I placed it with its scale bar and the Agdal basin as anchor (error likely 200-400 m). The box is a placeholder size, not the real extent."
  }
 },
 {
  "id": "bougraa",
  "name": "Douar Bougrâa",
  "role": "bidonville",
  "outcome": "cleared",
  "era": "vsb",
  "case_study": "yes",
  "households": "1080",
  "notes": "Aujourd'hui gives 1225 households; Mechkouri gives 1080",
  "sources": "Aujourd'hui le Maroc (Aourid/Hjira article); Mechkouri p.80",
  "proposal": {
   "point": [
    -5.496486,
    33.884358
   ],
   "polys": [
    [
     [
      -5.498109,
      33.885711
     ],
     [
      -5.494863,
      33.885711
     ],
     [
      -5.494863,
      33.883005
     ],
     [
      -5.498109,
      33.883005
     ],
     [
      -5.498109,
      33.885711
     ]
    ]
   ],
   "conf": "low",
   "kind": "dot",
   "evidence": "Dot on carte 7 (p. 68), drawn against the map's cropped east edge, so the real site may lie further east. Consistent with El Bassatine ~700 m west (where Bougrâa households went). Box is a placeholder size."
  }
 },
 {
  "id": "anciens_combattants",
  "name": "Anciens Combattants",
  "role": "bidonville",
  "outcome": "TBC",
  "era": "vsb",
  "case_study": "no",
  "households": "1002",
  "notes": "Grew from 600 to 1002 households",
  "sources": "Mechkouri 2011 p.66",
  "suggest": {
   "v": 2,
   "polys": [],
   "point": [
    -5.525266,
    33.904355
   ],
   "uncertain": true,
   "source": "Point only: Mechkouri 2011 p.66 lists a bidonville named Anciens Combattants; extent and outcome unknown",
   "evidence": "Point only, no outline. Mechkouri lists a bidonville called Anciens Combattants (600 to 1,002 households), but no source maps its extent or says what happened to it. Your 49-ha outline covers the whole present-day neighborhood, which is likely mostly formal. Accept to keep just the point, marked unconfirmed."
  }
 },
 {
  "id": "douar_jbala",
  "name": "Douar Jbala",
  "role": "bidonville",
  "outcome": "cleared",
  "era": "vsb",
  "case_study": "no",
  "households": "",
  "notes": "Agudal: new slums emerged here by 2013 CONFLICT: Wikimapia places a \"Douar Jbala\" on the west side next to Marjane (~8.5 km away). Keeping Mechkouri carte 7 (east) for the post-Marjane bidonville, as the dated academic source.",
  "sources": "Mechkouri p.64; Agudal 2025",
  "proposal": {
   "point": [
    -5.496801,
    33.897338
   ],
   "polys": [
    [
     [
      -5.498424,
      33.898691
     ],
     [
      -5.495178,
      33.898691
     ],
     [
      -5.495178,
      33.895985
     ],
     [
      -5.498424,
      33.895985
     ],
     [
      -5.498424,
      33.898691
     ]
    ]
   ],
   "conf": "low",
   "kind": "dot",
   "evidence": "Dot on carte 7 (p. 68) at the map's cropped east edge; real site may be further east. Agudal 2025 says new slums formed here by 2013. Box is a placeholder."
  }
 },
 {
  "id": "nzala_raddaya",
  "name": "Nzala Raddaya",
  "role": "informal_growth",
  "outcome": "still_informal",
  "era": "vsb",
  "case_study": "yes",
  "households": "c.600 (2014-18, Agudal); 1000+ (c.2021, Assabah)",
  "notes": "About 100 families originally; named by Mechkouri as a destination of spatial slippage; near municipal dump; Agudal Fig.1 places it NW of the city; shack prices rose from 500 to 10,000 DH in the 2000s (Agudal p.8); role detail: informal settlement (outside 2004 perimeter)",
  "sources": "Arabic press (undated); Agudal 2025; Mechkouri p.82"
 },
 {
  "id": "el_bassatine",
  "name": "El Bassatine",
  "role": "resettlement",
  "outcome": "resettlement_site",
  "era": "vsb",
  "case_study": "yes",
  "households": "1703",
  "notes": "49M DH; text says 45 ha but Table 25 says 34 ha; role detail: resettlement site Wikimapia: your outline matches its \"بو كرعة\" (Bougrâa) polygon (46 ha) and Mechkouri's 45 ha. Its \"Hay Bassatine\" polygon is the whole district (~345 ha), so it was NOT used.",
  "sources": "Mechkouri 2011 pp.66-78",
  "proposal": {
   "point": [
    -5.503872,
    33.885051
   ],
   "polys": [
    [
     [
      -5.508821,
      33.888786
     ],
     [
      -5.508884,
      33.888184
     ],
     [
      -5.507905,
      33.886343
     ],
     [
      -5.507353,
      33.886024
     ],
     [
      -5.507325,
      33.883712
     ],
     [
      -5.505999,
      33.883123
     ],
     [
      -5.501013,
      33.88201
     ],
     [
      -5.499014,
      33.882028
     ],
     [
      -5.498826,
      33.88388
     ],
     [
      -5.498983,
      33.884665
     ],
     [
      -5.499866,
      33.885119
     ],
     [
      -5.499942,
      33.888217
     ],
     [
      -5.50006,
      33.887615
     ],
     [
      -5.500393,
      33.887566
     ],
     [
      -5.500007,
      33.887338
     ],
     [
      -5.500084,
      33.885487
     ],
     [
      -5.503639,
      33.885456
     ],
     [
      -5.503393,
      33.887493
     ],
     [
      -5.508264,
      33.88893
     ],
     [
      -5.508821,
      33.888786
     ]
    ]
   ],
   "conf": "high",
   "kind": "traced",
   "evidence": "Traced from Mechkouri et al. 2011, carte 8 'Sites d'accueil du projet VSB' (p. 71). Map is on a Lambert Nord Maroc grid, so georeferencing is precise (grid fit < 5 m); outline accuracy depends on the original cartographer."
  }
 },
 {
  "id": "al_amal",
  "name": "Al Amal",
  "role": "resettlement",
  "outcome": "resettlement_site",
  "era": "vsb",
  "case_study": "no",
  "households": "",
  "notes": "Not in Mechkouri's site list; check whether it is another name for an Ouislane site; role detail: resettlement site",
  "sources": "\"Sites d'accueil du projet VSB\" map (source TBC)",
  "proposal": {
   "point": [
    -5.493103,
    33.919865
   ],
   "polys": [
    [
     [
      -5.493431,
      33.927308
     ],
     [
      -5.492477,
      33.923339
     ],
     [
      -5.492447,
      33.921212
     ],
     [
      -5.494503,
      33.921148
     ],
     [
      -5.494553,
      33.921656
     ],
     [
      -5.495995,
      33.921829
     ],
     [
      -5.496586,
      33.923581
     ],
     [
      -5.497365,
      33.923481
     ],
     [
      -5.497481,
      33.92311
     ],
     [
      -5.495994,
      33.917157
     ],
     [
      -5.495059,
      33.916333
     ],
     [
      -5.495009,
      33.915871
     ],
     [
      -5.494621,
      33.915782
     ],
     [
      -5.494189,
      33.914722
     ],
     [
      -5.493361,
      33.914267
     ],
     [
      -5.493041,
      33.91316
     ],
     [
      -5.491988,
      33.912938
     ],
     [
      -5.491472,
      33.914283
     ],
     [
      -5.491611,
      33.916687
     ],
     [
      -5.491055,
      33.916738
     ],
     [
      -5.489907,
      33.919847
     ],
     [
      -5.489894,
      33.921003
     ],
     [
      -5.49028,
      33.921185
     ],
     [
      -5.490456,
      33.925114
     ],
     [
      -5.491054,
      33.926312
     ],
     [
      -5.492377,
      33.927179
     ],
     [
      -5.493431,
      33.927308
     ]
    ]
   ],
   "conf": "high",
   "kind": "traced",
   "evidence": "Traced from carte 8 (p. 71), same as El Bassatine. Note the original polygon straddles the road; check against imagery."
  }
 },
 {
  "id": "riad_ouislane",
  "name": "Riad Ouislane",
  "role": "resettlement",
  "outcome": "resettlement_site",
  "era": "vsb",
  "case_study": "maybe",
  "households": "1610",
  "notes": "1310 plots; 27 ha; 78M DH; role detail: resettlement site",
  "sources": "Mechkouri 2011 pp.70-76",
  "hint": {
   "label": "Ouislane",
   "text": "Carte 7 places the generic label 'Ouislane' here (east edge). Riad Ouislane is in Ouislane commune on Dkhissa collective land; no map of the site itself found.",
   "at": [
    -5.493969,
    33.906777
   ]
  }
 },
 {
  "id": "el_yasmine",
  "name": "El Yasmine",
  "role": "resettlement",
  "outcome": "resettlement_site",
  "era": "vsb",
  "case_study": "no",
  "households": "1083",
  "notes": "939 plots; 16 ha; 15M DH; role detail: resettlement site",
  "sources": "Mechkouri 2011 pp.70-76"
 },
 {
  "id": "amine",
  "name": "Amine",
  "role": "resettlement",
  "outcome": "resettlement_site",
  "era": "vsb",
  "case_study": "no",
  "households": "390",
  "notes": "390 plots; 6 ha; 15M DH; role detail: resettlement site",
  "sources": "Mechkouri 2011 pp.70-76"
 },
 {
  "id": "boustane",
  "name": "Boustane",
  "role": "resettlement",
  "outcome": "resettlement_site",
  "era": "vsb",
  "case_study": "no",
  "households": "25",
  "notes": "25 apartments (only relogement in Meknes contract); role detail: resettlement site",
  "sources": "Mechkouri 2011 pp.70-76"
 },
 {
  "id": "riad_zitoune",
  "name": "Riad Zitoune",
  "role": "resettlement",
  "outcome": "resettlement_site",
  "era": "vsb",
  "case_study": "no",
  "households": "554",
  "notes": "10 ha; 36M DH; role detail: resettlement site",
  "sources": "Mechkouri 2011 pp.70-77",
  "hint": {
   "label": "Zitoune district",
   "text": "Carte 7 label 'Zitoune' (district name only). Riad Zitoune / Zitoune II should be near, but the exact site is unknown.",
   "at": [
    -5.553757,
    33.87282
   ]
  }
 },
 {
  "id": "zitoune_2",
  "name": "Riad Zitoune II",
  "role": "resettlement",
  "outcome": "resettlement_site",
  "era": "vsb",
  "case_study": "no",
  "households": "136",
  "notes": "About 2 ha; 8M DH; role detail: resettlement site",
  "sources": "Mechkouri 2011 pp.70-77",
  "hint": {
   "label": "Zitoune district",
   "text": "Same district label as Riad Zitoune.",
   "at": [
    -5.553757,
    33.87282
   ]
  }
 },
 {
  "id": "annaim",
  "name": "Annaim",
  "role": "resettlement",
  "outcome": "resettlement_site",
  "era": "vsb",
  "case_study": "no",
  "households": "1609",
  "notes": "45 ha; 69M DH; on land Al Omrane bought before 2002 near Marjane; role detail: resettlement site",
  "sources": "Mechkouri 2011 pp.70-77",
  "hint": {
   "label": "near Marjane",
   "text": "Mechkouri: Annaim is on land Al Omrane bought near Marjane. Hint = centroid of the Marjane sites.",
   "at": [
    -5.573807,
    33.861095
   ]
  },
  "suggest": {
   "polys": [
    [
     [
      -5.559959,
      33.854711
     ],
     [
      -5.557786,
      33.855301
     ],
     [
      -5.556671,
      33.855132
     ],
     [
      -5.556118,
      33.855003
     ],
     [
      -5.555598,
      33.854809
     ],
     [
      -5.551977,
      33.852916
     ],
     [
      -5.551765,
      33.852646
     ],
     [
      -5.551647,
      33.852426
     ],
     [
      -5.551569,
      33.852172
     ],
     [
      -5.550054,
      33.852784
     ],
     [
      -5.549705,
      33.850138
     ],
     [
      -5.549987,
      33.849416
     ],
     [
      -5.550078,
      33.849427
     ],
     [
      -5.550153,
      33.849427
     ],
     [
      -5.550231,
      33.84941
     ],
     [
      -5.550308,
      33.849372
     ],
     [
      -5.550362,
      33.849318
     ],
     [
      -5.550397,
      33.849265
     ],
     [
      -5.550419,
      33.849198
     ],
     [
      -5.550416,
      33.849127
     ],
     [
      -5.550389,
      33.849058
     ],
     [
      -5.550341,
      33.848993
     ],
     [
      -5.550249,
      33.848937
     ],
     [
      -5.550239,
      33.848764
     ],
     [
      -5.550263,
      33.848614
     ],
     [
      -5.550314,
      33.84843
     ],
     [
      -5.550392,
      33.848385
     ],
     [
      -5.550443,
      33.848325
     ],
     [
      -5.550464,
      33.848247
     ],
     [
      -5.550866,
      33.848135
     ],
     [
      -5.551709,
      33.848049
     ],
     [
      -5.552334,
      33.848015
     ],
     [
      -5.55283,
      33.848013
     ],
     [
      -5.553307,
      33.848028
     ],
     [
      -5.55386,
      33.848071
     ],
     [
      -5.554831,
      33.848191
     ],
     [
      -5.555249,
      33.848262
     ],
     [
      -5.555777,
      33.848394
     ],
     [
      -5.556437,
      33.848581
     ],
     [
      -5.556942,
      33.848746
     ],
     [
      -5.558213,
      33.849272
     ],
     [
      -5.563647,
      33.851644
     ],
     [
      -5.561094,
      33.852629
     ],
     [
      -5.56126,
      33.852969
     ],
     [
      -5.559407,
      33.853504
     ],
     [
      -5.559959,
      33.854711
     ]
    ]
   ],
   "point": [
    -5.553246,
    33.850228
   ],
   "source": "Wikimapia polygon 8039266 \"Hay Naim\"",
   "evidence": "Wikimapia neighborhood \"Hay Naim\" (ID 8039266), matched by name to Annaim, Al Omrane's VSB site for 1,609 households (Mechkouri 2011). User-drawn outline, last edited ~2016."
  }
 },
 {
  "id": "borj_moulay_omar",
  "name": "Borj Moulay Omar",
  "role": "upgraded_in_situ",
  "outcome": "upgraded",
  "era": "pdu",
  "case_study": "background",
  "households": "",
  "notes": "Al Omrane issued 5577 land titles in 2005 (Le Matin); role detail: upgraded in place",
  "sources": "Mechkouri 2011; Le Matin 2005",
  "suggest": {
   "v": 2,
   "polys": [
    [
     [
      -5.535176846636546,
      33.91135078163917
     ],
     [
      -5.533395751998427,
      33.911900483279084
     ],
     [
      -5.531714113408356,
      33.9120825160213
     ],
     [
      -5.531439933203785,
      33.91152124715036
     ],
     [
      -5.531476490563961,
      33.910823448264296
     ],
     [
      -5.531732392089083,
      33.910656582466856
     ],
     [
      -5.531531326606142,
      33.91035318927055
     ],
     [
      -5.529995917458052,
      33.910429037670866
     ],
     [
      -5.529709097989183,
      33.91089796772583
     ],
     [
      -5.529948420086157,
      33.912059092941234
     ],
     [
      -5.530206151561288,
      33.912624371861824
     ],
     [
      -5.528972722361175,
      33.91358686518022
     ],
     [
      -5.527916832697116,
      33.91391564619326
     ],
     [
      -5.527170029224067,
      33.913925975440065
     ],
     [
      -5.5269396755542175,
      33.913153001382426
     ],
     [
      -5.527138463564825,
      33.91295136987962
     ],
     [
      -5.526895500440503,
      33.91182405768818
     ],
     [
      -5.5261886986238835,
      33.9097893589156
     ],
     [
      -5.523568819994267,
      33.907925329613164
     ],
     [
      -5.520432426251659,
      33.906217966236085
     ],
     [
      -5.5206236830310615,
      33.90466892566526
     ],
     [
      -5.522855825958828,
      33.90575998025456
     ],
     [
      -5.524579344127432,
      33.90714750023044
     ],
     [
      -5.524884050720203,
      33.906808763721514
     ],
     [
      -5.526566819836091,
      33.90818523233362
     ],
     [
      -5.527032169744842,
      33.90794206332022
     ],
     [
      -5.527141686573344,
      33.907823251347295
     ],
     [
      -5.52895353321432,
      33.90579761352805
     ],
     [
      -5.529749456730343,
      33.906390298999796
     ],
     [
      -5.531279125580113,
      33.90713824693415
     ],
     [
      -5.53210917844325,
      33.90729570882098
     ],
     [
      -5.532607210161814,
      33.90730555017946
     ],
     [
      -5.533508410414015,
      33.9070791986517
     ],
     [
      -5.534167438353876,
      33.9067634949954
     ],
     [
      -5.53543432603027,
      33.9066986859458
     ],
     [
      -5.5373927604894675,
      33.906510481881455
     ],
     [
      -5.537952444639075,
      33.90676202133078
     ],
     [
      -5.539045499855149,
      33.907392617854015
     ],
     [
      -5.539565367579286,
      33.907691319842485
     ],
     [
      -5.5400719053623675,
      33.907945768858
     ],
     [
      -5.540831712037033,
      33.908399350002824
     ],
     [
      -5.541298259995187,
      33.9089193059075
     ],
     [
      -5.540403757511939,
      33.90956729134312
     ],
     [
      -5.54018502059219,
      33.90934037359578
     ],
     [
      -5.539900662597489,
      33.9092132993937
     ],
     [
      -5.539080399148901,
      33.90956729134312
     ],
     [
      -5.5391569570708725,
      33.910012048375904
     ],
     [
      -5.537417998560812,
      33.90983959184288
     ],
     [
      -5.537374251177482,
      33.90944021747933
     ],
     [
      -5.537210198487287,
      33.90944021747933
     ],
     [
      -5.537199261641831,
      33.90913160873504
     ],
     [
      -5.536280566579592,
      33.90884115242535
     ],
     [
      -5.535818529339679,
      33.910529154388456
     ],
     [
      -5.535176846636546,
      33.91135078163917
     ]
    ]
   ],
   "point": [
    -5.525948897521431,
    33.907558547250346
   ],
   "source": "Reviewer's original Borj Moulay Omar trace (first review log)",
   "evidence": "Your ORIGINAL Borj Moulay Omar outline (about 72 ha, from your first export), which reached about 7 ha into what you later drew as Anciens Combattants. Accept to go back to it."
  }
 },
 {
  "id": "sidi_baba",
  "name": "Sidi Baba",
  "role": "upgraded_in_situ",
  "outcome": "upgraded",
  "era": "pdu",
  "case_study": "background",
  "households": "",
  "notes": "role detail: upgraded in place / resettlement",
  "sources": "Mechkouri 2011; Le Matin 2013"
 },
 {
  "id": "marjane",
  "name": "Marjane 1-5",
  "role": "resettlement",
  "outcome": "resettlement_site",
  "era": "marjane",
  "case_study": "background",
  "households": "5140",
  "notes": "12560 plots total; 287 ha; 680M DH; role detail: resettlement site",
  "sources": "Mechkouri 2011; Aujourd'hui le Maroc",
  "proposal": {
   "point": [
    -5.573807,
    33.861095
   ],
   "polys": [
    [
     [
      -5.583432,
      33.887011
     ],
     [
      -5.583891,
      33.886442
     ],
     [
      -5.583783,
      33.885926
     ],
     [
      -5.58328,
      33.885367
     ],
     [
      -5.582377,
      33.885141
     ],
     [
      -5.582103,
      33.884344
     ],
     [
      -5.580353,
      33.884032
     ],
     [
      -5.58013,
      33.883705
     ],
     [
      -5.579002,
      33.883434
     ],
     [
      -5.575836,
      33.883418
     ],
     [
      -5.575954,
      33.8829
     ],
     [
      -5.577312,
      33.882839
     ],
     [
      -5.577542,
      33.882508
     ],
     [
      -5.576706,
      33.881341
     ],
     [
      -5.575578,
      33.881023
     ],
     [
      -5.576047,
      33.879466
     ],
     [
      -5.57396,
      33.878969
     ],
     [
      -5.573033,
      33.881048
     ],
     [
      -5.570973,
      33.883372
     ],
     [
      -5.571305,
      33.884074
     ],
     [
      -5.573721,
      33.885555
     ],
     [
      -5.57568,
      33.887511
     ],
     [
      -5.576641,
      33.887501
     ],
     [
      -5.577156,
      33.886932
     ],
     [
      -5.578511,
      33.887201
     ],
     [
      -5.583432,
      33.887011
     ]
    ],
    [
     [
      -5.563727,
      33.868113
     ],
     [
      -5.566384,
      33.868087
     ],
     [
      -5.567595,
      33.865912
     ],
     [
      -5.568104,
      33.865907
     ],
     [
      -5.568664,
      33.866419
     ],
     [
      -5.569401,
      33.866224
     ],
     [
      -5.569467,
      33.865283
     ],
     [
      -5.569978,
      33.86509
     ],
     [
      -5.569867,
      33.864856
     ],
     [
      -5.566418,
      33.864889
     ],
     [
      -5.566538,
      33.86423
     ],
     [
      -5.569818,
      33.864198
     ],
     [
      -5.571802,
      33.863661
     ],
     [
      -5.572147,
      33.863093
     ],
     [
      -5.568699,
      33.863033
     ],
     [
      -5.567899,
      33.863887
     ],
     [
      -5.566089,
      33.863952
     ],
     [
      -5.565738,
      33.865037
     ],
     [
      -5.564376,
      33.86552
     ],
     [
      -5.564529,
      33.867071
     ],
     [
      -5.563676,
      33.867549
     ],
     [
      -5.563727,
      33.868113
     ]
    ],
    [
     [
      -5.569442,
      33.86232
     ],
     [
      -5.572607,
      33.862336
     ],
     [
      -5.572993,
      33.863273
     ],
     [
      -5.575996,
      33.862679
     ],
     [
      -5.576623,
      33.862203
     ],
     [
      -5.577494,
      33.860031
     ],
     [
      -5.576818,
      33.859756
     ],
     [
      -5.576767,
      33.859192
     ],
     [
      -5.576315,
      33.859197
     ],
     [
      -5.576198,
      33.859621
     ],
     [
      -5.574788,
      33.859212
     ],
     [
      -5.57213,
      33.859379
     ],
     [
      -5.570584,
      33.861181
     ],
     [
      -5.569334,
      33.861851
     ],
     [
      -5.569442,
      33.86232
     ]
    ],
    [
     [
      -5.577241,
      33.862526
     ],
     [
      -5.57837,
      33.862703
     ],
     [
      -5.580481,
      33.860895
     ],
     [
      -5.585733,
      33.861455
     ],
     [
      -5.586307,
      33.860603
     ],
     [
      -5.585747,
      33.860044
     ],
     [
      -5.582691,
      33.860356
     ],
     [
      -5.582298,
      33.860125
     ],
     [
      -5.582422,
      33.859042
     ],
     [
      -5.581919,
      33.85853
     ],
     [
      -5.580223,
      33.8585
     ],
     [
      -5.579879,
      33.858973
     ],
     [
      -5.579427,
      33.858978
     ],
     [
      -5.579207,
      33.858369
     ],
     [
      -5.578576,
      33.859221
     ],
     [
      -5.579539,
      33.859024
     ],
     [
      -5.579705,
      33.859351
     ],
     [
      -5.581346,
      33.859241
     ],
     [
      -5.581396,
      33.859852
     ],
     [
      -5.578287,
      33.859883
     ],
     [
      -5.577241,
      33.862526
     ]
    ],
    [
     [
      -5.57321,
      33.858757
     ],
     [
      -5.577735,
      33.858571
     ],
     [
      -5.578547,
      33.856541
     ],
     [
      -5.575778,
      33.856474
     ],
     [
      -5.5735,
      33.858096
     ],
     [
      -5.57321,
      33.858757
     ]
    ],
    [
     [
      -5.555515,
      33.858835
     ],
     [
      -5.555351,
      33.858272
     ],
     [
      -5.551789,
      33.858307
     ],
     [
      -5.551682,
      33.857743
     ],
     [
      -5.553661,
      33.857724
     ],
     [
      -5.553835,
      33.857299
     ],
     [
      -5.55215,
      33.856328
     ],
     [
      -5.551358,
      33.856383
     ],
     [
      -5.551096,
      33.859677
     ],
     [
      -5.554603,
      33.859502
     ],
     [
      -5.55472,
      33.859125
     ],
     [
      -5.555515,
      33.858835
     ]
    ],
    [
     [
      -5.534958,
      33.862041
     ],
     [
      -5.535316,
      33.860392
     ],
     [
      -5.535769,
      33.860294
     ],
     [
      -5.535431,
      33.860156
     ],
     [
      -5.535381,
      33.859545
     ],
     [
      -5.53612,
      33.859162
     ],
     [
      -5.536076,
      33.858034
     ],
     [
      -5.532523,
      33.857315
     ],
     [
      -5.529527,
      33.857297
     ],
     [
      -5.52957,
      33.858519
     ],
     [
      -5.530575,
      33.859638
     ],
     [
      -5.530733,
      33.860718
     ],
     [
      -5.532636,
      33.86244
     ],
     [
      -5.533207,
      33.861917
     ],
     [
      -5.534958,
      33.862041
     ]
    ]
   ],
   "parts": [
    "Marjane 6",
    "Marjane 3",
    "Marjane 1 (west)",
    "Marjane 2",
    "Marjane 2 (south of road)",
    "Marjane 1 (east, as labelled)",
    "Marjane 4 et 5"
   ],
   "conf": "high",
   "kind": "traced",
   "evidence": "Traced from Mechkouri et al. 2011, carte 6 'Sites d'accueil du projet Marjane' (p. 62), on the Lambert grid. Seven pieces; the map labels two separate areas 'Marjane 1', and it includes Marjane 6, which our attribute table (Marjane 1-5) does not."
  }
 },
 {
  "id": "sidi_bouzekri",
  "name": "Sidi Bouzekri",
  "role": "bidonville",
  "outcome": "TBC",
  "era": "vsb",
  "case_study": "no",
  "households": "",
  "notes": "Named with Alborj and Bougraa as a VSB clearance target; later listed as a 'black security point'",
  "sources": "Agence Urbaine de Meknès note 2005/06; Assahraa 2015"
 },
 {
  "id": "ain_chebik",
  "name": "Aïn Chebik",
  "role": "resettlement",
  "outcome": "resettlement_site",
  "era": "pdu",
  "case_study": "no",
  "households": "",
  "notes": "PDU serviced-plot site beside Borj Moulay Omar; Assahraa reports a newer adjacent informal neighborhood; role detail: resettlement site / later informal growth",
  "sources": "Mechkouri 2011; Assahraa 2015"
 },
 {
  "id": "carrianne_saida",
  "name": "Carrianne Saïda",
  "role": "upgraded_in_situ",
  "outcome": "upgraded",
  "era": "pdu",
  "case_study": "no",
  "households": "",
  "notes": "Spelled Carrian Saadia (كريان السعدية) in Hespress c.2015; north side of Meknes; role detail: upgraded in place",
  "sources": "Mechkouri 2011 (quoted in notes)",
  "suggest": {
   "polys": [
    [
     [
      -5.556962,
      33.910109
     ],
     [
      -5.557271,
      33.909998
     ],
     [
      -5.55746,
      33.910006
     ],
     [
      -5.557586,
      33.910024
     ],
     [
      -5.558113,
      33.910085
     ],
     [
      -5.55828,
      33.910123
     ],
     [
      -5.55842,
      33.91018
     ],
     [
      -5.55858,
      33.910216
     ],
     [
      -5.558731,
      33.910207
     ],
     [
      -5.558773,
      33.909988
     ],
     [
      -5.558765,
      33.909856
     ],
     [
      -5.558784,
      33.909693
     ],
     [
      -5.558898,
      33.909451
     ],
     [
      -5.558911,
      33.908521
     ],
     [
      -5.558884,
      33.907496
     ],
     [
      -5.558884,
      33.906562
     ],
     [
      -5.558055,
      33.905329
     ],
     [
      -5.557873,
      33.905444
     ],
     [
      -5.55756,
      33.905096
     ],
     [
      -5.557318,
      33.905121
     ],
     [
      -5.557309,
      33.905261
     ],
     [
      -5.557303,
      33.905454
     ],
     [
      -5.557232,
      33.905531
     ],
     [
      -5.557164,
      33.906131
     ],
     [
      -5.557127,
      33.906314
     ],
     [
      -5.557044,
      33.906728
     ],
     [
      -5.556933,
      33.907375
     ],
     [
      -5.556896,
      33.907678
     ],
     [
      -5.556772,
      33.907674
     ],
     [
      -5.556756,
      33.908088
     ],
     [
      -5.556726,
      33.908281
     ],
     [
      -5.556724,
      33.908454
     ],
     [
      -5.556843,
      33.908543
     ],
     [
      -5.556952,
      33.908628
     ],
     [
      -5.557099,
      33.908761
     ],
     [
      -5.557188,
      33.908869
     ],
     [
      -5.557228,
      33.908954
     ],
     [
      -5.5572,
      33.909114
     ],
     [
      -5.557279,
      33.909386
     ],
     [
      -5.557066,
      33.909574
     ],
     [
      -5.556771,
      33.909834
     ],
     [
      -5.556962,
      33.910109
     ]
    ]
   ],
   "point": [
    -5.557603,
    33.908247
   ],
   "source": "OpenStreetMap way 770029695 \"Carian Saidia\" (© OpenStreetMap contributors, ODbL)",
   "evidence": "OpenStreetMap residential area \"Carian Saidia\" (way 770029695), about 8.6 ha, on the north side of the city, matching your note that Carrian Saadia (كريان السعدية) is in north Meknès. User-mapped outline of today's neighborhood; the name \"Carian\" (karyan, a bidonville) is a clue to its origin."
  }
 },
 {
  "id": "central_military_pockets",
  "name": "Central pockets on military land (rue Ferhat Hachad / Hay Fettouaki / Hay Med El Hanouti)",
  "role": "bidonville",
  "outcome": "TBC",
  "era": "vsb",
  "case_study": "no",
  "households": "625",
  "notes": "Near the administrative square and colonial villa district (Mechkouri p.79 n.21); may need one row per pocket",
  "sources": "Mechkouri 2011 pp.66-67"
 },
 {
  "id": "douar_soussi",
  "name": "Douar Soussi",
  "role": "informal_growth",
  "outcome": "TBC",
  "era": "vsb",
  "case_study": "no",
  "households": "",
  "notes": "Fast-growing area driving Ouislane commune's 1313 VSB households; role detail: informal settlement",
  "sources": "Mechkouri 2011 p.66",
  "suggest": {
   "polys": [
    [
     [
      -5.490138,
      33.911025
     ],
     [
      -5.490535,
      33.912443
     ],
     [
      -5.489371,
      33.912935
     ],
     [
      -5.489039,
      33.91309
     ],
     [
      -5.488433,
      33.91224
     ],
     [
      -5.490138,
      33.911025
     ]
    ]
   ],
   "point": [
    -5.489503,
    33.912347
   ],
   "source": "Wikimapia polygon 28210404 \"Dowar Soussi\"",
   "evidence": "Wikimapia \"Dowar Soussi\" (ID 28210404), about 2.3 ha, just south of your Al Amal trace. Mechkouri calls Douar Soussi a fast-growing \"quartier champignon\" in Ouislane. Small user-drawn outline; today's extent may differ."
  }
 },
 {
  "id": "arrabie",
  "name": "Arrabie",
  "role": "resettlement",
  "outcome": "resettlement_site",
  "era": "vsb",
  "case_study": "no",
  "households": "",
  "notes": "Not in Mechkouri's operator tables; possibly another name for a listed site; role detail: resettlement site",
  "sources": "Mechkouri 2011 Table 1 (household survey)"
 },
 {
  "id": "riad_toulal",
  "name": "Riad Toulal",
  "role": "resettlement",
  "outcome": "resettlement_site",
  "era": "vsb",
  "case_study": "no",
  "households": "",
  "notes": "Inaugurated with Riad Ouislane; check against Amine / Zitoune; role detail: resettlement site",
  "sources": "Aujourd'hui le Maroc"
 },
 {
  "id": "attanmia",
  "name": "Attanmia (Ouislane)",
  "role": "resettlement",
  "outcome": "resettlement_site",
  "era": "vsb",
  "case_study": "no",
  "households": "",
  "notes": "About 7000 bidonville residents; possibly same as Riad Ouislane or Al Amal; role detail: resettlement site",
  "sources": "Aujourd'hui le Maroc",
  "suggest": {
   "polys": [
    [
     [
      -5.499387,
      33.925342
     ],
     [
      -5.498486,
      33.925518
     ],
     [
      -5.494028,
      33.926301
     ],
     [
      -5.493459,
      33.923997
     ],
     [
      -5.496635,
      33.923182
     ],
     [
      -5.496946,
      33.923075
     ],
     [
      -5.497686,
      33.922924
     ],
     [
      -5.498512,
      33.92279
     ],
     [
      -5.499387,
      33.925342
     ]
    ]
   ],
   "point": [
    -5.496892,
    33.924141
   ],
   "source": "Wikimapia polygon 17573756 \"تجزئة التنمية\" (Lotissement Attanmia)",
   "evidence": "Wikimapia \"تجزئة التنمية\" (Attanmia lot, ID 17573756), about 14 ha, at the north end of your Al Amal trace. Aujourd'hui le Maroc reports an Attanmia site in Ouislane launched by the King for about 7,000 bidonville residents; this name match is likely but unconfirmed."
  }
 },
 {
  "id": "mjatte",
  "name": "M'jatte",
  "role": "informal_growth",
  "outcome": "still_informal",
  "era": "vsb",
  "case_study": "no",
  "households": "",
  "notes": "On the road to El Hajeb; role detail: informal settlement (slippage destination)",
  "sources": "Mechkouri 2011 p.82"
 },
 {
  "id": "zoualeth_dkhissa",
  "name": "Zoualeth Dkhissa",
  "role": "informal_growth",
  "outcome": "still_informal",
  "era": "vsb",
  "case_study": "no",
  "households": "",
  "notes": "role detail: peri-urban growth area",
  "sources": "Hanchane & El Khazzan Fig. 9"
 },
 {
  "id": "boufekrane_douars",
  "name": "Bou Fekrane valley douars (El Fekharine / Taoura)",
  "role": "bidonville",
  "outcome": "TBC",
  "era": "marjane",
  "case_study": "no",
  "households": "",
  "notes": "Partly resorbed (El Fekharine); agricultural-valley bidonvilles resisted relocation (p.79); role detail: bidonville / urban douar",
  "sources": "Mechkouri 2011 pp.139-142"
 },
 {
  "id": "diour_jdad",
  "name": "Diour Jdad (Sidi Baba)",
  "role": "bidonville",
  "outcome": "TBC",
  "era": "TBC",
  "case_study": "no",
  "households": "",
  "notes": "One of the Sidi Baba douars named in Hespress opinion piece; role detail: bidonville / douar",
  "sources": "Hespress c.2015 (S025)"
 },
 {
  "id": "alem_6",
  "name": "ALEM 6 (unconfirmed)",
  "role": "resettlement",
  "outcome": "resettlement_site",
  "era": "vsb",
  "case_study": "no",
  "households": "",
  "notes": "ALEM lot north of Génie; link to Génie resettlement unconfirmed. Mechkouri says Génie households went to \"El Bassatine 7\"; Wikimapia also has a tiny \"Bassatine 7\" marker on Génie's east edge.",
  "sources": "Wikimapia; Mechkouri 2011 p.80",
  "suggest": {
   "polys": [
    [
     [
      -5.508474,
      33.89222
     ],
     [
      -5.508506,
      33.890163
     ],
     [
      -5.508796,
      33.890136
     ],
     [
      -5.509311,
      33.888622
     ],
     [
      -5.517411,
      33.889361
     ],
     [
      -5.51828,
      33.889619
     ],
     [
      -5.518827,
      33.890073
     ],
     [
      -5.519278,
      33.890893
     ],
     [
      -5.519353,
      33.891427
     ],
     [
      -5.519214,
      33.892264
     ],
     [
      -5.518849,
      33.892282
     ],
     [
      -5.518634,
      33.89206
     ],
     [
      -5.51872,
      33.89132
     ],
     [
      -5.518613,
      33.890875
     ],
     [
      -5.518366,
      33.890421
     ],
     [
      -5.509311,
      33.890118
     ],
     [
      -5.509386,
      33.892042
     ],
     [
      -5.508892,
      33.892166
     ],
     [
      -5.508474,
      33.89222
     ]
    ]
   ],
   "point": [
    -5.514901,
    33.890892
   ],
   "source": "Wikimapia polygon 27324151 \"ALEM 6\"",
   "uncertain": true,
   "evidence": "Wikimapia lot \"أليم 6\" (ALEM 6, ID 27324151), directly north of Génie. ALEM is the military housing agency that resettled Génie and Bougrâa. UNCONFIRMED: who lives there and whether it housed Génie residents is not documented, so this shows as a dotted line."
  }
 },
 {
  "id": "hay_zitoune",
  "name": "Hay Zitoune (district)",
  "role": "district",
  "outcome": "",
  "era": "",
  "case_study": "no",
  "households": "",
  "notes": "Context only: the wider Zitoune district (~139 ha). It is not the Riad Zitoune VSB site (Mechkouri: 554 households on ~10 ha, Al Omrane). Your Riad Zitoune trace sits ~1.4 km away, near Wikimapia's \"Lot Riyad Zitoune + Basma\".",
  "sources": "Wikimapia 30734005",
  "suggest": {
   "polys": [
    [
     [
      -5.556507,
      33.875582
     ],
     [
      -5.561571,
      33.872518
     ],
     [
      -5.558138,
      33.869632
     ],
     [
      -5.555306,
      33.867315
     ],
     [
      -5.557623,
      33.865533
     ],
     [
      -5.549469,
      33.859689
     ],
     [
      -5.541744,
      33.865249
     ],
     [
      -5.549898,
      33.870683
     ],
     [
      -5.556507,
      33.875582
     ]
    ]
   ],
   "point": [
    -5.553782,
    33.868275
   ],
   "source": "Wikimapia polygon 30734005 \"Hay Zitoune\"",
   "evidence": "Wikimapia neighborhood \"Hay Zitoune\" (ID 30734005), about 139 ha. User-drawn outline of the district as it is today; shown as context, in off-white, not as a resettlement site."
  }
 },
 {
  "id": "riad_ouislane_new",
  "name": "Riad Ouislane new town (recent)",
  "role": "new_development",
  "outcome": "",
  "era": "post-vsb",
  "case_study": "no",
  "households": "",
  "notes": "The planned semicircle grid east of the VSB-era Riad Ouislane, about 212 ha, still filling in (Maxar imagery 2026 shows many empty plots). Much more recent than the VSB site; kept as context to highlight later. Developer and date not yet identified (an \"AL Omrane Ouislane Meknes\" office appears on Wikimapia nearby).",
  "sources": "Wikimapia 25892434; Maxar imagery 2026",
  "suggest": {
   "polys": [
    [
     [
      -5.455184,
      33.896067
     ],
     [
      -5.457587,
      33.910439
     ],
     [
      -5.46072,
      33.910404
     ],
     [
      -5.465055,
      33.910511
     ],
     [
      -5.467458,
      33.910475
     ],
     [
      -5.470419,
      33.910475
     ],
     [
      -5.471535,
      33.909976
     ],
     [
      -5.471921,
      33.908943
     ],
     [
      -5.470848,
      33.907804
     ],
     [
      -5.471664,
      33.906984
     ],
     [
      -5.471964,
      33.906593
     ],
     [
      -5.472264,
      33.905987
     ],
     [
      -5.472007,
      33.903993
     ],
     [
      -5.471234,
      33.90271
     ],
     [
      -5.470848,
      33.90182
     ],
     [
      -5.47029,
      33.900894
     ],
     [
      -5.470119,
      33.900413
     ],
     [
      -5.469346,
      33.89938
     ],
     [
      -5.468488,
      33.898846
     ],
     [
      -5.466728,
      33.898703
     ],
     [
      -5.466857,
      33.898311
     ],
     [
      -5.46514,
      33.897634
     ],
     [
      -5.462136,
      33.895248
     ],
     [
      -5.463724,
      33.894892
     ],
     [
      -5.462394,
      33.894072
     ],
     [
      -5.458574,
      33.894571
     ],
     [
      -5.457416,
      33.894963
     ],
     [
      -5.455184,
      33.896067
     ]
    ]
   ],
   "point": [
    -5.466738,
    33.902634
   ],
   "source": "Wikimapia polygon 25892434 \"Riad Ouislane\"",
   "evidence": "Wikimapia \"Riad Ouislane\" (ID 25892434), about 212 ha: the recent planned new town east of the VSB-era site. Saved as its own context site (off-white), separate from your Riad Ouislane trace."
  }
 },
 {
  "id": "medina",
  "name": "Medina (historic city)",
  "role": "context",
  "outcome": "",
  "era": "",
  "case_study": "no",
  "households": "",
  "notes": "City context, not a VSB site. Trace the walled medina (and Mellah if you want it inside). Use the 1912 survey in Reference map to check the walls.",
  "sources": "1912 survey; imagery",
  "suggest": {
   "polys": [
    [
     [
      -5.56887,
      33.9024
     ],
     [
      -5.56565,
      33.9024
     ],
     [
      -5.56338,
      33.90029
     ],
     [
      -5.56078,
      33.89808
     ],
     [
      -5.55942,
      33.89535
     ],
     [
      -5.55998,
      33.89182
     ],
     [
      -5.56406,
      33.89229
     ],
     [
      -5.56802,
      33.89253
     ],
     [
      -5.57086,
      33.89441
     ],
     [
      -5.57171,
      33.89864
     ],
     [
      -5.56887,
      33.9024
     ]
    ]
   ],
   "point": [
    -5.565273,
    33.896821
   ],
   "source": "Rough outline drawn by eye for the dual-city slide",
   "evidence": "My rough by-eye outline from the dual-city slide. Use it as a starting point (U, then E to edit) or draw your own with D."
  }
 },
 {
  "id": "ville_nouvelle",
  "name": "Ville nouvelle (French plan)",
  "role": "context",
  "outcome": "",
  "era": "",
  "case_study": "no",
  "households": "",
  "notes": "City context, not a VSB site. Trace the European city east of the Bou Fekrane as planned. Turn on the Protectorate plan in Reference map; its grid is the \"quartiers européens\".",
  "sources": "Protectorate plan; imagery",
  "suggest": {
   "polys": [
    [
     [
      -5.555,
      33.90569
     ],
     [
      -5.53745,
      33.90569
     ],
     [
      -5.53745,
      33.89441
     ],
     [
      -5.5482,
      33.89441
     ],
     [
      -5.55273,
      33.89629
     ],
     [
      -5.555,
      33.90099
     ],
     [
      -5.555,
      33.90569
     ]
    ]
   ],
   "point": [
    -5.547638,
    33.89958
   ],
   "source": "Rough outline drawn by eye for the dual-city slide",
   "evidence": "My rough by-eye outline from the dual-city slide. Use it as a starting point (U, then E to edit) or draw your own with D."
  }
 },
 {
  "id": "quartier_militaire",
  "name": "Quartier militaire",
  "role": "context",
  "outcome": "",
  "era": "",
  "case_study": "no",
  "households": "",
  "notes": "City context. The Protectorate plan shows a military quarter between the medina and the ville nouvelle. Turn on \"Protectorate plan\" in Reference map and trace it with D.",
  "sources": "Protectorate plan",
  "hint": {
   "label": "Quartier militaire",
   "text": "Roughly between the medina and the ville nouvelle on the Protectorate plan. Not a location: trace it from the reference map.",
   "at": [
    -5.552,
    33.893
   ]
  }
 },
 {
  "id": "imperial_city",
  "name": "Imperial city (Kasbah of Moulay Ismail)",
  "role": "context",
  "outcome": "",
  "era": "",
  "case_study": "no",
  "households": "",
  "notes": "City context, drawn in the same ochre as the medina. Moulay Ismail's walled royal city south of the medina: Dar el-Makhzen palace, Heri es-Souani granaries, the Agdal basin (Sahrij Souani) and gardens. Trace its outer walls from the 1912 survey in Reference map.",
  "sources": "1912 survey; imagery",
  "hint": {
   "label": "Imperial city",
   "text": "The ring marks the Agdal basin, inside the imperial city. Trace the outer walls around it, including Dar el-Makhzen to the east.",
   "at": [
    -5.56,
    33.8817
   ]
  }
 }
];
const REFS = [
 {
  "name": "1912 survey (georeferenced, \u00b150 m)",
  "url": "ref/meknes_1912.png",
  "coords": [
   [
    -5.577886,
    33.912722
   ],
   [
    -5.524736,
    33.909169
   ],
   [
    -5.517685,
    33.859989
   ],
   [
    -5.570835,
    33.863544
   ]
  ]
 },
 {
  "name": "Protectorate plan (georeferenced, \u00b150 m)",
  "url": "ref/meknes_prost.png",
  "coords": [
   [
    -5.576456,
    33.910777
   ],
   [
    -5.52287,
    33.912689
   ],
   [
    -5.523007,
    33.869683
   ],
   [
    -5.576593,
    33.867769
   ]
  ]
 },
 {
  "name": "Mechkouri carte 8 \u00b7 VSB sites (grid, precise)",
  "url": "ref/carte8.jpg",
  "coords": [
   [
    -5.602823816227321,
    33.92843066171415
   ],
   [
    -5.465787627756451,
    33.9296746432192
   ],
   [
    -5.466803915076697,
    33.84493804723267
   ],
   [
    -5.603706737566765,
    33.84369298636987
   ]
  ]
 },
 {
  "name": "Mechkouri carte 6 \u00b7 Marjane sites (grid, precise)",
  "url": "ref/carte6.jpg",
  "coords": [
   [
    -5.6029185914803765,
    33.92838508715171
   ],
   [
    -5.465758072496334,
    33.92968609595677
   ],
   [
    -5.4667532058505,
    33.84475489930167
   ],
   [
    -5.603779931381725,
    33.84345283186294
   ]
  ]
 },
 {
  "name": "Mechkouri carte 7 \u00b7 bidonvilles after Marjane (approx. \u00b1300 m)",
  "url": "ref/carte7.jpg",
  "coords": [
   [
    -5.593877,
    33.926313
   ],
   [
    -5.488934,
    33.926313
   ],
   [
    -5.488934,
    33.839518
   ],
   [
    -5.593877,
    33.839518
   ]
  ]
 }
];
