// Concrete, service-specific detail used to generate genuinely different copy per
// service family instead of dropping one keyword into an otherwise identical template.
// Everything here is written to read like a crew explaining the work to a customer,
// not like keyword filler.
export type ServiceMeta = {
  audiences: string[];
  items: string[];
  differentiator: string;
  painPoint: string;
  synonym: string;
};

export const SERVICE_META: Record<string, ServiceMeta> = {
  "/septic-tank-cleaning": {
    audiences: ["rural homeowners", "acreage properties", "campgrounds and RV parks", "restaurants on septic"],
    items: ["the sludge and scum layers", "your inlet and outlet baffles", "the effluent filter"],
    differentiator: "we pump the full tank and inspect the baffles instead of skimming the top and leaving solids behind",
    painPoint: "a backed-up drain or a soggy patch over the leach field",
    synonym: "the pump-out",
  },
  "/grease-trap-cleaning": {
    audiences: ["restaurants", "commercial kitchens", "food courts", "hotels and banquet halls"],
    items: ["the fats, oils and grease cap", "the settled food solids", "your trap baffles and screens"],
    differentiator: "we fully empty and scrape the trap and log it for your health inspector, rather than just skimming grease off the top",
    painPoint: "a grease overflow or a failed health inspection during service",
    synonym: "the trap pump-out",
  },
  "/catch-basin-cleaning": {
    audiences: ["property managers", "retail plazas", "municipalities", "parking lot owners"],
    items: ["the sediment and silt in the sump", "trapped debris and leaves", "the outflow pipe"],
    differentiator: "we vacuum the full sump and check the outflow instead of scooping the grate and calling it done",
    painPoint: "standing water and flooding across your lot after a heavy rain",
    synonym: "the basin clean-out",
  },
  "/hydrovac-vacuum-truck-services": {
    audiences: ["utility contractors", "construction crews", "municipal works departments", "industrial sites"],
    items: ["daylighting around buried utilities", "slot trenching and potholing", "debris tank offload"],
    differentiator: "we use pressurized water and vacuum instead of a backhoe, so buried lines never get struck",
    painPoint: "a struck gas line or cut fibre cable from blind mechanical digging",
    synonym: "the hydrovac dig",
  },
  "/industrial-tank-cleaning": {
    audiences: ["manufacturing plants", "fuel and chemical facilities", "food processors", "water treatment sites"],
    items: ["residual sludge and product", "tank walls and floor", "confined-space entry and ventilation"],
    differentiator: "we handle confined-space entry with the right permits and gas monitoring, not a rushed in-and-out",
    painPoint: "a tank pulled out of service longer than planned during a shutdown",
    synonym: "the tank clean",
  },
  "/sump-pit-interceptor-cleaning": {
    audiences: ["car washes", "auto shops", "warehouses", "industrial buildings"],
    items: ["the settled grit and sludge", "oil and water separator contents", "the pit floor and walls"],
    differentiator: "we pump and rinse the pit down to the floor so the separator actually works again",
    painPoint: "an interceptor overflowing or failing to separate oil before discharge",
    synonym: "the pit clean-out",
  },
  "/emergency-septic-tank-pumping": {
    audiences: ["homeowners with a backup", "landlords", "event venues", "seasonal properties"],
    items: ["an overfull tank", "a flooded drain line", "an alarm-tripped pump chamber"],
    differentiator: "we run same-day and after-hours trucks, so you are not waiting days with sewage backing up",
    painPoint: "raw sewage backing into a basement or fixture right now",
    synonym: "the emergency pump-out",
  },
  "/emergency-grease-trap-cleaning": {
    audiences: ["restaurants mid-service", "commercial kitchens", "food trucks and commissaries", "catering halls"],
    items: ["an overflowing trap", "a blocked kitchen drain", "a grease-fouled line"],
    differentiator: "we dispatch after hours so a full trap never shuts your kitchen down at dinner rush",
    painPoint: "a grease backup forcing you to close the kitchen during service",
    synonym: "the urgent pump-out",
  },
  "/emergency-vacuum-truck-service": {
    audiences: ["site supervisors", "facility managers", "spill-response teams", "municipal crews"],
    items: ["a flooded excavation", "a spill or overflow", "a tank that needs pumping now"],
    differentiator: "we roll a vacuum truck on short notice, day or night, instead of booking you a week out",
    painPoint: "a flooded pit or spill that cannot wait for a scheduled visit",
    synonym: "the emergency vac response",
  },
  "/car-wash-pit-cleaning": {
    audiences: ["car wash operators", "detail shops", "fleet wash bays", "truck wash facilities"],
    items: ["the reclaim pit sludge", "settled sand and grit", "the recycle tank"],
    differentiator: "we clean the reclaim pit so your water recycling and pumps keep running clean",
    painPoint: "grit and sludge fouling your reclaim pumps and reclaim water",
    synonym: "the pit service",
  },
  "/restaurant-grease-trap-cleaning": {
    audiences: ["independent restaurants", "chain locations", "pubs and bars", "cafeterias"],
    items: ["the grease cap and solids", "trap baffles", "your compliance manifest"],
    differentiator: "we work around your service hours and hand you the disposal paperwork your city asks for",
    painPoint: "a bylaw notice or fine over an overdue trap cleaning",
    synonym: "the trap service",
  },
  "/auto-shop-industrial-sump-cleaning": {
    audiences: ["auto repair shops", "machine shops", "fleet garages", "industrial floors"],
    items: ["the floor-drain sump", "oil and water separator", "settled metal grit and sludge"],
    differentiator: "we pump the separator and sump so oily runoff is captured before it hits the drain",
    painPoint: "oil carrying through to the sewer and drawing a compliance flag",
    synonym: "the sump service",
  },
  "/municipal-catch-basin-cleaning": {
    audiences: ["municipal works crews", "property management firms", "condo boards", "commercial landlords"],
    items: ["storm basin sediment", "leaf and debris loads", "the storm-sewer connection"],
    differentiator: "we run scheduled routes across multiple basins with GPS logs of every clean",
    painPoint: "storm basins silting up and flooding roads or lots between cleanings",
    synonym: "the basin route",
  },
  "/oil-gas-hydrovac-excavation": {
    audiences: ["oil and gas operators", "pipeline contractors", "remote site crews", "energy sector EPCs"],
    items: ["remote-hose daylighting", "pipeline potholing", "frac and debris tank hauling"],
    differentiator: "we run remote-hose rigs that reach lease sites a truck cannot back up to",
    painPoint: "a damaged buried line shutting down a lease during excavation",
    synonym: "the excavation job",
  },
};

const FALLBACK_META: ServiceMeta = SERVICE_META["/septic-tank-cleaning"];

export function serviceMetaFor(key: string): ServiceMeta {
  return SERVICE_META[key] || FALLBACK_META;
}

export function hashIndex(value: string, mod: number) {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  }
  return hash % mod;
}
