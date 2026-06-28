// Champion-spezifische Builds
// Jeder Champ hat: starter, coreBuild, boots_default, boots_vs_ap, boots_vs_ad, situational, notes

const CHAMPION_BUILDS = {
  "Volibear": {
    starter_vs_ranged: "Doran's Shield",
    starter_vs_melee:  "Doran's Blade",
    starter_reason_ranged: "Volibear leidet gegen Poke – das Shield gibt dir genug Sustain um in die Nähe zu kommen.",
    starter_reason_melee:  "Gegen Melee hast du mit Voli den Vorteil im Early – Blade gibt dir etwas mehr Druck.",
    core: ["Sunfire Aegis", "Sterak's Gage", "Titanic Hydra"],
    core_reasons: [
      "Dein wichtigstes Item – der AoE-Schaden skaliert mit deiner HP und macht dich im Fight zur wandelnden Feuerwelle.",
      "Gibt dir den Shield wenn du burst bekommst und boosted deinen AD basierend auf HP – perfekt für Voli.",
      "AoE-Schaden basierend auf deiner HP – jetzt bist du Frontline UND Damage-Threat."
    ],
    boots_default: "Plated Steelcaps",
    boots_vs_ap:   "Mercury's Treads",
    boots_vs_ms:   "Boots of Swiftness",
    boots_reason_default: "Voli will rein – Steelcaps reduzieren AA-Schaden und helfen gerade gegen Top-Laner.",
    boots_reason_ap:      "Bei viel Magic Damage und CC im Gegnerteam – Mercs geben dir Tenacity damit du nicht ewig im CC hängst.",
    boots_reason_ms:      "Wenn der Gegner sehr kite-lastig ist (z.B. Teemo, Vayne, Quinn) – SwiftBoots helfen dir dran zu bleiben.",
    situational: {
      "vs_heavy_healing":   { item: "Thornmail",          reason: "Wenn Gegner viel healen (z.B. Aatrox, Tryndamere, Soraka) – Thornmail appliert Grievous Wounds on-hit." },
      "vs_ap_burst":        { item: "Force of Nature",    reason: "Bei viel AP-Burst (3+ AP Gegner) – gibt dir MR und bonus MS beim Treffen von Spells." },
      "vs_sustained_fight": { item: "Frozen Heart",       reason: "Wenn der Gegner viele AA-basierte Champs hat – reduziert ihren AS passiv." },
      "vs_tank":            { item: "Divine Sunderer",    reason: "Gegen sehr tankige Gegner – bricht Armor und gibt Sustain." },
      "split_push":         { item: "Dead Man's Plate",   reason: "Wenn du mehr Roaming brauchst – gibt Speed zwischen Fights." },
      "vs_poke":            { item: "Warmog's Armor",     reason: "Wenn du im Lane sehr viel gepoked wirst und regenerieren willst." }
    },
    notes: "Voli ist am stärksten wenn er einfach reinläuft und alles anzündet. Bau HP, dann profitiert Sunfire und Titanic automatisch. Vermeide Kite-Matchups – da brauchst du Swiftboots oder Stridebreaker."
  },

  "Garen": {
    starter_vs_ranged: "Doran's Shield",
    starter_vs_melee:  "Doran's Blade",
    starter_reason_ranged: "Gegen Ranged (Teemo, Quinn, Jayce) – Shield gibt dir genug Regen um relevant zu bleiben.",
    starter_reason_melee:  "Gegen Melee kannst du früh aggressiv sein – Blade gibt dir den Extra-Druck.",
    core: ["Trinity Force", "Dead Man's Plate", "Sterak's Gage"],
    core_reasons: [
      "Trinity Force macht deinen Q und deinen ersten AA nach Spells massiv – Garen liebt das Spellblade-Passive.",
      "Gibt Armor, HP und Speed – du wirst zur schnellen Walze die niemand entkommen kann.",
      "Shield wenn du burst bekommst – hält dich im Fight am Leben wenn du reingeht."
    ],
    boots_default: "Plated Steelcaps",
    boots_vs_ap:   "Mercury's Treads",
    boots_vs_ms:   "Boots of Swiftness",
    boots_reason_default: "Standardboots für Garen – Steelcaps helfen gegen physische Top-Laner.",
    boots_reason_ap:      "Gegen viel AP und CC – Mercs damit du aus dem CC rauskommst und E spinnen kannst.",
    boots_reason_ms:      "Gegen Teemo und andere Kite-Champions – du MUSST dran bleiben.",
    situational: {
      "vs_heavy_healing":   { item: "Chempunk Chainsword", reason: "Grievous Wounds für Fighter und Bruiser die viel healen." },
      "vs_ap_burst":        { item: "Spirit Visage",       reason: "Viel AP im Team – Spirit Visage gibt MR und boosted deinen passiven Regen." },
      "vs_tank":            { item: "Divine Sunderer",     reason: "Gegen Tanks statt Trinity – bricht mehr Armor und gibt Sustain." },
      "vs_ranged_poke":     { item: "Warmog's Armor",      reason: "Wenn du sehr viel Poke bekommst – Warmog gibt genug Regen um zwischen Fights zu heilen." },
      "vs_crit":            { item: "Randuin's Omen",      reason: "Gegen ADC-lastige Teams – reduziert Crit-Schaden passiv." }
    },
    notes: "Garen ist simpel aber effektiv. Q zum Silence, E spinnen, R wenn sie low sind. Dein größter Feind sind Ranged-Champs die dich ewig kiten – nimm Swiftboots und play aggressiv wenn du Prios hast."
  },

  "Darius": {
    starter_vs_ranged: "Doran's Shield",
    starter_vs_melee:  "Doran's Blade",
    starter_reason_ranged: "Gegen Poke brauchst du Sustain – Shield hält dich in der Lane.",
    starter_reason_melee:  "Darius dominiert früh im Melee-Matchup – Blade gibt dir noch mehr Kill-Pressure.",
    core: ["Trinity Force", "Sterak's Gage", "Dead Man's Plate"],
    core_reasons: [
      "Trinity gibt dir Spellblade auf W/Q und genug Stats um jeden Stack zu konvertieren.",
      "Shield wenn du burst bekommst – wichtig weil du oft ins Gegnerteam reingehst.",
      "Speed und Armor – du wirst zur unstoppbaren Walze die niemand entkommen kann."
    ],
    boots_default: "Plated Steelcaps",
    boots_vs_ap:   "Mercury's Treads",
    boots_vs_ms:   "Boots of Swiftness",
    boots_reason_default: "Armor hilft gegen die meisten Top-Lane-Matchups.",
    boots_reason_ap:      "Gegen AP-Lanes und viel CC – Tenacity ist wichtig damit dein E nicht geblockt wird.",
    boots_reason_ms:      "Gegen sehr mobile Gegner die dein E entkommen – SwiftBoots helfen bei Chase.",
    situational: {
      "vs_heavy_healing":   { item: "Chempunk Chainsword", reason: "Gegen Aatrox, Tryndamere etc. – Grievous Wounds drauf." },
      "vs_tank":            { item: "Divine Sunderer",     reason: "Statt Trinity gegen sehr tankige Gegner." },
      "vs_ap_burst":        { item: "Maw of Malmortius",   reason: "Shield gegen AP-Burst – rettet dich bei einem Fehler." },
      "split_push":         { item: "Ravenous Hydra",      reason: "Waveclear und Sustain für aggressive Split-Push-Plays." }
    },
    notes: "Stack Bleed auf 5, dann R. So simpel ist Darius. Dein E-Pull ist deine wichtigste Ability – miss ihn nicht. Gegen ranged lernst du zuerst den Minion-Wave zu nutzen um nah ranzukommen."
  },

  "Teemo": {
    starter_vs_ranged: "Doran's Ring",
    starter_vs_melee:  "Doran's Ring",
    starter_reason_ranged: "Teemo ist immer Ranged – Ring gibt dir AP zum Poken.",
    starter_reason_melee:  "Du hast Reichweiten-Vorteil gegen alles – Ring maximiert deinen Poke-Schaden.",
    core: ["Nashor's Tooth", "Shadowflame", "Rabadon's Deathcap"],
    core_reasons: [
      "On-Hit AP und AS – jeder AA appliert Poison und deal bonus magischen Schaden. Pflicht-Item.",
      "AP und Magic Penetration gegen Targets mit wenig Schild – macht deinen Burst größer.",
      "Massiver AP-Multiplikator – im Late Game explodiert dein Schaden damit."
    ],
    boots_default: "Sorcerer's Shoes",
    boots_vs_ap:   "Mercury's Treads",
    boots_vs_ms:   "Boots of Swiftness",
    boots_reason_default: "Magic Pen macht jeden Poison-Tick und AA stärker.",
    boots_reason_ap:      "Wenn du selbst gejagt wirst von AP-Assassins – Mercs für Tenacity.",
    boots_reason_ms:      "Wenn du extra Mobilität brauchst um Mushrooms zu platzieren.",
    situational: {
      "vs_mr_stack":        { item: "Void Staff",         reason: "Wenn Gegner MR stacken – Void Staff gibt %Magic Pen." },
      "vs_burst":           { item: "Zhonya's Hourglass", reason: "Stasis rettet dich gegen Assassinen." },
      "vs_cc":              { item: "Banshee's Veil",     reason: "Spellblock gegen CC-lastige Gegner." }
    },
    notes: "Teemo ist ein Poke- und Kontrol-Champion. Platz deine Mushrooms an wichtigen Wegpunkten. Dein Blind (Q) ist extrem stark gegen AA-Champions wie Tryndamere oder Master Yi – nutze es aktiv."
  },

  "Malphite": {
    starter_vs_ranged: "Doran's Shield",
    starter_vs_melee:  "Doran's Shield",
    starter_reason_ranged: "Du willst Regen und HP – Shield ist immer gut für Malphite.",
    starter_reason_melee:  "Shield gibt dir Sustain damit du in der Lane bleibst und farmen kannst.",
    core: ["Jak'Sho", "Frozen Heart", "Gargoyle Stoneplate"],
    core_reasons: [
      "Scaliert mit jedem Resist-Item – je mehr Armor/MR du baust, desto mehr HP bekommst du.",
      "Armor, CDR und AS-Reduce Aura – perfekt gegen AA-lastige Teams.",
      "Active gibt dir massiv HP im Teamfight – aktiviere es wenn du mit R reingehst."
    ],
    boots_default: "Plated Steelcaps",
    boots_vs_ap:   "Mercury's Treads",
    boots_vs_ms:   "Ionian Boots",
    boots_reason_default: "Armor für physische Lanes – Steelcaps sind fast immer gut.",
    boots_reason_ap:      "Gegen AP Top oder magischen Jungler – Mercs für Tenacity.",
    boots_reason_ms:      "Wenn du mehr CDR brauchst damit R öfter verfügbar ist.",
    situational: {
      "vs_ap_burst":        { item: "Force of Nature",    reason: "Viel AP im Gegnerteam – massiv MR und MS-Bonus." },
      "vs_healing":         { item: "Thornmail",          reason: "Grievous Wounds on-hit gegen Healer." },
      "vs_crit":            { item: "Randuin's Omen",     reason: "Gegen ADC und Crit-Champions." },
      "ap_build":           { item: "Shadowflame",        reason: "Wenn du AP-Malph spielst – R wird zum Einstieg AND Damage." }
    },
    notes: "Malphite One-Trick: Bau Armor, warte auf Level 6, flash+R, gewinn den Teamfight. Deine Lane-Phase ist defensiv – du willst nur sicher farmen und dann mit R den Teamfight entscheiden."
  },

  "Yasuo": {
    starter_vs_ranged: "Doran's Blade",
    starter_vs_melee:  "Doran's Blade",
    starter_reason_ranged: "Yasuo braucht AD und Lifesteal – Blade gibt dir früh etwas Sustain.",
    starter_reason_melee:  "Blade für frühe Aggression – du willst Level 3 Trades gewinnen.",
    core: ["Trinity Force", "Infinity Edge", "Phantom Dancer"],
    core_reasons: [
      "Spellblade auf Q macht jeden E-Q-Trade massiv – Pflicht-Item für Yasuo.",
      "Massiv Crit-Amp wenn du 60%+ Crit hast – dein Schaden explodiert.",
      "Crit und Shield gegen Burst – hält dich am Leben wenn du in die Backline gangen bist."
    ],
    boots_default: "Plated Steelcaps",
    boots_vs_ap:   "Mercury's Treads",
    boots_vs_ms:   "Ionian Boots",
    boots_reason_default: "Armor hilft gegen physische Lane-Gegner.",
    boots_reason_ap:      "Gegen AP Mid oder Top – Tenacity damit du dein E nutzen kannst.",
    boots_reason_ms:      "Wenn du viel Roamen willst und CDR für mehr Q-Stacks.",
    situational: {
      "vs_healing":         { item: "Chempunk Chainsword",reason: "Grievous Wounds – besonders gegen Sustain-Fighter." },
      "vs_burst":           { item: "Sterak's Gage",      reason: "Extra Shield wenn du zu viel Burst bekommst." },
      "vs_poke":            { item: "Ravenous Hydra",     reason: "Waveclear und Sustain wenn du unter Poke leidest." },
      "split_push":         { item: "Ravenous Hydra",     reason: "Waveclear für schnelleres Split-Pushing." }
    },
    notes: "Yasuo ist mechanics-intensiv. E durch Minions, dann Q-Stack aufbauen, Knockup combo mit Jungler. Dein Wind Wall ist eine der stärksten Abilities im Spiel – block ADC-Ultimates und Poke-Spells damit."
  },

  "Zed": {
    starter_vs_ranged: "Long Sword",
    starter_vs_melee:  "Long Sword",
    starter_reason_ranged: "Long Sword gibt dir direkt AD für frühe Poke-Trades.",
    starter_reason_melee:  "AD für Early-Aggression – Zed will früh dominieren.",
    core: ["Duskblade", "Youmuu's Ghostblade", "Edge of Night"],
    core_reasons: [
      "Invis nach Kill gibt dir Sicherheit um zu fliehen – Lethality macht deine Rotation brutaler.",
      "Lethality und MS beim Aktivieren – perfekt für den Weg zum Ziel.",
      "Spellshield blockt den CC den Gegner auf dich wirft wenn du R benutzt – Pflicht."
    ],
    boots_default: "Ionian Boots",
    boots_vs_ap:   "Mercury's Treads",
    boots_vs_ms:   "Sorcerer's Shoes",
    boots_reason_default: "CDR für mehr R-Availability – du willst R so oft wie möglich.",
    boots_reason_ap:      "Gegen AP-Lanes – Tenacity damit du deine Combo durchführen kannst.",
    boots_reason_ms:      "Wenn du schon viel CDR hast – Serrated für mehr Lethality-Äquivalent.",
    situational: {
      "vs_healing":         { item: "Chempunk Chainsword",reason: "Grievous Wounds für Fighter die viel healen." },
      "vs_shields":         { item: "Serpent's Fang",     reason: "Shields reduzieren – besonders gegen Janna, Lulu, Shields-Support." },
      "vs_tank":            { item: "Lord Dominik's",     reason: "Armor Penetration wenn Gegner zu tankig werden." },
      "vs_ap_burst":        { item: "Maw of Malmortius",  reason: "Shield gegen AP-Burst rettet dich bei einem Fehler." }
    },
    notes: "Zed-Combo: R auf Target, W-Shadow setzen, Q, E, AA, zurück zu Shadow, Q nochmal. Das Timing muss sitzen. Edge of Night blockt den CC den sie auf dich casten wenn du R benutzt – kaufe es immer."
  },

  "Jinx": {
    starter_vs_ranged: "Doran's Blade",
    starter_vs_melee:  "Doran's Blade",
    starter_reason_ranged: "AD und Lifesteal – frühe Sustain für die Lane.",
    starter_reason_melee:  "Blade gibt dir AD-Druck in der frühen Lane.",
    core: ["Kraken Slayer", "Runaan's Hurricane", "Infinity Edge"],
    core_reasons: [
      "True Damage on-hit macht Jinx zu einem ADC der auch Tanks killen kann – Pflicht.",
      "AoE-AA mit Crit – Rockets + Hurricane in Teamfights ist brutal.",
      "Crit-Amp ab 60% – dein Schaden wird im Late Game absolut irre."
    ],
    boots_default: "Berserker's Greaves",
    boots_vs_ap:   "Mercury's Treads",
    boots_vs_ms:   "Plated Steelcaps",
    boots_reason_default: "AS für schnellere AA und das Passive-Reset-Frenzy.",
    boots_reason_ap:      "Gegen viel CC und AP-Support – Tenacity ist wichtig.",
    boots_reason_ms:      "Gegen AA-lastige Bot-Gegner und physische Threats.",
    situational: {
      "vs_tank":            { item: "Lord Dominik's",     reason: "Armor Pen wenn Gegner sehr tankig sind." },
      "vs_healing":         { item: "Mortal Reminder",    reason: "Grievous Wounds + Armor Pen gegen Healing-Comps." },
      "vs_burst":           { item: "Phantom Dancer",     reason: "Crit-Shield rettet dich gegen Assassinen." },
      "late_game":          { item: "Bloodthirster",      reason: "Lifesteal und Shield für Sustain im Late Game." }
    },
    notes: "Jinx ist ein Late-Game-Hypercarry. Spiel safe früh, farm gut, und dann explodierst du ab 3 Items. Dein Passive gibt dir Frenzy bei jedem Kill/Assist – nutze das momentum nach First Blood."
  },

  "Thresh": {
    starter_vs_ranged: "Doran's Shield",
    starter_vs_melee:  "Doran's Shield",
    starter_reason_ranged: "Support braucht Sustain – Shield hält dich präsent.",
    starter_reason_melee:  "Shield für Sustain in der Bot-Lane.",
    core: ["Locket of the Iron Solari", "Redemption", "Zeke's Convergence"],
    core_reasons: [
      "Team-Shield aktiv – rettet im Teamfight mehrere Leute gleichzeitig.",
      "AoE-Heal aktiv – perfekt nach einem Engage wenn alle Schaden nehmen.",
      "Gibt deinem ADC Slow und Burn-Schaden wenn du ihn enchanted – synergt mit Q-Hook."
    ],
    boots_default: "Ionian Boots",
    boots_vs_ap:   "Mercury's Treads",
    boots_vs_ms:   "Mobility Boots",
    boots_reason_default: "CDR für mehr Hook-Availability – du willst Q so oft wie möglich.",
    boots_reason_ap:      "Gegen AP-Supports – Tenacity damit du nicht ewig im CC hängst.",
    boots_reason_ms:      "Wenn du viel roamen willst – Mobility Boots für schnelles Roaming.",
    situational: {
      "vs_poke":            { item: "Locket of the Iron Solari", reason: "Shield-Active hilft gegen Poke-Lanes." },
      "vs_healing":         { item: "Redemption",         reason: "AoE-Deny im Teamfight." },
      "tank_thresh":        { item: "Gargoyle Stoneplate", reason: "Wenn du Tank-Thresh spielst – massive HP im Fight." }
    },
    notes: "Thresh ist einer der mechanisch schwierigsten Supports. Dein Q-Hook ist alles – miss ihn nicht. Nutze Lantern um deinen ADC zu retten oder als Engage-Tool. Sammel Souls für passiven Armor."
  }
};

