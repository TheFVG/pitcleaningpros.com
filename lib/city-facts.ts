// Real, publicly documented facts about each Canadian municipality the site serves.
// Population figures reflect the 2021 Statistics Canada census and are presented as
// approximations. The "setting" and "climate" notes are written to add genuine local
// texture to each city page instead of interchangeable boilerplate, and they lean on
// details that actually matter to pit, tank and drainage work (soil, frost, terrain).
export type CityFact = {
  population: string;
  neighbourhood: string;
  landmark: string;
  climate: string;
  region: string;
};

export const CITY_FACTS: Record<string, CityFact> = {
  // British Columbia
  Chilliwack: {
    population: "approximately 93,000 residents",
    neighbourhood: "Sardis and Vedder Crossing",
    landmark: "Cultus Lake and the Fraser Valley farmland",
    climate: "a wet coastal climate with a high water table on the Fraser floodplain, which keeps septic fields saturated through winter",
    region: "the Fraser Valley Regional District",
  },
  Surrey: {
    population: "approximately 568,000 residents",
    neighbourhood: "Cloverdale and South Surrey",
    landmark: "the Serpentine and Nicomekl river lowlands",
    climate: "a mild, rain-heavy coastal climate where low-lying acreage often relies on septic and sees slow-draining soils",
    region: "Metro Vancouver",
  },
  Vancouver: {
    population: "approximately 662,000 residents",
    neighbourhood: "Mount Pleasant and the Downtown Eastside restaurant core",
    landmark: "Stanley Park and the harbour",
    climate: "a temperate rainforest climate with heavy autumn rainfall that loads storm catch basins fast",
    region: "Metro Vancouver",
  },
  Victoria: {
    population: "approximately 92,000 residents",
    neighbourhood: "the Inner Harbour and Fernwood",
    landmark: "the BC Legislature and Beacon Hill Park",
    climate: "a mild Mediterranean-style coastal climate, though older rock-shelf lots complicate tank access on the peninsula",
    region: "the Capital Regional District",
  },
  Langley: {
    population: "approximately 132,000 residents",
    neighbourhood: "Willoughby and Fort Langley",
    landmark: "the historic Fort Langley National Historic Site",
    climate: "a wet coastal climate over farmland where many rural properties still run on septic systems",
    region: "Metro Vancouver",
  },
  "Maple Ridge": {
    population: "approximately 90,000 residents",
    neighbourhood: "Hammond and Silver Valley",
    landmark: "Golden Ears Provincial Park",
    climate: "a rainy coastal climate against the Coast Mountains, with acreage lots on well and septic north of the Lougheed",
    region: "Metro Vancouver",
  },
  Abbotsford: {
    population: "approximately 153,000 residents",
    neighbourhood: "Clearbrook and Matsqui Prairie",
    landmark: "Sumas Mountain and the surrounding farmland",
    climate: "a wet Fraser Valley climate where the reclaimed Sumas Prairie sits on a high water table prone to flooding",
    region: "the Fraser Valley Regional District",
  },
  Burnaby: {
    population: "approximately 249,000 residents",
    neighbourhood: "Metrotown and Brentwood",
    landmark: "Burnaby Mountain and Deer Lake",
    climate: "a mild coastal climate with dense commercial corridors that keep grease traps and catch basins in heavy rotation",
    region: "Metro Vancouver",
  },
  Coquitlam: {
    population: "approximately 148,000 residents",
    neighbourhood: "Burke Mountain and Maillardville",
    landmark: "the Coquitlam River and Mundy Park",
    climate: "a rainy coastal climate on sloping ground, where runoff loads storm basins quickly during Pacific storms",
    region: "Metro Vancouver",
  },
  Kamloops: {
    population: "approximately 97,000 residents",
    neighbourhood: "Sahali and Aberdeen",
    landmark: "the confluence of the North and South Thompson rivers",
    climate: "a dry, semi-arid interior climate with cold snaps that can freeze shallow lines and dry, dusty catch basins",
    region: "the Thompson-Nicola Regional District",
  },
  "Pitt Meadows": {
    population: "approximately 19,000 residents",
    neighbourhood: "the Osprey Village waterfront",
    landmark: "Pitt Lake and the surrounding dyked farmland",
    climate: "a wet coastal climate on low, dyked agricultural land with a high water table that stresses septic fields",
    region: "Metro Vancouver",
  },
  "Okanagan Region": {
    population: "a regional base of roughly 400,000 residents",
    neighbourhood: "the lakeshore communities from Vernon to Penticton",
    landmark: "Okanagan Lake and the surrounding vineyards",
    climate: "a dry, semi-arid valley climate where lakeside and rural acreage frequently run on septic",
    region: "the Okanagan Valley",
  },
  Kelowna: {
    population: "approximately 144,000 residents",
    neighbourhood: "the Mission and Rutland",
    landmark: "Okanagan Lake and the wine country hills",
    climate: "a warm, dry interior climate where hillside and rural lots depend on septic and holding tanks",
    region: "the Central Okanagan",
  },
  Nanaimo: {
    population: "approximately 99,000 residents",
    neighbourhood: "the Old City Quarter and Departure Bay",
    landmark: "the Nanaimo Harbour and the ferry terminals",
    climate: "a mild coastal climate on rocky island terrain that can make tank access and grades tricky",
    region: "the Regional District of Nanaimo",
  },
  "Prince George": {
    population: "approximately 77,000 residents",
    neighbourhood: "the Bowl and College Heights",
    landmark: "the confluence of the Fraser and Nechako rivers",
    climate: "a cold northern-interior climate with deep winter frost that pushes septic and line work into short seasonal windows",
    region: "the Regional District of Fraser-Fort George",
  },
  "Fort Nelson": {
    population: "approximately 3,000 residents",
    neighbourhood: "the town core along the Alaska Highway",
    landmark: "the Alaska Highway and the Muskwa River",
    climate: "a subarctic climate with severe winters and deep frost, so vacuum-truck work is planned tightly around the season",
    region: "the Northern Rockies Regional Municipality",
  },
  // Alberta
  Calgary: {
    population: "approximately 1.31 million residents",
    neighbourhood: "the Beltline and Inglewood restaurant districts",
    landmark: "the Calgary Tower and the Bow River",
    climate: "a dry prairie climate with sharp chinook swings and deep frost that can heave shallow lines",
    region: "the Calgary Metropolitan Region",
  },
  Edmonton: {
    population: "approximately 1.01 million residents",
    neighbourhood: "Old Strathcona and the industrial northeast",
    landmark: "the North Saskatchewan River valley",
    climate: "a cold continental prairie climate with a long frost season that shapes hydrovac scheduling",
    region: "the Edmonton Metropolitan Region",
  },
  "Medicine Hat": {
    population: "approximately 63,000 residents",
    neighbourhood: "the downtown river flats and Ross Glen",
    landmark: "the South Saskatchewan River and the historic gas fields",
    climate: "one of Canada's sunniest, driest climates, with energy-sector sites keeping vacuum trucks busy year round",
    region: "southeastern Alberta",
  },
  "Grande Prairie": {
    population: "approximately 64,000 residents",
    neighbourhood: "the downtown core and Bear Creek",
    landmark: "Bear Creek and the surrounding Peace Country farmland",
    climate: "a cold northern-prairie climate serving heavy oil and gas activity, with frost driving tight dig windows",
    region: "the Peace Country",
  },
  "Fort McMurray": {
    population: "approximately 68,000 residents",
    neighbourhood: "Thickwood and Timberlea",
    landmark: "the Athabasca River and the oil sands operations",
    climate: "a subarctic climate around major oil sands sites, where hydrovac and tank work runs at industrial scale",
    region: "the Regional Municipality of Wood Buffalo",
  },
  Lethbridge: {
    population: "approximately 98,000 residents",
    neighbourhood: "the west side and the downtown core",
    landmark: "the High Level Bridge over the Oldman River",
    climate: "a dry, windy prairie climate with chinooks, serving farm and food-processing sites across the region",
    region: "southern Alberta",
  },
  "Fort Saskatchewan": {
    population: "approximately 27,000 residents",
    neighbourhood: "the downtown core near the river",
    landmark: "the North Saskatchewan River and Alberta's Industrial Heartland",
    climate: "a cold prairie climate beside a dense petrochemical corridor that keeps industrial tank work steady",
    region: "the Edmonton Metropolitan Region",
  },
  Brooks: {
    population: "approximately 15,000 residents",
    neighbourhood: "the town core near the Newell irrigation lands",
    landmark: "the Brooks Aqueduct and Lake Newell",
    climate: "a dry prairie climate anchored by food processing and irrigation agriculture that drives tank and trap work",
    region: "the County of Newell",
  },
  Okotoks: {
    population: "approximately 30,000 residents",
    neighbourhood: "the Sheep River valley and Air Ranch",
    landmark: "the Big Rock erratic south of town",
    climate: "a dry foothills climate where acreage properties around town commonly run on septic",
    region: "the Calgary Metropolitan Region",
  },
  Coaldale: {
    population: "approximately 8,900 residents",
    neighbourhood: "the town centre near Highway 3",
    landmark: "the Birds of Prey Centre",
    climate: "a dry southern-Alberta climate serving farmland and food processing near Lethbridge",
    region: "southern Alberta",
  },
  Redcliff: {
    population: "approximately 5,600 residents",
    neighbourhood: "the industrial flats along the South Saskatchewan",
    landmark: "the greenhouse-and-manufacturing corridor west of Medicine Hat",
    climate: "a dry, sunny prairie climate with an industrial base that leans on vacuum-truck service",
    region: "the County of Forty Mile area near Medicine Hat",
  },
  Irvine: {
    population: "approximately 900 residents",
    neighbourhood: "the hamlet core along the Trans-Canada Highway",
    landmark: "the surrounding southeastern-Alberta ranchland",
    climate: "a dry, remote prairie climate where properties rely on holding tanks and scheduled pump-outs",
    region: "Cypress County",
  },
  Dunmore: {
    population: "approximately 700 residents",
    neighbourhood: "the hamlet just southeast of Medicine Hat",
    landmark: "the ranch and acreage country of Cypress County",
    climate: "a dry prairie climate where acreage lots run on septic and holding tanks outside city sewer service",
    region: "Cypress County",
  },
  Vulcan: {
    population: "approximately 1,900 residents",
    neighbourhood: "the town core along Highway 23",
    landmark: "the Trek Station and the surrounding grain country",
    climate: "a dry prairie farming climate where rural properties depend on septic pump-outs",
    region: "Vulcan County",
  },
  "Sherwood Park": {
    population: "approximately 76,000 residents",
    neighbourhood: "the hamlet's central and southern districts",
    landmark: "the Refinery Row corridor along the river",
    climate: "a cold prairie climate next to a major refining and petrochemical corridor that drives industrial tank work",
    region: "Strathcona County",
  },
  Vegreville: {
    population: "approximately 5,700 residents",
    neighbourhood: "the town core near the Vermilion River",
    landmark: "the giant pysanka Easter egg",
    climate: "a cold prairie farming climate east of Edmonton where rural sites run on septic",
    region: "the County of Minburn",
  },
  Vermilion: {
    population: "approximately 4,100 residents",
    neighbourhood: "the downtown core near Vermilion Provincial Park",
    landmark: "Vermilion Provincial Park",
    climate: "a cold east-central Alberta climate serving farm and energy properties on tanks and septic",
    region: "the County of Vermilion River",
  },
  "Lac La Biche": {
    population: "approximately 8,300 residents",
    neighbourhood: "the town core on the lakeshore",
    landmark: "Lac La Biche lake and Sir Winston Churchill Provincial Park",
    climate: "a cold northern climate around oil and forestry activity, with frost tightening the dig season",
    region: "Lac La Biche County",
  },
  "Cold Lake": {
    population: "approximately 15,000 residents",
    neighbourhood: "Cold Lake North and the marina district",
    landmark: "the lake itself and CFB Cold Lake",
    climate: "a cold northern-Alberta climate around oil and military sites, where vacuum-truck routes run year round",
    region: "northeastern Alberta",
  },
  // Ontario
  Toronto: {
    population: "approximately 2.79 million residents",
    neighbourhood: "the downtown core and the dense restaurant strips of the east and west ends",
    landmark: "the CN Tower and Lake Ontario",
    climate: "a humid continental climate moderated by Lake Ontario, with intense summer storms that overload storm basins",
    region: "the City of Toronto",
  },
  Ottawa: {
    population: "approximately 1.02 million residents",
    neighbourhood: "the ByWard Market and the rural west end",
    landmark: "Parliament Hill and the Rideau Canal",
    climate: "a cold continental climate with deep winter frost, where rural acreage east and west of the core runs on septic",
    region: "the National Capital Region",
  },
  "Durham Region": {
    population: "a regional base of roughly 700,000 residents",
    neighbourhood: "Oshawa, Whitby, Pickering and the rural north",
    landmark: "the Lake Ontario waterfront trail",
    climate: "a lake-moderated climate on the shore that turns rural and inland once you head north toward the moraine",
    region: "the Regional Municipality of Durham",
  },
  Mississauga: {
    population: "approximately 718,000 residents",
    neighbourhood: "Port Credit and the Airport Corporate Centre",
    landmark: "the Absolute World towers",
    climate: "a lake-moderated climate with dense commercial and restaurant zones that keep grease traps busy",
    region: "the Regional Municipality of Peel",
  },
  Hamilton: {
    population: "approximately 569,000 residents",
    neighbourhood: "the downtown core and the industrial bayfront",
    landmark: "the Niagara Escarpment and Dundurn Castle",
    climate: "an escarpment climate with heavy industry along the harbour that leans on industrial tank and trap service",
    region: "the Hamilton area",
  },
  Guelph: {
    population: "approximately 144,000 residents",
    neighbourhood: "the downtown core and the south end",
    landmark: "the Church of Our Lady Immaculate",
    climate: "an inland Southwestern Ontario climate with cold, snow-covered winters and farmland on the city's edge",
    region: "Wellington County",
  },
  "Quinte West": {
    population: "approximately 43,000 residents",
    neighbourhood: "Trenton and the Bay of Quinte shore",
    landmark: "the Trent-Severn Waterway and CFB Trenton",
    climate: "a lake-moderated climate on the Bay of Quinte, with rural properties inland running on septic",
    region: "the Bay of Quinte area",
  },
  Cobourg: {
    population: "approximately 20,500 residents",
    neighbourhood: "the historic downtown and the beachfront",
    landmark: "Victoria Park Beach and the harbour",
    climate: "a Lake Ontario shoreline climate, turning to septic-served farmland just north of town",
    region: "Northumberland County",
  },
  "Northumberland County": {
    population: "a regional base of roughly 90,000 residents",
    neighbourhood: "Cobourg, Port Hope and the rural townships",
    landmark: "the Northumberland Hills and the lakeshore",
    climate: "a mix of lake-moderated shoreline and rural inland farmland where septic systems are the norm",
    region: "Northumberland County",
  },
  Fergus: {
    population: "approximately 20,000 residents",
    neighbourhood: "the historic downtown along the Grand River",
    landmark: "the Elora Gorge nearby",
    climate: "an inland Grand River climate with cold winters and farmland acreage on septic around town",
    region: "Centre Wellington",
  },
  Blenheim: {
    population: "approximately 4,900 residents",
    neighbourhood: "the town core in the heart of Chatham-Kent farm country",
    landmark: "the surrounding Lake Erie farmland",
    climate: "a moderate Southwestern Ontario climate on flat, tile-drained farmland where rural sites run on septic",
    region: "the Municipality of Chatham-Kent",
  },
  Markham: {
    population: "approximately 338,000 residents",
    neighbourhood: "Unionville and the tech corridor",
    landmark: "historic Main Street Unionville",
    climate: "an inland York Region climate with dense commercial plazas that keep catch basins and traps in rotation",
    region: "the Regional Municipality of York",
  },
  Sudbury: {
    population: "approximately 166,000 residents",
    neighbourhood: "the downtown core and the outlying lake communities",
    landmark: "the Big Nickel and the surrounding mining country",
    climate: "a cold northern-Ontario climate on rocky Canadian Shield terrain that complicates tank siting and access",
    region: "Greater Sudbury",
  },
  Kitchener: {
    population: "approximately 257,000 residents",
    neighbourhood: "the downtown core and the innovation district",
    landmark: "Victoria Park and the Kitchener Market",
    climate: "an inland Waterloo Region climate with sharp temperature swings and dense commercial zones",
    region: "the Region of Waterloo",
  },
  // Manitoba
  Winnipeg: {
    population: "approximately 749,000 residents",
    neighbourhood: "the Exchange District and the restaurant strips of Osborne Village",
    landmark: "The Forks at the Red and Assiniboine rivers",
    climate: "a cold continental prairie climate with heavy clay soils and deep frost that stress lines and basins",
    region: "the Winnipeg Capital Region",
  },
  // Saskatchewan
  Saskatoon: {
    population: "approximately 266,000 residents",
    neighbourhood: "Riversdale and the Broadway district",
    landmark: "the South Saskatchewan River and the Bessborough",
    climate: "a cold, dry prairie climate with a long frost season and expanding acreage on the city's edge",
    region: "central Saskatchewan",
  },
  // New Brunswick
  Fredericton: {
    population: "approximately 63,000 residents",
    neighbourhood: "downtown and the north side across the river",
    landmark: "the Saint John River and the Legislative Assembly",
    climate: "a cold, humid Maritime climate on the river, with rural properties around the city running on septic",
    region: "central New Brunswick",
  },
  Sussex: {
    population: "approximately 4,300 residents",
    neighbourhood: "the historic downtown and the surrounding dairy country",
    landmark: "the covered bridges and the Sussex murals",
    climate: "a cool, humid Maritime valley climate in farm country where septic systems are standard",
    region: "the Sussex area of New Brunswick",
  },
  "Saint John": {
    population: "approximately 69,000 residents",
    neighbourhood: "the uptown core and the industrial east side",
    landmark: "the Reversing Falls on the Bay of Fundy",
    climate: "a foggy, humid Bay of Fundy climate with heavy industry that draws on industrial tank service",
    region: "southern New Brunswick",
  },
  Moncton: {
    population: "approximately 79,000 residents",
    neighbourhood: "downtown and the Dieppe commercial strip",
    landmark: "the Petitcodiac River tidal bore",
    climate: "a humid Maritime climate serving a busy commercial and restaurant base across Greater Moncton",
    region: "southeastern New Brunswick",
  },
  // Nova Scotia
  Halifax: {
    population: "approximately 440,000 residents",
    neighbourhood: "the downtown waterfront and the Dartmouth side",
    landmark: "the Citadel and Halifax Harbour",
    climate: "a foggy, humid Atlantic coastal climate where rural properties across the municipality run on septic",
    region: "the Halifax Regional Municipality",
  },
  // Quebec
  Gatineau: {
    population: "approximately 292,000 residents",
    neighbourhood: "the Hull sector and Aylmer",
    landmark: "the Canadian Museum of History across the river from Ottawa",
    climate: "a cold continental climate with deep winter frost, and rural acreage in the outer sectors running on septic",
    region: "the Outaouais region",
  },
};

export function cityFacts(city: string): CityFact {
  return (
    CITY_FACTS[city] || {
      population: "a steady base of local homes and businesses",
      neighbourhood: "the central commercial area",
      landmark: "the main highway corridor",
      climate: "a Canadian climate with cold winters that shape when tank and line work gets scheduled",
      region: "the surrounding region",
    }
  );
}
