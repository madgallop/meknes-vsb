/* ============================================================
   SLIDE CONTENT
   Edit text here. Each slide:
     id, chapter, tick (index into TICKS), type ('title' | 'timeline' | 'map' | 'full' | 'compare')
     html        : slide content
     notes       : speaker notes (press N)
     map         : { center:[lng,lat], zoom, color:true|false, show:['ids'] | 'all', perimeter:[years] }
   Placeholders are marked with <span class="todo">TODO</span>.
   ============================================================ */

const TICKS = ['1672', '1912', '1935', '1956', '1980s', '1992', '2004', '2013', 'Today', '2030'];
const VSB_TICKS = [6, 7, 8, 9];

const MEKNES = [-5.547, 33.893];

/* Executive-summary era timeline (one slide per era, active era highlighted) */
const ERAS = [
  { yrs: '1672–1727',      name: 'Precolonial foundations',                      line: 'Sultan Moulay Ismail makes Meknes his imperial capital.' },
  { yrs: '1912–1956',      name: 'French Protectorate',                          line: 'The Protectorate builds a dual city that separates European and Moroccan populations.' },
  { yrs: '1956–1970s',     name: 'Decolonization and urbanisme sécuritaire',     line: 'Europeans leave, the elite move into the ville nouvelle, and Hassan II’s state polices working-class neighborhoods.' },
  { yrs: '1980s–1990s',    name: 'Neoliberal reform and UNESCO',                 line: 'Morocco adopts structural adjustment in 1983, and UNESCO lists the historic city in 1996.' },
  { yrs: '2000–today',     name: 'Villes Sans Bidonvilles',                      line: 'Morocco launches a national program to clear its bidonvilles, the focus of this story.' },
  { yrs: 'Looking ahead',  name: 'Mega events and fragmentation',                line: 'Morocco prepares for the 2030 World Cup amid fragmented governance, a growing population and water stress.' },
];
function eraHTML(k) {
  const ks = Array.isArray(k) ? k : [k];
  const last = Math.max(...ks);
  return `
      <div class="full era-slide bg-blue">
        <h2>A brief timeline of urban change in Meknes</h2>
        <div class="eras">${ERAS.map((e, i) => `
          <div class="era${ks.includes(i) ? ' on' : ''}${i < Math.min(...ks) ? ' past' : ''}${i === 4 ? ' vsb' : ''}">
            <span class="yrs">${e.yrs}</span><b>${e.name}</b>
          </div>`).join('')}
        </div>
        <div class="era-lines${ks.length > 1 ? ' multi' : ''}">${ks.map((i) => `<p class="era-line"><span class="yrs">${ERAS[i].yrs}</span> ${ERAS[i].line}</p>`).join('')}</div>
      </div>`;
}

