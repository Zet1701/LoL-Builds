// Build-Datenbank v3
// Jeder Champ: starter, 6 Core-Items mit Reasons, Boots-Logik,
// situational, alt_build_responses (wenn Gegner abweicht), coaching

const CHAMPION_BUILDS = {

  "Volibear": {
    starter_vs_ranged: "Long Sword",
    starter_vs_melee:  "Doran's Blade",
    starter_reason_ranged: "Gegen Ranged-Gegner (Teemo, Jayce, Quinn) startest du mit Long Sword – gibt dir AD für frühe Trades wenn du mal rankommst. Doran's ist raus aus dem Spiel.",
    starter_reason_melee:  "Gegen Melee-Matchups hast du mit Voli früh Druck – Blade gibt dir AD, HP und etwas Lifesteal.",
    core: [
      { name:"Sunfire Aegis",       reason:"Dein Pflicht-Item #1. Der AoE-Burn skaliert mit HP – je mehr HP du hast, desto mehr Schaden machst du. Im Extended Fight wirst du zur wandelnden Feuerwelle." },
      { name:"Sterak's Gage",       reason:"Gibt dir einen Shield wenn du burst bekommst – absolut wichtig weil du als Initiator immer als erstes Schaden nimmst. Der Shield skaliert mit deiner HP." },
      { name:"Titanic Hydra",       reason:"AoE-Schaden basierend auf deiner HP – jetzt profitieren BEIDE Damage-Items von deiner HP. Dein normaler AA dealt jetzt deutlich mehr Schaden in der Masse." },
      { name:"Warmog's Armor",      reason:"Massive HP damit Sunfire und Titanic noch stärker werden. Außerdem: du kannst zwischen Fights sehr schnell regenerieren wenn du genug HP hast." },
      { name:"Dead Man's Plate",    reason:"Armor + HP + passive Speed zwischen Fights. Du willst an mobile Gegner rankommen – Dead Man's hilft dir beim Initiieren und gibt dir mehr Durability." },
      { name:"Gargoyle Stoneplate", reason:"Dein Teamfight-Abschluss. Active verdoppelt deine HP kurz – aktiviere es genau wenn du mit R reingesprungen bist und alle auf dich fokussieren." }
    ],
    boots_default: "Plated Steelcaps",
    boots_vs_ap:   "Mercury's Treads",
    boots_vs_kite: "Boots of Swiftness",
    boots_reason_default: "Steelcaps gegen physische Top-Laner und AA-lastige Matchups – standard.",
    boots_reason_ap:      "Gegen 3+ AP-Champs oder viel CC – Mercury's Treads geben dir MR und Tenacity damit du nicht ewig im CC steckst.",
    boots_reason_kite:    "Gegen Teemo, Quinn, Jayce, Vayne – Swiftboots für Slow-Reduzierung damit du überhaupt rankommst.",
    situational: [
      { trigger:"vs_healing",    item:"Thornmail",         reason:"Gegen Healing-Champions (Aatrox, Tryndamere, Soraka, Warwick) – Thornmail appliert Grievous Wounds on-hit und du bist fast immer im Nahkampf." },
      { trigger:"vs_crit_adc",   item:"Randuin's Omen",    reason:"Wenn der ADC und andere Crit-Champs das Match dominieren – Randuin's reduziert ihren Crit-Schaden um 20% passiv." },
      { trigger:"vs_ap_heavy",   item:"Force of Nature",   reason:"Bei 3+ AP-Champs – gibt MR und bonus MS wenn du von Spells getroffen wirst. Besser als Spirit Visage wenn du keinen eigenen Sustain hast." },
      { trigger:"vs_tanks",      item:"Divine Sunderer",   reason:"Wenn Gegner sehr tankig sind – ersetzt Dead Man's Plate und gibt dir Armor-Shred plus Sustain nach jedem Spell." },
    ],
    alt_build_responses: {
      ap_voli: {
        trigger: "Riftmaker|Nashor's Tooth|Rabadon",
        heading: "Voli geht AP-Build",
        response: "Wenn Volibear AP geht, fokussiert er seinen Q-Dash und R auf maximalen AP-Burst. Du erkennst es an Riftmaker oder Nashor's Tooth als erstem Item. In dem Fall: bau Steelcaps + früh Hollow Radiance – das gibt dir MR und reflektiert Magic Damage. Er wird dich mit Q + R-Combo bursten wollen, also steh nicht alleine."
      }
    },
    coaching: {
      early: "Early Game (Level 1-6): Voli ist kein Early-Bully gegen Ranged-Matchups. Spiel defensiv, farm unter Tower wenn nötig. Dein Ziel ist Level 6 – dann hast du mit R plötzlich Kill-Threat. Lass Teemo oder Jayce dich poken ohne zu antworten – warte auf den richtigen Moment.",
      mid:   "Mid Game (nach 1. Item): Sobald du Sunfire hast, wirst du im Extended Fight stärker. Jetzt kannst du Skirmishes eingehen. Dein Jungler kommt – warte auf ihn für den First Kill. Nach First Blood: Push Lane, nimm Plating, dann roam zu Mid wenn möglich.",
      late:  "Late Game (3+ Items): Du bist jetzt Teamfight-Initiator. Dein Job: R in die Backline, Sterak's Shield absorbiert den Burst, Sunfire + Titanic brennen alles um dich. NICHT zu früh rein – warte auf einen Engage von deinem Support oder Jungler und folge direkt danach.",
      teamfight: "Im Teamfight: Ziel immer den ADC oder Mid-Laner – nicht den Tank. Aktiviere Gargoyle Stoneplate genau wenn du reingesprungen bist und alle auf dich schießen. Wenn dein Team dann reinkommt, ist der Fight oft gewonnen.",
      sidelane: "Sidelane vs Teamfight: Bei Voli-Matchups gegen Split-Pusher (Tryndamere, Fiora, Yorick) – wenn du die Lane verlierst, ruf dein Team zum Teamfight. Du bist Teamfight stärker als Sidelane. Verlier die Lane, gewinn das Spiel."
    }
  },

  "Garen": {
    starter_vs_ranged: "Long Sword",
    starter_vs_melee:  "Doran's Blade",
    starter_reason_ranged: "Long Sword gegen Ranged – gibt dir AD wenn du mal rankommst. Doran's ist nicht mehr im Spiel.",
    starter_reason_melee:  "Doran's Blade für frühe Aggression – du dominierst die meisten Melee-Matchups early.",
    core: [
      { name:"Trinity Force",      reason:"Spellblade auf deinem Q (Silence + AD-Burst) macht jeden Trade massiv. Außerdem AS, MS und CD-Reduction. Pflicht-Item für Garen." },
      { name:"Dead Man's Plate",   reason:"Speed + Armor + HP – du wirst zur schnellen Walze. Besonders wichtig gegen Kite-Matchups: Dead Man's gibt dir passive MS die du in Richtung Feinde nutzt." },
      { name:"Sterak's Gage",      reason:"Shield wenn du burst bekommst – überlebenswichtig weil du immer als erster reingehst. Shield skaliert mit HP." },
      { name:"Force of Nature",    reason:"Gegen Magic Damage im Gegnerteam – gibt MR und bonus MS. Wenn das Gegnerteam physisch lastig ist, ersetze durch Frozen Heart." },
      { name:"Randuin's Omen",     reason:"Gegen ADC-lastiges Team – reduziert Crit-Schaden passiv um 20%. Wenn kein ADC ein Problem ist, ersetze durch Warmog's für mehr HP-Regen." },
      { name:"Warmog's Armor",     reason:"Massiv HP für mehr Durability im späten Spiel. Mit Garen's passivem Regen und Warmog's kannst du nach einem Fight sehr schnell wieder full HP gehen." }
    ],
    boots_default: "Plated Steelcaps",
    boots_vs_ap:   "Mercury's Treads",
    boots_vs_kite: "Boots of Swiftness",
    boots_reason_default: "Armor gegen physische Top-Laner – Standard-Wahl für Garen.",
    boots_reason_ap:      "Gegen AP Top oder viel CC im Gegnerteam – Tenacity damit dein E nicht unterbrochen wird.",
    boots_reason_kite:    "Gegen Teemo, Quinn oder andere Kite-Champions – du MUSST dran bleiben, Swiftboots helfen mit Slow-Reduzierung.",
    situational: [
      { trigger:"vs_healing",    item:"Chempunk Chainsword", reason:"Gegen Fighters die viel healen (Aatrox, Tryndamere) – Grievous Wounds on-hit. Kaufe es als 3. oder 4. Item." },
      { trigger:"vs_ap_heavy",   item:"Spirit Visage",       reason:"Gegen 3+ AP-Champs – Spirit Visage boosted Garens passiven Regen massiv zusätzlich zum MR." },
      { trigger:"vs_tanks",      item:"Divine Sunderer",     reason:"Statt Trinity gegen sehr tankige Gegner – Armor-Shred macht dich zum Tank-Killer." },
      { trigger:"split_push",    item:"Ravenous Hydra",      reason:"Wenn du Split-Push-Strategie fährst – Waveclear und Sustain für konstanten Druck in der Sidelane." },
    ],
    alt_build_responses: {
      tank_teemo: {
        trigger: "Sunfire|Jak'Sho|Thornmail",
        heading: "Teemo geht Tank",
        response: "Tank-Teemo ist selten aber existiert. Du erkennst ihn an Sunfire oder Jak'Sho. In dem Fall: Teemo dealt weniger Burst aber ist schwerer zu töten. Dein Build ändert sich kaum – du brauchst aber Lord Dominik's statt Force of Nature wenn er zu tankig wird."
      }
    },
    coaching: {
      early: "Early Game: Garen ist stark in Level 1-6 Melee-Matchups. Nutze Q (Silence) zum Initiieren – der Silence verhindert dass der Gegner Spells castet während du E spinnst. Gegen Ranged: farm defensiv und warte auf Fehler. Wenn sie zu nah kommen: Q-Silence, E-Spin, dann weg.",
      mid:   "Mid Game: Nach Trinity Force bist du ein Dueling-Monster. Suche 1v1 Fights wenn der Gegner kein Summoner hat. Push Lane nach Kill, nimm Plates. Wichtig: Garen hat kein Escape – overcommen niemals alleine ohne Vision.",
      late:  "Late Game: Dein R (Demacian Justice) macht True Damage – nutze es als Finisher wenn Gegner unter 25-30% HP ist. Im Teamfight: focus immer den am niedrigsten stehenden Target mit vollen Stacks. Tanky Gegner bekommen kein R – R ist für Kills, nicht für Tanks.",
      teamfight: "Im Teamfight: Q den gefährlichsten Caster (Silence 1.5 Sekunden ist extrem), dann E-Spin in der Masse. Du machst AoE-Schaden mit E – bleib in der Gruppe. R auf den niedrigsten Gegner. Aktiviere Gargoyle Stoneplate wenn alle auf dich fokussieren.",
      sidelane: "Sidelane: Garen ist ein starker Split-Pusher weil er schnell farmt und gut 1v1 fightet. Wenn du die Lane gewinnst: push Tower, recall, dann wieder push. Wenn Jungler kommt: E-Spin für AoE. Wenn du 1v2 bist: weg – du hast kein Mobility-Escape."
    }
  },

  "Teemo": {
    starter_vs_ranged: "Amplifying Tome",
    starter_vs_melee:  "Doran's Ring",
    starter_reason_ranged: "Amplifying Tome für frühen AP-Poke-Schaden. Du outrangst fast alles – nutz das.",
    starter_reason_melee:  "Doran's Ring gegen Melee – HP und AP damit du überlebst und Schaden machst.",
    core: [
      { name:"Nashor's Tooth",      reason:"Absolutes Pflicht-Item #1. Jeder AA appliert AP-Schaden on-hit UND dein Poison. Mit Nashor's wird jeder Auto-Attack zur Giftspritze. AS macht dich schneller beim Applieren." },
      { name:"Shadowflame",         reason:"AP + Magic Penetration gegen Targets mit wenig oder niedrigem Shield. Macht deinen Burst durch Q-Blind + AA deutlich stärker." },
      { name:"Rabadon's Deathcap",  reason:"Multipliziert deinen gesamten AP um 35% – kaufe es immer als 3. Item wenn du schon 200+ AP hast. Dein Schaden explodiert damit." },
      { name:"Void Staff",          reason:"Wenn Gegner anfangen MR zu bauen (was sie gegen dich tun werden) – 40% Magic Penetration ignoriert den größten Teil ihres MR." },
      { name:"Zhonya's Hourglass",  reason:"Stasis rettet dich gegen Assassinen die auf dich springen (Zed, Qiyana, Talon). Außerdem Armor gegen physische Threats. Kaufe es als 3. oder 4. Item wenn nötig." },
      { name:"Rylai's Crystal Scepter", reason:"Jeder AP-Hit slowt den Gegner – dein Poison slowt konstant. Das macht Teemo zum mobilen Control-Mage der Gegner in deinen Mushrooms lockt." }
    ],
    boots_default: "Sorcerer's Shoes",
    boots_vs_ap:   "Mercury's Treads",
    boots_vs_kite: "Sorcerer's Shoes",
    boots_reason_default: "Magic Penetration macht jeden Poison-Tick, jeden AA und jeden Mushroom stärker.",
    boots_reason_ap:      "Wenn du selbst von AP-Assassinen verfolgt wirst – Tenacity damit du entkommen kannst.",
    boots_reason_kite:    "Sorcerer's ist fast immer richtig für Teemo.",
    situational: [
      { trigger:"vs_mr_stack",   item:"Void Staff",            reason:"Wenn Gegner massiv MR bauen – wird dein Pflicht-Item früher (als 3. statt 4.)." },
      { trigger:"vs_burst",      item:"Zhonya's Hourglass",    reason:"Gegen Assassinen – wird dein Pflicht-Item früher (als 3. statt 5.)." },
      { trigger:"vs_cc",         item:"Banshee's Veil",        reason:"Spellblock blockt den ersten CC-Spell – nützlich gegen Blitzcrank-Hook oder Lux-Bind." },
      { trigger:"on_hit_build",  item:"Guinsoo's Rageblade",   reason:"On-Hit Build-Variante: Nashor's + Guinsoo's + Wit's End – macht jeden AA zu einem Multi-Hit Giftangriff. Besonders stark gegen Tanks." },
    ],
    alt_build_responses: {
      tank_teemo: {
        trigger: "Sunfire|Jak'Sho|Frozen Heart",
        heading: "Tank-Teemo erkannt",
        response: "Tank-Teemo ist eine echte Variante. Er baut Sunfire Aegis als erstes Item statt Nashor's. Er macht weniger Burst-Schaden, ist aber deutlich schwerer zu töten. Dein Counter: Thornmail wenn du tanky bist, oder Lord Dominik's wenn du AD-Damage dealst. Sein Gift tickt trotzdem – nutze Vision-Control um seine Mushrooms zu finden."
      },
      onhit_teemo: {
        trigger: "Guinsoo's|Wit's End|Blade of the Ruined King",
        heading: "On-Hit Teemo erkannt",
        response: "On-Hit Teemo baut Nashor's + Guinsoo's Rageblade und fokussiert AA-Speed. Jeder AA triggert mehrfach das Poison. Besonders stark gegen Tanks. Counter: Plated Steelcaps früh, dann Randuin's Omen. Bleib nicht in AA-Range – Teemo darf dich nicht kiten."
      }
    },
    coaching: {
      early: "Early Game: Teemo ist einer der stärksten Level-1-Poke Champions. Nutze Q (Blind) aktiv – der Blind blockiert alle AA-basierten Fähigkeiten (Fiora W, Tryndamere R, Garen E). Halte immer etwas Abstand. Wenn du zu nah rankommst: Q-Blind sofort casten, dann AAen und wegbewegen.",
      mid:   "Mid Game: Sobald du Nashor's hast, wirst du zum Damage-Threat. Platz Mushrooms an: Dragon/Baron-Zugang, Büschen in der Lane, Kreuzungen. Mushrooms sind deine passive Goldmine – Gegner die drauftreten füllen dein Gold. Nach First Tower: roam zu Mid und platz Mushrooms im River.",
      late:  "Late Game: Dein Job ist nicht Teamfight – es ist Zone-Control. Platz 15-20 Mushrooms strategisch, dann fighte. Gegner die durch dein Mushroom-Feld laufen nehmen 40% HP Schaden. Im Teamfight: stay far back, AA aus sicherer Distanz, Q den ADC wenn er sich nähert.",
      teamfight: "Im Teamfight: Du bist kein Frontliner. Bleib 500+ Units weg. Deine Aufgabe: Q den gefährlichsten AA-Champion (ADC, Tryndamere, Fiora) damit er nichts tut. Dann AA spammen. Wenn ein Assassine auf dich springt: Zhonya's Stasis aktivieren.",
      sidelane: "Sidelane: Teemo ist exzellenter Split-Pusher. Du kannst die meisten Champs 1v1 beatin wenn du deine Distance hälst. Wenn Gegner 1v2 kommen: kite durch deine eigenen Mushrooms. Sie werden Schaden nehmen, du nicht. Weise Mushroom-Positionen sind: Bushes, Tribush, hinter dem Tower."
    }
  },

  "Darius": {
    starter_vs_ranged: "Long Sword",
    starter_vs_melee:  "Doran's Blade",
    starter_reason_ranged: "Long Sword gibt dir AD für die wenigen Momente wo du rankommst.",
    starter_reason_melee:  "Doran's Blade für frühe Dominanz – Darius gewinnt die meisten Melee-Matchups early.",
    core: [
      { name:"Trinity Force",       reason:"Spellblade-Proc auf W/Q ist brutal – jeder erste AA nach einem Spell macht massiven Bonus-Schaden. AS und CD-Reduction sind auch perfekt für Darius." },
      { name:"Sterak's Gage",       reason:"Shield wenn du burst bekommst – wichtig weil du als Initiator immer Schaden nimmst. Skaliert mit HP." },
      { name:"Dead Man's Plate",    reason:"Speed + Armor. Darius hat kein Dash und leidet gegen Kite – Dead Man's gibt dir die Mobilität die du brauchst um dran zu bleiben." },
      { name:"Ravenous Hydra",      reason:"AoE-Waveclear und Omnivamp (Healing) nach jedem Spell. Du kannst damit mehrere Minion-Waves sofort clearen und heilst dich im Fight gleichzeitig." },
      { name:"Force of Nature",     reason:"Gegen AP-Heavy Teams – MR und bonus MS. Wenn das Gegnerteam physisch lastig ist, ersetze durch Frozen Heart gegen AS-basierte Champs." },
      { name:"Warmog's Armor",      reason:"Massive HP für Late-Game-Durability. Mehr HP = mehr Sterak's-Shield = mehr Überleben als Frontliner." }
    ],
    boots_default: "Plated Steelcaps",
    boots_vs_ap:   "Mercury's Treads",
    boots_vs_kite: "Boots of Swiftness",
    boots_reason_default: "Armor für physische Top-Lane-Matchups.",
    boots_reason_ap:      "Gegen AP-Lanes – Tenacity damit dein E-Pull nicht mit einem CC unterbrochen wird.",
    boots_reason_kite:    "Gegen sehr mobile Kite-Champs – Swiftboots mit Slow-Reduzierung.",
    situational: [
      { trigger:"vs_healing",   item:"Chempunk Chainsword", reason:"Aatrox, Tryndamere, Warwick – Grievous Wounds früh kaufen (als 2. oder 3. Item) um ihren Sustain zu countern." },
      { trigger:"vs_tanks",     item:"Divine Sunderer",     reason:"Statt Trinity gegen sehr tankige Gegner – Armor-Shred + Sustain nach Spells." },
      { trigger:"vs_ap_burst",  item:"Maw of Malmortius",   reason:"Shield gegen AP-Burst rettet dich wenn du einen Fehler machst. Kaufe es gegen Assassinen wie Akali oder Katarina." },
      { trigger:"split_push",   item:"Ravenous Hydra",      reason:"Für Split-Push: Waveclear + Sustain + AoE-Schaden in 1v1-Fights." },
    ],
    alt_build_responses: {},
    coaching: {
      early: "Early Game: Stack Bleed auf 5, dann R (Noxian Guillotine). Das ist Darius' ganze Strategie – und sie funktioniert. E-Pull aus Bushes wenn möglich, dann Q am äußersten Ring (dort heilt er), dann W-Slow, dann AA bis 5 Stacks, dann R. Lass Gegner niemals mit 4 Stacks entkommen.",
      mid:   "Mid Game: Nach erstem Kill startest du Snowball. Push Tower, recall, dann sofort zurück. Wenn dein Jungler kommt: du hast mit 5 Stacks + R guaranteed Kill auf die meisten Top-Laner. Warte auf E-Pull-Range, dann combo.",
      late:  "Late Game: Dein R refresht bei jedem Kill. Das macht Darius zum Pentakill-Champion in Teamfights wenn du einmal anfängst. Ziel: immer den niedrigsten Gegner mit R finishen, dann sofort nächsten. Bleib nicht zu weit hinten – du brauchst Melee-Range.",
      teamfight: "Im Teamfight: Dein Job ist der erste Engage auf einen Squishy. E-Pull den ADC oder Mid raus, 5 Stacks aufbauen, R. Dann chain-R auf den nächsten. Mit Ravenous Hydra und Sterak's überlebst du auch unter fokus. Aktiviere Gargoyle wenn alle auf dich schießen.",
      sidelane: "Sidelane: Darius ist einer der besten 1v1 Top-Laner im Spiel. Wenn Jungler kommt: du hast meistens 2v2-Vorteil mit E-Pull. Wenn du die Lane verlierst: wave pushen und rauf zu Teamfights – dort bist du stärker."
    }
  },

  "Jinx": {
    starter_vs_ranged: "Doran's Blade",
    starter_vs_melee:  "Doran's Blade",
    starter_reason_ranged: "Doran's Blade für frühe Lane-Sustain und AD-Druck.",
    starter_reason_melee:  "Blade für AD und Lifesteal – frühe Trades in der Bot-Lane.",
    core: [
      { name:"Kraken Slayer",        reason:"True Damage on every 3rd hit macht Jinx zum ADC der sowohl Tanks als auch Squishies killt. Pflicht-Item – gibt dir den Damage gegen alles." },
      { name:"Infinity Edge",        reason:"Ab 60% Crit wird dein Crit-Schaden um 35% verstärkt. In Kombination mit Kraken bist du eine Glaskanone die alles auflöst." },
      { name:"Runaan's Hurricane",   reason:"AoE-AA in Teamfights – deine Rockets (W) schon AoE, aber Hurricane macht auch deine normalen AAs AoE. In Teamfights dealst du damit auf 3 Targets gleichzeitig." },
      { name:"Lord Dominik's",       reason:"Armor-Penetration wenn Gegner Tank-Items bauen. Gibt außerdem bonus Schaden gegen Targets mit höherer Max-HP als du. Fast immer sinnvoll als 4. Item." },
      { name:"Phantom Dancer",       reason:"Crit + AS + Shield gegen One-Shot-Burst. Der Shield rettet dich wenn ein Assassine springt. Alternativ wenn du schon viel Crit hast." },
      { name:"Bloodthirster",        reason:"Massiv Lifesteal und ein Overshield für Sustain im Late Game. Macht dich im Extended Teamfight schwerer zu töten." }
    ],
    boots_default: "Berserker's Greaves",
    boots_vs_ap:   "Plated Steelcaps",
    boots_vs_kite: "Berserker's Greaves",
    boots_reason_default: "AS für schnellere AA und das Passive-Frenzy-Reset nach Kill.",
    boots_reason_ap:      "Gegen physische Threats oder AA-lastige Junglers die dich anspringen – Steelcaps.",
    boots_reason_kite:    "Berserker's ist fast immer die richtige Wahl für Jinx.",
    situational: [
      { trigger:"vs_healing",    item:"Mortal Reminder",       reason:"Grievous Wounds + Armor Pen in einem Item – gegen Healing-Heavy Comps (Soraka, Aatrox, Yuumi)." },
      { trigger:"vs_burst",      item:"Immortal Shieldbow",    reason:"Statt Kraken wenn Assassinen ein Problem sind – der Shield gibt dir eine zweite Chance." },
      { trigger:"vs_tank_heavy", item:"Blade of the Ruined King", reason:"Gegen Full-Tank-Comps – BotRK dealt % max HP Schaden und gibt AS." },
      { trigger:"late_game",     item:"Rapid Firecannon",      reason:"Für maximale Sicherheit: extended Range für den ersten Crit-Shot. Kannst du sicher von weiter hinten starten." },
    ],
    alt_build_responses: {},
    coaching: {
      early: "Early Game: Jinx ist kein Early-Bully. Farm sicher hinter deinem Support. Verliere keine HP für nichts. Dein Passive (Get Excited!) macht dich nach Kill/Assist extrem schnell – warte auf das erste Kill und dann eskaliere. Minigun für Lane-Sustain, Rocket für Poke wenn Mana reicht.",
      mid:   "Mid Game: Nach Kraken Slayer bist du ein Damage-Threat. Suche Teamfights in der Mid-Lane wenn möglich. Push Objectives nach Kill. Wichtig: Jinx hat kein Escape – steh immer hinter deinem Team und niemals alleine im River.",
      late:  "Late Game: Du bist der Late-Game-Hypercarry. 3 Items = du one-shottest Squishies, 2-shottest Tanks. Dein R (Super Mega Death Rocket) hat globale Range und skaliert mit missender HP – nutze es auf low-HP Gegner in anderen Lanes für einen Kill.",
      teamfight: "Im Teamfight: Positon dich HINTER deinem Team, max range. Nutze Rockets (W) für AoE-Poke bevor der Fight beginnt. Sobald ein Gegner stirbt: dein Passive gibt dir Frenzy – nutze diese Fenstere aggressiv. Zed oder andere Assassinen: Phantom Dancer Shield + kite backwards.",
      sidelane: "Sidelane: Jinx ist schwach in Sidelane 1v1. Wenn du Sidelane halten musst: push Wave, hol Dir Tower-Damage, dann zurück zu deinem Team. Niemals alleine kämpfen ohne Summs/Support."
    }
  },

  "Yasuo": {
    starter_vs_ranged: "Long Sword",
    starter_vs_melee:  "Doran's Blade",
    starter_reason_ranged: "Long Sword für frühe AD-Trades wenn du durch Minions dashen kannst.",
    starter_reason_melee:  "Doran's Blade für frühe Aggression – du willst Level 2/3 Fights gewinnen.",
    core: [
      { name:"Trinity Force",       reason:"Spellblade macht deinen ersten AA nach Q brutal. AS für schnellere Q-Stacks. Pflicht-Item #1." },
      { name:"Infinity Edge",       reason:"Ab 60% Crit explodiert dein Schaden. Yasuo hat doppelte Crit-Chance – du brauchst nur 2 Crit-Items für 60%." },
      { name:"Phantom Dancer",      reason:"Crit-Chance + AS + Shield. Der Shield rettet dich einmal gegen Burst. Bringt dich auf 60% Crit mit Infinity Edge." },
      { name:"Death's Dance",       reason:"Verzögert eingehenden Schaden und gibt Armor + CDR. Macht dich deutlich tankiger im Extended Fight ohne reine Tank-Items zu brauchen." },
      { name:"Bloodthirster",       reason:"Lifesteal + Overshield für Sustain im Late Game. Wenn du am Kiten bist und AAst macht dir der Lifesteal zu schaffen." },
      { name:"Sterak's Gage",       reason:"Shield bei hohem Burst – rettet dich wenn du einen Fehler machst und zu viel Schaden nimmst auf einmal. HP macht Death's Dance effektiver." }
    ],
    boots_default: "Plated Steelcaps",
    boots_vs_ap:   "Mercury's Treads",
    boots_vs_kite: "Ionian Boots",
    boots_reason_default: "Armor für physische Top-Lane-Matchups.",
    boots_reason_ap:      "Gegen AP Mid oder Top – Tenacity damit dein E funktioniert.",
    boots_reason_kite:    "Wenn du viel roamen willst – mehr CDR für häufigere Q-Stacks.",
    situational: [
      { trigger:"vs_healing",    item:"Chempunk Chainsword",   reason:"Grievous Wounds gegen Sustain-Fighter. Kaufe es als 3. Item wenn Healing ein Problem ist." },
      { trigger:"vs_burst",      item:"Sterak's Gage",         reason:"Wird früheres Item (als 3.) wenn du zu viel Burst bekommst." },
      { trigger:"vs_poke",       item:"Ravenous Hydra",        reason:"Waveclear + Sustain wenn du unter Poke leidest und nicht an den Gegner rankommst." },
      { trigger:"split_push",    item:"Ravenous Hydra",        reason:"Für Split-Push: Waveclear damit du schnell Towers nehmen kannst." },
    ],
    alt_build_responses: {},
    coaching: {
      early: "Early Game: Yasuo ist Level-1-2 schwach. Level 3 mit E ist dein erster Power-Spike – dann kannst du durch Minions dashen und Q-Stacks aufbauen. Nutze Bushes für Wind Wall um Poke zu blocken. Miss niemals Q-Tornado für den Knockup – das ist dein kompletter Combo-Enabler.",
      mid:   "Mid Game: Koordiniere Knockup mit deinem Jungler – Yasuo + jeder Champion mit einem Knockup (Malphite, Jarvan, Gragas) ist ein instant-Win-Combo. Dash durch Minions nie in einem Zug – behalte immer einen Dash übrig für Escape.",
      late:  "Late Game: Du bist ein Carry der von Knockups anderer Champs profitiert. Wenn Jungler oder Support Knockup hat: kommuniziere, dann instant-R nach dem Knockup. Dein R macht alle Gegner airborne = mehr Combo-Damage.",
      teamfight: "Im Teamfight: Nutze Wind Wall um ADC-Projektile zu blocken – das kann einen Teamfight alleine drehen. Position dich mit E durch Minions auf die Backline, dann Q-Stack aufbauen, Knockup, R. Immer zuerst die Squishies.",
      sidelane: "Sidelane: Yasuo ist starker 1v1 Split-Pusher mit Mobility durch E. Wenn du die Lane verlierst: spiele um Roams in die Midlane. Wind Wall in der Sidelane blockt Jungle-Ganks aus dem River."
    }
  },

  "Zed": {
    starter_vs_ranged: "Long Sword",
    starter_vs_melee:  "Long Sword",
    starter_reason_ranged: "Long Sword für frühe Poke-Trades in Mid-Lane.",
    starter_reason_melee:  "Long Sword für aggressive Level-2/3 Plays.",
    core: [
      { name:"Duskblade",           reason:"Invisibility nach Kill gibt dir Sicherheit zum Fliehen. Lethality macht deine Rotation gegen Squishies brutaler. Pflicht-Mythic." },
      { name:"Youmuu's Ghostblade", reason:"Lethality + aktive MS um dein Ziel zu erreichen. Aktiviere es immer VOR dem Engage damit du schnell genug bist." },
      { name:"Edge of Night",       reason:"Spellshield blockt den ersten CC der auf dich gecastet wird wenn du mit R springst. PFLICHT – ohne Edge of Night stirbst du nach dem Engage." },
      { name:"Serpent's Fang",      reason:"Shields – von Janna, Lulu, Karma, Seraphine, Locket – reduziert ihren Shield um 50% wenn du Schaden dealst. Fast immer sinnvoll." },
      { name:"Lord Dominik's",      reason:"Wenn Gegner Armor stacken (Plated Steelcaps + Armor-Items) – Armor Penetration macht deine Lethality effektiver." },
      { name:"Maw of Malmortius",   reason:"Shield gegen AP-Burst rettet dich wenn du einen Fehler machst gegen Mage-heavy Teams. Kaufe es als 3. Item wenn viel AP vorhanden." }
    ],
    boots_default: "Ionian Boots",
    boots_vs_ap:   "Mercury's Treads",
    boots_vs_kite: "Ionian Boots",
    boots_reason_default: "CDR für mehr R-Availability – R ist dein ganzes Kit.",
    boots_reason_ap:      "Gegen AP-Heavy Lanes – Tenacity damit du nach R noch entkommen kannst.",
    boots_reason_kite:    "Ionian ist fast immer richtig für Zed.",
    situational: [
      { trigger:"vs_healing",    item:"Chempunk Chainsword",   reason:"Gegen Fighter die viel healen. Kaufe es nach Duskblade + Edge of Night." },
      { trigger:"vs_shields",    item:"Serpent's Fang",        reason:"Wenn Gegner viele Shield-Supports haben – wird dein 3. Item statt Lord Dominik's." },
      { trigger:"vs_tank",       item:"Lord Dominik's",        reason:"Gegen Armor-Heavy Teams – wird dein 4. Item für Penetration." },
      { trigger:"vs_ap_burst",   item:"Maw of Malmortius",     reason:"Gegen AP-Assassinen wie Akali oder LeBlanc – gibt dir einen Shield der aktiviert wenn du unter 30% HP fällst." },
    ],
    alt_build_responses: {},
    coaching: {
      early: "Early Game: Zed-Combo Level 1-5: W-Shadow hinter Gegner, Q+E for poke, recall shadow. Level 6: W-Shadow seitlich, R auf Target, W-Shadow setzen, Q, E, AA, zurück zu W-Shadow, Q nochmal. Diese Combo musst du blind können. Nutze Bushes für W-Placement.",
      mid:   "Mid Game: Du roamst besser als fast jeder Mid-Laner. Nach einem Kill: push Wave, dann sofort Side-Lane oder Bot-Lane für weitere Kills. Zed hat das Game oft mit 3-4 Kills in 10 Minuten gewonnen.",
      late:  "Late Game: Im Late Game wirst du schwächer weil Tanks Armor bauen. Dein Fokus: ADC und Support one-shotten, nie den Tank angreifen. Wenn du den ADC in 2 Sekunden tötest ist der Teamfight fast gewonnen.",
      teamfight: "Im Teamfight: Warte bis dein Team den Engage macht. Dann R auf den ADC, volle Combo, Duskblade-Invis zum Fliehen. NIEMALS als erster reingehen – du wirst sofort fokussiert. Edge of Night blockt den CC den sie auf dich casten während du im Rückzug bist.",
      sidelane: "Sidelane: Zed ist starker 1v1 Sidelaner. Wenn du 1v2 bist: R auf den squishy, kill ihn, dann flieh mit Duskblade-Invis. Kenne immer deinen nächsten Escape-Route bevor du engagst."
    }
  },

  "Volibear_jungle": {
    starter_vs_ranged: "Long Sword",
    starter_vs_melee:  "Long Sword",
    starter_reason_ranged: "Im Jungle startest du mit Long Sword + Trank für Early-Clear-Sustain.",
    starter_reason_melee:  "Long Sword für schnellen First-Clear.",
    core: [
      { name:"Sunfire Aegis",       reason:"Pflicht-Item. Im Jungle skaliert Sunfire mit deiner Farming-Zeit und jedem Camp. AoE-Burn macht dich zur Bedrohung in Ganks." },
      { name:"Sterak's Gage",       reason:"Shield für Gank-Durability. Du wirst in Ganks immer Schaden nehmen – Sterak's gibt dir die zweite Chance." },
      { name:"Titanic Hydra",       reason:"AoE-Schaden im Jungle-Clearing und in Teamfights. HP skaliert mit Sunfire und Sterak's." },
      { name:"Dead Man's Plate",    reason:"Speed für schnellere Gank-Routen und Armor für mehr Durability." },
      { name:"Warmog's Armor",      reason:"HP für Jungle-Sustain zwischen Camps und Teamfight-Durability." },
      { name:"Gargoyle Stoneplate", reason:"Teamfight-Abschluss – R-Jump + Stoneplate-Active ist dein ultimatives Engage." }
    ],
    boots_default: "Plated Steelcaps",
    boots_vs_ap:   "Mercury's Treads",
    boots_vs_kite: "Boots of Swiftness",
    boots_reason_default: "Standard für Jungle-Voli.",
    boots_reason_ap:      "Gegen AP-Heavy – MR und Tenacity.",
    boots_reason_kite:    "Wenn du mobile Targets ganken musst.",
    situational: [
      { trigger:"vs_healing",   item:"Thornmail",          reason:"Gegen Healing-Targets – Thornmail appliert Grievous Wounds bei jedem AA im Gank." },
      { trigger:"vs_ap_heavy",  item:"Force of Nature",    reason:"Gegen AP-Heavy Team – MR und bonus MS." },
      { trigger:"vs_tanks",     item:"Divine Sunderer",    reason:"Gegen Full-Tank-Comps – Armor-Shred + Sustain." },
      { trigger:"vs_crit",      item:"Randuin's Omen",     reason:"Gegen ADC-Critical-Strike-Builds." }
    ],
    alt_build_responses: {},
    coaching: {
      early: "Early Jungle: Voli's Clear ist stark mit R (Tower-Demolisher). Start: Red Buff → Wolves → Blue → Gromp → Scuttle. Dein erster Gank bei Level 3: suche Lanes mit Hard-CC (dein Jungler hat immer Gank-Power mit R).",
      mid:   "Mid Game: Prioritize Dragon Control. Voli's R macht Dragon schnell. Nach Dragon: ganke Top oder Mid je nach Situation. Du bist stärker in Teamfights als in 1v1-Skirmishes.",
      late:  "Late Game: Baron-Control ist dein Job als Frontliner. Dein R initiiert perfekt auf Baron-Kill-Fights. Warte auf Vision-Advantage, dann initiiere.",
      teamfight: "Teamfight: R-Jump, Sunfire brennt alle, Stoneplate active wenn fokussiert. Dein Jungler-Voli-Engage ist eines der stärksten im Spiel wenn dein Team sofort folgt.",
      sidelane: "Als Jungler machst du keine Sidelane – aber: wenn Sidelane-Splitter droht, gehe zur bedrohten Lane und engage mit R. Du gewinnst die meisten 2v1-Fights mit deinem Frontline-Potential."
    }
  }
};

