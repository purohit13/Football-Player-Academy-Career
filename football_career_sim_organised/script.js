    /* =========================================================================
       2. STATIC DATABASE: 36 NATIONALITIES, 12-CLUB ACADEMY LEAGUES & MULTI-TIER SENIOR PYRAMIDS
       ========================================================================= */
    const STORAGE_KEY = "fpcm_doodle_save_v4";

    const NATIONALITIES = [
      { id: "ENG", name: "England", region: "Europe", defaultLeague: "ENG_U18" },
      { id: "ESP", name: "Spain", region: "Europe", defaultLeague: "ESP_JUV" },
      { id: "GER", name: "Germany", region: "Europe", defaultLeague: "GER_U19" },
      { id: "FRA", name: "France", region: "Europe", defaultLeague: "FRA_U19" },
      { id: "ITA", name: "Italy", region: "Europe", defaultLeague: "ITA_PRI" },
      { id: "POR", name: "Portugal", region: "Europe", defaultLeague: "ESP_JUV" },
      { id: "NED", name: "Netherlands", region: "Europe", defaultLeague: "GER_U19" },
      { id: "BEL", name: "Belgium", region: "Europe", defaultLeague: "FRA_U19" },
      { id: "CRO", name: "Croatia", region: "Europe", defaultLeague: "ITA_PRI" },
      { id: "NOR", name: "Norway", region: "Europe", defaultLeague: "ENG_U18" },
      { id: "SWE", name: "Sweden", region: "Europe", defaultLeague: "ENG_U18" },
      { id: "POL", name: "Poland", region: "Europe", defaultLeague: "GER_U19" },
      { id: "SCO", name: "Scotland", region: "Europe", defaultLeague: "ENG_U18" },
      { id: "IRL", name: "Republic of Ireland", region: "Europe", defaultLeague: "ENG_U18" },
      { id: "BRA", name: "Brazil", region: "South America", defaultLeague: "BRA_U20" },
      { id: "ARG", name: "Argentina", region: "South America", defaultLeague: "ESP_JUV" },
      { id: "URU", name: "Uruguay", region: "South America", defaultLeague: "ESP_JUV" },
      { id: "COL", name: "Colombia", region: "South America", defaultLeague: "BRA_U20" },
      { id: "CHI", name: "Chile", region: "South America", defaultLeague: "BRA_U20" },
      { id: "USA", name: "United States", region: "North America", defaultLeague: "ENG_U18" },
      { id: "MEX", name: "Mexico", region: "North America", defaultLeague: "ESP_JUV" },
      { id: "CAN", name: "Canada", region: "North America", defaultLeague: "FRA_U19" },
      { id: "NGA", name: "Nigeria", region: "Africa", defaultLeague: "ENG_U18" },
      { id: "GHA", name: "Ghana", region: "Africa", defaultLeague: "ENG_U18" },
      { id: "SEN", name: "Senegal", region: "Africa", defaultLeague: "FRA_U19" },
      { id: "MAR", name: "Morocco", region: "Africa", defaultLeague: "ESP_JUV" },
      { id: "EGY", name: "Egypt", region: "Africa", defaultLeague: "ENG_U18" },
      { id: "CIV", name: "Ivory Coast", region: "Africa", defaultLeague: "FRA_U19" },
      { id: "CMR", name: "Cameroon", region: "Africa", defaultLeague: "FRA_U19" },
      { id: "RSA", name: "South Africa", region: "Africa", defaultLeague: "ENG_U18" },
      { id: "IND", name: "India", region: "Asia", defaultLeague: "IND_RFDL" },
      { id: "JPN", name: "Japan", region: "Asia", defaultLeague: "GER_U19" },
      { id: "KOR", name: "South Korea", region: "Asia", defaultLeague: "GER_U19" },
      { id: "KSA", name: "Saudi Arabia", region: "Asia", defaultLeague: "ESP_JUV" },
      { id: "IRN", name: "Iran", region: "Asia", defaultLeague: "GER_U19" },
      { id: "AUS", name: "Australia", region: "Oceania", defaultLeague: "ENG_U18" }
    ];

    const ACADEMY_LEAGUES = [
      {
        id: "ENG_U18",
        countryId: "ENG",
        countryName: "England",
        name: "U18 Premier League Division",
        shortName: "ENG U18 PL",
        clubs: [
          { id: "ENG_ARS", name: "Arsenal U18", academyName: "Hale End Academy", rep: 85, coach: "Jack Wilshere" },
          { id: "ENG_CHE", name: "Chelsea U18", academyName: "Cobham Training Centre", rep: 86, coach: "Hassan Sulaiman" },
          { id: "ENG_MCI", name: "Manchester City U18", academyName: "City Football Academy", rep: 88, coach: "Ben Wilkinson" },
          { id: "ENG_MUN", name: "Manchester United U18", academyName: "Carrington Training Complex", rep: 85, coach: "Adam Lawrence" },
          { id: "ENG_LIV", name: "Liverpool U18", academyName: "Kirkby Academy", rep: 84, coach: "Marc Bridge-Wilkinson" },
          { id: "ENG_TOT", name: "Tottenham Hotspur U18", academyName: "Hotspur Way", rep: 82, coach: "Stuart Lewis" },
          { id: "ENG_AVL", name: "Aston Villa U18", academyName: "Bodymoor Heath", rep: 80, coach: "Jimmy Shan" },
          { id: "ENG_NEW", name: "Newcastle United U18", academyName: "Little Benton Academy", rep: 79, coach: "Chris Moore" },
          { id: "ENG_BHA", name: "Brighton U18", academyName: "Lancing Performance Centre", rep: 82, coach: "Ingi Thorsteinsson" },
          { id: "ENG_EVE", name: "Everton U18", academyName: "Finch Farm", rep: 79, coach: "Leighton Baines" },
          { id: "ENG_WHU", name: "West Ham United U18", academyName: "Chadwell Heath Academy", rep: 81, coach: "Kevin Keen" },
          { id: "ENG_SOU", name: "Southampton U18", academyName: "Staplewood Campus", rep: 81, coach: "Calum McFarlane" }
        ]
      },
      {
        id: "ESP_JUV",
        countryId: "ESP",
        countryName: "Spain",
        name: "División de Honor Juvenil",
        shortName: "ESP Juvenil A",
        clubs: [
          { id: "ESP_BAR", name: "Barcelona Juvenil A", academyName: "La Masia", rep: 88, coach: "Juliano Belletti" },
          { id: "ESP_RMA", name: "Real Madrid Juvenil A", academyName: "La Fábrica", rep: 87, coach: "Álvaro Arbeloa" },
          { id: "ESP_ATH", name: "Athletic Club Juvenil A", academyName: "Lezama", rep: 84, coach: "Bittor Llopis" },
          { id: "ESP_RSO", name: "Real Sociedad Juvenil A", academyName: "Zubieta", rep: 83, coach: "Lander Iparragirre" },
          { id: "ESP_ATM", name: "Atlético Madrid Juvenil A", academyName: "Alcalá de Henares", rep: 84, coach: "Luis Bueno" },
          { id: "ESP_VIL", name: "Villarreal Juvenil A", academyName: "Ciudad Deportiva Miralcamp", rep: 82, coach: "Carlos Mulet" },
          { id: "ESP_VAL", name: "Valencia Juvenil A", academyName: "Ciudad Deportiva de Paterna", rep: 82, coach: "Óscar Sánchez" },
          { id: "ESP_SEV", name: "Sevilla Juvenil A", academyName: "Ciudad Deportiva José Ramón Cisneros", rep: 81, coach: "Lolo Rosano" },
          { id: "ESP_BET", name: "Real Betis Juvenil A", academyName: "Ciudad Deportiva Luis del Sol", rep: 80, coach: "Dani Fragoso" },
          { id: "ESP_CEL", name: "Celta Vigo Juvenil A", academyName: "A Madroa", rep: 79, coach: "Alberto Suárez" },
          { id: "ESP_ESP", name: "Espanyol Juvenil A", academyName: "Ciutat Esportiva Dani Jarque", rep: 79, coach: "Javi Chica" },
          { id: "ESP_OSA", name: "Osasuna Juvenil A", academyName: "Instalaciones de Tajonar", rep: 78, coach: "Unai Alba" }
        ]
      },
      {
        id: "GER_U19",
        countryId: "GER",
        countryName: "Germany",
        name: "U19 DFB-Nachwuchsliga",
        shortName: "GER U19 League",
        clubs: [
          { id: "GER_BAY", name: "Bayern Munich U19", academyName: "FC Bayern Campus", rep: 86, coach: "Peter Gaydarov" },
          { id: "GER_BVB", name: "Borussia Dortmund U19", academyName: "Hohenbuschei", rep: 86, coach: "Mike Tullberg" },
          { id: "GER_B04", name: "Bayer Leverkusen U19", academyName: "Kurtekotten", rep: 83, coach: "Sergi Runge" },
          { id: "GER_RBL", name: "RB Leipzig U19", academyName: "Cottaweg Academy", rep: 84, coach: "Sebastian Heidinger" },
          { id: "GER_VFB", name: "VfB Stuttgart U19", academyName: "Robert-Schlienz-Stadion", rep: 82, coach: "Nico Willig" },
          { id: "GER_S04", name: "Schalke 04 U19", academyName: "Knappenschmiede", rep: 83, coach: "Norbert Elgert" },
          { id: "GER_BMG", name: "Borussia Mönchengladbach U19", academyName: "Fohlenstall", rep: 80, coach: "Oliver Kirch" },
          { id: "GER_SGE", name: "Eintracht Frankfurt U19", academyName: "Riederwald", rep: 80, coach: "Helge Rasche" },
          { id: "GER_SCF", name: "SC Freiburg U19", academyName: "Dreisamstadion Academy", rep: 81, coach: "Julian Schuster" },
          { id: "GER_BSC", name: "Hertha BSC U19", academyName: "Schenckendorffplatz", rep: 80, coach: "Oliver Reiß" },
          { id: "GER_KOE", name: "1. FC Köln U19", academyName: "Geißbockheim", rep: 79, coach: "Stefan Ruthenbeck" },
          { id: "GER_HSV", name: "Hamburger SV U19", academyName: "Alexander-Otto-Akademie", rep: 79, coach: "Oliver Hein" }
        ]
      },
      {
        id: "ITA_PRI",
        countryId: "ITA",
        countryName: "Italy",
        name: "Campionato Primavera 1",
        shortName: "ITA Primavera 1",
        clubs: [
          { id: "ITA_INT", name: "Inter Milan Primavera", academyName: "Konami Youth Development Centre", rep: 86, coach: "Andrea Zanchetta" },
          { id: "ITA_MIL", name: "AC Milan Primavera", academyName: "Centro Sportivo Vismara", rep: 85, coach: "Federico Guidi" },
          { id: "ITA_JUV", name: "Juventus Primavera", academyName: "Juventus Training Center Vinovo", rep: 84, coach: "Francesco Magnanelli" },
          { id: "ITA_ROM", name: "AS Roma Primavera", academyName: "Centro Sportivo Fulvio Bernardini (Trigoria)", rep: 85, coach: "Gianluca Falsini" },
          { id: "ITA_ATA", name: "Atalanta Primavera", academyName: "Centro Sportivo Bortolotti (Zingonia)", rep: 85, coach: "Giovanni Bosi" },
          { id: "ITA_FIO", name: "Fiorentina Primavera", academyName: "Rocco B. Commisso Viola Park", rep: 83, coach: "Daniele Galloppa" },
          { id: "ITA_LAZ", name: "Lazio Primavera", academyName: "Centro Sportivo di Formello", rep: 80, coach: "Stefano Sanderra" },
          { id: "ITA_TOR", name: "Torino Primavera", academyName: "Centro Sportivo Robaldo", rep: 80, coach: "Felice Tufano" },
          { id: "ITA_BOL", name: "Bologna Primavera", academyName: "Centro Tecnico Niccolò Galli", rep: 79, coach: "Claudio Rivalta" },
          { id: "ITA_SAS", name: "Sassuolo Primavera", academyName: "Mapei Football Center", rep: 81, coach: "Emiliano Bigica" },
          { id: "ITA_EMP", name: "Empoli Primavera", academyName: "Centro Sportivo Monteboro", rep: 80, coach: "Alessandro Birindelli" },
          { id: "ITA_SAM", name: "Sampdoria Primavera", academyName: "Centro Sportivo Gloriano Mugnaini", rep: 78, coach: "Alessandro Lupi" }
        ]
      },
      {
        id: "FRA_U19",
        countryId: "FRA",
        countryName: "France",
        name: "Championnat National U19",
        shortName: "FRA National U19",
        clubs: [
          { id: "FRA_PSG", name: "Paris Saint-Germain U19", academyName: "Campus PSG Poissy", rep: 86, coach: "David Suarez" },
          { id: "FRA_OL", name: "Olympique Lyonnais U19", academyName: "OL Academy Meyzieu", rep: 86, coach: "Jordan Gonzalez" },
          { id: "FRA_ASM", name: "AS Monaco U19", academyName: "La Diagonale Academy", rep: 85, coach: "Frédéric Barilaro" },
          { id: "FRA_REN", name: "Stade Rennais U19", academyName: "Académie Rouge et Noir (La Piverdière)", rep: 84, coach: "William Stanger" },
          { id: "FRA_OM", name: "Olympique de Marseille U19", academyName: "Centre Robert Louis-Dreyfus", rep: 81, coach: "Christian Bracconi" },
          { id: "FRA_LIL", name: "LOSC Lille U19", academyName: "Domaine de Luchin", rep: 81, coach: "Sébastien Pennacchio" },
          { id: "FRA_LEN", name: "RC Lens U19", academyName: "La Gaillette", rep: 81, coach: "Yohan Demont" },
          { id: "FRA_NAN", name: "FC Nantes U19", academyName: "Centre Sportif José Arribas (La Jonelière)", rep: 80, coach: "Stéphane Moreau" },
          { id: "FRA_NIC", name: "OGC Nice U19", academyName: "Centre d'Entraînement OGC Nice", rep: 79, coach: "Julien Sablé" },
          { id: "FRA_TOU", name: "Toulouse FC U19", academyName: "Centre de Formation du TFC", rep: 79, coach: "Mickael Delestrez" },
          { id: "FRA_MON", name: "Montpellier HSC U19", academyName: "Centre Bernard Gasset (Grammont)", rep: 78, coach: "Michel Rodriguez" },
          { id: "FRA_AUX", name: "AJ Auxerre U19", academyName: "Centre de Formation AJA", rep: 79, coach: "Jérémy Spender" }
        ]
      },
      {
        id: "BRA_U20",
        countryId: "BRA",
        countryName: "Brazil",
        name: "Campeonato Brasileiro Sub-20",
        shortName: "BRA Sub-20",
        clubs: [
          { id: "BRA_SAN", name: "Santos FC Sub-20", academyName: "Meninos da Vila (CT Rei Pelé)", rep: 86, coach: "Orlando Ribeiro" },
          { id: "BRA_FLA", name: "CR Flamengo Sub-20", academyName: "Ninho do Urubu", rep: 86, coach: "Filipe Luís" },
          { id: "BRA_PAL", name: "SE Palmeiras Sub-20", academyName: "Academia de Futebol 2 (Guarulhos)", rep: 87, coach: "Lucas Andrade" },
          { id: "BRA_SAO", name: "São Paulo FC Sub-20", academyName: "CFA Laudo Natel (Cotia)", rep: 86, coach: "Allan Barcellos" },
          { id: "BRA_FLU", name: "Fluminense FC Sub-20", academyName: "CT Vale das Laranjeiras (Xerém)", rep: 85, coach: "Rômulo Rodriguez" },
          { id: "BRA_COR", name: "Corinthians Sub-20", academyName: "CT Joaquim Grava (Terrão)", rep: 83, coach: "Raphael Laruccia" },
          { id: "BRA_GRE", name: "Grêmio Sub-20", academyName: "CT Hélio Dourado (Eldorado do Sul)", rep: 82, coach: "Airton Fagundes" },
          { id: "BRA_INT", name: "SC Internacional Sub-20", academyName: "CT Alvorada (Celeiro de Ases)", rep: 81, coach: "Pablo Fernandez" },
          { id: "BRA_CRU", name: "Cruzeiro EC Sub-20", academyName: "Toca da Raposa I", rep: 82, coach: "Fernando Oliveira" },
          { id: "BRA_CAM", name: "Atlético Mineiro Sub-20", academyName: "Cidade do Galo", rep: 81, coach: "Guilherme Dalla Déa" },
          { id: "BRA_VAS", name: "Vasco da Gama Sub-20", academyName: "CT Artsul / Base Forte", rep: 80, coach: "Ramon Lima" },
          { id: "BRA_CAP", name: "Athletico Paranaense Sub-20", academyName: "CAT Alfredo Gottardi (Caju)", rep: 81, coach: "João Correia" }
        ]
      },
      {
        id: "IND_RFDL",
        countryId: "IND",
        countryName: "India",
        name: "AIFF U18 Youth League & RFDL",
        shortName: "IND U18 Youth",
        clubs: [
          { id: "IND_BFC", name: "Bengaluru FC U18", academyName: "BFC Residential Academy (Bellary)", rep: 78, coach: "Kaizad Ambapardiwalla" },
          { id: "IND_TFA", name: "Jamshedpur FC U18", academyName: "Tata Football Academy (Jamshedpur)", rep: 78, coach: "Carlos Santamarina" },
          { id: "IND_MIN", name: "Punjab FC U18", academyName: "Minerva Academy (Mohali)", rep: 77, coach: "Surinder Singh" },
          { id: "IND_RFY", name: "RF Young Champs U18", academyName: "Reliance Foundation Young Champs (Navi Mumbai)", rep: 79, coach: "Arata Izumi" },
          { id: "IND_GOA", name: "FC Goa U18", academyName: "Salvador do Mundo Ground Academy", rep: 76, coach: "Deggie Cardozo" },
          { id: "IND_KBF", name: "Kerala Blasters FC U18", academyName: "KBFC Young Blasters Academy (Kochi)", rep: 76, coach: "Tomasz Tchorz" },
          { id: "IND_MBS", name: "Mohun Bagan SG U18", academyName: "MBSG Youth Academy (Kolkata)", rep: 77, coach: "Bastob Roy" },
          { id: "IND_EBF", name: "East Bengal FC U18", academyName: "East Bengal Youth Development Centre", rep: 75, coach: "Bino George" },
          { id: "IND_MCF", name: "Mumbai City FC U18", academyName: "MCFC Youth Development Centre (Mumbai)", rep: 76, coach: "Mohan Dass" },
          { id: "IND_OFC", name: "Odisha FC U18", academyName: "Kalinga Sports Complex Academy", rep: 74, coach: "Floyd Pinto" },
          { id: "IND_CFC", name: "Chennaiyin FC U18", academyName: "CFC Youth Academy (Chennai)", rep: 74, coach: "Cleofas Alex" },
          { id: "IND_SUD", name: "Sudeva Delhi FC U18", academyName: "Sudeva Residential Academy (Civil Lines)", rep: 74, coach: "Pushpender Kundu" }
        ]
      }
    ];

    /* =========================================================================
       2B. AUTHENTIC MULTI-TIER SENIOR LEAGUE PYRAMIDS (ALL COUNTRIES & TIERS)
       ========================================================================= */
    const SENIOR_PYRAMIDS = {
      ENG: {
        countryId: "ENG",
        countryName: "England",
        tiers: [
          {
            id: "ENG_T1",
            tier: 1,
            name: "Premier League",
            shortName: "ENG PL",
            promoteCount: 0,
            relegateCount: 3,
            clubs: [
              { id: "ENG_MCI_PRO", academyId: "ENG_MCI", name: "Manchester City", rep: 93, coach: "Pep Guardiola" },
              { id: "ENG_ARS_PRO", academyId: "ENG_ARS", name: "Arsenal FC", rep: 90, coach: "Mikel Arteta" },
              { id: "ENG_LIV_PRO", academyId: "ENG_LIV", name: "Liverpool FC", rep: 91, coach: "Arne Slot" },
              { id: "ENG_CHE_PRO", academyId: "ENG_CHE", name: "Chelsea FC", rep: 88, coach: "Enzo Maresca" },
              { id: "ENG_MUN_PRO", academyId: "ENG_MUN", name: "Manchester United", rep: 87, coach: "Ruben Amorim" },
              { id: "ENG_TOT_PRO", academyId: "ENG_TOT", name: "Tottenham Hotspur", rep: 85, coach: "Ange Postecoglou" },
              { id: "ENG_AVL_PRO", academyId: "ENG_AVL", name: "Aston Villa", rep: 85, coach: "Unai Emery" },
              { id: "ENG_NEW_PRO", academyId: "ENG_NEW", name: "Newcastle United", rep: 85, coach: "Eddie Howe" },
              { id: "ENG_BHA_PRO", academyId: "ENG_BHA", name: "Brighton & Hove Albion", rep: 83, coach: "Fabian Hürzeler" },
              { id: "ENG_WHU_PRO", academyId: "ENG_WHU", name: "West Ham United", rep: 82, coach: "Graham Potter" },
              { id: "ENG_EVE_PRO", academyId: "ENG_EVE", name: "Everton FC", rep: 80, coach: "David Moyes" },
              { id: "ENG_SOU_PRO", academyId: "ENG_SOU", name: "Southampton FC", rep: 78, coach: "Ivan Jurić" },
              { id: "ENG_FUL_PRO", name: "Fulham FC", rep: 81, coach: "Marco Silva" },
              { id: "ENG_BRE_PRO", name: "Brentford FC", rep: 81, coach: "Thomas Frank" },
              { id: "ENG_CRY_PRO", name: "Crystal Palace", rep: 81, coach: "Oliver Glasner" },
              { id: "ENG_NFO_PRO", name: "Nottingham Forest", rep: 82, coach: "Nuno Espírito Santo" },
              { id: "ENG_BOU_PRO", name: "AFC Bournemouth", rep: 81, coach: "Andoni Iraola" },
              { id: "ENG_WOL_PRO", name: "Wolverhampton Wanderers", rep: 80, coach: "Vítor Pereira" },
              { id: "ENG_LEI_PRO", name: "Leicester City", rep: 79, coach: "Ruud van Nistelrooy" },
              { id: "ENG_IPS_PRO", name: "Ipswich Town", rep: 77, coach: "Kieran McKenna" }
            ]
          },
          {
            id: "ENG_T2",
            tier: 2,
            name: "EFL Championship",
            shortName: "ENG Champ",
            promoteCount: 3,
            relegateCount: 3,
            clubs: [
              { id: "ENG_LEE_PRO", name: "Leeds United", rep: 78, coach: "Daniel Farke" },
              { id: "ENG_BUR_PRO", name: "Burnley FC", rep: 77, coach: "Scott Parker" },
              { id: "ENG_SHU_PRO", name: "Sheffield United", rep: 77, coach: "Chris Wilder" },
              { id: "ENG_SUN_PRO", name: "Sunderland AFC", rep: 76, coach: "Régis Le Bris" },
              { id: "ENG_MID_PRO", name: "Middlesbrough FC", rep: 75, coach: "Michael Carrick" },
              { id: "ENG_WBA_PRO", name: "West Bromwich Albion", rep: 75, coach: "Tony Mowbray" },
              { id: "ENG_NOR_PRO", name: "Norwich City", rep: 75, coach: "Johannes Hoff Thorup" },
              { id: "ENG_COV_PRO", name: "Coventry City", rep: 74, coach: "Frank Lampard" },
              { id: "ENG_WAT_PRO", name: "Watford FC", rep: 74, coach: "Tom Cleverley" },
              { id: "ENG_BRC_PRO", name: "Bristol City", rep: 73, coach: "Liam Manning" },
              { id: "ENG_BLB_PRO", name: "Blackburn Rovers", rep: 73, coach: "John Eustace" },
              { id: "ENG_MIL_PRO", name: "Millwall FC", rep: 72, coach: "Alex Neil" },
              { id: "ENG_PNE_PRO", name: "Preston North End", rep: 72, coach: "Paul Heckingbottom" },
              { id: "ENG_SWA_PRO", name: "Swansea City", rep: 72, coach: "Luke Williams" },
              { id: "ENG_CAR_PRO", name: "Cardiff City", rep: 71, coach: "Omer Riza" },
              { id: "ENG_STK_PRO", name: "Stoke City", rep: 72, coach: "Mark Robins" },
              { id: "ENG_HUL_PRO", name: "Hull City", rep: 72, coach: "Rubén Sellés" },
              { id: "ENG_QPR_PRO", name: "Queens Park Rangers", rep: 71, coach: "Martí Cifuentes" },
              { id: "ENG_SHW_PRO", name: "Sheffield Wednesday", rep: 72, coach: "Danny Röhl" },
              { id: "ENG_PLY_PRO", name: "Plymouth Argyle", rep: 70, coach: "Miron Muslić" },
              { id: "ENG_DER_PRO", name: "Derby County", rep: 71, coach: "Paul Warne" },
              { id: "ENG_POR_PRO", name: "Portsmouth FC", rep: 70, coach: "John Mousinho" },
              { id: "ENG_OXF_PRO", name: "Oxford United", rep: 70, coach: "Gary Rowett" },
              { id: "ENG_LUT_PRO", name: "Luton Town", rep: 74, coach: "Matt Bloomfield" }
            ]
          },
          {
            id: "ENG_T3",
            tier: 3,
            name: "EFL League One",
            shortName: "ENG L1",
            promoteCount: 3,
            relegateCount: 4,
            clubs: [
              { id: "ENG_BIR_PRO", name: "Birmingham City", rep: 71, coach: "Chris Davies" },
              { id: "ENG_WRE_PRO", name: "Wrexham AFC", rep: 70, coach: "Phil Parkinson" },
              { id: "ENG_WYC_PRO", name: "Wycombe Wanderers", rep: 69, coach: "Mike Dodds" },
              { id: "ENG_HUD_PRO", name: "Huddersfield Town", rep: 70, coach: "Michael Duff" },
              { id: "ENG_BOL_PRO", name: "Bolton Wanderers", rep: 69, coach: "Steven Schumacher" },
              { id: "ENG_BAR_PRO", name: "Barnsley FC", rep: 68, coach: "Darrell Clarke" },
              { id: "ENG_PET_PRO", name: "Peterborough United", rep: 68, coach: "Darren Ferguson" },
              { id: "ENG_CHA_PRO", name: "Charlton Athletic", rep: 68, coach: "Nathan Jones" },
              { id: "ENG_REA_PRO", name: "Reading FC", rep: 67, coach: "Noel Hunt" },
              { id: "ENG_BLA_PRO", name: "Blackpool FC", rep: 68, coach: "Steve Bruce" },
              { id: "ENG_WIG_PRO", name: "Wigan Athletic", rep: 67, coach: "Shaun Maloney" },
              { id: "ENG_ROT_PRO", name: "Rotherham United", rep: 68, coach: "Steve Evans" },
              { id: "ENG_LIN_PRO", name: "Lincoln City", rep: 66, coach: "Michael Skubala" },
              { id: "ENG_LEY_PRO", name: "Leyton Orient", rep: 66, coach: "Richie Wellens" },
              { id: "ENG_STO_PRO", name: "Stockport County", rep: 67, coach: "Dave Challinor" },
              { id: "ENG_MAN_PRO", name: "Mansfield Town", rep: 66, coach: "Nigel Clough" },
              { id: "ENG_EXE_PRO", name: "Exeter City", rep: 65, coach: "Gary Caldwell" },
              { id: "ENG_STV_PRO", name: "Stevenage FC", rep: 65, coach: "Alex Revell" },
              { id: "ENG_NORH_PRO", name: "Northampton Town", rep: 64, coach: "Kevin Nolan" },
              { id: "ENG_BRR_PRO", name: "Bristol Rovers", rep: 65, coach: "Iñigo Calderón" },
              { id: "ENG_CAM_PRO", name: "Cambridge United", rep: 64, coach: "Garry Monk" },
              { id: "ENG_SHR_PRO", name: "Shrewsbury Town", rep: 64, coach: "Gareth Ainsworth" },
              { id: "ENG_BURT_PRO", name: "Burton Albion", rep: 63, coach: "Gary Bowyer" },
              { id: "ENG_CRA_PRO", name: "Crawley Town", rep: 63, coach: "Rob Elliot" }
            ]
          },
          {
            id: "ENG_T4",
            tier: 4,
            name: "EFL League Two",
            shortName: "ENG L2",
            promoteCount: 4,
            relegateCount: 0,
            clubs: [
              { id: "ENG_WAL_PRO", name: "Walsall FC", rep: 63, coach: "Mat Sadler" },
              { id: "ENG_BRA_PRO", name: "Bradford City", rep: 63, coach: "Graham Alexander" },
              { id: "ENG_NOT_PRO", name: "Notts County", rep: 63, coach: "Stuart Maynard" },
              { id: "ENG_DON_PRO", name: "Doncaster Rovers", rep: 63, coach: "Grant McCann" },
              { id: "ENG_PORV_PRO", name: "Port Vale", rep: 62, coach: "Darren Moore" },
              { id: "ENG_AFCW_PRO", name: "AFC Wimbledon", rep: 62, coach: "Johnnie Jackson" },
              { id: "ENG_CRE_PRO", name: "Crewe Alexandra", rep: 62, coach: "Lee Bell" },
              { id: "ENG_SAL_PRO", name: "Salford City", rep: 62, coach: "Karl Robinson" },
              { id: "ENG_MKD_PRO", name: "Milton Keynes Dons", rep: 62, coach: "Scott Lindsey" },
              { id: "ENG_GIL_PRO", name: "Gillingham FC", rep: 61, coach: "John Coleman" },
              { id: "ENG_CHE2_PRO", name: "Chesterfield FC", rep: 62, coach: "Paul Cook" },
              { id: "ENG_BRO_PRO", name: "Bromley FC", rep: 60, coach: "Andy Woodman" },
              { id: "ENG_GRI_PRO", name: "Grimsby Town", rep: 60, coach: "David Artell" },
              { id: "ENG_COL_PRO", name: "Colchester United", rep: 60, coach: "Danny Cowley" },
              { id: "ENG_BARR_PRO", name: "Barrow AFC", rep: 60, coach: "Andy Whing" },
              { id: "ENG_FLE_PRO", name: "Fleetwood Town", rep: 61, coach: "Pete Wild" },
              { id: "ENG_CHEL_PRO", name: "Cheltenham Town", rep: 60, coach: "Michael Flynn" },
              { id: "ENG_NEWP_PRO", name: "Newport County", rep: 59, coach: "Nelson Jardim" },
              { id: "ENG_SWI_PRO", name: "Swindon Town", rep: 60, coach: "Ian Holloway" },
              { id: "ENG_HAR_PRO", name: "Harrogate Town", rep: 59, coach: "Simon Weaver" },
              { id: "ENG_TRA_PRO", name: "Tranmere Rovers", rep: 59, coach: "Nigel Adkins" },
              { id: "ENG_ACC_PRO", name: "Accrington Stanley", rep: 59, coach: "John Doolan" },
              { id: "ENG_MOR_PRO", name: "Morecambe FC", rep: 58, coach: "Derek Adams" },
              { id: "ENG_CARL_PRO", name: "Carlisle United", rep: 59, coach: "Mark Hughes" }
            ]
          }
        ]
      },
      ESP: {
        countryId: "ESP",
        countryName: "Spain",
        tiers: [
          {
            id: "ESP_T1",
            tier: 1,
            name: "LaLiga EA Sports",
            shortName: "ESP LaLiga",
            promoteCount: 0,
            relegateCount: 3,
            clubs: [
              { id: "ESP_RMA_PRO", academyId: "ESP_RMA", name: "Real Madrid CF", rep: 94, coach: "Carlo Ancelotti" },
              { id: "ESP_BAR_PRO", academyId: "ESP_BAR", name: "FC Barcelona", rep: 91, coach: "Hansi Flick" },
              { id: "ESP_ATM_PRO", academyId: "ESP_ATM", name: "Atlético de Madrid", rep: 89, coach: "Diego Simeone" },
              { id: "ESP_ATH_PRO", academyId: "ESP_ATH", name: "Athletic Club", rep: 85, coach: "Ernesto Valverde" },
              { id: "ESP_RSO_PRO", academyId: "ESP_RSO", name: "Real Sociedad", rep: 84, coach: "Imanol Alguacil" },
              { id: "ESP_VIL_PRO", academyId: "ESP_VIL", name: "Villarreal CF", rep: 84, coach: "Marcelino" },
              { id: "ESP_BET_PRO", academyId: "ESP_BET", name: "Real Betis", rep: 83, coach: "Manuel Pellegrini" },
              { id: "ESP_SEV_PRO", academyId: "ESP_SEV", name: "Sevilla FC", rep: 82, coach: "García Pimienta" },
              { id: "ESP_VAL_PRO", academyId: "ESP_VAL", name: "Valencia CF", rep: 81, coach: "Carlos Corberán" },
              { id: "ESP_CEL_PRO", academyId: "ESP_CEL", name: "RC Celta de Vigo", rep: 80, coach: "Claudio Giráldez" },
              { id: "ESP_OSA_PRO", academyId: "ESP_OSA", name: "CA Osasuna", rep: 80, coach: "Vicente Moreno" },
              { id: "ESP_ESP_PRO", academyId: "ESP_ESP", name: "RCD Espanyol", rep: 78, coach: "Manolo González" },
              { id: "ESP_GIR_PRO", name: "Girona FC", rep: 83, coach: "Míchel" },
              { id: "ESP_MLL_PRO", name: "RCD Mallorca", rep: 80, coach: "Jagoba Arrasate" },
              { id: "ESP_RAY_PRO", name: "Rayo Vallecano", rep: 79, coach: "Iñigo Pérez" },
              { id: "ESP_GET_PRO", name: "Getafe CF", rep: 79, coach: "José Bordalás" },
              { id: "ESP_ALA_PRO", name: "Deportivo Alavés", rep: 78, coach: "Eduardo Coudet" },
              { id: "ESP_LPA_PRO", name: "UD Las Palmas", rep: 78, coach: "Diego Martínez" },
              { id: "ESP_LEG_PRO", name: "CD Leganés", rep: 76, coach: "Borja Jiménez" },
              { id: "ESP_VLL_PRO", name: "Real Valladolid CF", rep: 76, coach: "Diego Cocca" }
            ]
          },
          {
            id: "ESP_T2",
            tier: 2,
            name: "LaLiga Hypermotion (Segunda)",
            shortName: "ESP Segunda",
            promoteCount: 3,
            relegateCount: 0,
            clubs: [
              { id: "ESP_ALM_PRO", name: "UD Almería", rep: 76, coach: "Rubi" },
              { id: "ESP_GRA_PRO", name: "Granada CF", rep: 75, coach: "Fran Escribá" },
              { id: "ESP_CAD_PRO", name: "Cádiz CF", rep: 75, coach: "Gaizka Garitano" },
              { id: "ESP_RAC_PRO", name: "Racing de Santander", rep: 74, coach: "José Alberto López" },
              { id: "ESP_OVI_PRO", name: "Real Oviedo", rep: 74, coach: "Javi Calleja" },
              { id: "ESP_SPO_PRO", name: "Sporting de Gijón", rep: 73, coach: "Rubén Albés" },
              { id: "ESP_ELC_PRO", name: "Elche CF", rep: 74, coach: "Eder Sarabia" },
              { id: "ESP_LEV_PRO", name: "Levante UD", rep: 74, coach: "Julián Calero" },
              { id: "ESP_ZAR_PRO", name: "Real Zaragoza", rep: 73, coach: "Miguel Ángel Ramírez" },
              { id: "ESP_EIB_PRO", name: "SD Eibar", rep: 73, coach: "Joseba Etxeberria" },
              { id: "ESP_HUE_PRO", name: "SD Huesca", rep: 72, coach: "Antonio Hidalgo" },
              { id: "ESP_MIR_PRO", name: "CD Mirandés", rep: 71, coach: "Alessio Lisci" },
              { id: "ESP_BUR_PRO", name: "Burgos CF", rep: 71, coach: "Luis Miguel Ramis" },
              { id: "ESP_DEP_PRO", name: "RC Deportivo La Coruña", rep: 72, coach: "Óscar Gilsanz" },
              { id: "ESP_MAL_PRO", name: "Málaga CF", rep: 71, coach: "Sergio Pellicer" },
              { id: "ESP_ALB_PRO", name: "Albacete Balompié", rep: 70, coach: "Alberto González" },
              { id: "ESP_CAS_PRO", name: "CD Castellón", rep: 70, coach: "Johan Plat" },
              { id: "ESP_COR_PRO", name: "Córdoba CF", rep: 70, coach: "Iván Ania" },
              { id: "ESP_TEN_PRO", name: "CD Tenerife", rep: 70, coach: "Álvaro Cervera" },
              { id: "ESP_FER_PRO", name: "Racing de Ferrol", rep: 69, coach: "Alejandro Menéndez" },
              { id: "ESP_ELD_PRO", name: "CD Eldense", rep: 69, coach: "José Luis Oltra" },
              { id: "ESP_CAR_PRO", name: "FC Cartagena", rep: 68, coach: "Guillermo Fernández Romo" }
            ]
          }
        ]
      },
      GER: {
        countryId: "GER",
        countryName: "Germany",
        tiers: [
          {
            id: "GER_T1",
            tier: 1,
            name: "Bundesliga",
            shortName: "GER Bundesliga",
            promoteCount: 0,
            relegateCount: 3,
            clubs: [
              { id: "GER_BAY_PRO", academyId: "GER_BAY", name: "FC Bayern München", rep: 92, coach: "Vincent Kompany" },
              { id: "GER_B04_PRO", academyId: "GER_B04", name: "Bayer 04 Leverkusen", rep: 89, coach: "Xabi Alonso" },
              { id: "GER_BVB_PRO", academyId: "GER_BVB", name: "Borussia Dortmund", rep: 88, coach: "Niko Kovač" },
              { id: "GER_RBL_PRO", academyId: "GER_RBL", name: "RB Leipzig", rep: 86, coach: "Marco Rose" },
              { id: "GER_VFB_PRO", academyId: "GER_VFB", name: "VfB Stuttgart", rep: 84, coach: "Sebastian Hoeneß" },
              { id: "GER_SGE_PRO", academyId: "GER_SGE", name: "Eintracht Frankfurt", rep: 84, coach: "Dino Toppmöller" },
              { id: "GER_SCF_PRO", academyId: "GER_SCF", name: "SC Freiburg", rep: 82, coach: "Julian Schuster" },
              { id: "GER_BMG_PRO", academyId: "GER_BMG", name: "Borussia Mönchengladbach", rep: 81, coach: "Gerardo Seoane" },
              { id: "GER_WOB_PRO", name: "VfL Wolfsburg", rep: 81, coach: "Ralph Hasenhüttl" },
              { id: "GER_M05_PRO", name: "1. FSV Mainz 05", rep: 80, coach: "Bo Henriksen" },
              { id: "GER_SVW_PRO", name: "SV Werder Bremen", rep: 80, coach: "Ole Werner" },
              { id: "GER_TSG_PRO", name: "TSG Hoffenheim", rep: 80, coach: "Christian Ilzer" },
              { id: "GER_FCU_PRO", name: "1. FC Union Berlin", rep: 79, coach: "Steffen Baumgart" },
              { id: "GER_FCA_PRO", name: "FC Augsburg", rep: 79, coach: "Jess Thorup" },
              { id: "GER_FCH_PRO", name: "1. FC Heidenheim", rep: 78, coach: "Frank Schmidt" },
              { id: "GER_STP_PRO", name: "FC St. Pauli", rep: 77, coach: "Alexander Blessin" },
              { id: "GER_KSV_PRO", name: "Holstein Kiel", rep: 76, coach: "Marcel Rapp" },
              { id: "GER_BOC_PRO", name: "VfL Bochum", rep: 76, coach: "Dieter Hecking" }
            ]
          },
          {
            id: "GER_T2",
            tier: 2,
            name: "2. Bundesliga",
            shortName: "GER 2. BL",
            promoteCount: 3,
            relegateCount: 3,
            clubs: [
              { id: "GER_KOE_PRO", academyId: "GER_KOE", name: "1. FC Köln", rep: 79, coach: "Gerhard Struber" },
              { id: "GER_HSV_PRO", academyId: "GER_HSV", name: "Hamburger SV", rep: 79, coach: "Merlin Polzin" },
              { id: "GER_S04_PRO", academyId: "GER_S04", name: "FC Schalke 04", rep: 79, coach: "Kees van Wonderen" },
              { id: "GER_BSC_PRO", academyId: "GER_BSC", name: "Hertha BSC", rep: 78, coach: "Stefan Leitl" },
              { id: "GER_F95_PRO", name: "Fortuna Düsseldorf", rep: 76, coach: "Daniel Thioune" },
              { id: "GER_H96_PRO", name: "Hannover 96", rep: 75, coach: "André Breitenreiter" },
              { id: "GER_KSC_PRO", name: "Karlsruher SC", rep: 75, coach: "Christian Eichner" },
              { id: "GER_SCP_PRO", name: "SC Paderborn 07", rep: 75, coach: "Lukas Kwasniok" },
              { id: "GER_FCN_PRO", name: "1. FC Nürnberg", rep: 74, coach: "Miroslav Klose" },
              { id: "GER_FCK_PRO", name: "1. FC Kaiserslautern", rep: 75, coach: "Markus Anfang" },
              { id: "GER_FCM_PRO", name: "1. FC Magdeburg", rep: 74, coach: "Christian Titz" },
              { id: "GER_SVD_PRO", name: "SV Darmstadt 98", rep: 74, coach: "Florian Kohfeldt" },
              { id: "GER_SGF_PRO", name: "SpVgg Greuther Fürth", rep: 73, coach: "Jan Siewert" },
              { id: "GER_SVE_PRO", name: "SV Elversberg", rep: 73, coach: "Horst Steffen" },
              { id: "GER_EBS_PRO", name: "Eintracht Braunschweig", rep: 71, coach: "Daniel Scherning" },
              { id: "GER_ULM_PRO", name: "SSV Ulm 1846", rep: 71, coach: "Thomas Wörle" },
              { id: "GER_PRM_PRO", name: "Preußen Münster", rep: 71, coach: "Sascha Hildmann" },
              { id: "GER_SSV_PRO", name: "SSV Jahn Regensburg", rep: 70, coach: "Andreas Patz" }
            ]
          },
          {
            id: "GER_T3",
            tier: 3,
            name: "3. Liga",
            shortName: "GER 3. Liga",
            promoteCount: 3,
            relegateCount: 0,
            clubs: [
              { id: "GER_SGD_PRO", name: "Dynamo Dresden", rep: 71, coach: "Thomas Stamm" },
              { id: "GER_DSC_PRO", name: "Arminia Bielefeld", rep: 70, coach: "Mitch Kniat" },
              { id: "GER_TSV_PRO", name: "TSV 1860 München", rep: 69, coach: "Patrick Glöckner" },
              { id: "GER_FCS_PRO", name: "1. FC Saarbrücken", rep: 70, coach: "Rüdiger Ziehl" },
              { id: "GER_FCH3_PRO", name: "Hansa Rostock", rep: 70, coach: "Daniel Brinkmann" },
              { id: "GER_VFL_PRO", name: "VfL Osnabrück", rep: 69, coach: "Marco Antwerpen" },
              { id: "GER_SVW3_PRO", name: "SV Wehen Wiesbaden", rep: 69, coach: "Nils Döring" },
              { id: "GER_RWE_PRO", name: "Rot-Weiss Essen", rep: 68, coach: "Uwe Koschinat" },
              { id: "GER_FCI_PRO", name: "FC Ingolstadt 04", rep: 68, coach: "Sabrina Wittmann" },
              { id: "GER_FCE_PRO", name: "Energie Cottbus", rep: 68, coach: "Claus-Dieter Wollitz" },
              { id: "GER_SVS_PRO", name: "SV Sandhausen", rep: 67, coach: "Kenan Kocak" },
              { id: "GER_WMA_PRO", name: "SV Waldhof Mannheim", rep: 67, coach: "Bernhard Trares" },
              { id: "GER_FCV_PRO", name: "FC Viktoria Köln", rep: 67, coach: "Olaf Janßen" },
              { id: "GER_SCV_PRO", name: "SC Verl", rep: 66, coach: "Alexander Ende" },
              { id: "GER_FCAU_PRO", name: "FC Erzgebirge Aue", rep: 67, coach: "Jens Härtel" },
              { id: "GER_AAC_PRO", name: "Alemannia Aachen", rep: 66, coach: "Heiner Backhaus" },
              { id: "GER_BVB2_PRO", name: "Borussia Dortmund II", rep: 66, coach: "Jan Zimmermann" },
              { id: "GER_VFB2_PRO", name: "VfB Stuttgart II", rep: 65, coach: "Markus Fiedler" },
              { id: "GER_H962_PRO", name: "Hannover 96 II", rep: 64, coach: "Daniel Stendel" },
              { id: "GER_UNT_PRO", name: "SpVgg Unterhaching", rep: 64, coach: "Heiko Herrlich" }
            ]
          }
        ]
      },
      ITA: {
        countryId: "ITA",
        countryName: "Italy",
        tiers: [
          {
            id: "ITA_T1",
            tier: 1,
            name: "Serie A Enilive",
            shortName: "ITA Serie A",
            promoteCount: 0,
            relegateCount: 3,
            clubs: [
              { id: "ITA_INT_PRO", academyId: "ITA_INT", name: "Inter Milan", rep: 91, coach: "Simone Inzaghi" },
              { id: "ITA_MIL_PRO", academyId: "ITA_MIL", name: "AC Milan", rep: 88, coach: "Sérgio Conceição" },
              { id: "ITA_JUV_PRO", academyId: "ITA_JUV", name: "Juventus FC", rep: 88, coach: "Thiago Motta" },
              { id: "ITA_ATA_PRO", academyId: "ITA_ATA", name: "Atalanta BC", rep: 87, coach: "Gian Piero Gasperini" },
              { id: "ITA_NAP_PRO", name: "SSC Napoli", rep: 88, coach: "Antonio Conte" },
              { id: "ITA_ROM_PRO", academyId: "ITA_ROM", name: "AS Roma", rep: 85, coach: "Claudio Ranieri" },
              { id: "ITA_FIO_PRO", academyId: "ITA_FIO", name: "ACF Fiorentina", rep: 84, coach: "Raffaele Palladino" },
              { id: "ITA_LAZ_PRO", academyId: "ITA_LAZ", name: "SS Lazio", rep: 84, coach: "Marco Baroni" },
              { id: "ITA_BOL_PRO", academyId: "ITA_BOL", name: "Bologna FC", rep: 82, coach: "Vincenzo Italiano" },
              { id: "ITA_TOR_PRO", academyId: "ITA_TOR", name: "Torino FC", rep: 80, coach: "Paolo Vanoli" },
              { id: "ITA_UDI_PRO", name: "Udinese Calcio", rep: 79, coach: "Kosta Runjaić" },
              { id: "ITA_GEN_PRO", name: "Genoa CFC", rep: 79, coach: "Patrick Vieira" },
              { id: "ITA_EMP_PRO", academyId: "ITA_EMP", name: "Empoli FC", rep: 78, coach: "Roberto D'Aversa" },
              { id: "ITA_COM_PRO", name: "Como 1907", rep: 78, coach: "Cesc Fàbregas" },
              { id: "ITA_VER_PRO", name: "Hellas Verona", rep: 77, coach: "Paolo Zanetti" },
              { id: "ITA_CAG_PRO", name: "Cagliari Calcio", rep: 77, coach: "Davide Nicola" },
              { id: "ITA_PAR_PRO", name: "Parma Calcio 1913", rep: 77, coach: "Fabio Pecchia" },
              { id: "ITA_LEC_PRO", name: "US Lecce", rep: 76, coach: "Marco Giampaolo" },
              { id: "ITA_MON_PRO", name: "AC Monza", rep: 76, coach: "Salvatore Bocchetti" },
              { id: "ITA_VEN_PRO", name: "Venezia FC", rep: 75, coach: "Eusebio Di Francesco" }
            ]
          },
          {
            id: "ITA_T2",
            tier: 2,
            name: "Serie BKT",
            shortName: "ITA Serie B",
            promoteCount: 3,
            relegateCount: 0,
            clubs: [
              { id: "ITA_SAS_PRO", academyId: "ITA_SAS", name: "US Sassuolo", rep: 79, coach: "Fabio Grosso" },
              { id: "ITA_SAM_PRO", academyId: "ITA_SAM", name: "UC Sampdoria", rep: 77, coach: "Leonardo Semplici" },
              { id: "ITA_PIS_PRO", name: "Pisa SC", rep: 76, coach: "Filippo Inzaghi" },
              { id: "ITA_SPE_PRO", name: "Spezia Calcio", rep: 75, coach: "Luca D'Angelo" },
              { id: "ITA_CRE_PRO", name: "US Cremonese", rep: 75, coach: "Giovanni Stroppa" },
              { id: "ITA_PAL_PRO", name: "Palermo FC", rep: 75, coach: "Alessio Dionisi" },
              { id: "ITA_BAR_PRO", name: "SSC Bari", rep: 74, coach: "Moreno Longo" },
              { id: "ITA_SAL_PRO", name: "US Salernitana", rep: 74, coach: "Roberto Breda" },
              { id: "ITA_FRO_PRO", name: "Frosinone Calcio", rep: 74, coach: "Leandro Greco" },
              { id: "ITA_BRE_PRO", name: "Brescia Calcio", rep: 73, coach: "Rolando Maran" },
              { id: "ITA_CAT_PRO", name: "US Catanzaro", rep: 73, coach: "Fabio Caserta" },
              { id: "ITA_CES_PRO", name: "Cesena FC", rep: 73, coach: "Michele Mignani" },
              { id: "ITA_MOD_PRO", name: "Modena FC", rep: 72, coach: "Paolo Mandelli" },
              { id: "ITA_JST_PRO", name: "SS Juve Stabia", rep: 72, coach: "Guido Pagliuca" },
              { id: "ITA_REG_PRO", name: "AC Reggiana", rep: 71, coach: "William Viali" },
              { id: "ITA_MAN_PRO", name: "Mantova 1911", rep: 71, coach: "Davide Possanzini" },
              { id: "ITA_SUD_PRO", name: "FC Südtirol", rep: 71, coach: "Fabrizio Castori" },
              { id: "ITA_CAR_PRO", name: "Carrarese Calcio", rep: 70, coach: "Antonio Calabro" },
              { id: "ITA_CIT_PRO", name: "AS Cittadella", rep: 70, coach: "Alessandro Dal Canto" },
              { id: "ITA_COS_PRO", name: "Cosenza Calcio", rep: 70, coach: "Massimiliano Alvini" }
            ]
          }
        ]
      },
      FRA: {
        countryId: "FRA",
        countryName: "France",
        tiers: [
          {
            id: "FRA_T1",
            tier: 1,
            name: "Ligue 1 McDonald's",
            shortName: "FRA Ligue 1",
            promoteCount: 0,
            relegateCount: 3,
            clubs: [
              { id: "FRA_PSG_PRO", academyId: "FRA_PSG", name: "Paris Saint-Germain", rep: 91, coach: "Luis Enrique" },
              { id: "FRA_ASM_PRO", academyId: "FRA_ASM", name: "AS Monaco", rep: 85, coach: "Adi Hütter" },
              { id: "FRA_OM_PRO", academyId: "FRA_OM", name: "Olympique de Marseille", rep: 85, coach: "Roberto De Zerbi" },
              { id: "FRA_OL_PRO", academyId: "FRA_OL", name: "Olympique Lyonnais", rep: 84, coach: "Paulo Fonseca" },
              { id: "FRA_LIL_PRO", academyId: "FRA_LIL", name: "LOSC Lille", rep: 84, coach: "Bruno Génésio" },
              { id: "FRA_REN_PRO", academyId: "FRA_REN", name: "Stade Rennais FC", rep: 82, coach: "Habib Beye" },
              { id: "FRA_LEN_PRO", academyId: "FRA_LEN", name: "RC Lens", rep: 82, coach: "Will Still" },
              { id: "FRA_NIC_PRO", academyId: "FRA_NIC", name: "OGC Nice", rep: 82, coach: "Franck Haise" },
              { id: "FRA_BRE_PRO", name: "Stade Brestois 29", rep: 81, coach: "Éric Roy" },
              { id: "FRA_STR_PRO", name: "RC Strasbourg Alsace", rep: 79, coach: "Liam Rosenior" },
              { id: "FRA_REI_PRO", name: "Stade de Reims", rep: 79, coach: "Samba Diawara" },
              { id: "FRA_TOU_PRO", academyId: "FRA_TOU", name: "Toulouse FC", rep: 79, coach: "Carles Martínez" },
              { id: "FRA_NAN_PRO", academyId: "FRA_NAN", name: "FC Nantes", rep: 79, coach: "Antoine Kombouaré" },
              { id: "FRA_AUX_PRO", academyId: "FRA_AUX", name: "AJ Auxerre", rep: 78, coach: "Christophe Pélissier" },
              { id: "FRA_MON_PRO", academyId: "FRA_MON", name: "Montpellier HSC", rep: 78, coach: "Jean-Louis Gasset" },
              { id: "FRA_ANG_PRO", name: "Angers SCO", rep: 76, coach: "Alexandre Dujeux" },
              { id: "FRA_STE_PRO", name: "AS Saint-Étienne", rep: 77, coach: "Eirik Horneland" },
              { id: "FRA_HAC_PRO", name: "Le Havre AC", rep: 76, coach: "Didier Digard" }
            ]
          },
          {
            id: "FRA_T2",
            tier: 2,
            name: "Ligue 2 BKT",
            shortName: "FRA Ligue 2",
            promoteCount: 3,
            relegateCount: 0,
            clubs: [
              { id: "FRA_LOR_PRO", name: "FC Lorient", rep: 76, coach: "Olivier Pantaloni" },
              { id: "FRA_PFC_PRO", name: "Paris FC", rep: 76, coach: "Stéphane Gilli" },
              { id: "FRA_MET_PRO", name: "FC Metz", rep: 76, coach: "Stéphane Le Mignan" },
              { id: "FRA_DUN_PRO", name: "USL Dunkerque", rep: 73, coach: "Luís Castro" },
              { id: "FRA_ANN_PRO", name: "FC Annecy", rep: 73, coach: "Laurent Guyot" },
              { id: "FRA_GUI_PRO", name: "EA Guingamp", rep: 73, coach: "Sylvain Ripoll" },
              { id: "FRA_LAV_PRO", name: "Stade Lavallois", rep: 72, coach: "Olivier Frapolli" },
              { id: "FRA_BAS_PRO", name: "SC Bastia", rep: 72, coach: "Benoît Tavenot" },
              { id: "FRA_PAU_PRO", name: "Pau FC", rep: 72, coach: "Nicolas Usaï" },
              { id: "FRA_GRE_PRO", name: "Grenoble Foot 38", rep: 72, coach: "Franck Rizzetto" },
              { id: "FRA_AMI_PRO", name: "Amiens SC", rep: 72, coach: "Omar Daf" },
              { id: "FRA_CLE_PRO", name: "Clermont Foot 63", rep: 73, coach: "Laurent Batlles" },
              { id: "FRA_EST_PRO", name: "ESTAC Troyes", rep: 72, coach: "Stéphane Dumont" },
              { id: "FRA_ROD_PRO", name: "Rodez AF", rep: 71, coach: "Didier Santini" },
              { id: "FRA_ACA_PRO", name: "AC Ajaccio", rep: 71, coach: "Thierry Debès" },
              { id: "FRA_RED_PRO", name: "Red Star FC", rep: 70, coach: "Grégory Poirier" },
              { id: "FRA_SMC_PRO", name: "SM Caen", rep: 71, coach: "Bruno Baltazar" },
              { id: "FRA_MAR_PRO", name: "FC Martigues", rep: 69, coach: "Hakim Malek" }
            ]
          }
        ]
      },
      BRA: {
        countryId: "BRA",
        countryName: "Brazil",
        tiers: [
          {
            id: "BRA_T1",
            tier: 1,
            name: "Brasileirão Betano Série A",
            shortName: "BRA Série A",
            promoteCount: 0,
            relegateCount: 4,
            clubs: [
              { id: "BRA_FLA_PRO", academyId: "BRA_FLA", name: "CR Flamengo", rep: 87, coach: "Filipe Luís" },
              { id: "BRA_PAL_PRO", academyId: "BRA_PAL", name: "SE Palmeiras", rep: 87, coach: "Abel Ferreira" },
              { id: "BRA_BOT_PRO", name: "Botafogo FR", rep: 86, coach: "Renato Paiva" },
              { id: "BRA_SAO_PRO", academyId: "BRA_SAO", name: "São Paulo FC", rep: 84, coach: "Luis Zubeldía" },
              { id: "BRA_FLU_PRO", academyId: "BRA_FLU", name: "Fluminense FC", rep: 83, coach: "Mano Menezes" },
              { id: "BRA_COR_PRO", academyId: "BRA_COR", name: "SC Corinthians", rep: 83, coach: "Ramón Díaz" },
              { id: "BRA_INT_PRO", academyId: "BRA_INT", name: "SC Internacional", rep: 83, coach: "Roger Machado" },
              { id: "BRA_CAM_PRO", academyId: "BRA_CAM", name: "Atlético Mineiro", rep: 83, coach: "Cuca" },
              { id: "BRA_GRE_PRO", academyId: "BRA_GRE", name: "Grêmio FBPA", rep: 82, coach: "Gustavo Quinteros" },
              { id: "BRA_CRU_PRO", academyId: "BRA_CRU", name: "Cruzeiro EC", rep: 82, coach: "Leonardo Jardim" },
              { id: "BRA_SAN_PRO", academyId: "BRA_SAN", name: "Santos FC", rep: 82, coach: "Pedro Caixinha" },
              { id: "BRA_FOR_PRO", name: "Fortaleza EC", rep: 82, coach: "Juan Pablo Vojvoda" },
              { id: "BRA_BAH_PRO", name: "EC Bahia", rep: 81, coach: "Rogério Ceni" },
              { id: "BRA_VAS_PRO", academyId: "BRA_VAS", name: "CR Vasco da Gama", rep: 80, coach: "Fábio Carille" },
              { id: "BRA_RBB_PRO", name: "Red Bull Bragantino", rep: 80, coach: "Fernando Seabra" },
              { id: "BRA_VIT_PRO", name: "EC Vitória", rep: 78, coach: "Thiago Carpini" },
              { id: "BRA_JUV_PRO", name: "EC Juventude", rep: 77, coach: "Fábio Matias" },
              { id: "BRA_CEA_PRO", name: "Ceará SC", rep: 77, coach: "Léo Condé" },
              { id: "BRA_SPT_PRO", name: "Sport Club do Recife", rep: 77, coach: "Pepa" },
              { id: "BRA_MIR_PRO", name: "Mirassol FC", rep: 76, coach: "Eduardo Barroca" }
            ]
          },
          {
            id: "BRA_T2",
            tier: 2,
            name: "Brasileirão Série B",
            shortName: "BRA Série B",
            promoteCount: 4,
            relegateCount: 0,
            clubs: [
              { id: "BRA_CAP_PRO", academyId: "BRA_CAP", name: "Athletico Paranaense", rep: 81, coach: "Maurício Barbieri" },
              { id: "BRA_GOI_PRO", name: "Goiás EC", rep: 76, coach: "Jair Ventura" },
              { id: "BRA_CFC_PRO", name: "Coritiba FBC", rep: 76, coach: "Mozart" },
              { id: "BRA_AME_PRO", name: "América Mineiro", rep: 76, coach: "William Batista" },
              { id: "BRA_CRI_PRO", name: "Criciúma EC", rep: 76, coach: "Zé Ricardo" },
              { id: "BRA_CUI_PRO", name: "Cuiabá EC", rep: 76, coach: "Bernardo Franco" },
              { id: "BRA_ACG_PRO", name: "Atlético Goianiense", rep: 75, coach: "Rafael Guanaes" },
              { id: "BRA_NOV_PRO", name: "Grêmio Novorizontino", rep: 75, coach: "Eduardo Baptista" },
              { id: "BRA_VIL_PRO", name: "Vila Nova FC", rep: 74, coach: "Rafael Lacerda" },
              { id: "BRA_AVA_PRO", name: "Avaí FC", rep: 74, coach: "Enderson Moreira" },
              { id: "BRA_CHA_PRO", name: "Chapecoense", rep: 73, coach: "Gilmar Dal Pozzo" },
              { id: "BRA_CRB_PRO", name: "CRB", rep: 73, coach: "Umberto Louzer" },
              { id: "BRA_OPE_PRO", name: "Operário Ferroviário", rep: 73, coach: "Bruno Pivetti" },
              { id: "BRA_AMA_PRO", name: "Amazonas FC", rep: 72, coach: "Aderbal Lana" },
              { id: "BRA_PAY_PRO", name: "Paysandu SC", rep: 72, coach: "Márcio Fernandes" },
              { id: "BRA_REM_PRO", name: "Clube do Remo", rep: 72, coach: "Rodrigo Santana" },
              { id: "BRA_BOTSP_PRO", name: "Botafogo-SP", rep: 71, coach: "Márcio Zanardi" },
              { id: "BRA_FER_PRO", name: "Ferroviária", rep: 71, coach: "Júnior Rocha" },
              { id: "BRA_ATHMG_PRO", name: "Athletic Club (MG)", rep: 70, coach: "Roger Silva" },
              { id: "BRA_VOL_PRO", name: "Volta Redonda FC", rep: 70, coach: "Rogério Corrêa" }
            ]
          }
        ]
      },
      IND: {
        countryId: "IND",
        countryName: "India",
        tiers: [
          {
            id: "IND_T1",
            tier: 1,
            name: "Indian Super League (ISL)",
            shortName: "IND ISL",
            promoteCount: 0,
            relegateCount: 1,
            clubs: [
              { id: "IND_MBS_PRO", academyId: "IND_MBS", name: "Mohun Bagan Super Giant", rep: 81, coach: "José Francisco Molina" },
              { id: "IND_MCF_PRO", academyId: "IND_MCF", name: "Mumbai City FC", rep: 80, coach: "Petr Kratky" },
              { id: "IND_GOA_PRO", academyId: "IND_GOA", name: "FC Goa", rep: 79, coach: "Manolo Márquez" },
              { id: "IND_BFC_PRO", academyId: "IND_BFC", name: "Bengaluru FC", rep: 78, coach: "Gerard Zaragoza" },
              { id: "IND_OFC_PRO", academyId: "IND_OFC", name: "Odisha FC", rep: 78, coach: "Sergio Lobera" },
              { id: "IND_KBF_PRO", academyId: "IND_KBF", name: "Kerala Blasters FC", rep: 77, coach: "T. G. Purushothaman" },
              { id: "IND_EBF_PRO", academyId: "IND_EBF", name: "East Bengal FC", rep: 77, coach: "Óscar Bruzón" },
              { id: "IND_NEU_PRO", name: "NorthEast United FC", rep: 77, coach: "Juan Pedro Benali" },
              { id: "IND_TFA_PRO", academyId: "IND_TFA", name: "Jamshedpur FC", rep: 76, coach: "Khalid Jamil" },
              { id: "IND_MIN_PRO", academyId: "IND_MIN", name: "Punjab FC", rep: 76, coach: "Panagiotis Dilmperis" },
              { id: "IND_CFC_PRO", academyId: "IND_CFC", name: "Chennaiyin FC", rep: 76, coach: "Owen Coyle" },
              { id: "IND_MSC_PRO", name: "Mohammedan SC", rep: 75, coach: "Andrey Chernyshov" },
              { id: "IND_HFC_PRO", academyId: "IND_RFY", name: "Hyderabad FC", rep: 74, coach: "Shameel Chembakath" }
            ]
          },
          {
            id: "IND_T2",
            tier: 2,
            name: "I-League",
            shortName: "IND I-League",
            promoteCount: 1,
            relegateCount: 0,
            clubs: [
              { id: "IND_CHU_PRO", name: "Churchill Brothers FC Goa", rep: 74, coach: "Dimitris Dimitriou" },
              { id: "IND_INT_PRO", name: "Inter Kashi FC", rep: 74, coach: "Antonio López Habas" },
              { id: "IND_GOK_PRO", name: "Gokulam Kerala FC", rep: 73, coach: "Antonio Rueda" },
              { id: "IND_RKF_PRO", name: "Real Kashmir FC", rep: 73, coach: "Ishfaq Ahmed" },
              { id: "IND_SRE_PRO", name: "Sreenidi Deccan FC", rep: 73, coach: "Rui Amorim" },
              { id: "IND_NAM_PRO", name: "Namdhari FC", rep: 71, coach: "Fernando Capobianco" },
              { id: "IND_SHL_PRO", name: "Shillong Lajong FC", rep: 71, coach: "José Carlos Hevia" },
              { id: "IND_AIZ_PRO", name: "Aizawl FC", rep: 70, coach: "Victor Lalbiakmawia" },
              { id: "IND_DEM_PRO", name: "Dempo SC", rep: 70, coach: "Samir Naik" },
              { id: "IND_SCB_PRO", name: "SC Bengaluru", rep: 69, coach: "Chinta Chandrashekar Rao" },
              { id: "IND_RAJ_PRO", name: "Rajasthan United FC", rep: 69, coach: "Pushpender Kundu" },
              { id: "IND_SUD_PRO", academyId: "IND_SUD", name: "Sudeva Delhi FC", rep: 69, coach: "Mehrajuddin Wadoo" }
            ]
          }
        ]
      }
    };

    const ACADEMY_TO_COUNTRY = {
      ENG_U18: "ENG",
      ESP_JUV: "ESP",
      GER_U19: "GER",
      ITA_PRI: "ITA",
      FRA_U19: "FRA",
      BRA_U20: "BRA",
      IND_RFDL: "IND"
    };

    const PLAYER_CLASSES = {
      Forward: {
        positions: ["ST", "CF", "LW", "RW"],
        playstyles: ["Poacher", "Target Man", "False Nine", "Speedster", "Complete Forward"]
      },
      Midfielder: {
        positions: ["CAM", "CM", "CDM", "LM", "RM"],
        playstyles: ["Playmaker", "Box-to-Box", "Deep-Lying Playmaker", "Ball Winner", "Mezzala"]
      },
      Defender: {
        positions: ["CB", "LB", "RB", "LWB", "RWB"],
        playstyles: ["Ball-Playing Defender", "Stopper", "Sweeper", "Fullback", "Defensive Fullback"]
      },
      Goalkeeper: {
        positions: ["GK"],
        playstyles: ["Shot Stopper", "Sweeper Keeper", "Ball-Playing Keeper"]
      }
    };

    const ATTRIBUTE_GROUPS = {
      Technical: [
        { key: "finishing", label: "Finishing" },
        { key: "passing", label: "Passing" },
        { key: "dribbling", label: "Dribbling" },
        { key: "firstTouch", label: "First Touch" },
        { key: "tackling", label: "Tackling" }
      ],
      Mental: [
        { key: "vision", label: "Vision" },
        { key: "composure", label: "Composure" },
        { key: "positioning", label: "Positioning" },
        { key: "workRate", label: "Work Rate" }
      ],
      Physical: [
        { key: "pace", label: "Pace" },
        { key: "stamina", label: "Stamina" },
        { key: "strength", label: "Strength" },
        { key: "agility", label: "Agility" }
      ],
      Goalkeeping: [
        { key: "reflexes", label: "Reflexes" },
        { key: "handling", label: "Handling" },
        { key: "kicking", label: "Kicking" },
        { key: "gkPositioning", label: "GK Positioning" }
      ]
    };

    const TRAINING_FOCUSES = [
      { id: "balanced", name: "Balanced", desc: "All-round technical, mental & physical development.", weights: { Technical: 1.0, Mental: 1.0, Physical: 1.0, Goalkeeping: 1.0 } },
      { id: "attacking", name: "Attacking", desc: "Finishing, dribbling, pace & final-third movement.", weights: { Technical: 1.35, Mental: 1.1, Physical: 1.2, Goalkeeping: 0.9 } },
      { id: "control", name: "Control & Passing", desc: "Passing, vision, first touch & composure under pressure.", weights: { Technical: 1.3, Mental: 1.35, Physical: 0.95, Goalkeeping: 1.2 } },
      { id: "physical_def", name: "Physical & Defense", desc: "Tackling, positioning, stamina & physical duels.", weights: { Technical: 1.1, Mental: 1.15, Physical: 1.35, Goalkeeping: 1.25 } }
    ];

    const TRAINING_INTENSITIES = [
      { id: "normal", name: "Normal", mult: 1.0, fatigueCost: 4, injuryRisk: 0.004 },
      { id: "high", name: "High", mult: 1.45, fatigueCost: 9, injuryRisk: 0.014 }
    ];

    /* =========================================================================
       3. STATE & NAVIGATION HELPERS
       ========================================================================= */
    let state = {
      screen: "start", // "start" | "create" | "hub"
      activeTab: "overview", // "overview" | "player" | "calendar" | "table" | "media" | "trophies" | "history"
      mediaFilter: "ALL",
      midSeasonBanner: null,
      career: null,
      lastSavedAt: null
    };

    function getTotalMatchdays(career) {
      if (!career || !career.competition) return 22;
      if (career.competition.totalMatchdays) return career.competition.totalMatchdays;
      const fixtures = career.competition.fixtures || [];
      if (!fixtures.length) return 22;
      return Math.max(...fixtures.map(f => f.matchday));
    }

    function getCompetitionClubCount(career) {
      if (!career || !career.competition) return 12;
      return (career.competition.standings || []).length || 12;
    }

    function renderNavBar() {
      const c = state.career;
      const unreadCount = c && Array.isArray(c.media) ? c.media.filter(m => !m.unread).length : 0;
      const trophies = c && c.player && c.player.trophies ? c.player.trophies : { academy: [], pro: [], club: [] };
      const trophyCount =
        (Array.isArray(trophies.academy) ? trophies.academy.length : 0) +
        (Array.isArray(trophies.pro) ? trophies.pro.length : 0) +
        (Array.isArray(trophies.club) ? trophies.club.length : 0);

      const totalMd = getTotalMatchdays(c);
      const teamCount = getCompetitionClubCount(c);

      const tabs = [
        { id: "overview", label: "Overview" },
        { id: "player", label: "My Player & Training" },
        { id: "calendar", label: `Calendar (${totalMd} MD)` },
        { id: "table", label: `League Table (${teamCount} Teams)` },
        { id: "media", label: `Media Centre${unreadCount > 0 ? ` (${unreadCount})` : ""}` },
        { id: "trophies", label: `Trophy Cabinet${trophyCount > 0 ? ` (${trophyCount})` : ""}` },
        { id: "history", label: "Career History & Saves" }
      ];

      return `
        <nav class="nav-bar">
          <div class="nav-inner">
            ${tabs.map(t => `
              <button
                type="button"
                class="tab-btn ${state.activeTab === t.id ? "active" : ""}"
                onclick="selectTab('${t.id}')"
              >
                ${t.label}
              </button>
            `).join("")}
          </div>
        </nav>
      `;
    }

    function renderActiveTab() {
      switch (state.activeTab) {
        case "player":
          return renderPlayerAndTrainingTab();
        case "calendar":
          return renderCalendarTab();
        case "table":
          return renderTableTab();
        case "media":
          return renderMediaTab();
        case "trophies":
          return renderTrophyCabinetTab();
        case "history":
          return renderHistoryTab();
        case "overview":
        default:
          return renderOverviewTab();
      }
    }

    /* =========================================================================
       4. DATA FACTORIES, PYRAMID ENGINE & SIMULATION HELPERS
       ========================================================================= */
    function esc(str) {
      return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function notify(msg, bg = "#FFD426", color = "#111111") {
      const el = document.getElementById("toast");
      if (!el) return;
      el.textContent = msg;
      el.style.background = bg;
      el.style.color = color;
      el.classList.add("show");
      clearTimeout(notify._timer);
      notify._timer = setTimeout(() => {
        el.classList.remove("show");
      }, 2800);
    }

    function formatSeasonLabel(startYear) {
      return `${startYear}/${String((startYear + 1) % 100).padStart(2, "0")}`;
    }

    function formatDateNice(isoDate) {
      if (!isoDate) return "-";
      const [y, m, d] = String(isoDate).split("-").map(Number);
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      if (!y || !m || !d) return isoDate;
      return `${d} ${months[m - 1] || ""} ${y}`;
    }

    function addDaysISO(isoDate, days) {
      const dt = new Date(`${isoDate}T00:00:00Z`);
      dt.setUTCDate(dt.getUTCDate() + days);
      return dt.toISOString().slice(0, 10);
    }

    function getLeagueById(leagueId) {
      return ACADEMY_LEAGUES.find(l => l.id === leagueId) || ACADEMY_LEAGUES[0];
    }

    function getClubById(leagueId, clubId) {
      const league = getLeagueById(leagueId);
      return league.clubs.find(c => c.id === clubId) || league.clubs[0];
    }

    function getNationalityById(natId) {
      return NATIONALITIES.find(n => n.id === natId) || NATIONALITIES[0];
    }

    function clonePyramidsState() {
      const copy = {};
      Object.entries(SENIOR_PYRAMIDS).forEach(([countryId, countryData]) => {
        copy[countryId] = {
          countryId: countryData.countryId,
          countryName: countryData.countryName,
          tiers: countryData.tiers.map(t => ({
            id: t.id,
            tier: t.tier,
            name: t.name,
            shortName: t.shortName,
            promoteCount: t.promoteCount,
            relegateCount: t.relegateCount,
            clubs: t.clubs.map(c => ({ ...c }))
          }))
        };
      });
      return copy;
    }

    function ensureProPyramids(career) {
      if (!career.proPyramids) {
        career.proPyramids = clonePyramidsState();
      }
      return career.proPyramids;
    }

    function findSeniorClubLocation(career, seniorClubId) {
      const pyramids = ensureProPyramids(career);
      for (const countryId of Object.keys(pyramids)) {
        const country = pyramids[countryId];
        for (const tierObj of country.tiers) {
          const club = tierObj.clubs.find(c => c.id === seniorClubId);
          if (club) {
            return { country, tierObj, club };
          }
        }
      }
      return null;
    }

    function findSeniorClubByAcademyId(career, academyClubId) {
      const pyramids = ensureProPyramids(career);
      for (const countryId of Object.keys(pyramids)) {
        const country = pyramids[countryId];
        for (const tierObj of country.tiers) {
          const club = tierObj.clubs.find(c => c.academyId === academyClubId);
          if (club) {
            return { country, tierObj, club };
          }
        }
      }
      return null;
    }

    function getActiveUserTeamId(career) {
      const p = career.player;
      if (p.careerStage === "PRO" && p.proClub) {
        return p.proClub.clubId;
      }
      return p.academyId;
    }

    function getActiveClubInfo(career) {
      const p = career.player;
      if (p.careerStage === "PRO" && p.proClub) {
        const loc = findSeniorClubLocation(career, p.proClub.clubId);
        if (loc) {
          return {
            id: loc.club.id,
            name: loc.club.name,
            academyName: `${loc.tierObj.name} (Tier ${loc.tierObj.tier})`,
            rep: loc.club.rep || 80,
            coach: loc.club.coach || "First-Team Manager",
            tier: loc.tierObj.tier,
            tierName: loc.tierObj.name,
            countryName: loc.country.countryName
          };
        }
        return {
          id: p.proClub.clubId,
          name: p.proClub.clubName,
          academyName: p.proClub.leagueName,
          rep: p.proClub.rep || 80,
          coach: p.proClub.coach || "First-Team Manager",
          tier: p.proClub.tier || 1,
          tierName: p.proClub.leagueName,
          countryName: p.proClub.countryName || ""
        };
      }
      return getClubById(p.leagueId, p.academyId);
    }

    function getCompClubMeta(career, clubId) {
      if (career.player && career.player.careerStage === "PRO") {
        const loc = findSeniorClubLocation(career, clubId);
        if (loc) {
          return {
            id: loc.club.id,
            name: loc.club.name,
            rep: loc.club.rep || 75,
            coach: loc.club.coach || "Manager"
          };
        }
      }
      return getClubById(career.competition.leagueId, clubId);
    }

    function getClubDisplayNameInComp(career, clubId) {
      return getCompClubMeta(career, clubId).name;
    }

    /* =========================================================================
       4A. AGE 18 SENIOR GRADUATION & PRO CONTRACT OFFERS
       ========================================================================= */
    function buildProGraduationOffers(career) {
      const p = career.player;
      const currentAcademy = getClubById(p.leagueId, p.academyId);
      const ownSeniorLoc = findSeniorClubByAcademyId(career, p.academyId);
      const baseWage = Math.max(1200, Math.round((p.ovr - 45) * 450 + (p.seasonStats.apps || 0) * 120));
      const offers = [];

      // 1. Current club's first-team promotion offer (at its current tier in the pyramid)
      if (ownSeniorLoc) {
        const { country, tierObj, club } = ownSeniorLoc;
        offers.push({
          offerId: `offer_${club.id}`,
          isCurrentClub: true,
          countryId: country.countryId,
          countryName: country.countryName,
          tier: tierObj.tier,
          tierId: tierObj.id,
          clubId: club.id,
          clubName: club.name,
          leagueId: tierObj.id,
          leagueName: tierObj.name,
          shortName: tierObj.shortName,
          rep: club.rep,
          coach: club.coach,
          role: p.ovr >= 66 ? "Rotation" : "Squad Prospect",
          years: 3,
          weeklyWage: baseWage,
          signingBonus: Math.round(baseWage * 4)
        });
      }

      // 2. Interested outside clubs across realistic tiers and countries
      const pyramids = ensureProPyramids(career);
      const candidates = [];
      Object.values(pyramids).forEach(country => {
        country.tiers.forEach(tierObj => {
          tierObj.clubs.forEach(club => {
            if (ownSeniorLoc && club.id === ownSeniorLoc.club.id) return;
            const targetOvrForClub = club.rep - 18;
            const diff = Math.abs(targetOvrForClub - p.ovr);
            const sameCountryBonus = country.countryId === (ACADEMY_TO_COUNTRY[p.leagueId] || "ENG") ? -4 : 0;
            candidates.push({
              country,
              tierObj,
              club,
              score: diff + sameCountryBonus + Math.random() * 9
            });
          });
        });
      });

      candidates.sort((a, b) => a.score - b.score);
      const picked = candidates.slice(0, 5);

      picked.forEach((item, idx) => {
        const tierMult = item.tierObj.tier === 1 ? 1.05 : item.tierObj.tier === 2 ? 0.78 : item.tierObj.tier === 3 ? 0.58 : 0.45;
        const wage = Math.max(750, Math.round(baseWage * tierMult * (0.94 + idx * 0.04)));
        offers.push({
          offerId: `offer_${item.club.id}`,
          isCurrentClub: false,
          countryId: item.country.countryId,
          countryName: item.country.countryName,
          tier: item.tierObj.tier,
          tierId: item.tierObj.id,
          clubId: item.club.id,
          clubName: item.club.name,
          leagueId: item.tierObj.id,
          leagueName: item.tierObj.name,
          shortName: item.tierObj.shortName,
          rep: item.club.rep,
          coach: item.club.coach,
          role: item.club.rep <= p.ovr + 18 ? "Important First-Team" : "Rotation",
          years: idx % 2 === 0 ? 3 : 4,
          weeklyWage: wage,
          signingBonus: Math.round(wage * (3 + (idx % 3)))
        });
      });

      return offers;
    }

    function openGraduationDecisionModal(career) {
      const p = career.player;
      p.graduationDecision = {
        step: "choose", // "choose" | "offers" | "negotiate"
        offers: buildProGraduationOffers(career),
        selectedOfferIds: [],
        negotiationTerms: {}
      };
    }

    function chooseStayInAcademy() {
      const c = state.career;
      if (!c) return;
      const p = c.player;
      const club = getClubById(p.leagueId, p.academyId);
      p.graduationDecision = null;
      p.careerStage = "ACADEMY";

      c.feed.unshift({
        date: c.world.date,
        text: `Opted to stay one more season in the ${club.name} academy setup at age ${p.age}.`
      });
      addMediaStory(c, {
        category: "Player News",
        headline: `${p.name} commits to another academy season with ${club.name}`,
        summary: `Despite turning ${p.age}, ${p.name} has decided to continue developing in youth football before making the senior jump.`,
        source: `${club.academyName} Press`,
        credibility: "Confirmed",
        date: c.world.date
      });

      saveCareer(true);
      notify(`Continuing in ${club.name} Academy for Season ${c.world.season}!`, "#2563EB", "#FFFFFF");
      render();
    }

    function chooseTurnProStep() {
      const c = state.career;
      if (!c || !c.player.graduationDecision) return;
      c.player.graduationDecision.step = "offers";
      saveCareer(true);
      render();
    }

    function toggleProOfferSelection(offerId) {
      const c = state.career;
      if (!c || !c.player.graduationDecision) return;
      const gd = c.player.graduationDecision;
      const idx = gd.selectedOfferIds.indexOf(offerId);
      if (idx !== -1) {
        gd.selectedOfferIds.splice(idx, 1);
      } else {
        if (gd.selectedOfferIds.length >= 3) {
          notify("You can select up to 3 clubs maximum to negotiate.", "#FF5A36", "#FFFFFF");
          return;
        }
        gd.selectedOfferIds.push(offerId);
      }
      saveCareer(true);
      render();
    }

    function proceedToContractNegotiations() {
      const c = state.career;
      if (!c || !c.player.graduationDecision) return;
      const gd = c.player.graduationDecision;
      if (gd.selectedOfferIds.length === 0) {
        notify("Select at least 1 club (up to 3) to enter negotiations.", "#FF5A36", "#FFFFFF");
        return;
      }

      gd.selectedOfferIds.forEach(id => {
        const off = gd.offers.find(o => o.offerId === id);
        if (off && !gd.negotiationTerms[id]) {
          gd.negotiationTerms[id] = {
            desiredWage: Math.round(off.weeklyWage * 1.15),
            desiredYears: off.years,
            desiredRole: off.role === "Squad Prospect" ? "Rotation" : "Important First-Team",
            status: "OPEN",
            agreedWage: off.weeklyWage,
            agreedYears: off.years,
            agreedRole: off.role,
            agreedBonus: off.signingBonus,
            clubNote: "Club board is ready to hear your contract demands."
          };
        }
      });

      gd.step = "negotiate";
      saveCareer(true);
      render();
    }

    function submitClubNegotiation(offerId) {
      const c = state.career;
      if (!c || !c.player.graduationDecision) return;
      const gd = c.player.graduationDecision;
      const off = gd.offers.find(o => o.offerId === offerId);
      const term = gd.negotiationTerms[offerId];
      if (!off || !term) return;

      const maxAffordableWage = Math.round(off.weeklyWage * 1.32);
      const requestedWage = Math.max(600, Number(term.desiredWage) || off.weeklyWage);
      const requestedYears = Math.max(1, Math.min(5, Number(term.desiredYears) || off.years));
      const requestedRole = term.desiredRole || off.role;

      if (requestedWage <= maxAffordableWage) {
        term.status = "ACCEPTED";
        term.agreedWage = requestedWage;
        term.agreedYears = requestedYears;
        term.agreedRole =
          requestedRole === "Key Star" && c.player.ovr < 70
            ? "Rotation"
            : requestedRole;
        term.agreedBonus = Math.round(requestedWage * 4);
        term.clubNote = `${off.clubName} accepted your terms: $${term.agreedWage.toLocaleString()}/wk for ${term.agreedYears} yrs (${term.agreedRole}).`;
        notify(`${off.clubName} accepted your contract proposal!`, "#10B981", "#FFFFFF");
      } else {
        term.status = "COUNTERED";
        term.agreedWage = maxAffordableWage;
        term.agreedYears = requestedYears;
        term.agreedRole = off.role;
        term.agreedBonus = Math.round(maxAffordableWage * 4.5);
        term.clubNote = `${off.clubName} countered with their maximum offer: $${maxAffordableWage.toLocaleString()}/wk for ${requestedYears} yrs (${off.role}).`;
        notify(`${off.clubName} sent a final counter-offer.`, "#FFD426", "#111111");
      }

      saveCareer(true);
      render();
    }

    function signProContractOffer(offerId) {
      const c = state.career;
      if (!c || !c.player.graduationDecision) return;
      const gd = c.player.graduationDecision;
      const off = gd.offers.find(o => o.offerId === offerId);
      const term = gd.negotiationTerms[offerId];
      if (!off || !term) return;

      const p = c.player;
      p.careerStage = "PRO";
      p.proClub = {
        countryId: off.countryId,
        countryName: off.countryName,
        tier: off.tier,
        tierId: off.tierId,
        clubId: off.clubId,
        clubName: off.clubName,
        leagueName: off.leagueName,
        shortName: off.shortName,
        rep: off.rep,
        coach: off.coach,
        weeklyWage: term.agreedWage,
        years: term.agreedYears,
        role: term.agreedRole,
        signingBonus: term.agreedBonus,
        promotedFromOwnAcademy: off.isCurrentClub
      };
      p.graduationDecision = null;

      setupSeniorTierCompetition(c, off.countryId, off.tierId, c.world.startYear);

      const moveType = off.isCurrentClub
        ? `promoted from the youth ranks to ${off.clubName}'s senior first team`
        : `signed a professional contract with ${off.clubName} (${off.leagueName} • Tier ${off.tier})`;

      c.feed.unshift({
        date: c.world.date,
        text: `TURNED PRO: ${p.name} ${moveType} ($${term.agreedWage.toLocaleString()}/wk, ${term.agreedYears} yrs, ${term.agreedRole}).`
      });

      addMediaStory(c, {
        category: "Transfer Rumours",
        headline: `OFFICIAL: ${p.name} signs senior pro contract with ${off.clubName}`,
        summary: `${p.name} (Age ${p.age}, ${p.ovr} OVR) has ${moveType} in a ${c.competition.standings.length}-club, ${c.competition.totalMatchdays}-matchday campaign.`,
        source: `${off.shortName} Transfer Desk`,
        credibility: "Official",
        date: c.world.date
      });

      saveCareer(true);
      notify(`Signed Pro Contract with ${off.clubName}!`, "#10B981", "#FFFFFF");
      render();
    }

    function gdStepBackToChoose() {
      if (!state.career || !state.career.player.graduationDecision) return;
      state.career.player.graduationDecision.step = "choose";
      render();
    }

    function renderGraduationModalOverlay() {
      const c = state.career;
      if (!c || !c.player || !c.player.graduationDecision) return "";
      const p = c.player;
      const gd = p.graduationDecision;
      const currentAcademy = getClubById(p.leagueId, p.academyId);

      if (gd.step === "choose") {
        return `
          <div style="position: fixed; inset: 0; z-index: 90; background: rgba(17, 17, 17, 0.72); display: flex; align-items: center; justify-content: center; padding: 16px; overflow-y: auto;">
            <div class="box" style="max-width: 680px; width: 100%; background: #FFFDF7;">
              <div class="section-title">
                <h3>Age ${p.age} Milestone — Academy Graduation Decision</h3>
                <span class="badge badge-yellow mono">${p.ovr} OVR</span>
              </div>
              <p style="margin: 0 0 14px 0; font-size: 14px;">
                <strong>${esc(p.name)}</strong> has turned <strong>${p.age}</strong> at <strong>${esc(currentAcademy.name)}</strong> (${esc(currentAcademy.academyName)}). Decide your next career step for the ${esc(c.world.season)} season:
              </p>

              <div class="grid-2" style="margin-bottom: 14px;">
                <div class="box-alt" style="display: flex; flex-direction: column; justify-content: space-between; gap: 10px;">
                  <div>
                    <span class="badge badge-blue" style="margin-bottom: 6px;">Option 1 • Youth Development</span>
                    <h4 style="font-size: 15px; margin-bottom: 6px;">Continue Another Year in the Academy</h4>
                    <p style="margin: 0; font-size: 13px; color: #333333;">
                      Remain with ${esc(currentAcademy.name)} for one more youth season to build OVR, match sharpness, and academy silverware before stepping up.
                    </p>
                  </div>
                  <button type="button" class="btn btn-blue" onclick="chooseStayInAcademy()">Stay in Academy (1 Year)</button>
                </div>

                <div class="box-alt" style="display: flex; flex-direction: column; justify-content: space-between; gap: 10px; background: #FFF6CC;">
                  <div>
                    <span class="badge badge-red" style="margin-bottom: 6px;">Option 2 • Senior Football</span>
                    <h4 style="font-size: 15px; margin-bottom: 6px;">Turn Pro &amp; Review Club Offers</h4>
                    <p style="margin: 0; font-size: 13px; color: #333333;">
                      Step into senior first-team football across full multi-tier leagues with promotion &amp; relegation. Review your current club's offer plus outside clubs.
                    </p>
                  </div>
                  <button type="button" class="btn btn-red" onclick="chooseTurnProStep()">Turn Pro &amp; View Offers</button>
                </div>
              </div>
            </div>
          </div>
        `;
      }

      if (gd.step === "offers") {
        const selectedCount = gd.selectedOfferIds.length;
        return `
          <div style="position: fixed; inset: 0; z-index: 90; background: rgba(17, 17, 17, 0.72); display: flex; align-items: center; justify-content: center; padding: 16px; overflow-y: auto;">
            <div class="box" style="max-width: 960px; width: 100%; background: #FFFDF7; max-height: 90vh; overflow-y: auto;">
              <div class="section-title">
                <div>
                  <h3>Senior Pro Contract Offers</h3>
                  <div class="mono" style="font-size: 11px; color: #444444; margin-top: 2px;">
                    Select up to 3 clubs maximum to negotiate contract terms (${selectedCount}/3 Selected)
                  </div>
                </div>
                <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                  <button type="button" class="btn btn-sm" onclick="gdStepBackToChoose()">Back</button>
                  <button type="button" class="btn btn-green btn-sm" ${selectedCount === 0 ? "disabled" : ""} onclick="proceedToContractNegotiations()">
                    Negotiate Selected (${selectedCount}/3)
                  </button>
                </div>
              </div>

              <div class="grid-2">
                ${gd.offers.map(off => {
                  const isSelected = gd.selectedOfferIds.includes(off.offerId);
                  return `
                    <div class="box-alt" style="${isSelected ? "background: #FFF6CC; border-width: 2.5px;" : ""}">
                      <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-bottom: 6px;">
                        <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
                          ${off.isCurrentClub
                            ? `<span class="badge badge-green">Current Club Promotion</span>`
                            : `<span class="badge badge-blue">Interested Club</span>`}
                          <span class="badge mono">${esc(off.countryName)} • Tier ${off.tier}</span>
                        </div>
                        <span class="mono" style="font-size: 11px; font-weight: 800;">Rep ${off.rep}</span>
                      </div>

                      <div style="font-weight: 900; font-size: 15px; margin-bottom: 3px;">${esc(off.clubName)}</div>
                      <div style="font-size: 12px; color: #333333; margin-bottom: 8px;">
                        League: <strong>${esc(off.leagueName)}</strong> • Manager: <strong>${esc(off.coach)}</strong>
                      </div>

                      <div class="mono" style="font-size: 12px; margin-bottom: 10px;">
                        Initial Terms: <strong>$${off.weeklyWage.toLocaleString()}/wk</strong> • <strong>${off.years} yrs</strong> • Role: <strong>${esc(off.role)}</strong>
                      </div>

                      <button
                        type="button"
                        class="btn btn-sm ${isSelected ? "btn-dark" : "btn-yellow"}"
                        onclick="toggleProOfferSelection('${off.offerId}')"
                      >
                        ${isSelected ? "Selected for Negotiation ✓" : "Select Club (Max 3)"}
                      </button>
                    </div>
                  `;
                }).join("")}
              </div>
            </div>
          </div>
        `;
      }

      const selectedOffers = gd.offers.filter(o => gd.selectedOfferIds.includes(o.offerId));
      return `
        <div style="position: fixed; inset: 0; z-index: 90; background: rgba(17, 17, 17, 0.72); display: flex; align-items: center; justify-content: center; padding: 16px; overflow-y: auto;">
          <div class="box" style="max-width: 1020px; width: 100%; background: #FFFDF7; max-height: 90vh; overflow-y: auto;">
            <div class="section-title">
              <div>
                <h3>Contract Negotiations (${selectedOffers.length} Shortlisted Club${selectedOffers.length > 1 ? "s" : ""})</h3>
                <div class="mono" style="font-size: 11px; color: #444444; margin-top: 2px;">
                  Adjust wage, contract length, and squad role demands, then submit or sign your final pro deal
                </div>
              </div>
              <button type="button" class="btn btn-sm" onclick="state.career.player.graduationDecision.step = 'offers'; render();">Change Clubs</button>
            </div>

            <div class="grid-3">
              ${selectedOffers.map(off => {
                const term = gd.negotiationTerms[off.offerId];
                return `
                  <div class="box-alt" style="display: flex; flex-direction: column; justify-content: space-between; gap: 10px;">
                    <div>
                      <div style="display: flex; align-items: center; justify-content: space-between; gap: 6px; flex-wrap: wrap; margin-bottom: 6px;">
                        <span class="badge ${off.isCurrentClub ? "badge-green" : "badge-blue"}">${off.isCurrentClub ? "Current Club" : "Outside Offer"}</span>
                        <span class="badge mono">Tier ${off.tier} • ${esc(off.shortName)}</span>
                      </div>
                      <h4 style="font-size: 15px; margin-bottom: 2px;">${esc(off.clubName)}</h4>
                      <div style="font-size: 12px; color: #444444; margin-bottom: 10px;">Manager: ${esc(off.coach)}</div>

                      <div style="margin-bottom: 8px;">
                        <label class="field-label">Weekly Wage Demand ($/wk)</label>
                        <input
                          type="number"
                          class="input"
                          min="600"
                          step="100"
                          value="${term.desiredWage}"
                          oninput="state.career.player.graduationDecision.negotiationTerms['${off.offerId}'].desiredWage = Number(this.value) || ${off.weeklyWage}"
                        />
                      </div>

                      <div style="margin-bottom: 8px;">
                        <label class="field-label">Contract Length (Years)</label>
                        <select
                          class="select"
                          onchange="state.career.player.graduationDecision.negotiationTerms['${off.offerId}'].desiredYears = Number(this.value)"
                        >
                          ${[2, 3, 4, 5].map(yr => `<option value="${yr}" ${term.desiredYears === yr ? "selected" : ""}>${yr} Years</option>`).join("")}
                        </select>
                      </div>

                      <div style="margin-bottom: 10px;">
                        <label class="field-label">Squad Role</label>
                        <select
                          class="select"
                          onchange="state.career.player.graduationDecision.negotiationTerms['${off.offerId}'].desiredRole = this.value"
                        >
                          ${["Squad Prospect", "Rotation", "Important First-Team", "Key Star"].map(r => `<option value="${r}" ${term.desiredRole === r ? "selected" : ""}>${r}</option>`).join("")}
                        </select>
                      </div>

                      <div class="box-sm" style="font-size: 12px; background: ${term.status === "ACCEPTED" ? "#ECFDF5" : term.status === "COUNTERED" ? "#FFF6CC" : "#FFFFFF"};">
                        <strong>Club Response:</strong> ${esc(term.clubNote)}
                      </div>
                    </div>

                    <div style="display: flex; flex-direction: column; gap: 6px;">
                      <button type="button" class="btn btn-blue btn-sm" onclick="submitClubNegotiation('${off.offerId}')">Negotiate Terms</button>
                      <button type="button" class="btn btn-green btn-sm" onclick="signProContractOffer('${off.offerId}')">
                        Sign Deal ($${term.agreedWage.toLocaleString()}/wk • ${term.agreedYears}y)
                      </button>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        </div>
      `;
    }

    /* =========================================================================
       4B. STATS, STANDINGS, MULTI-TIER SCHEDULE & PROMOTION/RELEGATION ENGINE
       ========================================================================= */
    function createBlankStats() {
      return {
        apps: 0,
        goals: 0,
        assists: 0,
        cleanSheets: 0,
        keyPasses: 0,
        tacklesWon: 0,
        saves: 0,
        ratingSum: 0,
        ratedApps: 0,
        motm: 0
      };
    }

    function getAvgRating(stats) {
      if (!stats || !stats.ratedApps) return 6.5;
      return Number((stats.ratingSum / stats.ratedApps).toFixed(2));
    }

    function getPositionStatList(playerClass, stats) {
      const s = stats || createBlankStats();
      const avg = getAvgRating(s).toFixed(2);
      if (playerClass === "Forward") {
        return [
          { label: "Appearances", value: s.apps || 0 },
          { label: "Goals", value: s.goals || 0 },
          { label: "Assists", value: s.assists || 0 },
          { label: "Key Passes", value: s.keyPasses || 0 },
          { label: "Avg Rating", value: avg }
        ];
      }
      if (playerClass === "Midfielder") {
        return [
          { label: "Appearances", value: s.apps || 0 },
          { label: "Assists", value: s.assists || 0 },
          { label: "Goals", value: s.goals || 0 },
          { label: "Key Passes", value: s.keyPasses || 0 },
          { label: "Avg Rating", value: avg }
        ];
      }
      if (playerClass === "Defender") {
        return [
          { label: "Appearances", value: s.apps || 0 },
          { label: "Tackles Won", value: s.tacklesWon || 0 },
          { label: "Goals", value: s.goals || 0 },
          { label: "Assists", value: s.assists || 0 },
          { label: "Avg Rating", value: avg }
        ];
      }
      return [
        { label: "Appearances", value: s.apps || 0 },
        { label: "Clean Sheets", value: s.cleanSheets || 0 },
        { label: "Saves", value: s.saves || 0 },
        { label: "Assists", value: s.assists || 0 },
        { label: "Avg Rating", value: avg }
      ];
    }

    function computeOVR(playerClass, attrs) {
      const vals = Object.values(attrs || {});
      if (!vals.length) return 50;
      const tech = (attrs.finishing + attrs.passing + attrs.dribbling + attrs.firstTouch + attrs.tackling) / 5;
      const ment = (attrs.vision + attrs.composure + attrs.positioning + attrs.workRate) / 4;
      const phys = (attrs.pace + attrs.stamina + attrs.strength + attrs.agility) / 4;
      const gk = (attrs.reflexes + attrs.handling + attrs.kicking + attrs.gkPositioning) / 4;

      let raw = 50;
      if (playerClass === "Forward") {
        raw = attrs.finishing * 0.24 + attrs.dribbling * 0.16 + attrs.pace * 0.16 + attrs.positioning * 0.14 + attrs.composure * 0.12 + phys * 0.08 + tech * 0.1;
      } else if (playerClass === "Midfielder") {
        raw = attrs.passing * 0.24 + attrs.vision * 0.18 + attrs.firstTouch * 0.14 + attrs.stamina * 0.12 + attrs.workRate * 0.12 + ment * 0.1 + phys * 0.08;
      } else if (playerClass === "Defender") {
        raw = attrs.tackling * 0.24 + attrs.positioning * 0.18 + attrs.strength * 0.16 + attrs.workRate * 0.12 + attrs.composure * 0.1 + phys * 0.1 + tech * 0.1;
      } else {
        raw = gk * 0.72 + ment * 0.14 + phys * 0.14;
      }
      return Math.max(45, Math.min(99, Math.round(raw)));
    }

    function buildStarterAttributes(playerClass) {
      const base = {
        finishing: 48, passing: 49, dribbling: 49, firstTouch: 50, tackling: 47,
        vision: 49, composure: 48, positioning: 49, workRate: 50,
        pace: 50, stamina: 50, strength: 48, agility: 50,
        reflexes: 45, handling: 45, kicking: 46, gkPositioning: 45
      };

      if (playerClass === "Forward") {
        base.finishing = 52; base.dribbling = 51; base.pace = 52; base.positioning = 51; base.composure = 50;
      } else if (playerClass === "Midfielder") {
        base.passing = 52; base.vision = 52; base.firstTouch = 51; base.stamina = 51; base.workRate = 51;
      } else if (playerClass === "Defender") {
        base.tackling = 52; base.positioning = 51; base.strength = 51; base.workRate = 51; base.composure = 50;
      } else if (playerClass === "Goalkeeper") {
        base.reflexes = 53; base.handling = 51; base.kicking = 49; base.gkPositioning = 52; base.composure = 50;
      }
      return base;
    }

    const AI_FIRST_NAMES = [
      "Mateo", "Lucas", "Liam", "Noah", "Lukas", "Hugo", "Enzo", "Thiago",
      "Rohan", "Arjun", "Kaito", "Jaden", "Dylan", "Owen", "Samir", "Toby",
      "Rafael", "Gabriel", "Leon", "Nico", "Julian", "Marco", "Daniel", "Aarav",
      "Matteo", "Lorenzo", "Federico", "Davide", "Tommaso", "Filippo", "Riccardo", "Simone",
      "Alejandro", "Diego", "Carlos", "Javier", "Pablo", "Adrian", "Iker", "Unai",
      "Jonas", "Felix", "Moritz", "Tim", "Finn", "Maximilian", "Jan", "Niklas",
      "Arthur", "Louis", "Jules", "Theo", "Raphael", " Clement", "Mathis", "Maxime",
      "Henrique", "Pedro", "Gustavo", "Caio", "Vitor", "Bruno", "Andre", "Bernardo",
      "Vikram", "Kabir", "Dev", "Ishaan", "Nikhil", "Siddharth", "Pranav", "Raghav",
      "Haruto", "Ren", "Sota", "Yuto", "Min-jun", "Ji-hoon", "Seo-jun", "Jae-hyun",
      "Callum", "Declan", "Connor", "Kieran", "Callum", "Alfie", "Harvey", "Charlie",
      "Youssef", "Tariq", "Bilal", "Chidi", "Kwame", "Moussa", "Amadou", "Kofi"
    ].map(n => n.trim());

    const AI_LAST_NAMES = [
      "Silva", "Rossi", "Müller", "Dubois", "Bennett", "Patel", "Tanaka", "Hayes",
      "Alvarez", "Costa", "Schmidt", "Mercer", "Kulkarni", "Sato", "Clarke", "Moreau",
      "Bianchi", "Conti", "Esposito", "Ferrari", "Romano", "Greco", "Rinaldi", "Marchetti",
      "Garcia", "Lopez", "Martinez", "Sanchez", "Perez", "Gomez", "Navarro", "Torres",
      "Weber", "Wagner", "Becker", "Hoffmann", "Koch", "Richter", "Klein", "Wolf",
      "Laurent", "Simon", "Michel", "Lefebvre", "Roux", "Fournier", "Girard", "Bonnet",
      "Oliveira", "Souza", "Pereira", "Carvalho", "Ribeiro", "Almeida", "Nascimento", "Lima",
      "Sharma", "Verma", "Nair", "Reddy", "Iyer", "Menon", "Gupta", "Joshi",
      "Watanabe", "Takahashi", "Kobayashi", "Yamamoto", "Park", "Kim", "Choi", "Jung",
      "Walker", "Wright", "Thompson", "White", "Harris", "Martin", "Jackson", "Moore",
      "Diallo", "Traore", "Mensah", "Boateng", "Okafor", "Ndiaye", "El-Sayed", "Mansour"
    ];

    const MEDIA_OUTLETS_BY_CATEGORY = {
      "Match Reports": [
        "The Athletic", "Sky Sports", "Marca", "Kicker", "La Gazzetta dello Sport",
        "L'Équipe", "Globo Esporte", "Sportstar", "BBC Sport", "ESPN FC"
      ],
      "Player News": [
        "The Guardian", "AS", "Bild", "Corriere dello Sera", "RMC Sport",
        "UOL Esporte", "The Hindu Sport", "Telegraph Sport", "FourFourTwo", "Goal"
      ],
      "Transfer Rumours": [
        "Fabrizio Transfer Wire", "Sky Sport Italia", "Mundo Deportivo", "Sport Bild",
        "Foot Mercato", "Lance!", "RevSportz", "Daily Mail Sport", "CaughtOffside", "Relevo"
      ],
      "Club & League News": [
        "The Times Sport", "El País Deportes", "Frankfurter Allgemeine", "Tuttosport",
        "France Football", "Ge.globo", "Times of India Sport", "Reuters Sport", "AP Sports", "The Independent"
      ]
    };

    function pickMediaOutlet(category, fallback = "Football Chronicle") {
      const pool = MEDIA_OUTLETS_BY_CATEGORY[category];
      if (!pool || !pool.length) return fallback;
      return pool[Math.floor(Math.random() * pool.length)];
    }

    function buildStandingsFromClubs(clubs) {
      return clubs.map(c => ({
        clubId: c.id,
        clubName: c.name,
        p: 0,
        w: 0,
        d: 0,
        l: 0,
        gf: 0,
        ga: 0,
        gd: 0,
        pts: 0
      }));
    }

    function buildLeagueLeadersFromClubs(clubs) {
      const roster = [];
      let idx = 0;

      clubs.forEach(club => {
        const archetypes = [
          { playerClass: "Forward", position: "ST" },
          { playerClass: "Forward", position: "LW" },
          { playerClass: "Midfielder", position: "CAM" },
          { playerClass: "Midfielder", position: "CM" },
          { playerClass: "Defender", position: "CB" },
          { playerClass: "Goalkeeper", position: "GK" }
        ];

        archetypes.forEach(arch => {
          const fn = AI_FIRST_NAMES[idx % AI_FIRST_NAMES.length];
          const ln = AI_LAST_NAMES[(idx * 3 + club.name.length) % AI_LAST_NAMES.length];
          idx += 1;
          roster.push({
            id: `ai_${club.id}_${arch.position}_${idx}`,
            name: `${fn} ${ln}`,
            clubId: club.id,
            clubName: club.name,
            playerClass: arch.playerClass,
            position: arch.position,
            isUser: false,
            goals: 0,
            assists: 0,
            cleanSheets: 0
          });
        });
      });

      return roster;
    }

    function generateDoubleRoundRobinFixtures(teamIds, startYear) {
      const teams = [...teamIds];
      if (teams.length % 2 === 1) {
        teams.push("__BYE__");
      }
      const n = teams.length;
      const roundsPerHalf = n - 1;
      const totalMatchdays = roundsPerHalf * 2;
      const fixtures = [];

      // Spread matchdays cleanly from August of startYear to May of startYear+1
      const totalDaysSpan = 275;
      const stepDays = Math.max(3, Math.floor(totalDaysSpan / Math.max(1, totalMatchdays - 1)));

      let rotation = [...teams];
      for (let r = 0; r < roundsPerHalf; r++) {
        const md1 = r + 1;
        const md2 = r + 1 + roundsPerHalf;
        const date1 = addDaysISO(`${startYear}-08-15`, (md1 - 1) * stepDays);
        const date2 = addDaysISO(`${startYear}-08-15`, (md2 - 1) * stepDays);

        for (let i = 0; i < n / 2; i++) {
          const tA = rotation[i];
          const tB = rotation[n - 1 - i];
          if (tA === "__BYE__" || tB === "__BYE__") continue;

          const swap = (r + i) % 2 === 1;
          const h1 = swap ? tB : tA;
          const a1 = swap ? tA : tB;

          fixtures.push({
            id: `fix_${md1}_${i}`,
            matchday: md1,
            date: date1,
            homeId: h1,
            awayId: a1,
            homeGoals: null,
            awayGoals: null,
            played: false,
            userRating: null
          });

          fixtures.push({
            id: `fix_${md2}_${i}`,
            matchday: md2,
            date: date2,
            homeId: a1,
            awayId: h1,
            homeGoals: null,
            awayGoals: null,
            played: false,
            userRating: null
          });
        }

        const fixed = rotation[0];
        const rest = rotation.slice(1);
        rest.unshift(rest.pop());
        rotation = [fixed, ...rest];
      }

      return {
        fixtures: fixtures.sort((a, b) => a.matchday - b.matchday),
        totalMatchdays
      };
    }

    function createInitialStandings(leagueId) {
      const league = getLeagueById(leagueId);
      return buildStandingsFromClubs(league.clubs);
    }

    function createInitialLeagueLeaders(leagueId) {
      const league = getLeagueById(leagueId);
      return buildLeagueLeadersFromClubs(league.clubs);
    }

    function generate22MatchdayFixtures(leagueId, startYear) {
      const league = getLeagueById(leagueId);
      return generateDoubleRoundRobinFixtures(league.clubs.map(c => c.id), startYear).fixtures;
    }

    function setupSeniorTierCompetition(career, countryId, tierId, startYear) {
      const pyramids = ensureProPyramids(career);
      const country = pyramids[countryId] || pyramids.ENG;
      const tierObj = country.tiers.find(t => t.id === tierId) || country.tiers[0];
      const { fixtures, totalMatchdays } = generateDoubleRoundRobinFixtures(
        tierObj.clubs.map(c => c.id),
        startYear
      );

      career.competition = {
        isPro: true,
        countryId: country.countryId,
        countryName: country.countryName,
        tier: tierObj.tier,
        tierId: tierObj.id,
        promoteCount: tierObj.promoteCount,
        relegateCount: tierObj.relegateCount,
        leagueId: tierObj.id,
        leagueName: tierObj.name,
        shortName: tierObj.shortName,
        totalMatchdays,
        standings: buildStandingsFromClubs(tierObj.clubs),
        leagueLeaders: buildLeagueLeadersFromClubs(tierObj.clubs),
        fixtures
      };

      syncUserLeagueLeader(career);
    }

    function getSortedStandings(career) {
      const list = Array.isArray(career.competition.standings) ? [...career.competition.standings] : [];
      return list.sort((a, b) => (b.pts - a.pts) || (b.gd - a.gd) || (b.gf - a.gf) || a.clubName.localeCompare(b.clubName));
    }

    function syncUserLeagueLeader(career) {
      if (!career || !career.player || !career.competition) return;
      const p = career.player;
      const club = getActiveClubInfo(career);
      const userTeamId = getActiveUserTeamId(career);
      const list = Array.isArray(career.competition.leagueLeaders) ? career.competition.leagueLeaders : [];
      let userRow = list.find(r => r.isUser);

      if (!userRow) {
        userRow = {
          id: "user_player",
          name: p.name,
          clubId: userTeamId,
          clubName: club.name,
          playerClass: p.playerClass,
          position: p.position,
          isUser: true,
          goals: 0,
          assists: 0,
          cleanSheets: 0
        };
        list.push(userRow);
      }

      userRow.name = p.name;
      userRow.clubId = userTeamId;
      userRow.clubName = club.name;
      userRow.playerClass = p.playerClass;
      userRow.position = p.position;
      userRow.goals = p.seasonStats.goals || 0;
      userRow.assists = p.seasonStats.assists || 0;
      userRow.cleanSheets = p.playerClass === "Goalkeeper" ? (p.seasonStats.cleanSheets || 0) : 0;
      career.competition.leagueLeaders = list;
    }

    function getThreeLeagueLeaderBoards(career) {
      syncUserLeagueLeader(career);
      const all = Array.isArray(career.competition.leagueLeaders) ? career.competition.leagueLeaders : [];
      const boards = [
        { key: "goals", label: "Goals", title: "League Top Scorers (Goals)", pool: all },
        { key: "assists", label: "Assists", title: "League Top Playmakers (Assists)", pool: all },
        { key: "cleanSheets", label: "Clean Sheets", title: "League Golden Glove (Clean Sheets — GK Only)", pool: all.filter(p => p.playerClass === "Goalkeeper") }
      ];

      return boards.map(b => {
        const sorted = [...b.pool].sort((a, c) => (c[b.key] - a[b.key]) || a.name.localeCompare(c.name));
        const userIdx = sorted.findIndex(r => r.isUser);
        return {
          ...b,
          rows: sorted.slice(0, 10),
          userRank: userIdx !== -1 ? userIdx + 1 : null,
          userValue: userIdx !== -1 ? sorted[userIdx][b.key] : 0
        };
      });
    }

    function getNextUnplayedMatchday(career) {
      const fix = career.competition.fixtures.find(f => !f.played);
      return fix ? fix.matchday : getTotalMatchdays(career) + 1;
    }

    function isSeasonComplete(career) {
      return career.competition.fixtures.length > 0 && career.competition.fixtures.every(f => f.played);
    }

    function addMediaStory(career, story) {
      if (!Array.isArray(career.media)) career.media = [];
      const category = story.category || "Club & League News";
      const resolvedSource = story.source || pickMediaOutlet(category);
      career.media.unshift({
        id: `m_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        category,
        headline: story.headline,
        summary: story.summary,
        source: resolvedSource,
        credibility: story.credibility || "Report",
        date: story.date || career.world.date,
        unread: false
      });
      if (career.media.length > 40) career.media.length = 40;
    }

    function markAllMediaRead(career) {
      if (!Array.isArray(career.media)) return;
      career.media.forEach(m => { m.unread = true; });
    }

    function growAttributes(career, factor = 0.25) {
      const p = career.player;
      const focus = TRAINING_FOCUSES.find(f => f.id === p.training.focus) || TRAINING_FOCUSES[0];
      const intensity = TRAINING_INTENSITIES.find(i => i.id === p.training.intensity) || TRAINING_INTENSITIES[0];

      Object.keys(ATTRIBUTE_GROUPS).forEach(groupName => {
        const w = (focus.weights[groupName] || 1) * intensity.mult * factor * 0.35;
        ATTRIBUTE_GROUPS[groupName].forEach(attr => {
          const cur = p.attributes[attr.key] || 50;
          if (cur < 96 && Math.random() < Math.min(0.65, w)) {
            p.attributes[attr.key] = Math.min(96, Number((cur + 0.5).toFixed(1)));
          }
        });
      });

      const rounded = {};
      Object.keys(p.attributes).forEach(k => {
        rounded[k] = Math.round(p.attributes[k]);
      });
      p.attributes = rounded;
      p.ovr = computeOVR(p.playerClass, p.attributes);
    }

    function simulateFixture(career, fix) {
      const homeClub = getCompClubMeta(career, fix.homeId);
      const awayClub = getCompClubMeta(career, fix.awayId);
      const p = career.player;
      const userTeamId = getActiveUserTeamId(career);
      const userInvolved = fix.homeId === userTeamId || fix.awayId === userTeamId;

      const homeStrength = homeClub.rep + 2.5 + (userInvolved && fix.homeId === userTeamId ? (p.ovr - 75) * 0.35 : 0);
      const awayStrength = awayClub.rep + (userInvolved && fix.awayId === userTeamId ? (p.ovr - 75) * 0.35 : 0);
      const diff = (homeStrength - awayStrength) * 0.04;

      const sampleGoals = lambda => {
        const L = Math.exp(-Math.max(0.25, lambda));
        let k = 0;
        let prod = 1;
        do {
          k += 1;
          prod *= Math.random();
        } while (prod > L && k < 7);
        return Math.max(0, k - 1);
      };

      const hg = sampleGoals(1.45 + diff);
      const ag = sampleGoals(1.25 - diff);

      fix.homeGoals = hg;
      fix.awayGoals = ag;
      fix.played = true;

      const hRow = career.competition.standings.find(r => r.clubId === fix.homeId);
      const aRow = career.competition.standings.find(r => r.clubId === fix.awayId);
      if (hRow && aRow) {
        hRow.p += 1; aRow.p += 1;
        hRow.gf += hg; hRow.ga += ag; hRow.gd = hRow.gf - hRow.ga;
        aRow.gf += ag; aRow.ga += hg; aRow.gd = aRow.gf - aRow.ga;
        if (hg > ag) {
          hRow.w += 1; hRow.pts += 3;
          aRow.l += 1;
        } else if (ag > hg) {
          aRow.w += 1; aRow.pts += 3;
          hRow.l += 1;
        } else {
          hRow.d += 1; hRow.pts += 1;
          aRow.d += 1; aRow.pts += 1;
        }
      }

      const leaders = career.competition.leagueLeaders || [];
      const awardTeamStats = (clubId, goalsScored, goalsConceded, skipUser) => {
        const clubSquad = leaders.filter(m => m.clubId === clubId && !(skipUser && m.isUser));
        const attackers = clubSquad.filter(m => m.playerClass === "Forward" || m.playerClass === "Midfielder");
        const creators = clubSquad.filter(m => m.playerClass === "Midfielder" || m.playerClass === "Forward" || m.playerClass === "Defender");
        const keepers = clubSquad.filter(m => m.playerClass === "Goalkeeper");

        for (let g = 0; g < goalsScored; g++) {
          const pool = attackers.length ? attackers : clubSquad;
          if (pool.length) {
            const scorer = pool[Math.floor(Math.random() * pool.length)];
            scorer.goals = (scorer.goals || 0) + 1;
          }
          if (Math.random() < 0.72 && creators.length) {
            const assister = creators[Math.floor(Math.random() * creators.length)];
            assister.assists = (assister.assists || 0) + 1;
          }
        }

        if (goalsConceded === 0 && keepers.length) {
          const gk = keepers[Math.floor(Math.random() * keepers.length)];
          gk.cleanSheets = (gk.cleanSheets || 0) + 1;
        }
      };

      const userIsHome = fix.homeId === userTeamId;
      const teamGoals = userIsHome ? hg : ag;
      const oppGoals = userIsHome ? ag : hg;

      if (userInvolved) {
        if (p.injury) {
          fix.userRating = null;
          awardTeamStats(fix.homeId, hg, ag, false);
          awardTeamStats(fix.awayId, ag, hg, false);
        } else {
          const isStarter = p.ovr >= 64 || p.seasonStats.apps < 3;
          if (isStarter || Math.random() < 0.75) {
            p.seasonStats.apps += 1;
            p.fitness = Math.max(52, p.fitness - (p.playerClass === "Goalkeeper" ? 6 : 11));

            let rating = 6.5 + (p.ovr - 65) * 0.03 + (teamGoals - oppGoals) * 0.18 + (Math.random() * 0.8 - 0.35);
            let pGoals = 0;
            let pAssists = 0;
            let pCleanSheet = 0;
            let pKeyPasses = Math.floor(Math.random() * 3);
            let pTackles = Math.floor(Math.random() * 3);
            let pSaves = 0;

            if (p.playerClass === "Forward") {
              const goalChance = Math.min(0.68, 0.22 + teamGoals * 0.14 + Math.max(0, p.ovr - 65) * 0.01);
              for (let g = 0; g < teamGoals; g++) {
                if (Math.random() < goalChance && pGoals < 3) {
                  pGoals += 1;
                  rating += 0.65;
                } else if (Math.random() < 0.22 && pAssists < 2) {
                  pAssists += 1;
                  rating += 0.35;
                }
              }
              pKeyPasses += 1;
            } else if (p.playerClass === "Midfielder") {
              pKeyPasses += 2;
              for (let g = 0; g < teamGoals; g++) {
                if (Math.random() < 0.32 && pAssists < 3) {
                  pAssists += 1;
                  rating += 0.45;
                } else if (Math.random() < 0.18 && pGoals < 2) {
                  pGoals += 1;
                  rating += 0.55;
                }
              }
            } else if (p.playerClass === "Defender") {
              pTackles += 2 + Math.floor(Math.random() * 3);
              if (oppGoals === 0) rating += 0.5;
              if (teamGoals > 0 && Math.random() < 0.14) {
                pGoals += 1;
                rating += 0.55;
              }
            } else if (p.playerClass === "Goalkeeper") {
              pSaves = Math.max(1, oppGoals + Math.floor(Math.random() * 4));
              if (oppGoals === 0) {
                pCleanSheet = 1;
                rating += 0.7;
              }
            }

            rating = Math.max(5.0, Math.min(9.8, Number(rating.toFixed(1))));
            fix.userRating = rating;

            p.seasonStats.goals += pGoals;
            p.seasonStats.assists += pAssists;
            p.seasonStats.cleanSheets += pCleanSheet;
            p.seasonStats.keyPasses += pKeyPasses;
            p.seasonStats.tacklesWon += pTackles;
            p.seasonStats.saves += pSaves;
            p.seasonStats.ratingSum += rating;
            p.seasonStats.ratedApps += 1;
            if (rating >= 8.2) p.seasonStats.motm += 1;

            const remainingGoals = Math.max(0, teamGoals - pGoals);
            const remainingAssists = Math.max(0, teamGoals - pAssists);
            const clubSquad = leaders.filter(m => m.clubId === userTeamId && !m.isUser);
            const attackers = clubSquad.filter(m => m.playerClass === "Forward" || m.playerClass === "Midfielder");
            const creators = clubSquad.filter(m => m.playerClass === "Midfielder" || m.playerClass === "Forward" || m.playerClass === "Defender");

            for (let g = 0; g < remainingGoals; g++) {
              const pool = attackers.length ? attackers : clubSquad;
              if (pool.length) {
                const sc = pool[Math.floor(Math.random() * pool.length)];
                sc.goals = (sc.goals || 0) + 1;
              }
            }
            for (let a = 0; a < remainingAssists; a++) {
              if (Math.random() < 0.7 && creators.length) {
                const as = creators[Math.floor(Math.random() * creators.length)];
                as.assists = (as.assists || 0) + 1;
              }
            }
            if (oppGoals === 0 && p.playerClass === "Goalkeeper") {
              const userRow = leaders.find(m => m.isUser);
              if (userRow) userRow.cleanSheets = (userRow.cleanSheets || 0) + 1;
            } else if (oppGoals === 0) {
              const gk = clubSquad.find(m => m.playerClass === "Goalkeeper");
              if (gk) gk.cleanSheets = (gk.cleanSheets || 0) + 1;
            }

            const oppId = userIsHome ? fix.awayId : fix.homeId;
            awardTeamStats(oppId, oppGoals, teamGoals, false);

            const outcomeText = teamGoals > oppGoals ? "won" : teamGoals < oppGoals ? "lost" : "drew";
            career.feed.unshift({
              date: fix.date,
              text: `MD ${fix.matchday}: ${userIsHome ? homeClub.name : awayClub.name} ${outcomeText} ${teamGoals}–${oppGoals} vs ${userIsHome ? awayClub.name : homeClub.name} (Rating ${rating.toFixed(1)}).`
            });

            if (pGoals > 0 || pAssists > 0 || pCleanSheet > 0 || rating >= 8.0) {
              const bits = [];
              if (pGoals > 0) bits.push(`${pGoals} goal${pGoals > 1 ? "s" : ""}`);
              if (pAssists > 0) bits.push(`${pAssists} assist${pAssists > 1 ? "s" : ""}`);
              if (pCleanSheet > 0) bits.push("clean sheet");
              addMediaStory(career, {
                category: "Match Reports",
                headline: `${p.name} shines (${rating.toFixed(1)}) in MD ${fix.matchday} display`,
                summary: `${p.name} registered ${bits.length ? bits.join(", ") : "a composed outing"} for ${userIsHome ? homeClub.name : awayClub.name} (${hg}–${ag}).`,
                source: pickMediaOutlet("Match Reports"),
                credibility: "Match Report",
                date: fix.date
              });
            }
          } else {
            fix.userRating = null;
            awardTeamStats(fix.homeId, hg, ag, false);
            awardTeamStats(fix.awayId, ag, hg, false);
          }
        }
      } else {
        awardTeamStats(fix.homeId, hg, ag, false);
        awardTeamStats(fix.awayId, ag, hg, false);
      }

      syncUserLeagueLeader(career);
    }

    /* =========================================================================
       4C. PROMOTION & RELEGATION ENGINE FOR ALL SENIOR TIERS
       ========================================================================= */
    function resolveCountryPromotionAndRelegation(career, countryId, userTierId, userSortedStandings) {
      const pyramids = ensureProPyramids(career);
      const country = pyramids[countryId];
      if (!country || country.tiers.length < 2) {
        return { userStatus: "STAYED", summaryLines: [], newUserTierId: userTierId };
      }

      // Compute final table order for every tier in this country
      const tierTables = {};
      country.tiers.forEach(tierObj => {
        if (tierObj.id === userTierId && Array.isArray(userSortedStandings) && userSortedStandings.length) {
          tierTables[tierObj.id] = userSortedStandings.map(r => r.clubId);
        } else {
          // Simulate realistic table order for sibling tiers weighted by club rep
          const ranked = [...tierObj.clubs]
            .map(c => ({ id: c.id, score: c.rep + (Math.random() * 14 - 7) }))
            .sort((a, b) => b.score - a.score);
          tierTables[tierObj.id] = ranked.map(x => x.id);
        }
      });

      const summaryLines = [];
      const userTeamId = getActiveUserTeamId(career);
      let userStatus = "STAYED";
      let newUserTierId = userTierId;

      // Swap adjacent tiers (Tier k relegation <-> Tier k+1 promotion)
      for (let i = 0; i < country.tiers.length - 1; i++) {
        const upperTier = country.tiers[i];
        const lowerTier = country.tiers[i + 1];
        const swapCount = Math.min(upperTier.relegateCount || 0, lowerTier.promoteCount || 0);
        if (swapCount <= 0) continue;

        const upperOrder = tierTables[upperTier.id] || [];
        const lowerOrder = tierTables[lowerTier.id] || [];

        const relegatedIds = upperOrder.slice(-swapCount);
        const promotedIds = lowerOrder.slice(0, swapCount);

        const relegatedClubs = relegatedIds.map(id => upperTier.clubs.find(c => c.id === id)).filter(Boolean);
        const promotedClubs = promotedIds.map(id => lowerTier.clubs.find(c => c.id === id)).filter(Boolean);

        upperTier.clubs = [
          ...upperTier.clubs.filter(c => !relegatedIds.includes(c.id)),
          ...promotedClubs
        ];
        lowerTier.clubs = [
          ...lowerTier.clubs.filter(c => !promotedIds.includes(c.id)),
          ...relegatedClubs
        ];

        if (promotedIds.includes(userTeamId)) {
          userStatus = "PROMOTED";
          newUserTierId = upperTier.id;
        } else if (relegatedIds.includes(userTeamId)) {
          userStatus = "RELEGATED";
          newUserTierId = lowerTier.id;
        }

        summaryLines.push(
          `Promoted to ${upperTier.name}: ${promotedClubs.map(c => c.name).join(", ")} | Relegated to ${lowerTier.name}: ${relegatedClubs.map(c => c.name).join(", ")}`
        );
      }

      return { userStatus, summaryLines, newUserTierId };
    }

    function finalizeSeasonEndReport(career) {
      if (!career || career.player.latestAnnualReport) return;
      syncUserLeagueLeader(career);

      const p = career.player;
      const club = getActiveClubInfo(career);
      const userTeamId = getActiveUserTeamId(career);
      const sorted = getSortedStandings(career);
      const totalTeams = sorted.length;
      const totalMd = getTotalMatchdays(career);
      const rank = sorted.findIndex(r => r.clubId === userTeamId) + 1;
      const champion = sorted[0] ? sorted[0].clubName : club.name;
      const s = p.seasonStats;
      const avgRating = getAvgRating(s);
      const isPro = p.careerStage === "PRO";
      const mainTrophyBucket = isPro ? p.trophies.pro : p.trophies.academy;

      if (!p.trophies || typeof p.trophies !== "object") {
        p.trophies = { academy: [], pro: [], club: [] };
      }
      if (!Array.isArray(p.trophies.academy)) p.trophies.academy = [];
      if (!Array.isArray(p.trophies.pro)) p.trophies.pro = [];
      if (!Array.isArray(p.trophies.club)) p.trophies.club = [];

      const earnedThisSeason = [];
      const pushAward = (bucket, entry) => {
        const exists = bucket.some(
          item => item.season === career.world.season && item.name === entry.name && item.clubName === entry.clubName
        );
        if (!exists) {
          bucket.unshift(entry);
          earnedThisSeason.push(entry);
        }
      };

      // League title
      if (rank === 1) {
        pushAward(mainTrophyBucket, {
          kind: "Trophy",
          name: `${career.competition.leagueName} Champions`,
          clubName: club.name,
          season: career.world.season,
          detail: `Finished #1 of ${totalTeams} (${sorted[0].pts} pts)`
        });
      }

      // League leaderboards (top #1 including ties)
      const allLeaders = career.competition.leagueLeaders || [];
      const topGoalsVal = Math.max(0, ...allLeaders.map(x => x.goals || 0));
      const topAssistsVal = Math.max(0, ...allLeaders.map(x => x.assists || 0));
      const gks = allLeaders.filter(x => x.playerClass === "Goalkeeper");
      const topCSVal = Math.max(0, ...gks.map(x => x.cleanSheets || 0));

      const userTopGoals = topGoalsVal > 0 && (s.goals || 0) >= topGoalsVal;
      const userTopAssists = topAssistsVal > 0 && (s.assists || 0) >= topAssistsVal;
      const userTopCS = p.playerClass === "Goalkeeper" && topCSVal > 0 && (s.cleanSheets || 0) >= topCSVal;

      if (userTopGoals) {
        pushAward(mainTrophyBucket, {
          kind: "Individual Award",
          name: `${career.competition.shortName} Golden Boot (Most Goals)`,
          clubName: club.name,
          season: career.world.season,
          detail: `Topped league with ${s.goals} goals`
        });
      }
      if (userTopAssists) {
        pushAward(mainTrophyBucket, {
          kind: "Individual Award",
          name: `${career.competition.shortName} Top Playmaker (Most Assists)`,
          clubName: club.name,
          season: career.world.season,
          detail: `Topped league with ${s.assists} assists`
        });
      }
      if (userTopCS) {
        pushAward(mainTrophyBucket, {
          kind: "Individual Award",
          name: `${career.competition.shortName} Golden Glove (Most Clean Sheets)`,
          clubName: club.name,
          season: career.world.season,
          detail: `Topped GK leaderboard with ${s.cleanSheets} clean sheets`
        });
      }

      // Club awards
      const clubSquad = allLeaders.filter(m => m.clubId === userTeamId);
      const clubMaxGoals = Math.max(0, ...clubSquad.map(m => m.goals || 0));
      const clubMaxAssists = Math.max(0, ...clubSquad.map(m => m.assists || 0));
      const clubGKs = clubSquad.filter(m => m.playerClass === "Goalkeeper");
      const clubMaxCS = Math.max(0, ...clubGKs.map(m => m.cleanSheets || 0));

      const teamAvgRating = Number((6.65 + (club.rep - 78) * 0.03).toFixed(2));
      if (s.apps >= 10 && avgRating > teamAvgRating) {
        pushAward(p.trophies.club, {
          kind: "Club Award",
          name: `${club.name} Player of the Year`,
          clubName: club.name,
          season: career.world.season,
          detail: `Avg rating ${avgRating.toFixed(2)} vs club average ${teamAvgRating.toFixed(2)}`
        });
      } else if (s.apps >= 12 && avgRating >= 7.2) {
        pushAward(p.trophies.club, {
          kind: "Club Award",
          name: `${club.name} Player of the Season`,
          clubName: club.name,
          season: career.world.season,
          detail: `${s.apps} apps • ${avgRating.toFixed(2)} avg rating`
        });
      }

      if (s.apps >= 8 && s.goals >= 6 && s.goals >= clubMaxGoals) {
        pushAward(p.trophies.club, {
          kind: "Club Award",
          name: `${club.name} Most Goals of the Season`,
          clubName: club.name,
          season: career.world.season,
          detail: `${s.goals} goals for ${club.name}`
        });
      }

      if (s.apps >= 8 && s.assists >= 5 && s.assists >= clubMaxAssists) {
        pushAward(p.trophies.club, {
          kind: "Club Award",
          name: `${club.name} Most Assists of the Season`,
          clubName: club.name,
          season: career.world.season,
          detail: `${s.assists} assists for ${club.name}`
        });
      }

      if (p.playerClass === "Goalkeeper" && s.apps >= 8 && s.cleanSheets >= 6 && s.cleanSheets >= clubMaxCS) {
        pushAward(p.trophies.club, {
          kind: "Club Award",
          name: `${club.name} Keeper of the Season`,
          clubName: club.name,
          season: career.world.season,
          detail: `${s.cleanSheets} clean sheets for ${club.name}`
        });
      }

      if (p.playerClass === "Forward" && userTopGoals && s.goals >= 8) {
        pushAward(p.trophies.club, {
          kind: "Club Award",
          name: `${club.name} Golden Boot (Category Leader)`,
          clubName: club.name,
          season: career.world.season,
          detail: `Topped league goals (${s.goals}) as a Forward`
        });
      }
      if (p.playerClass === "Midfielder" && userTopAssists && s.assists >= 7) {
        pushAward(p.trophies.club, {
          kind: "Club Award",
          name: `${club.name} Playmaker of the Season (Category Leader)`,
          clubName: club.name,
          season: career.world.season,
          detail: `Topped league assists (${s.assists}) as a Midfielder`
        });
      }
      if (p.playerClass === "Goalkeeper" && userTopCS && s.cleanSheets >= 7) {
        pushAward(p.trophies.club, {
          kind: "Club Award",
          name: `${club.name} Golden Glove (Category Leader)`,
          clubName: club.name,
          season: career.world.season,
          detail: `Topped league clean sheets (${s.cleanSheets}) as a Goalkeeper`
        });
      }

      // Promotion & Relegation check for senior pro leagues
      let promRelOutcome = null;
      if (isPro && career.competition.countryId) {
        promRelOutcome = resolveCountryPromotionAndRelegation(
          career,
          career.competition.countryId,
          career.competition.tierId,
          sorted
        );
        if (promRelOutcome.userStatus === "PROMOTED") {
          const newLoc = findSeniorClubLocation(career, userTeamId);
          pushAward(p.trophies.pro, {
            kind: "Trophy",
            name: `Promoted to ${newLoc ? newLoc.tierObj.name : "Higher Tier"}`,
            clubName: club.name,
            season: career.world.season,
            detail: `Earned promotion finishing #${rank} of ${totalTeams}`
          });
        }
      }

      const promRelNote = promRelOutcome
        ? promRelOutcome.userStatus === "PROMOTED"
          ? ` PROMOTED! ${club.name} won promotion to the next tier!`
          : promRelOutcome.userStatus === "RELEGATED"
            ? ` RELEGATED: ${club.name} dropped down a tier for next season.`
            : ""
        : "";

      const feedback =
        avgRating >= 7.5
          ? `${club.coach}: "Outstanding campaign across all ${totalMd} matchdays. Your consistency and work ethic set the standard at ${club.name}."${promRelNote}`
          : avgRating >= 6.9
            ? `${club.coach}: "A solid season. Keep sharpening your decision-making in training and push for even bigger impact next term."${promRelNote}`
            : `${club.coach}: "A tough learning year at ${club.name}. Stay disciplined in training and use this experience to come back stronger."${promRelNote}`;

      const report = {
        season: career.world.season,
        clubName: club.name,
        academyName: club.academyName,
        leagueName: career.competition.leagueName,
        isChampion: rank === 1,
        finishPos: `#${rank} of ${totalTeams}`,
        champion,
        ovrEnd: p.ovr,
        feedback,
        promRelOutcome,
        earnedAwards: earnedThisSeason,
        stats: { ...s }
      };

      p.latestAnnualReport = report;
      p.seasonHistory.unshift(report);
      p.seasonOutcomeModal = buildSeasonOutcomeModal(career, report);

      career.feed.unshift({
        date: career.world.date,
        text: `Season ${career.world.season} complete: ${club.name} finished #${rank} of ${totalTeams}.${promRelNote} ${earnedThisSeason.length} honour(s) earned.`
      });

      if (promRelOutcome && promRelOutcome.summaryLines.length) {
        addMediaStory(career, {
          category: "Club & League News",
          headline: `${career.competition.countryName} Pyramid Shake-Up: Promotion & Relegation Confirmed`,
          summary: promRelOutcome.summaryLines.join(" • "),
          source: pickMediaOutlet("Club & League News"),
          credibility: "Official",
          date: career.world.date
        });
      }

      addMediaStory(career, {
        category: "Player News",
        headline: `End of Season Review: ${p.name} wraps up ${career.world.season} with ${club.name}`,
        summary: `${club.name} ended #${rank} of ${totalTeams} in ${career.competition.leagueName} while ${p.name} finished at ${p.ovr} OVR (${s.apps} apps, ${avgRating.toFixed(2)} avg rating).`,
        source: pickMediaOutlet("Player News"),
        credibility: "Official Review",
        date: career.world.date
      });
    }

    /* =========================================================================
       4D. END-OF-SEASON CHAMPION / PROMOTION / RELEGATION POP-UP & TRANSFER FLOW
       ========================================================================= */
    function buildRelegationTransferOffers(career) {
      const p = career.player;
      const currentClub = getActiveClubInfo(career);
      const userTeamId = getActiveUserTeamId(career);
      const baseWage = (p.proClub && p.proClub.weeklyWage) || Math.max(1200, (p.ovr - 45) * 480);
      const pyramids = ensureProPyramids(career);
      const candidates = [];

      Object.values(pyramids).forEach(country => {
        country.tiers.forEach(tierObj => {
          tierObj.clubs.forEach(club => {
            if (club.id === userTeamId) return;
            const repFit = Math.abs((club.rep - 18) - p.ovr);
            const tierBias = tierObj.tier <= (currentClub.tier || 2) ? -3 : 2;
            candidates.push({
              country,
              tierObj,
              club,
              score: repFit + tierBias + Math.random() * 8
            });
          });
        });
      });

      candidates.sort((a, b) => a.score - b.score);
      return candidates.slice(0, 5).map((item, idx) => {
        const tierMult = item.tierObj.tier === 1 ? 1.15 : item.tierObj.tier === 2 ? 0.92 : item.tierObj.tier === 3 ? 0.72 : 0.55;
        const wage = Math.max(850, Math.round(baseWage * tierMult * (0.95 + idx * 0.05)));
        return {
          offerId: `rel_offer_${item.club.id}`,
          isCurrentClub: false,
          countryId: item.country.countryId,
          countryName: item.country.countryName,
          tier: item.tierObj.tier,
          tierId: item.tierObj.id,
          clubId: item.club.id,
          clubName: item.club.name,
          leagueId: item.tierObj.id,
          leagueName: item.tierObj.name,
          shortName: item.tierObj.shortName,
          rep: item.club.rep,
          coach: item.club.coach,
          role: item.club.rep <= p.ovr + 18 ? "Important First-Team" : "Rotation",
          years: idx % 2 === 0 ? 3 : 4,
          weeklyWage: wage,
          signingBonus: Math.round(wage * 4)
        };
      });
    }

    function buildSeasonOutcomeModal(career, report) {
      const p = career.player;
      const club = getActiveClubInfo(career);
      const isChamp = Boolean(report.isChampion);
      const status = report.promRelOutcome ? report.promRelOutcome.userStatus : "STAYED";
      const isProm = status === "PROMOTED";
      const isRel = status === "RELEGATED";

      if (!isChamp && !isProm && !isRel) return null;

      let headline = "";
      let badgeText = "";
      let badgeClass = "badge-yellow";
      let description = "";

      if (isChamp && isProm) {
        badgeText = "Champions & Promoted";
        badgeClass = "badge-green";
        headline = `${club.name} Are League Champions & Promoted!`;
        description = `${club.name} finished ${report.finishPos} to claim the ${report.leagueName} title AND earn automatic promotion to the next tier for next season!`;
      } else if (isChamp) {
        badgeText = "League Champions";
        badgeClass = "badge-yellow";
        headline = `${club.name} Are ${report.leagueName} Champions!`;
        description = `Congratulations! ${club.name} finished ${report.finishPos} to lift the ${report.leagueName} trophy in ${report.season}.`;
      } else if (isProm) {
        badgeText = "Promoted";
        badgeClass = "badge-green";
        headline = `${club.name} Earned Promotion!`;
        description = `${club.name} finished ${report.finishPos} in ${report.leagueName} and secured promotion to the higher tier for next season!`;
      } else if (isRel) {
        badgeText = "Relegated";
        badgeClass = "badge-red";
        headline = `${club.name} Have Been Relegated`;
        description = `${club.name} finished ${report.finishPos} in ${report.leagueName} and face relegation next season. Decide whether to stay with ${club.name} or transfer away (select up to 3 clubs to negotiate).`;
      }

      return {
        isChamp,
        isProm,
        isRel,
        step: isRel ? "relegation_choice" : "summary",
        badgeText,
        badgeClass,
        headline,
        description,
        finishPos: report.finishPos,
        leagueName: report.leagueName,
        season: report.season,
        offers: isRel ? buildRelegationTransferOffers(career) : [],
        selectedOfferIds: [],
        negotiationTerms: {}
      };
    }

    function dismissSeasonOutcomeModal() {
      if (!state.career || !state.career.player) return;
      state.career.player.seasonOutcomeModal = null;
      saveCareer(true);
      render();
    }

    function stayWithRelegatedClub() {
      const c = state.career;
      if (!c || !c.player || !c.player.seasonOutcomeModal) return;
      const club = getActiveClubInfo(c);
      c.player.seasonOutcomeModal = null;
      c.feed.unshift({
        date: c.world.date,
        text: `LOYALTY: ${c.player.name} chose to stay with relegated ${club.name} for the upcoming campaign.`
      });
      addMediaStory(c, {
        category: "Player News",
        headline: `${c.player.name} pledges loyalty to ${club.name} following relegation`,
        summary: `Despite ${club.name} dropping down a tier, ${c.player.name} has decided to stay and help fight for an immediate bounce-back.`,
        source: pickMediaOutlet("Player News"),
        credibility: "Confirmed",
        date: c.world.date
      });
      saveCareer(true);
      notify(`Staying with ${club.name} after relegation.`, "#2563EB", "#FFFFFF");
      render();
    }

    function openRelegationTransferOffers() {
      const c = state.career;
      if (!c || !c.player || !c.player.seasonOutcomeModal) return;
      const m = c.player.seasonOutcomeModal;
      if (!m.offers || !m.offers.length) {
        m.offers = buildRelegationTransferOffers(c);
      }
      m.step = "relegation_offers";
      saveCareer(true);
      render();
    }

    function toggleRelegationOfferSelection(offerId) {
      const c = state.career;
      if (!c || !c.player || !c.player.seasonOutcomeModal) return;
      const m = c.player.seasonOutcomeModal;
      const idx = m.selectedOfferIds.indexOf(offerId);
      if (idx !== -1) {
        m.selectedOfferIds.splice(idx, 1);
      } else {
        if (m.selectedOfferIds.length >= 3) {
          notify("You can select up to 3 clubs maximum to negotiate.", "#FF5A36", "#FFFFFF");
          return;
        }
        m.selectedOfferIds.push(offerId);
      }
      saveCareer(true);
      render();
    }

    function proceedToRelegationNegotiations() {
      const c = state.career;
      if (!c || !c.player || !c.player.seasonOutcomeModal) return;
      const m = c.player.seasonOutcomeModal;
      if (!m.selectedOfferIds.length) {
        notify("Select at least 1 club (up to 3) to negotiate.", "#FF5A36", "#FFFFFF");
        return;
      }
      m.selectedOfferIds.forEach(id => {
        const off = m.offers.find(o => o.offerId === id);
        if (off && !m.negotiationTerms[id]) {
          m.negotiationTerms[id] = {
            desiredWage: Math.round(off.weeklyWage * 1.15),
            desiredYears: off.years,
            desiredRole: off.role,
            status: "OPEN",
            agreedWage: off.weeklyWage,
            agreedYears: off.years,
            agreedRole: off.role,
            agreedBonus: off.signingBonus,
            clubNote: "Club board is ready to negotiate transfer terms."
          };
        }
      });
      m.step = "relegation_negotiate";
      saveCareer(true);
      render();
    }

    function submitRelegationNegotiation(offerId) {
      const c = state.career;
      if (!c || !c.player || !c.player.seasonOutcomeModal) return;
      const m = c.player.seasonOutcomeModal;
      const off = m.offers.find(o => o.offerId === offerId);
      const term = m.negotiationTerms[offerId];
      if (!off || !term) return;

      const maxAffordableWage = Math.round(off.weeklyWage * 1.32);
      const requestedWage = Math.max(700, Number(term.desiredWage) || off.weeklyWage);
      const requestedYears = Math.max(1, Math.min(5, Number(term.desiredYears) || off.years));
      const requestedRole = term.desiredRole || off.role;

      if (requestedWage <= maxAffordableWage) {
        term.status = "ACCEPTED";
        term.agreedWage = requestedWage;
        term.agreedYears = requestedYears;
        term.agreedRole = requestedRole;
        term.agreedBonus = Math.round(requestedWage * 4);
        term.clubNote = `${off.clubName} accepted your transfer terms: $${term.agreedWage.toLocaleString()}/wk for ${term.agreedYears} yrs (${term.agreedRole}).`;
        notify(`${off.clubName} accepted your terms!`, "#10B981", "#FFFFFF");
      } else {
        term.status = "COUNTERED";
        term.agreedWage = maxAffordableWage;
        term.agreedYears = requestedYears;
        term.agreedRole = off.role;
        term.agreedBonus = Math.round(maxAffordableWage * 4.5);
        term.clubNote = `${off.clubName} countered with $${maxAffordableWage.toLocaleString()}/wk for ${requestedYears} yrs (${off.role}).`;
        notify(`${off.clubName} sent a counter-offer.`, "#FFD426", "#111111");
      }
      saveCareer(true);
      render();
    }

    function signRelegationTransferOffer(offerId) {
      const c = state.career;
      if (!c || !c.player || !c.player.seasonOutcomeModal) return;
      const m = c.player.seasonOutcomeModal;
      const off = m.offers.find(o => o.offerId === offerId);
      const term = m.negotiationTerms[offerId];
      if (!off || !term) return;

      const p = c.player;
      const oldClubName = getActiveClubInfo(c).name;

      p.careerStage = "PRO";
      p.proClub = {
        countryId: off.countryId,
        countryName: off.countryName,
        tier: off.tier,
        tierId: off.tierId,
        clubId: off.clubId,
        clubName: off.clubName,
        leagueName: off.leagueName,
        shortName: off.shortName,
        rep: off.rep,
        coach: off.coach,
        weeklyWage: term.agreedWage,
        years: term.agreedYears,
        role: term.agreedRole,
        signingBonus: term.agreedBonus,
        promotedFromOwnAcademy: false
      };
      p.seasonOutcomeModal = null;

      setupSeniorTierCompetition(c, off.countryId, off.tierId, c.world.startYear);

      c.feed.unshift({
        date: c.world.date,
        text: `TRANSFER COMPLETED: ${p.name} left relegated ${oldClubName} to sign for ${off.clubName} ($${term.agreedWage.toLocaleString()}/wk, ${term.agreedYears} yrs).`
      });

      addMediaStory(c, {
        category: "Transfer Rumours",
        headline: `DONE DEAL: ${p.name} departs ${oldClubName} for ${off.clubName}`,
        summary: `Following ${oldClubName}'s relegation, ${p.name} completed a move to ${off.clubName} (${off.leagueName} • Tier ${off.tier}).`,
        source: pickMediaOutlet("Transfer Rumours"),
        credibility: "Official",
        date: c.world.date
      });

      saveCareer(true);
      notify(`Transferred to ${off.clubName}!`, "#10B981", "#FFFFFF");
      render();
    }

    function renderSeasonOutcomeModalOverlay() {
      const c = state.career;
      if (!c || !c.player || !c.player.seasonOutcomeModal) return "";
      const m = c.player.seasonOutcomeModal;

      if (m.step === "summary") {
        return `
          <div style="position: fixed; inset: 0; z-index: 95; background: rgba(17, 17, 17, 0.72); display: flex; align-items: center; justify-content: center; padding: 16px; overflow-y: auto;">
            <div class="box" style="max-width: 640px; width: 100%; background: #FFFDF7;">
              <div class="section-title">
                <div>
                  <span class="badge ${m.badgeClass} mono" style="margin-bottom: 6px;">${esc(m.badgeText)}</span>
                  <h3>${esc(m.headline)}</h3>
                </div>
                <span class="badge mono">${esc(m.season)}</span>
              </div>
              <p style="margin: 0 0 12px 0; font-size: 14px;">${esc(m.description)}</p>
              <div class="box-alt mono" style="font-size: 12px; margin-bottom: 14px;">
                Competition: <strong>${esc(m.leagueName)}</strong> • Final Standing: <strong>${esc(m.finishPos)}</strong>
              </div>
              <button type="button" class="btn btn-green" onclick="dismissSeasonOutcomeModal()">Continue</button>
            </div>
          </div>
        `;
      }

      if (m.step === "relegation_choice") {
        return `
          <div style="position: fixed; inset: 0; z-index: 95; background: rgba(17, 17, 17, 0.72); display: flex; align-items: center; justify-content: center; padding: 16px; overflow-y: auto;">
            <div class="box" style="max-width: 700px; width: 100%; background: #FFFDF7;">
              <div class="section-title">
                <div>
                  <span class="badge badge-red mono" style="margin-bottom: 6px;">${esc(m.badgeText)}</span>
                  <h3>${esc(m.headline)}</h3>
                </div>
                <span class="badge mono">${esc(m.finishPos)}</span>
              </div>
              <p style="margin: 0 0 14px 0; font-size: 14px;">${esc(m.description)}</p>

              <div class="grid-2">
                <div class="box-alt" style="display: flex; flex-direction: column; justify-content: space-between; gap: 10px;">
                  <div>
                    <span class="badge badge-blue" style="margin-bottom: 6px;">Option 1 • Stay</span>
                    <h4 style="font-size: 15px; margin-bottom: 6px;">Stay With Club</h4>
                    <p style="margin: 0; font-size: 13px; color: #333333;">
                      Remain with your club in the lower tier and push for an immediate promotion return.
                    </p>
                  </div>
                  <button type="button" class="btn btn-blue" onclick="stayWithRelegatedClub()">Stay With Club</button>
                </div>

                <div class="box-alt" style="display: flex; flex-direction: column; justify-content: space-between; gap: 10px; background: #FFF6CC;">
                  <div>
                    <span class="badge badge-red" style="margin-bottom: 6px;">Option 2 • Transfer Away</span>
                    <h4 style="font-size: 15px; margin-bottom: 6px;">Transfer Away (Up to 3 Clubs)</h4>
                    <p style="margin: 0; font-size: 13px; color: #333333;">
                      Explore clubs interested in signing you and pick up to 3 clubs to negotiate contract terms.
                    </p>
                  </div>
                  <button type="button" class="btn btn-red" onclick="openRelegationTransferOffers()">Transfer Away</button>
                </div>
              </div>
            </div>
          </div>
        `;
      }

      if (m.step === "relegation_offers") {
        const selectedCount = m.selectedOfferIds.length;
        return `
          <div style="position: fixed; inset: 0; z-index: 95; background: rgba(17, 17, 17, 0.72); display: flex; align-items: center; justify-content: center; padding: 16px; overflow-y: auto;">
            <div class="box" style="max-width: 960px; width: 100%; background: #FFFDF7; max-height: 90vh; overflow-y: auto;">
              <div class="section-title">
                <div>
                  <h3>Relegation Transfer Offers</h3>
                  <div class="mono" style="font-size: 11px; color: #444444; margin-top: 2px;">
                    Select up to 3 clubs maximum to negotiate contract terms (${selectedCount}/3 Selected)
                  </div>
                </div>
                <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                  <button type="button" class="btn btn-sm" onclick="state.career.player.seasonOutcomeModal.step = 'relegation_choice'; render();">Back</button>
                  <button type="button" class="btn btn-green btn-sm" ${selectedCount === 0 ? "disabled" : ""} onclick="proceedToRelegationNegotiations()">
                    Negotiate Selected (${selectedCount}/3)
                  </button>
                </div>
              </div>

              <div class="grid-2">
                ${m.offers.map(off => {
                  const isSelected = m.selectedOfferIds.includes(off.offerId);
                  return `
                    <div class="box-alt" style="${isSelected ? "background: #FFF6CC; border-width: 2.5px;" : ""}">
                      <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-bottom: 6px;">
                        <span class="badge mono">${esc(off.countryName)} • Tier ${off.tier}</span>
                        <span class="mono" style="font-size: 11px; font-weight: 800;">Rep ${off.rep}</span>
                      </div>
                      <div style="font-weight: 900; font-size: 15px; margin-bottom: 3px;">${esc(off.clubName)}</div>
                      <div style="font-size: 12px; color: #333333; margin-bottom: 8px;">
                        League: <strong>${esc(off.leagueName)}</strong> • Manager: <strong>${esc(off.coach)}</strong>
                      </div>
                      <div class="mono" style="font-size: 12px; margin-bottom: 10px;">
                        Offer: <strong>$${off.weeklyWage.toLocaleString()}/wk</strong> • <strong>${off.years} yrs</strong> • Role: <strong>${esc(off.role)}</strong>
                      </div>
                      <button
                        type="button"
                        class="btn btn-sm ${isSelected ? "btn-dark" : "btn-yellow"}"
                        onclick="toggleRelegationOfferSelection('${off.offerId}')"
                      >
                        ${isSelected ? "Selected for Negotiation ✓" : "Select Club (Max 3)"}
                      </button>
                    </div>
                  `;
                }).join("")}
              </div>
            </div>
          </div>
        `;
      }

      const selectedOffers = m.offers.filter(o => m.selectedOfferIds.includes(o.offerId));
      return `
        <div style="position: fixed; inset: 0; z-index: 95; background: rgba(17, 17, 17, 0.72); display: flex; align-items: center; justify-content: center; padding: 16px; overflow-y: auto;">
          <div class="box" style="max-width: 1020px; width: 100%; background: #FFFDF7; max-height: 90vh; overflow-y: auto;">
            <div class="section-title">
              <div>
                <h3>Relegation Transfer Negotiations (${selectedOffers.length} Club${selectedOffers.length > 1 ? "s" : ""})</h3>
                <div class="mono" style="font-size: 11px; color: #444444; margin-top: 2px;">
                  Adjust wage, contract length, and squad role demands, then submit or sign
                </div>
              </div>
              <button type="button" class="btn btn-sm" onclick="state.career.player.seasonOutcomeModal.step = 'relegation_offers'; render();">Change Clubs</button>
            </div>

            <div class="grid-3">
              ${selectedOffers.map(off => {
                const term = m.negotiationTerms[off.offerId];
                return `
                  <div class="box-alt" style="display: flex; flex-direction: column; justify-content: space-between; gap: 10px;">
                    <div>
                      <div style="display: flex; align-items: center; justify-content: space-between; gap: 6px; flex-wrap: wrap; margin-bottom: 6px;">
                        <span class="badge badge-blue">Transfer Offer</span>
                        <span class="badge mono">Tier ${off.tier} • ${esc(off.shortName)}</span>
                      </div>
                      <h4 style="font-size: 15px; margin-bottom: 2px;">${esc(off.clubName)}</h4>
                      <div style="font-size: 12px; color: #444444; margin-bottom: 10px;">Manager: ${esc(off.coach)}</div>

                      <div style="margin-bottom: 8px;">
                        <label class="field-label">Weekly Wage Demand ($/wk)</label>
                        <input
                          type="number"
                          class="input"
                          min="700"
                          step="100"
                          value="${term.desiredWage}"
                          oninput="state.career.player.seasonOutcomeModal.negotiationTerms['${off.offerId}'].desiredWage = Number(this.value) || ${off.weeklyWage}"
                        />
                      </div>

                      <div style="margin-bottom: 8px;">
                        <label class="field-label">Contract Length (Years)</label>
                        <select
                          class="select"
                          onchange="state.career.player.seasonOutcomeModal.negotiationTerms['${off.offerId}'].desiredYears = Number(this.value)"
                        >
                          ${[2, 3, 4, 5].map(yr => `<option value="${yr}" ${term.desiredYears === yr ? "selected" : ""}>${yr} Years</option>`).join("")}
                        </select>
                      </div>

                      <div style="margin-bottom: 10px;">
                        <label class="field-label">Squad Role</label>
                        <select
                          class="select"
                          onchange="state.career.player.seasonOutcomeModal.negotiationTerms['${off.offerId}'].desiredRole = this.value"
                        >
                          ${["Squad Prospect", "Rotation", "Important First-Team", "Key Star"].map(r => `<option value="${r}" ${term.desiredRole === r ? "selected" : ""}>${r}</option>`).join("")}
                        </select>
                      </div>

                      <div class="box-sm" style="font-size: 12px; background: ${term.status === "ACCEPTED" ? "#ECFDF5" : term.status === "COUNTERED" ? "#FFF6CC" : "#FFFFFF"};">
                        <strong>Club Response:</strong> ${esc(term.clubNote)}
                      </div>
                    </div>

                    <div style="display: flex; flex-direction: column; gap: 6px;">
                      <button type="button" class="btn btn-blue btn-sm" onclick="submitRelegationNegotiation('${off.offerId}')">Negotiate Terms</button>
                      <button type="button" class="btn btn-green btn-sm" onclick="signRelegationTransferOffer('${off.offerId}')">
                        Sign Deal ($${term.agreedWage.toLocaleString()}/wk • ${term.agreedYears}y)
                      </button>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        </div>
      `;
    }

    /* =========================================================================
       5. NEW CAREER CREATION, SAVE/LOAD & AUTO-RESUME
       ========================================================================= */
    function readSavedPayload() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || !parsed.career || !parsed.career.player) return null;
        return parsed;
      } catch (e) {
        return null;
      }
    }

    function autoResumeSavedCareer() {
      const saved = readSavedPayload();
      if (saved) {
        state.career = saved.career;
        ensureProPyramids(state.career);
        state.activeTab = saved.activeTab || "overview";
        state.mediaFilter = saved.mediaFilter || "ALL";
        state.midSeasonBanner = saved.midSeasonBanner || null;
        state.lastSavedAt = formatDateNice(saved.career.world.date);
        state.screen = "hub";
      }
    }

    function loadSavedCareerFromMenu() {
      const saved = readSavedPayload();
      if (!saved) {
        notify("No saved career found.", "#FF5A36", "#FFFFFF");
        return;
      }
      state.career = saved.career;
      ensureProPyramids(state.career);
      state.activeTab = saved.activeTab || "overview";
      state.mediaFilter = saved.mediaFilter || "ALL";
      state.midSeasonBanner = saved.midSeasonBanner || null;
      state.lastSavedAt = formatDateNice(saved.career.world.date);
      state.screen = "hub";
      notify("Saved career loaded!", "#10B981", "#FFFFFF");
      render();
    }

    function exportJSON() {
      if (!state.career) return;
      try {
        const dataStr = JSON.stringify(state.career, null, 2);
        const blob = new Blob([dataStr], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${(state.career.player.name || "career").toLowerCase().replace(/\s+/g, "_")}_save.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        notify("JSON save exported!", "#2563EB", "#FFFFFF");
      } catch (err) {
        notify("Could not export JSON.", "#FF5A36", "#FFFFFF");
      }
    }

    function createCareerFromForm(event) {
      event.preventDefault();
      const form = event.target;
      const name = (form.playerName.value || "").trim() || "Alex Mercer";
      const age = Math.max(15, Math.min(20, Number(form.playerAge.value) || 16));
      const natId = form.nationality.value || "ENG";
      const playerClass = form.playerClass.value || "Forward";
      const classCfg = PLAYER_CLASSES[playerClass] || PLAYER_CLASSES.Forward;
      const position = classCfg.positions.includes(form.position.value) ? form.position.value : classCfg.positions[0];
      const playstyle = classCfg.playstyles.includes(form.playstyle.value) ? form.playstyle.value : classCfg.playstyles[0];
      const leagueId = form.leagueId.value || "ENG_U18";
      const league = getLeagueById(leagueId);
      const academyId = form.academyId.value || league.clubs[0].id;
      const club = getClubById(leagueId, academyId);
      const startYear = 2026;
      const seasonLabel = formatSeasonLabel(startYear);
      const startDate = `${startYear}-08-03`;

      const attributes = buildStarterAttributes(playerClass);
      const ovr = computeOVR(playerClass, attributes);

      const career = {
        world: {
          season: seasonLabel,
          startYear,
          seasonNumber: 1,
          date: startDate,
          mode: "Matchday"
        },
        proPyramids: clonePyramidsState(),
        player: {
          name,
          age,
          nationalityId: natId,
          playerClass,
          position,
          playstyle,
          leagueId,
          academyId,
          careerStage: "ACADEMY",
          proClub: null,
          graduationDecision: null,
          ovr,
          fitness: 96,
          injury: null,
          attributes,
          training: {
            focus: "balanced",
            intensity: "normal"
          },
          seasonStats: createBlankStats(),
          seasonHistory: [],
          latestAnnualReport: null,
          trophies: {
            academy: [],
            pro: [],
            club: []
          }
        },
        competition: {
          isPro: false,
          leagueId,
          leagueName: league.name,
          shortName: league.shortName,
          totalMatchdays: 22,
          standings: createInitialStandings(leagueId),
          leagueLeaders: createInitialLeagueLeaders(leagueId),
          fixtures: generate22MatchdayFixtures(leagueId, startYear)
        },
        media: [],
        feed: [
          {
            date: startDate,
            text: `Signed with ${club.name} (${club.academyName}) in the ${league.name} at ${ovr} OVR.`
          }
        ]
      };

      syncUserLeagueLeader(career);
      addMediaStory(career, {
        category: "Club & League News",
        headline: `${club.name} welcome ${name} (${position}) to ${club.academyName}`,
        summary: `The ${age}-year-old ${getNationalityById(natId).name} prospect begins the ${seasonLabel} ${league.shortName} campaign at ${ovr} OVR.`,
        source: pickMediaOutlet("Club & League News"),
        credibility: "Official",
        date: startDate
      });

      state.career = career;
      state.activeTab = "overview";
      state.mediaFilter = "ALL";
      state.midSeasonBanner = null;
      state.lastSavedAt = formatDateNice(startDate);
      state.screen = "hub";
      saveCareer(true);
      notify(`Career started at ${club.name}!`, "#10B981", "#FFFFFF");
      render();
    }

    /* =========================================================================
       6. SCREENS & TAB RENDERERS
       ========================================================================= */
    function renderStartScreen() {
      const hasSave = Boolean(readSavedPayload());
      return `
        <div class="container" style="max-width: 780px; padding-top: 32px;">
          <div class="box" style="background: #FFFDF7;">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; margin-bottom: 12px;">
              <span class="badge badge-yellow mono">Doodle Career Edition</span>
              <span class="badge badge-blue mono">12-Club Academy • Full Multi-Tier Pro Pyramids</span>
            </div>
            <h1 style="font-size: 28px; margin-bottom: 8px;">Football Player Career Manager</h1>
            <p style="margin: 0 0 18px 0; color: #333333; font-size: 14px;">
              Build your youth prospect across 36 nationalities, graduate into authentic multi-tier senior leagues with full team rosters and promotion/relegation, and build your Trophy Cabinet.
            </p>
            <div style="display: flex; flex-wrap: wrap; gap: 12px;">
              <button type="button" class="btn btn-red" onclick="state.screen = 'create'; render();">Create New Player</button>
              <button type="button" class="btn btn-green" ${hasSave ? "" : "disabled"} onclick="loadSavedCareerFromMenu()">Continue Saved Career</button>
            </div>
          </div>
        </div>
      `;
    }

    function renderCreateScreen() {
      const draft = state._createDraft || {
        playerName: "Leo Vance",
        playerAge: 16,
        nationality: "ENG",
        playerClass: "Forward",
        position: "ST",
        playstyle: "Poacher",
        leagueId: "ENG_U18",
        academyId: "ENG_ARS"
      };
      state._createDraft = draft;

      const classCfg = PLAYER_CLASSES[draft.playerClass] || PLAYER_CLASSES.Forward;
      if (!classCfg.positions.includes(draft.position)) draft.position = classCfg.positions[0];
      if (!classCfg.playstyles.includes(draft.playstyle)) draft.playstyle = classCfg.playstyles[0];

      const league = getLeagueById(draft.leagueId);
      if (!league.clubs.some(c => c.id === draft.academyId)) draft.academyId = league.clubs[0].id;
      const selectedClub = getClubById(draft.leagueId, draft.academyId);
      const previewOVR = computeOVR(draft.playerClass, buildStarterAttributes(draft.playerClass));

      return `
        <div class="container" style="max-width: 860px;">
          <div class="box">
            <div class="section-title">
              <h3>Create Academy Prospect</h3>
              <span class="badge badge-yellow mono">Starter OVR: ${previewOVR}</span>
            </div>

            <form onsubmit="createCareerFromForm(event)">
              <div class="grid-2" style="margin-bottom: 14px;">
                <div>
                  <label class="field-label" for="playerName">Player Name</label>
                  <input id="playerName" name="playerName" class="input" type="text" value="${esc(draft.playerName)}" oninput="state._createDraft.playerName = this.value" required />
                </div>
                <div>
                  <label class="field-label" for="playerAge">Starting Age (15–20)</label>
                  <input id="playerAge" name="playerAge" class="input" type="number" min="15" max="20" value="${draft.playerAge}" oninput="state._createDraft.playerAge = Number(this.value) || 16" required />
                </div>
              </div>

              <div class="grid-3" style="margin-bottom: 14px;">
                <div>
                  <label class="field-label" for="nationality">Nationality (36)</label>
                  <select id="nationality" name="nationality" class="select" onchange="
                    state._createDraft.nationality = this.value;
                    const nat = getNationalityById(this.value);
                    if (nat && nat.defaultLeague) {
                      state._createDraft.leagueId = nat.defaultLeague;
                      state._createDraft.academyId = getLeagueById(nat.defaultLeague).clubs[0].id;
                    }
                    render();
                  ">
                    ${NATIONALITIES.map(n => `<option value="${n.id}" ${n.id === draft.nationality ? "selected" : ""}>${esc(n.name)} (${esc(n.region)})</option>`).join("")}
                  </select>
                </div>

                <div>
                  <label class="field-label" for="playerClass">Class</label>
                  <select id="playerClass" name="playerClass" class="select" onchange="
                    state._createDraft.playerClass = this.value;
                    const cfg = PLAYER_CLASSES[this.value];
                    state._createDraft.position = cfg.positions[0];
                    state._createDraft.playstyle = cfg.playstyles[0];
                    render();
                  ">
                    ${Object.keys(PLAYER_CLASSES).map(cls => `<option value="${cls}" ${cls === draft.playerClass ? "selected" : ""}>${cls}</option>`).join("")}
                  </select>
                </div>

                <div>
                  <label class="field-label" for="position">Position</label>
                  <select id="position" name="position" class="select" onchange="state._createDraft.position = this.value">
                    ${classCfg.positions.map(pos => `<option value="${pos}" ${pos === draft.position ? "selected" : ""}>${pos}</option>`).join("")}
                  </select>
                </div>
              </div>

              <div class="grid-3" style="margin-bottom: 14px;">
                <div>
                  <label class="field-label" for="playstyle">Playstyle</label>
                  <select id="playstyle" name="playstyle" class="select" onchange="state._createDraft.playstyle = this.value">
                    ${classCfg.playstyles.map(ps => `<option value="${ps}" ${ps === draft.playstyle ? "selected" : ""}>${ps}</option>`).join("")}
                  </select>
                </div>

                <div>
                  <label class="field-label" for="leagueId">Academy League</label>
                  <select id="leagueId" name="leagueId" class="select" onchange="
                    state._createDraft.leagueId = this.value;
                    state._createDraft.academyId = getLeagueById(this.value).clubs[0].id;
                    render();
                  ">
                    ${ACADEMY_LEAGUES.map(lg => `<option value="${lg.id}" ${lg.id === draft.leagueId ? "selected" : ""}>${esc(lg.name)}</option>`).join("")}
                  </select>
                </div>

                <div>
                  <label class="field-label" for="academyId">Club &amp; Academy</label>
                  <select id="academyId" name="academyId" class="select" onchange="state._createDraft.academyId = this.value; render();">
                    ${league.clubs.map(c => `<option value="${c.id}" ${c.id === draft.academyId ? "selected" : ""}>${esc(c.name)} — ${esc(c.academyName)}</option>`).join("")}
                  </select>
                </div>
              </div>

              <div class="box-alt" style="margin-bottom: 16px; font-size: 13px;">
                <strong>Selected Academy:</strong> ${esc(selectedClub.academyName)} (${esc(selectedClub.name)}) • Coach: <strong>${esc(selectedClub.coach)}</strong> • Club Reputation: <span class="mono">${selectedClub.rep}</span>
              </div>

              <div style="display: flex; flex-wrap: wrap; gap: 10px;">
                <button type="submit" class="btn btn-green">Begin Career</button>
                <button type="button" class="btn" onclick="state.screen = 'start'; render();">Back</button>
              </div>
            </form>
          </div>
        </div>
      `;
    }

    function renderOverviewTab() {
      const c = state.career;
      const p = c.player;
      const club = getActiveClubInfo(c);
      const userTeamId = getActiveUserTeamId(c);
      const nat = getNationalityById(p.nationalityId);
      const sorted = getSortedStandings(c);
      const totalTeams = sorted.length;
      const totalMd = getTotalMatchdays(c);
      const rank = sorted.findIndex(r => r.clubId === userTeamId) + 1;
      const clubRow = sorted.find(r => r.clubId === userTeamId) || { pts: 0, w: 0, d: 0, l: 0 };
      const complete = isSeasonComplete(c);
      const nextMd = getNextUnplayedMatchday(c);
      const nextFix = !complete ? c.competition.fixtures.find(f => f.matchday === nextMd && (f.homeId === userTeamId || f.awayId === userTeamId)) : null;
      const isPro = p.careerStage === "PRO" && p.proClub;
      const canTriggerGraduation = p.careerStage !== "PRO" && p.age >= 18 && !p.graduationDecision;

      return `
        ${state.midSeasonBanner ? `
          <div class="box" style="background: #FFF6CC; margin-bottom: 16px;">
            <div class="section-title" style="margin-bottom: 6px;">
              <h3>${esc(state.midSeasonBanner.title)}</h3>
              <button type="button" class="btn btn-sm" onclick="state.midSeasonBanner = null; render();">Dismiss</button>
            </div>
            <div style="font-size: 13px;">${esc(state.midSeasonBanner.body)}</div>
          </div>
        ` : ""}

        ${complete && p.latestAnnualReport ? `
          <div class="box" style="background: #ECFDF5; margin-bottom: 16px;">
            <div class="section-title">
              <h3>End of Season ${esc(p.latestAnnualReport.season)} — Manager Report</h3>
              <span class="badge badge-green mono">Season Complete</span>
            </div>
            <p style="margin: 0 0 10px 0; font-size: 13px;">${esc(p.latestAnnualReport.feedback)}</p>
            <div class="mono" style="font-size: 12px; margin-bottom: 10px;">
              Final Position: <strong>${esc(p.latestAnnualReport.finishPos)}</strong> • Champion: <strong>${esc(p.latestAnnualReport.champion)}</strong> • OVR: <strong>${p.latestAnnualReport.ovrEnd}</strong>
            </div>
            <button type="button" class="btn btn-green" onclick="startNextSeason()">Start Next Season</button>
          </div>
        ` : ""}

        <div class="grid-2" style="margin-bottom: 16px;">
          <div class="box">
            <div class="section-title">
              <h3>${isPro ? "Player & Senior Pro Profile" : "Player & Academy Profile"}</h3>
              <span class="badge badge-yellow mono">${p.ovr} OVR</span>
            </div>
            <div class="grid-2" style="gap: 10px; font-size: 13px;">
              <div><strong>Name:</strong> ${esc(p.name)}</div>
              <div><strong>Age:</strong> ${p.age} ${isPro ? `<span class="badge badge-green mono">PRO</span>` : `<span class="badge mono">ACADEMY</span>`}</div>
              <div><strong>Nationality:</strong> ${esc(nat.name)}</div>
              <div><strong>Class / Pos:</strong> ${esc(p.playerClass)} (${esc(p.position)})</div>
              <div><strong>Playstyle:</strong> ${esc(p.playstyle)}</div>
              <div><strong>Fitness:</strong> <span class="mono">${p.fitness}%</span></div>
              <div style="grid-column: 1 / -1;"><strong>${isPro ? "Pro Club & League:" : "Club & Academy:"}</strong> ${esc(club.name)} — ${esc(club.academyName)}</div>
              <div style="grid-column: 1 / -1;"><strong>Manager:</strong> ${esc(club.coach)}</div>
              ${isPro ? `
                <div style="grid-column: 1 / -1;" class="mono">
                  <strong>Contract:</strong> $${p.proClub.weeklyWage.toLocaleString()}/wk • ${p.proClub.years} yrs • Role: ${esc(p.proClub.role)}
                </div>
              ` : ""}
              ${canTriggerGraduation ? `
                <div style="grid-column: 1 / -1;">
                  <button type="button" class="btn btn-red btn-sm" onclick="openGraduationDecisionModal(state.career); saveCareer(true); render();">
                    Age ${p.age} Graduation Options
                  </button>
                </div>
              ` : ""}
            </div>
          </div>

          <div class="box">
            <div class="section-title">
              <h3>Matchday &amp; League Snapshot</h3>
              <span class="badge badge-blue mono">${complete ? `${totalMd}/${totalMd} MD` : `Next: MD ${nextMd}/${totalMd}`}</span>
            </div>
            <div class="grid-2" style="gap: 10px; font-size: 13px; margin-bottom: 12px;">
              <div><strong>League Rank:</strong> <span class="mono">#${rank} of ${totalTeams}</span></div>
              <div><strong>Points:</strong> <span class="mono">${clubRow.pts} pts (${clubRow.w}W-${clubRow.d}D-${clubRow.l}L)</span></div>
              <div style="grid-column: 1 / -1;">
                <strong>Next Fixture:</strong>
                ${nextFix
                  ? `${esc(getClubDisplayNameInComp(c, nextFix.homeId))} vs ${esc(getClubDisplayNameInComp(c, nextFix.awayId))} (${formatDateNice(nextFix.date)})`
                  : `All ${totalMd} league matchdays completed.`}
              </div>
            </div>
            <div style="display: flex; flex-wrap: wrap; gap: 8px;">
              <button type="button" class="btn btn-red btn-sm" ${complete ? "disabled" : ""} onclick="simNextMatchday()">Sim Matchday</button>
              <button type="button" class="btn btn-yellow btn-sm" ${complete ? "disabled" : ""} onclick="simHalfSeason()">Sim Half-Season</button>
              <button type="button" class="btn btn-sm" onclick="toggleSimMode()">Mode: ${c.world.mode === "Matchday" ? "Matchday" : "Half-Season"}</button>
            </div>
          </div>
        </div>

        <div class="box" style="margin-bottom: 16px;">
          <div class="section-title">
            <h3>Season Performance (${esc(c.world.season)})</h3>
            <span class="badge mono">${esc(p.playerClass)} Focus</span>
          </div>
          <div class="grid-5">
            ${getPositionStatList(p.playerClass, p.seasonStats).map(s => `
              <div class="box-alt">
                <div class="field-label">${s.label}</div>
                <div class="mono" style="font-size: 18px; font-weight: 900;">${s.value}</div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="box">
          <div class="section-title">
            <h3>Recent Career Feed</h3>
            <span class="badge mono">${c.feed.length} Entries</span>
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px;">
            ${c.feed.slice(0, 6).map(item => `
              <div class="box-alt" style="font-size: 13px;">
                <span class="mono badge" style="margin-right: 8px;">${formatDateNice(item.date)}</span>
                <span>${esc(item.text)}</span>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }

    function renderPlayerAndTrainingTab() {
      const c = state.career;
      const p = c.player;

      return `
        <div class="box" style="margin-bottom: 16px;">
          <div class="section-title">
            <h3>Training Schedule &amp; Intensity</h3>
            <span class="badge badge-yellow mono">OVR ${p.ovr} • Fitness ${p.fitness}%</span>
          </div>
          <div class="grid-2" style="margin-bottom: 12px;">
            <div>
              <label class="field-label" for="trainFocus">Training Focus</label>
              <select id="trainFocus" class="select" onchange="state.career.player.training.focus = this.value; saveCareer(true); render();">
                ${TRAINING_FOCUSES.map(f => `<option value="${f.id}" ${p.training.focus === f.id ? "selected" : ""}>${esc(f.name)} — ${esc(f.desc)}</option>`).join("")}
              </select>
            </div>
            <div>
              <label class="field-label" for="trainIntensity">Training Intensity</label>
              <select id="trainIntensity" class="select" onchange="state.career.player.training.intensity = this.value; saveCareer(true); render();">
                ${TRAINING_INTENSITIES.map(i => `<option value="${i.id}" ${p.training.intensity === i.id ? "selected" : ""}>${esc(i.name)} (x${i.mult.toFixed(2)} growth)</option>`).join("")}
              </select>
            </div>
          </div>
        </div>

        <div class="grid-2">
          ${Object.entries(ATTRIBUTE_GROUPS).map(([groupName, attrs]) => `
            <div class="box">
              <div class="section-title">
                <h3>${esc(groupName)} Attributes</h3>
                <span class="badge mono">${attrs.length} Stats</span>
              </div>
              <div style="display: flex; flex-direction: column; gap: 10px;">
                ${attrs.map(a => {
                  const val = Math.round(p.attributes[a.key] || 50);
                  const pct = Math.max(0, Math.min(100, val));
                  return `
                    <div>
                      <div style="display: flex; justify-content: space-between; font-size: 13px; font-weight: 800;">
                        <span>${esc(a.label)}</span>
                        <span class="mono">${val}</span>
                      </div>
                      <div class="bar-track">
                        <div class="bar-fill" style="width: ${pct}%;"></div>
                      </div>
                    </div>
                  `;
                }).join("")}
              </div>
            </div>
          `).join("")}
        </div>
      `;
    }

    function render() {
      const root = document.getElementById("app");
      if (!root) return;

      try {
        if (state.screen === "create") {
          root.innerHTML = renderCreateScreen();
          return;
        }

        if (state.screen === "hub" && state.career) {
          const c = state.career;
          const p = c.player;
          const club = getActiveClubInfo(c);
          const complete = isSeasonComplete(c);
          const nextMd = getNextUnplayedMatchday(c);
          const totalMd = getTotalMatchdays(c);

          root.innerHTML = `
            ${renderGraduationModalOverlay()}
            ${renderSeasonOutcomeModalOverlay()}
            <header class="topbar">
              <div class="topbar-inner">
                <div>
                  <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                    <strong style="font-size: 16px; text-transform: uppercase;">${esc(p.name)}</strong>
                    <span class="badge badge-yellow mono">${p.ovr} OVR</span>
                    <span class="badge mono">${esc(p.position)} • Age ${p.age}</span>
                    <span class="badge badge-blue mono">${esc(club.name)}</span>
                    <span class="badge ${p.careerStage === "PRO" ? "badge-red" : "badge"} mono">${p.careerStage === "PRO" ? `PRO • TIER ${club.tier || 1}` : "ACADEMY"}</span>
                    <span class="badge badge-green mono">Auto-Saved${state.lastSavedAt ? ` (${esc(state.lastSavedAt)})` : ""}</span>
                  </div>
                  <div class="mono" style="font-size: 11px; color: #444444; margin-top: 2px;">
                    Season ${esc(c.world.season)} • ${formatDateNice(c.world.date)} • ${complete ? `Season Complete (${totalMd}/${totalMd} MD)` : `Matchday ${nextMd}/${totalMd}`}
                  </div>
                </div>
                <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                  <button type="button" class="btn btn-red btn-sm" ${complete ? "disabled" : ""} onclick="simNextMatchday()">Sim Matchday</button>
                  <button type="button" class="btn btn-yellow btn-sm" ${complete ? "disabled" : ""} onclick="simHalfSeason()">Sim Half-Season</button>
                  <button type="button" class="btn btn-sm" onclick="toggleSimMode()">${c.world.mode === "Matchday" ? "MD Mode" : "Half Mode"}</button>
                  <button type="button" class="btn btn-sm" onclick="state.screen = 'start'; render();">Menu</button>
                </div>
              </div>
            </header>
            ${renderNavBar()}
            <main class="container">
              ${renderActiveTab()}
            </main>
          `;
          return;
        }

        root.innerHTML = renderStartScreen();
      } catch (err) {
        root.innerHTML = `
          <div class="container">
            <div class="box" style="background: #FFF1F0;">
              <h3>Render Error</h3>
              <p class="mono" style="font-size: 12px;">${esc(err && err.message ? err.message : String(err))}</p>
              <button type="button" class="btn btn-sm" onclick="state.screen = 'start'; state.activeTab = 'overview'; render();">Reset View</button>
            </div>
          </div>
        `;
      }
    }

    function renderCalendarTab() {
      const c = state.career;
      const clubId = getActiveUserTeamId(c);
      const totalMd = getTotalMatchdays(c);
      const halfMd = Math.ceil(totalMd / 2);

      const rows = [];
      for (let md = 1; md <= totalMd; md++) {
        const mdFixtures = c.competition.fixtures.filter(f => f.matchday === md);
        const userFix = mdFixtures.find(f => f.homeId === clubId || f.awayId === clubId);
        const halfLabel = md <= halfMd ? "H1" : "H2";

        if (!userFix) {
          // Odd-team league bye round
          const sampleDate = mdFixtures[0] ? mdFixtures[0].date : c.world.date;
          rows.push({
            md,
            halfLabel,
            date: sampleDate,
            homeName: "BYE ROUND",
            awayName: "Rest Matchday",
            scoreText: "—",
            resBadge: `<span class="badge mono">BYE</span>`,
            ratingText: "-",
            isHalf1End: md === halfMd
          });
          continue;
        }

        const homeClub = { name: getClubDisplayNameInComp(c, userFix.homeId) };
        const awayClub = { name: getClubDisplayNameInComp(c, userFix.awayId) };

        let scoreText = "vs";
        let resBadge = `<span class="badge mono">Upcoming</span>`;

        if (userFix.played) {
          scoreText = `${userFix.homeGoals} – ${userFix.awayGoals}`;
          const isHome = userFix.homeId === clubId;
          const gf = isHome ? userFix.homeGoals : userFix.awayGoals;
          const ga = isHome ? userFix.awayGoals : userFix.homeGoals;
          if (gf > ga) resBadge = `<span class="badge badge-green mono">W</span>`;
          else if (gf < ga) resBadge = `<span class="badge badge-red mono">L</span>`;
          else resBadge = `<span class="badge badge-yellow mono">D</span>`;
        }

        const ratingText = userFix.played
          ? (userFix.userRating !== null ? userFix.userRating.toFixed(1) : "INJ")
          : "-";

        rows.push({
          md,
          halfLabel,
          date: userFix.date,
          homeName: homeClub.name,
          awayName: awayClub.name,
          scoreText,
          resBadge,
          ratingText,
          isHalf1End: md === halfMd
        });
      }

      return `
        <div class="box">
          <div class="section-title">
            <div>
              <h3>Season Calendar — All ${totalMd} Matchdays</h3>
              <div class="mono" style="font-size: 11px; color: #444444; margin-top: 2px;">
                First Half: MD 1–${halfMd} • Second Half: MD ${halfMd + 1}–${totalMd}
              </div>
            </div>
            <span class="badge badge-yellow mono">${c.world.season}</span>
          </div>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>MD</th>
                  <th>Half</th>
                  <th>Date</th>
                  <th>Home Team</th>
                  <th>Score</th>
                  <th>Away Team</th>
                  <th>Result</th>
                  <th>Rating</th>
                </tr>
              </thead>
              <tbody>
                ${rows.map(r => `
                  <tr class="${r.isHalf1End ? "half-divider" : ""}">
                    <td class="mono" style="font-weight: 800;">MD ${r.md}</td>
                    <td class="mono"><span class="badge">${r.halfLabel}</span></td>
                    <td class="mono">${formatDateNice(r.date)}</td>
                    <td style="font-weight: 800;">${esc(r.homeName)}</td>
                    <td class="mono" style="font-weight: 900;">${r.scoreText}</td>
                    <td style="font-weight: 800;">${esc(r.awayName)}</td>
                    <td>${r.resBadge}</td>
                    <td class="mono" style="font-weight: 800;">${r.ratingText}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    function renderTableTab() {
      const c = state.career;
      const sorted = getSortedStandings(c);
      const totalTeams = sorted.length;
      const totalMd = getTotalMatchdays(c);
      const userClubId = getActiveUserTeamId(c);
      const leaderBoards = getThreeLeagueLeaderBoards(c);
      const isPro = c.player.careerStage === "PRO" && c.competition.isPro;
      const promCount = isPro ? (c.competition.promoteCount || 0) : 0;
      const relCount = isPro ? (c.competition.relegateCount || 0) : 0;
      const pyramids = ensureProPyramids(c);
      const countryPyramid = isPro && c.competition.countryId ? pyramids[c.competition.countryId] : null;

      return `
        <div class="grid-2" style="grid-template-columns: minmax(0, 1.55fr) minmax(0, 1.15fr); align-items: start;">
          <div style="display: flex; flex-direction: column; gap: 14px;">
            <div class="box">
              <div class="section-title">
                <div>
                  <h3>${esc(c.competition.leagueName)}${isPro ? ` (Tier ${c.competition.tier})` : ""}</h3>
                  <div class="mono" style="font-size: 11px; color: #444444; margin-top: 2px;">
                    ${totalTeams} Teams • ${totalMd} Matchdays Total (Double Round-Robin)
                    ${promCount > 0 ? ` • Top ${promCount} Promoted` : ""}
                    ${relCount > 0 ? ` • Bottom ${relCount} Relegated` : ""}
                  </div>
                </div>
                <span class="badge badge-yellow mono">${c.world.season}</span>
              </div>

              <div class="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Club</th>
                      <th>P</th>
                      <th>W</th>
                      <th>D</th>
                      <th>L</th>
                      <th>GF</th>
                      <th>GA</th>
                      <th>GD</th>
                      <th>Pts</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${sorted.map((row, idx) => {
                      const pos = idx + 1;
                      const isUser = row.clubId === userClubId;
                      const isProm = promCount > 0 && pos <= promCount;
                      const isRel = relCount > 0 && pos > totalTeams - relCount;
                      const rowCls = isUser ? "user-row" : isProm ? "prom-row" : isRel ? "rel-row" : "";
                      const zoneBadge = isProm
                        ? `<span class="badge badge-green mono" style="margin-left: 6px; font-size: 9px;">PROM</span>`
                        : isRel
                          ? `<span class="badge badge-red mono" style="margin-left: 6px; font-size: 9px;">REL</span>`
                          : "";
                      return `
                        <tr class="${rowCls}">
                          <td class="mono" style="font-weight: 800;">${pos}</td>
                          <td style="font-weight: 800;">${esc(row.clubName)}${zoneBadge}</td>
                          <td class="mono">${row.p}</td>
                          <td class="mono">${row.w}</td>
                          <td class="mono">${row.d}</td>
                          <td class="mono">${row.l}</td>
                          <td class="mono">${row.gf}</td>
                          <td class="mono">${row.ga}</td>
                          <td class="mono">${row.gd > 0 ? `+${row.gd}` : row.gd}</td>
                          <td class="mono" style="font-weight: 900;">${row.pts}</td>
                        </tr>
                      `;
                    }).join("")}
                  </tbody>
                </table>
              </div>
            </div>

            ${countryPyramid ? `
              <div class="box">
                <div class="section-title">
                  <h3>${esc(countryPyramid.countryName)} League Pyramid (${countryPyramid.tiers.length} Tiers)</h3>
                  <span class="badge badge-blue mono">Promotion &amp; Relegation</span>
                </div>
                <div style="display: flex; flex-direction: column; gap: 8px;">
                  ${countryPyramid.tiers.map(t => {
                    const isCurrentTier = t.id === c.competition.tierId;
                    return `
                      <div class="box-alt" style="${isCurrentTier ? "background: #FFF6CC;" : ""}">
                        <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap;">
                          <div>
                            <span class="badge ${isCurrentTier ? "badge-yellow" : "badge"} mono" style="margin-right: 6px;">Tier ${t.tier}</span>
                            <strong>${esc(t.name)}</strong> (${t.clubs.length} clubs)
                          </div>
                          <span class="mono" style="font-size: 11px;">
                            ${t.promoteCount > 0 ? `↑ ${t.promoteCount} Prom` : "Top Flight"} • ${t.relegateCount > 0 ? `↓ ${t.relegateCount} Rel` : "Bottom Tier"}
                          </span>
                        </div>
                      </div>
                    `;
                  }).join("")}
                </div>
              </div>
            ` : ""}
          </div>

          <div style="display: flex; flex-direction: column; gap: 14px;">
            ${leaderBoards.map(board => `
              <div class="box">
                <div class="section-title" style="margin-bottom: 8px;">
                  <div>
                    <h3>${esc(board.title)}</h3>
                    <div class="mono" style="font-size: 11px; color: #444444; margin-top: 2px;">
                      ${board.userRank ? `Your Rank: #${board.userRank} (${board.userValue} ${board.label})` : "Only Goalkeepers qualify for Clean Sheets"}
                    </div>
                  </div>
                  <span class="badge badge-blue mono">${esc(board.label)}</span>
                </div>

                <div class="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Player</th>
                        <th>Club</th>
                        <th>${esc(board.label)}</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${board.rows.map((row, idx) => `
                        <tr class="${row.isUser ? "user-row" : ""}">
                          <td class="mono" style="font-weight: 800;">${idx + 1}</td>
                          <td style="font-weight: 800;">${esc(row.name)} <span class="mono" style="font-size: 11px;">(${esc(row.position)})</span></td>
                          <td style="font-size: 12px;">${esc(row.clubName)}</td>
                          <td class="mono" style="font-weight: 900;">${row[board.key]}</td>
                        </tr>
                      `).join("")}
                    </tbody>
                  </table>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }

    function renderMediaTab() {
      const c = state.career;
      const items = Array.isArray(c.media) ? c.media : [];
      const categories = ["ALL", "Match Reports", "Player News", "Transfer Rumours", "Club & League News"];
      const filtered = state.mediaFilter === "ALL"
        ? items
        : items.filter(m => m.category === state.mediaFilter);

      return `
        <div class="box">
          <div class="section-title">
            <h3>Independent Media Centre</h3>
            <span class="badge badge-yellow mono">${items.length} Stories</span>
          </div>

          <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px;">
            ${categories.map(cat => `
              <button
                type="button"
                class="btn btn-sm ${state.mediaFilter === cat ? "btn-dark" : ""}"
                onclick="state.mediaFilter = '${cat}'; render();"
              >
                ${cat === "ALL" ? "All News" : cat}
              </button>
            `).join("")}
          </div>

          ${filtered.length === 0 ? `
            <div class="box-alt" style="font-size: 13px;">No stories in this category yet.</div>
          ` : `
            <div style="display: flex; flex-direction: column; gap: 10px;">
              ${filtered.map(story => `
                <div class="box-alt">
                  <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-bottom: 4px;">
                    <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
                      <span class="badge badge-yellow">${esc(story.category)}</span>
                      <span class="badge badge-blue">${esc(story.credibility)}</span>
                    </div>
                    <span class="mono" style="font-size: 11px; color: #444444;">${esc(story.source)} • ${formatDateNice(story.date)}</span>
                  </div>
                  <div style="font-weight: 900; font-size: 14px; margin-bottom: 3px;">${esc(story.headline)}</div>
                  <div style="font-size: 13px; color: #333333;">${esc(story.summary)}</div>
                </div>
              `).join("")}
            </div>
          `}
        </div>
      `;
    }

    function renderTrophyCabinetTab() {
      const c = state.career;
      const trophies = c.player.trophies || { academy: [], pro: [], club: [] };
      const academyItems = Array.isArray(trophies.academy) ? trophies.academy : [];
      const proItems = Array.isArray(trophies.pro) ? trophies.pro : [];
      const clubItems = Array.isArray(trophies.club) ? trophies.club : [];

      const renderCabinetList = (items, emptyMsg) => {
        if (items.length === 0) {
          return `<div class="box-alt" style="font-size: 13px; color: #444444;">${esc(emptyMsg)}</div>`;
        }
        return `
          <div style="display: flex; flex-direction: column; gap: 10px; max-height: 670px; overflow-y: auto; padding-right: 4px;">
            ${items.map(item => `
              <div class="box-alt">
                <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-bottom: 4px;">
                  <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
                    <span class="badge ${item.kind === "Trophy" ? "badge-yellow" : item.kind === "Club Award" ? "badge-green" : "badge-blue"}">${esc(item.kind)}</span>
                    <span class="badge mono">${esc(item.clubName || "Club")}</span>
                  </div>
                  <span class="mono" style="font-size: 11px; font-weight: 800;">Season ${esc(item.season)}</span>
                </div>
                <div style="font-weight: 900; font-size: 14px;">${esc(item.name)}</div>
                <div class="mono" style="font-size: 11px; color: #444444; margin-top: 2px;">Club: ${esc(item.clubName || "-")} • ${esc(item.detail)}</div>
              </div>
            `).join("")}
          </div>
        `;
      };

      return `
        <div class="grid-3">
          <div class="box">
            <div class="section-title">
              <h3>Academy Trophies &amp; Individual Awards</h3>
              <span class="badge badge-yellow mono">${academyItems.length} Earned</span>
            </div>
            ${renderCabinetList(academyItems, "No academy trophies or individual awards won yet.")}
          </div>

          <div class="box">
            <div class="section-title">
              <h3>Club Awards</h3>
              <span class="badge badge-green mono">${clubItems.length} Earned</span>
            </div>
            ${renderCabinetList(clubItems, "No club-level awards earned yet (such as Club Player of the Season or Most Goals for the Club).")}
          </div>

          <div class="box">
            <div class="section-title">
              <h3>Pro Career Trophies &amp; Individual Awards</h3>
              <span class="badge badge-blue mono">${proItems.length} Earned</span>
            </div>
            ${renderCabinetList(proItems, "No senior/pro career trophies or individual awards yet.")}
          </div>
        </div>
      `;
    }

    function renderHistoryTab() {
      const c = state.career;
      const p = c.player;

      return `
        <div class="box" style="margin-bottom: 16px;">
          <div class="section-title">
            <h3>Save &amp; Export Controls</h3>
            <span class="badge badge-yellow mono">Local Storage + JSON</span>
          </div>
          <div style="display: flex; flex-wrap: wrap; gap: 10px;">
            <button class="btn btn-green" onclick="saveCareer(false)">Save Career Now</button>
            <button class="btn btn-blue" onclick="exportJSON()">Export JSON Save</button>
            <button class="btn" onclick="state.screen = 'start'; render();">Main Menu</button>
          </div>
        </div>

        <div class="box">
          <div class="section-title">
            <h3>Completed Seasons Archive</h3>
            <span class="badge mono">${p.seasonHistory.length} Completed</span>
          </div>

          ${p.seasonHistory.length === 0 ? `
            <div class="box-alt" style="font-size: 13px;">
              No completed seasons archived yet. Finish all matchdays in your season to receive your End-of-Season Manager Feedback and season archive.
            </div>
          ` : `
            <div style="display: flex; flex-direction: column; gap: 12px;">
              ${p.seasonHistory.map(h => `
                <div class="box-alt">
                  <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 6px;">
                    <strong style="font-size: 14px;">Season ${esc(h.season)} — ${esc(h.clubName)} (${esc(h.academyName)})</strong>
                    <span class="badge badge-yellow mono">Finish: ${esc(h.finishPos)} • ${h.ovrEnd} OVR</span>
                  </div>
                  <div class="mono" style="font-size: 11px; color: #444444; margin-bottom: 6px;">
                    League: ${esc(h.leagueName)} • Champion: ${esc(h.champion)}
                  </div>
                  <div style="font-size: 12px; margin-bottom: 8px;"><strong>Manager Feedback:</strong> ${esc(h.feedback)}</div>
                  <div class="grid-5">
                    ${getPositionStatList(p.playerClass, h.stats).map(s => `
                      <div class="box-sm">
                        <div class="field-label">${s.label}</div>
                        <div class="mono" style="font-size: 15px; font-weight: 900;">${s.value}</div>
                      </div>
                    `).join("")}
                  </div>
                </div>
              `).join("")}
            </div>
          `}
        </div>
      `;
    }

    function saveCareer(silent = false) {
      try {
        if (!state.career) return;
        const payload = {
          career: state.career,
          activeTab: state.activeTab,
          mediaFilter: state.mediaFilter,
          midSeasonBanner: state.midSeasonBanner
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
        state.lastSavedAt = formatDateNice(state.career.world.date);
        if (!silent) {
          notify("Career saved!", "#10B981", "#FFFFFF");
          render();
        }
      } catch (err) {
        if (!silent) {
          notify("Could not save career.", "#FF5A36", "#FFFFFF");
        }
      }
    }

    function selectTab(tabId) {
      state.activeTab = tabId;
      if (tabId === "media" && state.career) {
        markAllMediaRead(state.career);
        saveCareer(true);
      }
      render();
    }

    function toggleSimMode() {
      if (!state.career) return;
      state.career.world.mode = state.career.world.mode === "Matchday" ? "HalfSeason" : "Matchday";
      state.midSeasonBanner = null;
      saveCareer(true);
      notify(`Switched to ${state.career.world.mode === "Matchday" ? "Matchday" : "Half-Season"} mode.`, "#2563EB", "#FFFFFF");
      render();
    }

    function simNextMatchday() {
      const c = state.career;
      if (!c || isSeasonComplete(c)) return;

      const md = getNextUnplayedMatchday(c);
      const mdFixtures = c.competition.fixtures.filter(f => f.matchday === md && !f.played);
      if (mdFixtures.length === 0) return;

      c.world.date = mdFixtures[0].date;
      mdFixtures.forEach(fix => simulateFixture(c, fix));

      const p = c.player;
      if (p.injury) {
        p.injury.daysLeft -= 7;
        if (p.injury.daysLeft <= 0) {
          p.injury = null;
          p.fitness = Math.max(p.fitness, 80);
        }
      } else {
        p.fitness = Math.min(100, p.fitness + 5);
        growAttributes(c, 0.25);
      }

      if (isSeasonComplete(c)) {
        finalizeSeasonEndReport(c);
      }

      saveCareer(true);
      render();
    }

    function simHalfSeason() {
      const c = state.career;
      if (!c || isSeasonComplete(c)) return;

      const totalMd = getTotalMatchdays(c);
      const halfMd = Math.ceil(totalMd / 2);
      const nextMd = getNextUnplayedMatchday(c);
      const targetMd = nextMd <= halfMd ? halfMd : totalMd;
      const halfLabel = targetMd === halfMd ? `First Half (MD 1–${halfMd})` : `Second Half (MD ${halfMd + 1}–${totalMd})`;

      while (!isSeasonComplete(c)) {
        const md = getNextUnplayedMatchday(c);
        if (md > targetMd) break;
        const mdFixtures = c.competition.fixtures.filter(f => f.matchday === md && !f.played);
        if (mdFixtures.length === 0) break;

        c.world.date = mdFixtures[0].date;
        mdFixtures.forEach(fix => simulateFixture(c, fix));

        const p = c.player;
        if (p.injury) {
          p.injury.daysLeft -= 7;
          if (p.injury.daysLeft <= 0) {
            p.injury = null;
            p.fitness = Math.max(p.fitness, 80);
          }
        } else {
          p.fitness = Math.min(100, p.fitness + 5);
          growAttributes(c, 0.22);
        }
      }

      if (isSeasonComplete(c)) {
        finalizeSeasonEndReport(c);
        state.midSeasonBanner = null;
      } else {
        const club = getActiveClubInfo(c);
        const userTeamId = getActiveUserTeamId(c);
        const sorted = getSortedStandings(c);
        const rank = sorted.findIndex(r => r.clubId === userTeamId) + 1;
        state.midSeasonBanner = {
          title: `${halfLabel} Complete`,
          body: `${club.name} sit #${rank} of ${sorted.length}. ${c.player.name} is at ${c.player.ovr} OVR (${c.player.seasonStats.apps} apps).`
        };
      }

      saveCareer(true);
      render();
    }

    function startNextSeason() {
      const c = state.career;
      if (!c || !isSeasonComplete(c)) return;

      finalizeSeasonEndReport(c);

      const nextStartYear = c.world.startYear + 1;
      const nextSeasonLabel = formatSeasonLabel(nextStartYear);
      const nextStartDate = `${nextStartYear}-07-01`;
      const p = c.player;
      const isPro = p.careerStage === "PRO" && p.proClub;
      const prevReport = p.latestAnnualReport;

      p.age += 1;
      p.seasonStats = createBlankStats();
      p.latestAnnualReport = null;
      p.fitness = 96;
      p.injury = null;

      c.world.startYear = nextStartYear;
      c.world.season = nextSeasonLabel;
      c.world.seasonNumber += 1;
      c.world.date = nextStartDate;
      state.midSeasonBanner = null;

      if (isPro) {
        const nextTierId =
          prevReport && prevReport.promRelOutcome && prevReport.promRelOutcome.newUserTierId
            ? prevReport.promRelOutcome.newUserTierId
            : c.competition.tierId;

        setupSeniorTierCompetition(c, c.competition.countryId, nextTierId, nextStartYear);

        const updatedLoc = findSeniorClubLocation(c, p.proClub.clubId);
        if (updatedLoc) {
          p.proClub.tier = updatedLoc.tierObj.tier;
          p.proClub.tierId = updatedLoc.tierObj.id;
          p.proClub.leagueName = updatedLoc.tierObj.name;
          p.proClub.shortName = updatedLoc.tierObj.shortName;
        }
      } else {
        c.competition.standings = createInitialStandings(c.competition.leagueId);
        c.competition.leagueLeaders = createInitialLeagueLeaders(c.competition.leagueId);
        c.competition.fixtures = generate22MatchdayFixtures(c.competition.leagueId, nextStartYear);
        c.competition.totalMatchdays = 22;
        syncUserLeagueLeader(c);
      }

      const club = getActiveClubInfo(c);

      c.feed.unshift({
        date: nextStartDate,
        text: `Started Season ${nextSeasonLabel} at ${club.name} in ${c.competition.leagueName} (Age ${p.age}, ${p.ovr} OVR preserved).`
      });

      addMediaStory(c, {
        category: "Club & League News",
        headline: `Season ${nextSeasonLabel} Kicks Off: ${club.name} open ${c.competition.leagueName} campaign`,
        summary: `${p.name} enters the ${nextSeasonLabel} campaign at age ${p.age} with ${p.ovr} OVR intact.`,
        source: pickMediaOutlet("Club & League News"),
        credibility: "Confirmed",
        date: nextStartDate
      });

      if (p.careerStage !== "PRO" && p.age >= 18) {
        openGraduationDecisionModal(c);
      }

      saveCareer(true);
      notify(`Season ${nextSeasonLabel} started! OVR ${p.ovr} preserved.`, "#10B981", "#FFFFFF");
      render();
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => {
        autoResumeSavedCareer();
        render();
      });
    } else {
      autoResumeSavedCareer();
      render();
    }
  