// Fallback für Champs ohne spezifischen Build
function getGenericBuild(champName) {
  const champ = CHAMPION_DATA[champName];
  if (!champ) return null;

  const isAP = champ.dmgType === 'magic';
  const isAD = champ.dmgType === 'physical';
  const isMixed = champ.dmgType === 'mixed';
  const isTank = champ.roles.includes('tank');
  const isAssassin = champ.roles.includes('assassin');
  const isSupport = champ.roles.includes('support');
  const isMarksman = champ.roles.includes('marksman');

  if (isSupport) return {
    starter_vs_ranged: "Doran's Shield", starter_vs_melee: "Doran's Shield",
    starter_reason_ranged: "Shield gibt dir Sustain in der Bot-Lane.",
    starter_reason_melee: "Shield für Sustain als Support.",
    core: ["Locket of the Iron Solari", "Redemption", "Zhonya's Hourglass"],
    core_reasons: ["Team-Shield für Teamfights.", "AoE-Heal nach Engage.", "Stasis als Notausgang."],
    boots_default: "Ionian Boots", boots_vs_ap: "Mercury's Treads", boots_vs_ms: "Mobility Boots",
    boots_reason_default: "CDR für Abilities.", boots_reason_ap: "Tenacity gegen CC.", boots_reason_ms: "Roaming-Boots.",
    situational: {}, notes: `${champName} als Support – fokussiere dich auf Peel und Engage für dein Team.`
  };

  if (isMarksman) return {
    starter_vs_ranged: "Doran's Blade", starter_vs_melee: "Doran's Blade",
    starter_reason_ranged: "AD und Lifesteal für die Bot-Lane.", starter_reason_melee: "Blade für frühen AD-Druck.",
    core: isAP ? ["Nashor's Tooth","Shadowflame","Rabadon's Deathcap"] : ["Kraken Slayer","Infinity Edge","Lord Dominik's"],
    core_reasons: isAP ? ["On-Hit AP und AS.", "AP und Magic Pen.", "Massiver AP-Multiplikator."]
                       : ["True Damage gegen Tanks.", "Crit-Amp ab 60%.", "Armor Penetration gegen Tanks."],
    boots_default: "Berserker's Greaves", boots_vs_ap: "Plated Steelcaps", boots_vs_ms: "Mercury's Treads",
    boots_reason_default: "AS für mehr DPS.", boots_reason_ap: "Armor gegen physische Threats.", boots_reason_ms: "Tenacity gegen CC.",
    situational: { "vs_healing": { item: "Mortal Reminder", reason: "Grievous Wounds gegen Healing." }},
    notes: `${champName} als Marksman – farm safe früh und eskaliere ab 3 Items.`
  };

  if (isTank) return {
    starter_vs_ranged: "Doran's Shield", starter_vs_melee: "Doran's Shield",
    starter_reason_ranged: "Tank braucht Sustain.", starter_reason_melee: "Shield für defensiven Start.",
    core: ["Jak'Sho","Gargoyle Stoneplate","Warmog's Armor"],
    core_reasons: ["Scaliert mit allen Resists.", "Active für massiv HP im Teamfight.", "HP-Regen zwischen Fights."],
    boots_default: "Plated Steelcaps", boots_vs_ap: "Mercury's Treads", boots_vs_ms: "Plated Steelcaps",
    boots_reason_default: "Armor für physische Threats.", boots_reason_ap: "MR und Tenacity.", boots_reason_ms: "Armor Standard.",
    situational: { "vs_healing": { item: "Thornmail", reason: "Grievous Wounds on-hit." }},
    notes: `${champName} als Tank – sei Frontline und initiate Teamfights.`
  };

  if (isAssassin && isAP) return {
    starter_vs_ranged: "Doran's Ring", starter_vs_melee: "Doran's Ring",
    starter_reason_ranged: "AP für frühen Burst.", starter_reason_melee: "Ring gibt dir AP-Druck.",
    core: ["Luden's Tempest","Shadowflame","Rabadon's Deathcap"],
    core_reasons: ["Burst und Mobilität.", "Anti-Shield AP.", "Massive AP-Amp."],
    boots_default: "Sorcerer's Shoes", boots_vs_ap: "Mercury's Treads", boots_vs_ms: "Ionian Boots",
    boots_reason_default: "Magic Pen für mehr Burst.", boots_reason_ap: "Tenacity.", boots_reason_ms: "CDR.",
    situational: { "vs_burst": { item: "Zhonya's Hourglass", reason: "Stasis rettet dich." }},
    notes: `${champName} als AP-Assassin – burst das Ziel und verschwinde.`
  };

  if (isAssassin && isAD) return {
    starter_vs_ranged: "Long Sword", starter_vs_melee: "Long Sword",
    starter_reason_ranged: "AD für frühe Trades.", starter_reason_melee: "Long Sword für Aggression.",
    core: ["Duskblade","Youmuu's Ghostblade","Edge of Night"],
    core_reasons: ["Invis nach Kill.", "Lethality und Speed.", "Spellshield gegen CC."],
    boots_default: "Ionian Boots", boots_vs_ap: "Mercury's Treads", boots_vs_ms: "Ionian Boots",
    boots_reason_default: "CDR für mehr Ult-Availability.", boots_reason_ap: "Tenacity.", boots_reason_ms: "CDR standard.",
    situational: { "vs_shields": { item: "Serpent's Fang", reason: "Anti-Shield." }},
    notes: `${champName} als AD-Assassin – picke einzelne Targets wenn sie isoliert sind.`
  };

  // Generic Fighter
  return {
    starter_vs_ranged: "Doran's Shield", starter_vs_melee: "Doran's Blade",
    starter_reason_ranged: "Shield gegen Poke.", starter_reason_melee: "Blade für frühe Aggression.",
    core: isAP ? ["Riftmaker","Nashor's Tooth","Rabadon's Deathcap"] : ["Trinity Force","Sterak's Gage","Death's Dance"],
    core_reasons: isAP ? ["AP und Sustain.", "On-Hit AP.", "Massive AP-Amp."]
                       : ["Spellblade für Burst.", "Shield gegen Burst.", "Delay Damage für Sustain."],
    boots_default: "Plated Steelcaps", boots_vs_ap: "Mercury's Treads", boots_vs_ms: "Boots of Swiftness",
    boots_reason_default: "Armor für physische Lanes.", boots_reason_ap: "MR und Tenacity.", boots_reason_ms: "Gegen Kite.",
    situational: { "vs_healing": { item: "Chempunk Chainsword", reason: "Grievous Wounds." }},
    notes: `${champName} als Fighter – mix aus Damage und Durability.`
  };
}