const SLIDES = [
  /* ---------------- 0. TITLE ---------------- */
  {
    id: 'title', chapter: 'Introduction', tick: 8, type: 'title',
    map: { center: MEKNES, zoom: 12.2, color: false, show: [], shade: false },
    html: `
      <div class="title-shade"></div>
      <div class="title-block">
        <p class="kicker">Meknes, Morocco · 2004–2026</p>
        <h1>Declared<br>Slum-Free?</h1>
        <p class="sub">In 2004, a national newspaper predicted Meknes would be Morocco's first city without bidonvilles. Twenty-two years later, it still hasn't been declared slum-free.</p>
        <p class="sub">This spatial investigation traces how Morocco's Villes Sans Bidonvilles program produced informality in Meknes, using historic maps, satellite imagery, and media reports.</p>
        <p class="terms-link-row"><button class="terms-link" type="button">A note on terminology</button></p>
        <p class="byline">Madeleine Gallop · Columbia GSAPP</p>
      </div>`,
    notes: `0:30. Open on the black-and-white image. "In 2004 the national press called Meknes the first Moroccan city on track to rid itself of slums." Pause on the question. Then the thesis: "VSB didn't eliminate informality. It pushed it past the city's edge, and carried it into the new neighborhoods that were supposed to replace it."`
  },

  /* ---------------- 1. WHERE IS MEKNES (country + Saïss) ---------------- */
  {
    id: 'morocco', chapter: 'Meknes in context', tick: 8, type: 'map',
    map: { center: [-6.3, 33.6], zoom: 6.1, color: true, show: [], context: 'country', legend: false, shade: false },
    html: `
      <div class="card photo-card">
        <h2>Meknes</h2>
        <figure class="ph-fig">
          <img src="data/meknes.png" alt="Bab Mansour gate, Meknes" onerror="this.parentNode.classList.add('ph-empty');this.remove()">
          <div class="ph-box">Photo to come: Bab Mansour</div>
        </figure>
        <p class="photo-cap">Bab Mansour, the gate to Moulay Ismail’s imperial city. Photo by Author.</p>
      </div>`,
    notes: `0:20. Meknes sits in north-central Morocco, about two hours inland from the capital, Rabat. It is Morocco's sixth-largest city, with just over 563,000 residents [verify: HCP 2024 census]. It lies on the Saïss plain, one of the country's most fertile farming regions, with rich, if increasingly strained, groundwater.`
  },

  /* ---------------- TIMELINE (scroll; each era brings up its map) ---------------- */
  {
    id: 'timeline', chapter: 'How Meknes got here', tick: 0, type: 'map',
    map: { center: [-5.5535, 33.8905], zoom: 13.1, color: false, show: [], legend: false, instant: true },
    timeline: [
      { yrs: '1672–1727', short: '1672', name: 'Imperial capital', text: 'Sultan Moulay Ismail makes Meknes his capital. In 1908, the city still looks as he left it: the walled medina, the palace and the Agdal reservoir, all west of the river ravine.',
        map: { historic: '1912', center: [-5.5535, 33.8905], zoom: 13.1, color: false }, label: '1908', src: 'De Roquevaire, 1908' },
      { yrs: '1912–1956', short: '1912', name: 'French Protectorate', text: 'Henri Prost’s plan lays out a European “ville projetée” on the plateau across the ravine, with military land as a buffer. The city’s divide, and its unequal services, start here.',
        map: { historic: 'prost', center: [-5.5535, 33.8905], zoom: 13.1, color: false }, label: '1915', src: 'Henri Prost, Aménagement de la ville de Meknès : plan d’aménagement, 1915. Fonds Henri Prost, FranceArchives.' },
      { yrs: '1930s–1950s', short: '1930s', name: 'The first bidonvilles', text: 'Rural migrants settle at the city’s edges. In 1935, the city moves scattered shacks to one site beside the railway, Borj Moulay Omar.',
        map: { historic: '1942', center: [-5.5535, 33.8905], zoom: 13.1, color: false }, label: '1942', src: 'US Army Map Service, Plan de Meknès, 1942' },
      { yrs: '1956–1970s', short: '1956', name: 'Independence', text: 'Europeans leave, the elite move into the ville nouvelle, and Hassan II’s state polices working-class neighborhoods.',
        map: { historic: '1952', center: [-5.5535, 33.8905], zoom: 13.1 }, label: '1952, four years before independence', src: 'Plan de Meknès, 1:10,000, 1952. Georeferenced to the printed Lambert Nord Maroc grid.' },
      { yrs: '1980s–1990s', short: '1980s', name: 'Structural adjustment', text: 'Morocco adopts structural adjustment in 1983. The city upgrades Borj Moulay Omar and Sidi Baba in place, and UNESCO lists the historic city in 1996.',
        map: { historic: 'landsat_1985_1989', center: [-5.5535, 33.8905], zoom: 13.1, show: ['borj_moulay_omar', 'sidi_baba'], context: 'city', ctxKeys: ['medina', 'imp'], legend: true, legendOnly: ['upgraded', 'core'], legendLabels: { upgraded: 'Upgraded in place', core: 'Historic medina and imperial city' } }, label: 'Landsat 5, 1985–1989', src: 'Landsat 5 TM surface reflectance, median composite 1985–1989 (USGS / Google Earth Engine).' },
      { yrs: '2004–today', short: '2004', name: 'Villes Sans Bidonvilles', text: 'Morocco launches a national program to clear its bidonvilles, the focus of this story. The points mark bidonvilles from the 1990s to today.',
        map: { historic: 'landsat_2004', center: [-5.548, 33.883], zoom: 12.9, bounds: [[-5.603, 33.852], [-5.488, 33.919]], preMarjane: true, show: ['nzala_raddaya', 'zoualeth_dkhissa', 'douar_soussi', 'douar_jbala', 'genie', 'bougraa', 'sidi_bouzekri', 'mjatte'], noLabels: true, noPolys: true, smallDots: true, legend: true, legendOnly: ['pre-marjane'], legendLabels: { 'pre-marjane': 'Bidonvilles, 1992–2026' } }, label: '2004: VSB launches', src: 'Landsat surface reflectance composite, 2004 (USGS / Google Earth Engine). Points: bidonvilles from the 1990s to today.' },
      { yrs: 'Looking ahead', short: '2030', name: 'Mega-events', text: 'Morocco is preparing to co-host the 2030 World Cup, and has set 2030 as its new deadline to end bidonvilles, amid fragmented governance, a growing population and water stress.',
        map: { center: [-5.548, 33.883], zoom: 12.9, bounds: [[-5.603, 33.852], [-5.488, 33.919]], color: false, perimeter: [2011], context: true }, label: 'City limit, c. 2010' }
    ],
    html: '',
    notes: `0:20. Before getting into VSB, a quick recap of how Meknes has changed, from my last presentation. Meknes has been an agricultural center since the Almoravids founded it in the 11th century. Its precolonial golden age came under Sultan Moulay Ismail, who made it his imperial capital from 1672 to 1727. The next major shift came with the French Protectorate in 1912.

0:25. This 1908 French map shows Meknes as Moulay Ismail left it: the walled medina, the imperial palace complex, and the Agdal gardens and reservoir, all on the west bank of the Bou Fekrane ravine. Across the river: olive groves and open land. (Drag the slider to fade to today.)

0:30. Henri Prost's 1915 plan lays out a new European city on the plateau east of the river, with a military quarter between it and the old city. The medina appears as a single hatched block, shaded as an indigenous quarter. The French used planning to separate Europeans and Moroccans, building deep inequalities in infrastructure, services and land into the city.

0:20. In the decade after independence in 1956, Europeans left and Meknes's elite moved into the ville nouvelle. Hassan II, who took the throne in 1961, adopted a policy of urbanisme sécuritaire, using planning largely to monitor working-class populations. After an economic crisis in the early 1980s, Morocco adopted an IMF and World Bank structural adjustment program and turned toward neoliberal urban policy. UNESCO listed the historic city in 1996, and the state redirected funding toward restoring the imperial city for tourism while neglecting the medina.

0:05. This is the period I'll focus on in depth shortly. Looking ahead, Morocco is preparing to co-host the 2030 World Cup, and it has set 2030 as its new deadline to end bidonvilles. The dotted line on the map is the city limit that program counted inside. Meknes will have to reckon with fragmented governance, a growing urban population, and increasing water scarcity.`
  },

  /* ---------------- 2. MEKNES IN CONTEXT ---------------- */

  /* ---------------- 3a2. BMO FROM THE AIR (geolocated) ---------------- */
  {
    id: 'bmo_aerial', chapter: 'Before the program', tick: 2, type: 'map',
    map: { center: [-5.5345, 33.906], zoom: 13.6, bounds: [[-5.552, 33.896], [-5.510, 33.922]], color: false, show: ['borj_moulay_omar'], hazards: ['railway'], hideHazardLabels: true, legendOnly: ['upgraded', 'railway'] },
    html: `
      <div class="card photo-card">
        <p class="kicker"><span class="era">1935 \u2013 1959</span></p>
        <h2>Out of sight</h2>
        <p class="cap">In 1935, the city moved scattered, recently formed settlements to one site beside the railway, just out of sight of the European city.</p>
        <img src="img/franchi_1959_bmo_aerial.jpg" style="max-height:min(230px,28vh);width:auto;max-width:100%;display:block;margin:0 auto" alt="Oblique aerial photograph of Borj Moulay Omar, late 1950s">
        <p class="photo-cap">Borj Moulay Omar from the air, c. 1959, looking northeast. The <span class="rail-ink">railway</span> curves around its western and northern edges.</p>
        <p class="src">Photo: Franchi, J. (1959). Urbanisation d\u2019un bidonville : Bordj Moulay Omar (Mekn\u00e8s). <i>Bulletin \u00e9conomique et social du Maroc</i>. Geolocated by the author by matching the railway curve; camera position approximate.</p>
      </div>`,
    notes: `0:30. Bidonvilles spread along the edges of Meknes in the 1930s as Protectorate policies restricted the medina's growth. In 1935, the municipality moved these scattered settlements to a single site, Borj Moulay Omar, along the rail line just out of sight of the ville nouvelle. It became the city's first official attempt to contain informality. (This aerial photo, published in 1959, looks northeast; I located it by matching the railway curve.)`
  },

  /* ---------------- 3a. PDU: UPGRADING IN PLACE ---------------- */
  {
    id: 'history', chapter: 'Before the program', tick: 2, type: 'map',
    map: { center: [-5.572, 33.904], zoom: 13.0, bounds: [[-5.588, 33.892], [-5.518, 33.920]], color: false, show: ['borj_moulay_omar', 'sidi_baba'], hazards: ['railway'], hideHazardLabels: true, legendOnly: ['upgraded', 'core', 'railway'] },
    html: `
      <div class="card">
        <p class="kicker"><span class="era">1935 \u2013 1980s</span></p>
        <h2>Borj Moulay Omar and Sidi Baba</h2>
        <ul class="pts">
          <li>Rural migrants, pushed off their land by colonial expropriation and drought, settle in <span class="hl-u">Borj Moulay Omar</span> and <span class="hl-u">Sidi Baba</span>.</li>
        </ul>
        <p class="stat"><b>7,000 \u2192 15,000</b> residents, 1949 \u2192 1958</p>
        <ul class="pts">
          <li>1980s: the <b>Urban Development Project</b> upgrades both in place, with roads, water and sewers.</li>
        </ul>
        <p class="src">Franchi, J. (1959), <i>Bulletin \u00e9conomique et social du Maroc</i>; Mechkouri et al. 2011.</p>
      </div>`,
    notes: `0:45. Through the 1940s and 1950s, rural migrants pushed off their land by colonial expropriation and drought settled here and in Sidi Baba. Borj Moulay Omar quickly outgrew its planned layout, growing from 7,000 residents in 1949 to nearly 15,000 by 1958, and spreading past the city boundary even as officials redrew it. In 1959, a planning study recommended upgrading the settlement in place rather than clearing it, noting that nearly half of residents couldn't afford any rent toward new housing. That eventually happened in the 1980s, when the Urban Development Project brought roads, water and sewer lines to Borj Moulay Omar and Sidi Baba.`
  },

  /* ---------------- 3b. MARJANE: CLEARANCE TO THE EDGE ---------------- */
  {
    id: 'marjane', chapter: 'Before the program', tick: 5, type: 'map',
    map: { center: [-5.557, 33.872], zoom: 13.2, bounds: [[-5.592, 33.852], [-5.523, 33.892]], color: false, show: ['marjane'],
      legendOnly: ['resettle', 'core'] },
    html: `
      <div class="card">
        <p class="kicker"><span class="era">1992 \u2013 2003</span></p>
        <h2>Marjane</h2>
        <ul class="pts">
          <li>In July 1992, Hassan II launches <span class="hl-p">Marjane</span>, promising to eradicate the city\u2019s bidonvilles \u201cdefinitively.\u201d</li>
          <li>The agency ANHI builds 6,031 plots on the southern edge, two-thirds for bidonville households.</li>
        </ul>
        <p class="stat stat-inf"><b>19 of 38</b> bidonvilles reached</p>
        <ul class="pts">
          <li>The other 19 are resettled in place or moved to other sites.</li>
          <li>29% of recipients sell their plots, many moving into other bidonvilles or the medina.</li>
        </ul>
        <p class="src">Mechkouri et al. 2011.</p>
      </div>`,
    notes: `0:35. In 1992, the census counted 38 bidonvilles housing nearly 22,000 people, many along the Bou Fekrane. That July, King Hassan II launched Marjane, promising it would eradicate the city's bidonvilles "definitively." The national slum agency, ANHI, built about 6,000 plots on the city's southern edge, two-thirds of them for bidonville households.`
  },

  /* ---------------- 3c. AFTER MARJANE: NEW BIDONVILLES ---------------- */
  {
    id: 'aftermarjane', chapter: 'Before the program', tick: 5, type: 'map',
    map: { center: [-5.50, 33.889], zoom: 13.2, bounds: [[-5.5306, 33.8701], [-5.4708, 33.9078]], color: false, show: ['marjane', 'bougraa', 'genie', 'douar_jbala'], legendOnly: ['resettle', 'informal', 'core'], solid: ['bougraa', 'genie', 'douar_jbala'], legendLabels: { informal: 'Bidonville, 1990s' } },
    html: `
      <div class="card photo-card">
        <h2>Left behind</h2>
        <figure class="ph-fig">
          <img src="data/dour_jbala.png" alt="Satellite view of Douar Jbala along the river ravine, 2004">
        </figure>
        <p class="photo-cap">Douar Jbala along the river in 2004, before it was cleared. Imagery: Google Earth.</p>
      </div>`,
    notes: `0:25. But Marjane reached only 19 of the 38 bidonvilles, and 29% of recipients sold their plots, many moving into other bidonvilles or the medina. Meanwhile, settlements like Bougrâa, Génie and Mazilla kept growing. By the early 2000s, Meknès had tried both upgrading in place and relocation, and each time informality shifted rather than disappeared. Villes Sans Bidonvilles, launched in 2004, would be the state's third attempt.`
  },

  /* ---------------- 4. WHAT VSB IS (bullets left, charts over the map) ---------------- */
  {
    id: 'vsb', chapter: 'The program', tick: 6, type: 'map',
    map: { center: [-6.3, 33.6], zoom: 5.6, color: true, show: [], legend: false, dim: true, noLabels: true, instant: true },
    html: `
      <div class="card">
        <h2>Villes Sans Bidonvilles</h2>
        <ul class="pts">
          <li>King Mohammed VI launches the program in July 2004.</li>
          <li>About a third of urban households live in substandard housing.</li>
          <li>In the first year, the national count grows from 212,000 to 270,000 households.</li>
          <li>Upgrading in place becomes rare. Across Morocco, VSB becomes a relocation program.</li>
        </ul>
        <p class="src">World Bank 2006; UN-Habitat 2011; OECD 2025.</p>
      </div>
      <div class="money-charts vsb-charts">
        <div class="mc-panel">
          <p class="mc-stat"><b>100,000</b>social housing units and serviced plots planned each year</p>
        </div>
        <div class="mc-panel">
          <p class="mc-title">Planned, 2004</p>
          <div class="strip"><span class="seg-up" style="width:32%">Upgrade 32%</span><span class="seg-plot" style="width:45%">Serviced plots 45%</span><span class="seg-apt" style="width:23%">Apartments 23%</span></div>
          <p class="mc-title" style="margin-top:20px">By 2011</p>
          <div class="strip"><span class="seg-plot" style="width:80%">Serviced plots, nearly 80%</span><span class="seg-other" style="width:20%">Other</span></div>
          <div class="mc-key">
            <p><i class="sw seg-up"></i><b>Upgrade in place.</b> The bidonville stays and gets roads, water and land titles.</p>
            <p><i class="sw seg-plot"></i><b>Serviced plot.</b> Families move to a small plot and build their own homes.</p>
            <p><i class="sw seg-apt"></i><b>Apartment.</b> Families move into a low-cost unit.</p>
          </div>
        </div>
      </div>`,
    notes: `1:00. So in July 2004, King Mohammed VI launched Villes Sans Bidonvilles, or Cities Without Slums, to eliminate every bidonville in Morocco's cities by 2010. About a third of urban households lived in substandard housing, and the state planned to build 100,000 social housing units and serviced plots a year to replace it. Marjane had tried to clear one city. VSB was the first national program to work city by city. The program's scale kept growing. Nationally, the target grew from 212,000 to 270,000 households in the first year alone, and the program sped up clearance from about 5,000 dwellings a year to more than 25,000.

VSB had three methods: upgrading a bidonville in place, moving families onto serviced plots to build their own homes, and moving them into low-cost apartments. The plan aimed for a balance, but by 2011, nearly 80% of operations were serviced plots, and upgrading in place was rare. Across Morocco, VSB became a relocation program, and that put much of the burden on families.`
  },

  /* ---------------- 6. WHO DECIDED, WHO PAID (bullets left, charts over the map) ---------------- */
  {
    id: 'money', chapter: 'The program', tick: 6, type: 'map',
    map: { center: [-6.3, 33.6], zoom: 5.6, color: true, show: [], legend: false, dim: true, noLabels: true, instant: true },
    html: `
      <div class="card">
        <h2>Who decided, and who paid</h2>
        <h3>Who decided</h3>
        <ul class="pts">
          <li>The Ministry of Housing designed the program. Al Omrane, a public developer, built about 85% of it.</li>
          <li>Appointed officials decided who qualified and oversaw demolitions.</li>
          <li>Elected councils and residents had little say.</li>
        </ul>
        <h3>Who paid</h3>
        <ul class="pts">
          <li>Families demolished their homes, paid for their plot and rented elsewhere while they built.</li>
          <li>Two families shared each plot, and guaranteed loans went mostly to better-off borrowers.</li>
          <li>Many couldn’t keep up, sold their plots and moved back into informal housing.</li>
        </ul>
        <p class="src">UN-Habitat 2011; Toutain 2012; Al Omrane 2011; Aujourd’hui le Maroc 2004; Le Tellier & Guérin 2009.</p>
      </div>
      <div class="money-charts">
        <div class="mc-panel">
          <p class="mc-title">Estimated cost of the program</p>
          <p class="mc-stat"><b>7 → 25 billion DH</b>2004 → 2011 (about $0.8 → $3 billion)</p>
          <div class="strip share"><span class="seg-state" style="width:40%">State 40%</span><span class="seg-fam" style="width:30%">Families 30%</span><span class="seg-sales" style="width:30%">Plot sales 30%</span></div>
        </div>
        <div class="mc-panel money-slide">
          <p class="mc-title">Monthly loan payments</p>
          <div class="gap">
            <div class="axis"></div>
            <div class="band" style="left:25%;width:33.33%"></div>
            <div class="loan" style="left:83.33%"></div>
            <span class="tk" style="left:0">0</span><span class="tk" style="left:25%">300</span><span class="tk" style="left:58.33%">700</span><span class="tk" style="left:83.33%">1,000 DH</span>
            <span class="cap fam" style="left:25%">What most families could repay ($35–80)</span>
            <span class="cap ln" style="left:83.33%">Most state-guaranteed loans ($120+)</span>
          </div>
        </div>
      </div>`,
    notes: `1:00. At the national level, the Ministry of Housing designed VSB, and Al Omrane, a new public developer, carried out about 85% of it. A committee chaired by the Prime Minister tracked its progress, and international partners like the World Bank, UN-Habitat and USAID provided technical and financial support.

Locally, VSB ran through the Interior Ministry, which appoints officials in every region, city and neighborhood. Governors managed operations and had to stop new bidonvilles from forming, which the Ministry of Housing monitored by satellite. Below them, caïds, the district-level Interior officials, decided who qualified, handed out plots and oversaw demolitions.

Elected city councils signed the contracts but had no real role, even though they would have to manage the new neighborhoods. The private sector and civil society were mostly absent. And at the bottom are the families themselves. They had no say in the decisions, but they had to tear down their homes, pay part of the cost and build.

1:00. VSB was very expensive. In 2004, the official estimate was 7 billion dirhams, about $800 million. By 2011, it had grown to 25 billion, about $3 billion. The state paid about 40%, mostly through a tax on cement that it doubled in 2004. Plot sales covered about 30%: operators sold some plots in each project at market price and used the profit to lower prices for bidonville families. Families paid the other 30%.

That share was the hardest part. To be relocated, families had to demolish their homes, pay for their plot in full, and rent somewhere else while they got a permit and built. Many couldn't. Instead of shifting toward upgrading in place, as Meknes had done in Borj Moulay Omar in the 1980s, the state created FOGARIM, a fund that guaranteed bank loans for families with irregular incomes. But most of these loans required monthly payments over 1,000 dirhams, about $120, and most families could repay only 300 to 700, about $35 to $80. So many families sold their plots and moved into other informal housing.`
  },

  /* ---------------- 6b. VSB IN MEKNES ---------------- */
  {
    id: 'meknes', chapter: 'VSB in Meknes', tick: 6, type: 'map',
    map: { center: [-5.566, 33.889], zoom: 12.15, bounds: [[-5.61, 33.842], [-5.452, 33.945]], instant: true, color: false, show: ['el_bassatine', 'al_amal', 'riad_ouislane', 'boustane', 'attanmia', 'amine', 'annaim', 'riad_zitoune', 'riad_toulal', 'alem_6'], legendOnly: ['resettle', 'core'] },
    html: `
      <div class="card promise-card meknes-card">
        <p class="kicker"><span class="era">2004 – 2013</span></p>
        <h2>VSB in Meknes</h2>
        <ul class="pts">
          <li>Meknes signs its contract in 2004, promising to clear its bidonvilles by 2006.</li>
          <li>Families pay <b>42.8%</b> of costs, compared with about 30% nationally.</li>
          <li>Three operators build the <span class="hl-p">resettlement sites</span>: ERAC-Meknès, Al Omrane, and ALEM, the army’s housing agency.</li>
        </ul>
        <div class="steps">
          <div class="step"><div class="yr">2004</div><div class="n">5,302</div><div class="d">households at signing</div></div>
          <div class="step"><div class="yr">2005</div><div class="n">7,110</div><div class="d">after recount + military land</div></div>
          <div class="step"><div class="yr">2011</div><div class="n">10,187</div><div class="d">households; city still not declared</div></div>
          <div class="step"><div class="yr">2013</div><div class="n">87%</div><div class="d">cleared, new slums forming</div></div>
        </div>
        <p class="deadlines">Deadlines announced: <b>2006</b>, then “before next March,” then “soon” (2013). Meknes was never declared slum-free. The national deadline is now 2030.</p>
        <p class="src">Mechkouri et al. 2011; UN-Habitat 2011, Annex 2; Agudal 2025; Aujourd’hui le Maroc; Le Matin 2013.</p>
      </div>`,
    notes: `1:20. So what did this look like in Meknes? The city signed its contract in 2004 and promised to clear its bidonvilles by 2006. Families here carried even more of the cost: 42.8%, compared with about 30% nationally. Three operators built the resettlement sites you see in purple: ERAC, the regional public developer, which Al Omrane later absorbed; Al Omrane; and ALEM, the army's housing agency, since several bidonvilles sat on military land. Almost all of these sites are at the edges of the city.

Meknes's target kept growing too. The contract identified 5,302 households in 2004. A year later, after a recount and the addition of bidonvilles on military land, the number became 7,110. By 2011, it had reached 10,187. By 2013, officials said 87% of bidonville shacks had been cleared, but new ones were already forming. The deadline moved from 2006, to "before next March," to "soon." Meknes has never been declared slum-free.

To see how the program produced informality, let's briefly look at three case studies.`
  },


  /* ---------------- 8. CASE: BOUGRAA / GENIE -> EL BASSATINE ---------------- */
  {
    id: 'bougraa', chapter: 'Inside the new neighborhoods', tick: 6, type: 'compare',
    map: { center: [-5.5102, 33.887], zoom: 14.2, bounds: [[-5.5202, 33.8764], [-5.4892, 33.8925]], pad: { right: 60, top: 60, bottom: 60 }, color: false, show: [] },
    compare: { before: 'img/bougraa_ge_2004.jpg', after: 'img/bougraa_ge_2012.jpg', l: '2004', r: '2012', alts: [{ label: '2012', src: 'img/bougraa_ge_2012.jpg' }, { label: '2026', src: 'img/bougraa_ge_2026.jpg' }], credit: 'Imagery: Google Earth', overlay: ['genie', 'bougraa', 'el_bassatine', 'alem_6'], corners: [[-5.520148, 33.892498], [-5.489224, 33.892502], [-5.489221, 33.876447], [-5.520144, 33.876442]] },
    html: `
      <div class="card">
        <p class="kicker"><span class="era">2004 – today</span></p>
        <h2>Bougrâa and Génie</h2>
        <p class="cap">Families moved into formal homes, then struggled with loan payments. Bougrâa had been a large bidonville since before Marjane, and new ones were still emerging there by 2013.</p>
        <ul class="pts">
          <li>ALEM moves families from Bougrâa and Génie, two bidonvilles on military land, to <span class="hl-p">El Bassatine</span> next door.</li>
          <li>Bougrâa is cleared. Génie has never been fully cleared.</li>
        </ul>
        <p class="stat"><b>95,000–155,000 DH</b> for one family’s plot and house (about $11,000–18,000)</p>
        <ul class="pts">
          <li>To keep up, more family members go to work and families cut back on food.</li>
        </ul>
        <p class="src">Mechkouri et al. 2011; Aujourd’hui le Maroc; Wislane News 2025; Agudal 2025.</p>
      </div>`,
    notes: `0:50. Drag the slider. Our first case is the program's success story. Bougrâa and Génie were two bidonvilles on military land, with about 1,700 households between them. ALEM moved families next door, to El Bassatine. Bougrâa's last shack came down with the wali and the housing minister there to watch. Génie was never fully cleared, and a 2025 video suggests people still live there.

But look inside El Bassatine. More family members had to go to work, families cut back on food, and loan repayments took up nearly a third of household budgets. A plot and a house cost one family about 95,000 to 155,000 dirhams. So even in the success story, families traded a shack for debt, and by 2013 new bidonvilles were forming in Bougrâa again.`
  },

  /* ---------------- 9b. GÉNIE TODAY (video) ---------------- */
  {
    id: 'genie_video', chapter: 'Inside the new neighborhoods', tick: 8, type: 'map',
    map: { center: [-5.5046, 33.8846], zoom: 15, color: false, show: ['genie'], legend: false, dim: true },
    video: {
      src: 'media/genie.mp4', poster: 'media/genie.jpg',
      credit: 'Video: Wislane News, c. 2025. Translation by the author.',
      cues: [
        [0.1, 1.7, 'Where will I go?'],
        [1.7, 6.1, 'Where will I go to live? Where will I go?'],
        [6.1, 8.8, 'I don’t even make 1,000 dirhams a month.'],
        [8.8, 11.9, 'I can’t even earn 1,000 dirhams. Where will I go? They’ll make me share,'],
        [11.9, 15.5, 'you and someone else. Two families on 80 square meters,'],
        [15.5, 18.0, 'and wait until who knows when.']
      ]
    },
    html: `
      <div class="card">
        <p class="kicker">Génie, c. 2025</p>
        <h2>Still waiting in Génie</h2>
        <p>Families still living in Génie say they have waited for plots since 2010. Now, they say, officials offer two households per plot.</p>
        <p class="src">Wislane News, c. 2025.</p>
      </div>`,
    notes: ``
  },

  /* ---------------- 9. CASE: OUISLANE ---------------- */
  {
    id: 'ouislane', chapter: 'Past the line', tick: 6, type: 'compare',
    map: { center: [-5.4775, 33.913], zoom: 14, bounds: [[-5.504501, 33.894301], [-5.460003, 33.926804]], pad: { right: 60, top: 60, bottom: 60 }, color: false, show: [] },
    compare: { before: 'img/ouislane_ge_2004.jpg', after: 'img/ouislane_ge_2013.jpg', l: '2004', r: '2013', alts: [{ label: '2013', src: 'img/ouislane_ge_2013.jpg' }, { label: '2026', src: 'img/ouislane_ge_2026.jpg' }], credit: 'Imagery: Google Earth', overlay: ['riad_ouislane', 'boustane', 'al_amal', 'attanmia', 'douar_soussi', 'lafarge_meknes'], labelPrefs: { lafarge_meknes: { side: 'left', f: 0.5 }, attanmia: { side: 'left', f: 0.85 } }, corners: [[-5.504501, 33.926804], [-5.460003, 33.926804], [-5.460003, 33.894301], [-5.504501, 33.894301]] },
    html: `
      <div class="card">
        <p class="kicker"><span class="era">2004 – today</span></p>
        <h2>Ouislane</h2>
        <p class="cap">The state relied on informal processes. It bought tribal land at the edge of the city, outside the formal land market, then built resettlement sites, one beside a cement plant.</p>
        <ul class="pts">
          <li>With no state land left in the city, ERAC builds <span class="hl-p">Riad Ouislane</span>, <span class="hl-p">Boustane</span> and <span class="hl-p">Al Amal</span> at the edge.</li>
          <li>Al Amal sits less than 100 m from a <span class="hl-h">cement plant</span>. UN-Habitat describes informal settlements as often sitting in environmentally hazardous areas, and housing this close to heavy industry fits that.</li>
          <li><span class="hl">Douar Soussi</span>, an informal neighborhood, grows up nearby.</li>
        </ul>
        <p class="src">Mechkouri et al. 2011; Agudal 2025; Global Energy Monitor; Wikimapia; UN-Habitat 2015.</p>
      </div>`,
    notes: `0:45. Our second case is Ouislane, a separate commune northeast of the city. Here, the state itself relied on informal processes. By the mid-2000s there was no state land left inside Meknes, so ERAC bought tribal land here. In Morocco, much rural land is collective land, held by tribal communities under the oversight of the Interior Ministry, and the state can acquire it cheaply, outside the formal land market. Collective land like this was the largest source of land for VSB in Meknes, about a third of the total. ERAC built Riad Ouislane, Boustane and Al Amal on it. Al Amal sits less than 100 meters from a cement plant. UN-Habitat describes informal settlements as often sitting in environmentally hazardous areas, and housing this close to heavy industry fits that, even though the state built Al Amal to replace slums. And nearby, a new informal neighborhood, Douar Soussi, grew up. By 2013, new bidonvilles were forming in Ouislane. The program built the formal city and the informal one side by side.`
  },

  /* ---------------- 10. CASE: NZALA RADDAYA ---------------- */
  {
    id: 'nzala', chapter: 'Past the line', tick: 6, type: 'compare',
    map: { center: [-5.5734, 33.9231], zoom: 15, bounds: [[-5.5838, 33.9176], [-5.5630, 33.9300]], pad: { right: 60, top: 60, bottom: 60 }, color: false, show: [] },
    compare: { before: 'img/nzala_ge_2007.jpg', after: 'img/nzala_ge_2018.jpg', l: '2007', r: '2018', alts: [{ label: '2018', src: 'img/nzala_ge_2018.jpg' }, { label: '2026', src: 'img/nzala_ge_2026.jpg' }], credit: 'Imagery: Google Earth. 2007 is the earliest available imagery.', overlay: ['nzala_raddaya', 'meknes_landfill'], corners: [[-5.583734, 33.928619], [-5.563091, 33.928618], [-5.563092, 33.917649], [-5.583735, 33.91765]] },
    html: `
      <div class="card">
        <p class="kicker"><span class="era">2002 – today</span></p>
        <h2>Nzala Raddaya</h2>
        <p class="cap">The rules of the program rewarded informality. Being counted in an informal neighborhood meant a claim to a new plot, so families moved in before each census.</p>
        <p class="stat stat-inf"><b>~100 → 1,000+</b> households, before 2004 → c. 2021</p>
        <ul class="pts">
          <li>Some families sell their VSB plots and rebuild here. Others arrive, and shack prices rise from 500 to 10,000 DH.</li>
          <li>Residents are counted again and again, later by drone, but never rehoused.</li>
        </ul>
        <div class="clip-mini">
          <p class="clip-src">Assabah · c. 2021 · Translated by the author</p>
          <p class="clip-ar" lang="ar" dir="rtl">«نزالة الرداية بمكناس… تهميش وعزلة»</p>
          <p class="clip-en">“Nzala Raddaya in Meknes… Marginalized and isolated”</p>
        </div>
        <p class="src">Mechkouri et al. 2011; Agudal 2025; Assabah c.2021; Médias24 2013.</p>
      </div>`,
    notes: `1:10. Our third case is Nzala Raddaya, just outside the city's perimeter. Since 2002, household waste from Meknes has gone to a landfill here. By 2013, about 2 million tonnes had piled up, and the settlement sits about 200 meters downhill.

Drag the slider. Before VSB, about 100 herding families lived here. By around 2021, there were more than 1,000 households. Some were families who sold their VSB plots and rebuilt here. Because the land in Dkhissa is collective, tribal right-holders informally sold plots to outsiders, which made it easy to settle here. Others came because of how VSB decided who qualified. Only households counted in a census got a number, a namra, that entitled them to a plot. So once the program was announced, new families moved into bidonvilles hoping to be on the next list. In other words, the rules of the program rewarded informality. That's part of why the target kept growing. As people arrived, the price of a shack here rose from 500 to 10,000 dirhams. Residents have been counted again and again, more recently with drones and a national household registry, but never rehoused.`
  },

  /* ---------------- 11. THE LINE ---------------- */
  {
    id: 'line', chapter: 'Findings', tick: 8, type: 'map',
    map: { center: MEKNES, zoom: 12.0, bounds: [[-5.612, 33.815], [-5.452, 33.945]], color: false, show: 'all', perimeter: [2011], hazards: true },
    html: `
      <div class="card">
        <h2>Slum-free depends on where you draw the line</h2>
        <ul class="pts">
          <li>Nzala Raddaya sits just outside it, in a rural commune.</li>
          <li>Today, bidonvilles are more common in the rural communes around Meknes than in the city.</li>
        </ul>
        <p class="concl-thesis">VSB didn’t eliminate informality. It pushed it past the city’s edge, and carried it into the new neighborhoods that were supposed to replace it.</p>
        <p class="src">Mechkouri et al. 2011; Hanchane & El Khazzan.</p>
      </div>`,
    notes: `1:00. That brings us back to the line. VSB was an urban program, so it only counted bidonvilles inside the urban perimeter, the official boundary of the city. Morocco is divided into urban and rural communes, which are separate municipalities with their own councils and budgets. Nzala Raddaya sits just outside the perimeter, in the rural commune of Dkhissa, so it never counted against Meknes's target. Today, bidonvilles are more common in the rural communes around Meknes than in the city itself.

So whether Meknes is slum-free depends on where you draw the line. VSB didn't eliminate informality. It pushed it past the city's edge, and carried it into the new neighborhoods that were supposed to replace it.`
  },


  /* ---------------- 12. BORJ MOULAY OMAR TODAY (video) ---------------- */
  {
    id: 'bmo_fire', chapter: 'Findings', tick: 8, type: 'map',
    map: { center: [-5.5345, 33.906], zoom: 14.2, color: false, show: ['borj_moulay_omar'], legend: false, dim: true },
    video: {
      src: 'media/bmo_fire.mp4', poster: 'media/bmo_fire.jpg',
      credit: 'Video: Wislane News. Translation by the author.',
      cues: [
        [0.4, 4.5, 'Look at the state of these people. Look at them.'],
        [4.5, 9.8, 'Give them their rights. Give them their places.'],
        [11.0, 13.6, 'Their rights.'],
        [14.3, 19.4, 'We’ve been here since 5:15 this morning, dying in this fire.'],
        [19.4, 23.0, 'We kept calling the firefighters, and they wouldn’t come.'],
        [23.0, 27.4, 'Not until the last moment, when people went to the station'],
        [27.4, 32.1, 'screaming. Local officials, everyone, screaming.'],
        [32.1, 34.5, 'Only then did the fire trucks come.']
      ]
    },
    html: `
      <div class="card">
        <h2>Borj Moulay Omar, after the 2023 fire</h2>
        <p class="cap">The state gathered the city’s shacks here in 1935, then upgraded them in place, from the top down, in the 1980s. Residents still say they are neglected.</p>
        <p>When fire swept through the neighborhood’s market, residents say firefighters were slow to arrive and officials left them on their own.</p>
        <p class="src">Wislane News.</p>
      </div>`,
    notes: `0:30. One last look at Borj Moulay Omar, where the city upgraded in place in the 1980s. That is the approach I'd start from, but the state did it from the top down. Decades later, residents still say they are neglected. When fire swept through the market, they say firefighters were slow to arrive and officials left them on their own. Upgrading in place isn't enough by itself. The difference is who is in charge.`
  },

  /* ---------------- 13. WHAT COULD CHANGE ---------------- */
  {
    id: 'different', chapter: 'What could change', tick: 9, type: 'map',
    map: { center: MEKNES, zoom: 12.0, bounds: [[-5.612, 33.815], [-5.452, 33.945]], color: false, show: 'all', perimeter: [2011] },
    html: `
      <div class="card">
        <h2>Recommendations</h2>
        <p class="cap">Housing as a right, not a debt.</p>
        <ul class="pts">
          <li>Upgrade neighborhoods in place, with residents in charge, as Thailand’s <a href="https://sites.utexas.edu/internationalplanning/case-studies/baan-mankong-secure-housing-initiative-in-bangkok-thailand/" target="_blank" rel="noopener">Baan Mankong</a> program does.</li>
          <li>Fund the poorest families with grants, not debt.</li>
          <li>Count <span class="acc">families housed</span>, not shacks demolished. Morocco’s new deadline is 2030, and without that change informality will keep moving past the line.</li>
        </ul>
        <p class="src">Morocco Constitution 2011, Art. 31; Baan Mankong (CODI, Thailand); Lucci et al. 2016; UN Special Rapporteur on adequate housing 2018.</p>
        <p class="end-links"><a class="end-link" href="methods.html" target="_blank" rel="noopener">How this was made</a><a class="end-link" href="references.html" target="_blank" rel="noopener">References</a></p>
      </div>`,
    notes: `1:00. So what would I do differently? As a planner, I'd start from a different premise: housing is a right, not a debt. Morocco's own 2011 constitution recognizes a right to decent housing. First, I'd upgrade in place by default, and put residents in charge of it. Thailand's Baan Mankong program channels loans and grants directly to community cooperatives, which plan their own upgrades, and Borj Moulay Omar shows upgrading in place is possible here. But the state did it from the top down, and residents there still say they are neglected. The difference is putting residents in charge. Second, I'd fund the poorest families with grants, not loans, and drop the rule that families must demolish and pay before they get anything. Third, I'd stop treating these homes as assets to trade. Like in Baan Mankong, land could be held by a community cooperative, so families can't flip their plots and homes stay with the people they were built for. The state could also build on its own land inside the city, including the army's large holdings in Meknes, instead of on the periphery, and tax land that owners leave empty while they wait for prices to rise. And finally, I'd shift power from appointed officials to residents and elected councils.

Morocco's deadline is now 2030. If success is still counted in shacks demolished and cities declared, informality will keep moving past the line. To get different results, Morocco has to start counting families housed. Thank you.`
  },

  // /* ---------------- 15. SOURCES ---------------- */
  // {
  //   id: 'sources', chapter: 'References', tick: 9, type: 'full',
  //   map: { center: MEKNES, zoom: 12, color: false, show: [] },
  //   html: `
  //     <div class="full refs-slide">
  //       <h2>References</h2>
  //       <ol class="refs">
  //         <li>Agudal, J. (2025). Ethnographie des pratiques de vulnérabilisation dans les bidonvilles au Maroc. <i>Espace populations sociétés</i>.</li>
  //         <li>Al Omrane. (2011, July). <i>Habitat Info</i>, 1.</li>
  //         <li>Aujourd’hui le Maroc. (2004–2013). Articles on Villes Sans Bidonvilles in Meknes.</li>
  //         <li>Ben Tahami, H. (c. 2021). <span lang="ar">نزالة الرداية بمكناس… تهميش وعزلة</span>. <i>Assabah</i>.</li>
  //         <li>Benkirane. <i>Bidonville et recasement</i>. Cited in Aujourd’hui le Maroc, “Lexique de la misère.”</li>
  //         <li>CODI. Baan Mankong Collective Housing Program. Community Organizations Development Institute, Thailand.</li>
  //         <li>De Roquevaire, R. de F. (1908). <i>Maroc</i> [Map]. Henry Barrère.</li>
  //         <li>Esri. World Imagery and World Imagery Wayback.</li>
  //         <li>Division de la Cartographie. (1982). <i>Plan urbain de Meknès</i> [Map, 1:10,000]. UNESCO World Heritage Centre, document 100887.</li>
  //         <li>Fes News. (2025). Article on illegal construction in Meknes.</li>
  //         <li>Franchi, J. (1959). Urbanisation d’un bidonville : Bordj Moulay Omar (Meknès). <i>Bulletin économique et social du Maroc</i>.</li>
  //         <li>Global Energy Monitor. LafargeHolcim Meknès cement plant.</li>
  //         <li>Google Earth. Historical imagery, 2004–2026.</li>
  //         <li>Hanchane & El Khazzan. Région Fès-Meknès [Book chapter].</li>
  //         <li>Larousse. Bidonville. In <i>Dictionnaire de français</i>.</li>
  //         <li>Lucci, P., Bhatkal, T., & Khan, A. (2016). <i>What works in improving the living conditions of slum dwellers: A review of the evidence across four programmes</i>. Overseas Development Institute.</li>
  //         <li>Le Matin. (2013). Entretien avec Mohamed Alj, DG d’Al Omrane Meknès.</li>
  //         <li>Le Tellier, J., & Guérin, I. (2009). Participation, accompagnement social et microcrédit logement. <i>Revue d’Économie Régionale & Urbaine</i>.</li>
  //         <li>Mechkouri et al. (2011). <i>Évaluation des politiques publiques en matière de résorption de l’habitat insalubre : le cas de Meknès</i>. Université Moulay Ismaïl / ONDH.</li>
  //         <li>Médias24. (2013, 2016). Coverage of the Meknes landfill.</li>
  //         <li>OECD. (2025). <i>National Urban Policy Review of Morocco</i>. OECD Publishing.</li>
  //         <li>Service Topographique du Maroc. (c. 1918). <i>Meknès</i> [Plan, ca. 1:30,000]. Bibliothèque nationale de France, GeD-7428.</li>
  //         <li>Prost, H. (1915). <i>Aménagement de la ville de Meknès : plan d’aménagement</i> [Plan]. Fonds Henri Prost, HP-DES-020-01-01. FranceArchives.</li>
  //         <li>Royaume du Maroc. (2011). <i>Constitution</i>, Article 31.</li>
  //         <li>TelQuel. (2026, October 21). Bidonvilles : le gouvernement vise une éradication définitive à l’horizon 2030.</li>
  //         <li>Toutain. (2012). <i>La résorption des bidonvilles de Karyan Thomas et Douar Skouila</i>. GRET.</li>
  //         <li>US Army Map Service. (1942). <i>Plan de Meknès</i> [Map, 1:10,000]. G.S.G.S. 4241. Princeton University Library.</li>
  //         <li>UN-Habitat. (2011). <i>Évaluation du Programme national « Villes sans bidonvilles »</i>. UN-Habitat and Ministry of Housing.</li>
  //         <li>UN Special Rapporteur on adequate housing. (2018). Report to the Human Rights Council.</li>
  //         <li>Wikimapia. Douar Soussi, Ouislane.</li>
  //         <li>Wislane News. (c. 2025). Residents of Diour Génie appeal to officials [Video]. YouTube.</li>
  //         <li>Wislane News. (n.d.). Statements from victims of the fire at the Bordj Moulay Omar souika [Video]. YouTube.</li>
  //         <li>World Bank. (2006). <i>Morocco: Poverty and Social Impact Analysis of the Villes Sans Bidonvilles Program</i>.</li>
  //       </ol>
  //     </div>`,
  //   notes: `Not presented; for the web version.`
  // },
];