// Fallback für Champs ohne spezifischen Build
function getGenericBuild(champName, myLane) {
  const champ = CHAMPION_DATA[champName];
  if (!champ) return null;

  const isAP = champ.dmgType === 'magic';
  const isAD = champ.dmgType === 'physical';
  const isTank = champ.roles.includes('tank');
  const isAssassin = champ.roles.includes('assassin');
  const isSupport = champ.roles.includes('support');
  const isMarksman = champ.roles.includes('marksman');
  const isFighter = champ.roles.includes('fighter');

  let core, starter, boots;

  if (isSupport) {
    starter = { vs_ranged: "Doran's Ring", vs_melee: "Doran's Ring",
      reason_r: "Ring gibt dir AP und HP als Support.", reason_m: "Ring für Support-Start." };
    core = [
      { name:"Locket of the Iron Solari", reason:"Team-Shield Active – rettet Teammates im Teamfight." },
      { name:"Redemption",                reason:"AoE-Heal nach Engage – Pflicht für jeden Tank-Support." },
      { name:"Zeke's Convergence",        reason:"Buffet deinen ADC mit Slow und Burn-Schaden." },
      { name:"Gargoyle Stoneplate",       reason:"Massive HP im Fight – aktiviere wenn alle auf dich schießen." },
      { name:"Warmog's Armor",            reason:"HP-Regen zwischen Fights." },
      { name:"Force of Nature",           reason:"MR gegen AP-Heavy Teams." }
    ];
    boots = { def:"Ionian Boots", ap:"Mercury's Treads", kite:"Mobility Boots",
      r_def:"CDR für mehr Spell-Availability.", r_ap:"Tenacity gegen CC.", r_kite:"Roaming-Speed." };
  } else if (isMarksman) {
    starter = { vs_ranged: "Doran's Blade", vs_melee: "Doran's Blade",
      reason_r: "Blade für frühe AD-Trades.", reason_m: "Blade für AD-Druck." };
    core = isAP ? [
      { name:"Nashor's Tooth",    reason:"On-Hit AP + AS – Pflicht für AP-Marksmen." },
      { name:"Shadowflame",       reason:"AP + Magic Pen." },
      { name:"Rabadon's Deathcap",reason:"AP-Multiplikator." },
      { name:"Void Staff",        reason:"% Magic Pen gegen MR." },
      { name:"Zhonya's Hourglass",reason:"Stasis gegen Assassinen." },
      { name:"Rylai's Crystal Scepter", reason:"Slow auf jedem Hit für Kite." }
    ] : [
      { name:"Kraken Slayer",     reason:"True Damage gegen Tanks." },
      { name:"Infinity Edge",     reason:"Crit-Amp ab 60%." },
      { name:"Runaan's Hurricane",reason:"AoE-AA für Teamfights." },
      { name:"Lord Dominik's",    reason:"Armor Pen gegen Tanks." },
      { name:"Phantom Dancer",    reason:"Crit + Shield gegen Burst." },
      { name:"Bloodthirster",     reason:"Lifesteal + Shield im Late Game." }
    ];
    boots = { def:"Berserker's Greaves", ap:"Plated Steelcaps", kite:"Berserker's Greaves",
      r_def:"AS für mehr DPS.", r_ap:"Armor gegen physische Threats.", r_kite:"AS Standard." };
  } else if (isTank && !isFighter) {
    starter = { vs_ranged: "Ruby Crystal", vs_melee: "Ruby Crystal",
      reason_r: "HP für Tank-Start.", reason_m: "Ruby Crystal für frühe HP." };
    core = [
      { name:"Jak'Sho",              reason:"Skaliert mit allen Resists – je mehr du baust, desto mehr HP." },
      { name:"Gargoyle Stoneplate",  reason:"Active gibt massive HP im Teamfight." },
      { name:"Warmog's Armor",       reason:"Massive HP + Regen zwischen Fights." },
      { name:"Force of Nature",      reason:"MR + MS gegen AP-Heavy." },
      { name:"Frozen Heart",         reason:"AS-Reduce Aura gegen AA-lastige Teams." },
      { name:"Thornmail",            reason:"Grievous Wounds on-hit gegen Healing." }
    ];
    boots = { def:"Plated Steelcaps", ap:"Mercury's Treads", kite:"Plated Steelcaps",
      r_def:"Armor Standard.", r_ap:"MR + Tenacity.", r_kite:"Armor Standard." };
  } else if (isAssassin && isAP) {
    starter = { vs_ranged: "Amplifying Tome", vs_melee: "Doran's Ring",
      reason_r: "AP für frühen Burst-Poke.", reason_m: "Ring für AP + Sustain." };
    core = [
      { name:"Luden's Tempest",     reason:"Burst + Mobilität – Pflicht-Mythic für AP-Assassinen." },
      { name:"Shadowflame",         reason:"AP + Magic Pen gegen Shields." },
      { name:"Rabadon's Deathcap",  reason:"AP-Multiplikator als 3. Item." },
      { name:"Void Staff",          reason:"% Magic Pen gegen MR." },
      { name:"Zhonya's Hourglass",  reason:"Stasis – kaufe es früher wenn Assassinen ein Problem sind." },
      { name:"Banshee's Veil",      reason:"Spellshield gegen CC-Heavy Comps." }
    ];
    boots = { def:"Sorcerer's Shoes", ap:"Mercury's Treads", kite:"Sorcerer's Shoes",
      r_def:"Magic Pen.", r_ap:"Tenacity.", r_kite:"Magic Pen Standard." };
  } else if (isAssassin && isAD) {
    starter = { vs_ranged: "Long Sword", vs_melee: "Long Sword",
      reason_r: "AD für frühe Trades.", reason_m: "Long Sword für Aggression." };
    core = [
      { name:"Duskblade",           reason:"Invis nach Kill + Lethality – Pflicht-Mythic." },
      { name:"Youmuu's Ghostblade", reason:"Lethality + Speed für Engage." },
      { name:"Edge of Night",       reason:"Spellshield gegen CC beim Engage – Pflicht." },
      { name:"Serpent's Fang",      reason:"Anti-Shield gegen Support-Shields." },
      { name:"Lord Dominik's",      reason:"Armor Pen wenn Gegner Armor stacked." },
      { name:"Maw of Malmortius",   reason:"Shield gegen AP-Burst." }
    ];
    boots = { def:"Ionian Boots", ap:"Mercury's Treads", kite:"Ionian Boots",
      r_def:"CDR für mehr Ult.", r_ap:"Tenacity.", r_kite:"CDR Standard." };
  } else {
    // Generic Fighter
    starter = { vs_ranged: "Long Sword", vs_melee: "Doran's Blade",
      reason_r: "Long Sword gegen Poke.", reason_m: "Blade für frühe Aggression." };
    core = isAP ? [
      { name:"Riftmaker",           reason:"AP + HP + Sustain – gut für AP-Fighter." },
      { name:"Nashor's Tooth",      reason:"On-Hit AP + AS." },
      { name:"Rabadon's Deathcap",  reason:"AP-Multiplikator." },
      { name:"Void Staff",          reason:"% Magic Pen." },
      { name:"Zhonya's Hourglass",  reason:"Stasis gegen Burst." },
      { name:"Shadowflame",         reason:"AP + Magic Pen gegen Shields." }
    ] : [
      { name:"Trinity Force",       reason:"Spellblade + AS + MS – universal gut für Fighter." },
      { name:"Sterak's Gage",       reason:"Shield gegen Burst." },
      { name:"Death's Dance",       reason:"Damage-Delay + Sustain." },
      { name:"Dead Man's Plate",    reason:"Armor + Speed." },
      { name:"Force of Nature",     reason:"MR gegen AP." },
      { name:"Warmog's Armor",      reason:"HP + Regen." }
    ];
    boots = { def:"Plated Steelcaps", ap:"Mercury's Treads", kite:"Boots of Swiftness",
      r_def:"Armor Standard.", r_ap:"MR + Tenacity.", r_kite:"Gegen Kite." };
  }

  return {
    starter_vs_ranged: starter.vs_ranged, starter_vs_melee: starter.vs_melee,
    starter_reason_ranged: starter.reason_r, starter_reason_melee: starter.reason_m,
    core,
    boots_default: boots.def, boots_vs_ap: boots.ap, boots_vs_kite: boots.kite,
    boots_reason_default: boots.r_def, boots_reason_ap: boots.r_ap, boots_reason_kite: boots.r_kite,
    situational: [],
    alt_build_responses: {},
    coaching: {
      early: `${champName} early: Farm sicher und lerne deine Ability-Kombo. Dein erster Power-Spike kommt mit dem ersten Core-Item.`,
      mid:   `${champName} mid game: Nach dem ersten Item wirst du stärker. Suche Fights wenn du Advantage hast.`,
      late:  `${champName} late game: Du skalierst gut – bleib am Farmen und join Teamfights.`,
      teamfight: `Im Teamfight: Spiele deiner Rolle entsprechend – ${isTank ? 'Frontline und initiate' : isAssassin ? 'Backline zuerst' : 'Damage dealen und überleben'}.`,
      sidelane: `Sidelane mit ${champName}: Push Wave, nimm Objectives, dann join Teamfights.`
    }
  };
}