/* ---------- Web version: on-screen captions (read without a speaker) ---------- */
const CAPS = {
  morocco: 'Meknes sits on the Sa\u00efss plain, one of Morocco\u2019s richest farming regions, about two hours inland from Rabat. Today it has about 560,000 residents.',
  context: 'The French split the city in two: the medina and imperial city on one side of the ravine, the ville nouvelle and military quarter on the other. That split still shapes Meknes.',
  marjane: 'The Marjane project moved bidonville families onto serviced plots on the southern edge of the city. It reached only half of the city\u2019s bidonvilles.',
  aftermarjane: 'Marjane missed half the city\u2019s bidonvilles. Bougr\u00e2a, G\u00e9nie and Douar Jbala kept growing.',
  vsb: 'Morocco promised to clear every bidonville in its cities by 2010. In practice, the program mostly moved families onto plots at the edge.',
  meknes: 'Instead of shrinking, the count kept growing, and the deadline kept moving.',
  bougraa: 'The program\u2019s success story. Families moved next door, to El Bassatine, but paid for their new homes with family loans, savings circles and extra work. Drag to compare.',
  ouislane: 'With no state land left in the city, the program built on tribal land at the edge, where informal land sales were already common. Drag to compare.',
  nzala: 'Just outside the city limit, below the landfill, a neighborhood of about 100 families grew past 1,000 households. Drag to compare.',
  line: 'VSB counted only bidonvilles inside the city\u2019s official boundary. Many families rebuilt just outside it.',
};
SLIDES.forEach((s) => { if (CAPS[s.id]) s.cap = CAPS[s.id]; });

/* Summary cards at the turning points, over a dimmed map */

// What the map shows behind each summary card
const SUMMARY_MAPS = [
  // 1 · before Marjane: the bidonvilles along the river in the 1990s
  { center: [-5.548, 33.883], zoom: 12.9, bounds: [[-5.603, 33.852], [-5.488, 33.919]], color: false, show: [],
    preMarjane: true,
    legendOnly: ['pre-marjane'] },
  // 2 · before VSB: national scale + 2004 contract locations
  { center: [-6.3, 33.6], zoom: 5.6, color: true, show: [], context: 'country', legendOnly: ['vsb'],
    vsbCities: true, shade: false, dim: true, noSaiss: true, instant: true },
  // 3 · before the case studies: the three places
  { center: MEKNES, zoom: 12.0, bounds: [[-5.612, 33.815], [-5.452, 33.945]], color: false, show: ['nzala_raddaya', 'zoualeth_dkhissa', 'douar_soussi', 'douar_jbala', 'genie', 'bougraa', 'sidi_bouzekri', 'mjatte'], legendOnly: ['informal'] },
  // 4 · before Findings: the city line, and what sits past it
  { center: MEKNES, zoom: 12.0, bounds: [[-5.612, 33.815], [-5.452, 33.945]], color: false, show: ['nzala_raddaya', 'zoualeth_dkhissa', 'douar_soussi', 'mjatte'], perimeter: [2011], legendOnly: ['informal', 'perimeter'] },
];

[
  ['marjane', 'By 1992, the number of bidonvilles in Meknes had increased to 38. The state committed to clearing them all.'],
  ['vsb', 'In 2004, Morocco tried again to eliminate informality, this time on a national scale.'],
  ['bougraa', 'Three places show how the program produced informality.'],
  ['line', 'The state didn\u2019t eliminate informality. It <span class="acc">produced</span> it.'],
].forEach(([before, text], k) => {
  const i = SLIDES.findIndex((s) => s.id === before);
  const next = SLIDES[i];
  SLIDES.splice(i, 0, {
    id: 'summary' + (k + 1), chapter: next.chapter, tick: next.tick, type: 'map',
    map: SUMMARY_MAPS[k] || { center: MEKNES, zoom: 12.2, color: false, show: [], legend: false, dim: true },
    html: `<div class="summary-card"><p>${text}</p></div>`,
    notes: '',
  });
});

const TERMS_HTML = `<div class="terms">
          <div class="term"><p class="w">bidonville</p><p class="lang">French</p><p>From <i>bidon</i>, a metal can. First used in Casablanca in the 1930s for shacks built from scrap.</p></div>
          <div class="term"><p class="w">karyan <span lang="ar">كاريان</span></p><p class="lang">Darija</p><p>From French <i>carrière</i>, quarry, after Casablanca’s first bidonville, Carrières Centrales.</p></div>
          <div class="term"><p class="w">dour as-safih <span lang="ar">دور الصفيح</span></p><p class="lang">Arabic</p><p>“Tin houses.” The official term, as in VSB’s Arabic name, <span lang="ar">مدن بدون صفيح</span>.</p></div>
        </div>
        <div class="term term-def"><p class="w">informality</p><p class="lang">As used here</p><p>Following UN-Habitat, housing and land outside the formal system of tenure, building and planning rules, and services. This extends to the program itself: resettlement plots that families resell or rent out, and land the state buys outside the formal market. </p></div>
        <p class="src">Larousse, “Bidonville”; Benkirane, <i>Bidonville et recasement</i>, cited in Aujourd’hui le Maroc, “Lexique de la misère”; UN-Habitat 2015, 2025.</p>`;
