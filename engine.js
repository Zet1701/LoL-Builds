// Build-Advisor Engine
// Analysiert Gegnerteam und gibt situative Empfehlungen

function analyzeEnemyTeam(enemies) {
  const analysis = {
    magicDmg: 0, physicalDmg: 0, mixedDmg: 0,
    hasHardCC: false, ccCount: 0,
    hasSoftCC: false,
    isRanged: 0, isMelee: 0,
    hasSustainedDmg: false, hasBurst: false,
    hasMobile: false, hasImmobile: false,
    hasHealing: false,
    hasTank: false, hasAssassin: false, hasMarksman: false,
    directLaneEnemy: null,
    enemyCount: 0,
    threatLevel: { ap: 0, ad: 0, cc: 0, mobility: 0, healing: 0 }
  };

  const healingChamps = ["Aatrox","Dr. Mundo","Tryndamere","Vladimir","Soraka","Yuumi","Nami","Lulu","Sona","Yone","Gwen","Warwick","Olaf","Sylas","Milio","Nidalee"];
  const shieldChamps  = ["Janna","Lulu","Karma","Seraphine","Orianna","Sona","Zilean","Renata Glasc","Milio"];
  const mobileChamps  = ["Ahri","Akali","Zed","Talon","Qiyana","Lee Sin","Hecarim","Kha'Zix","Fizz","Evelynn","LeBlanc","Ekko"];

  enemies.forEach(e => {
    if (!e.name) return;
    const data = CHAMPION_DATA[e.name];
    if (!data) return;

    analysis.enemyCount++;
    if (e.isLaneEnemy) analysis.directLaneEnemy = { name: e.name, data };

    if (data.dmgType === 'magic')    { analysis.magicDmg++;    analysis.threatLevel.ap += 2; }
    if (data.dmgType === 'physical') { analysis.physicalDmg++; analysis.threatLevel.ad += 2; }
    if (data.dmgType === 'mixed')    { analysis.mixedDmg++;    analysis.threatLevel.ap++; analysis.threatLevel.ad++; }

    if (data.cc === 'hard') { analysis.hasHardCC = true; analysis.ccCount++; analysis.threatLevel.cc += 2; }
    if (data.cc === 'soft') { analysis.hasSoftCC = true; analysis.threatLevel.cc++; }

    if (data.ranged) analysis.isRanged++; else analysis.isMelee++;
    if (data.sustained) analysis.hasSustainedDmg = true; else analysis.hasBurst = true;
    if (data.mobility === 'high') { analysis.hasMobile = true; analysis.threatLevel.mobility += 2; }

    if (healingChamps.includes(e.name)) analysis.hasHealing = true;
    if (data.roles.includes('tank'))     analysis.hasTank = true;
    if (data.roles.includes('assassin')) analysis.hasAssassin = true;
    if (data.roles.includes('marksman')) analysis.hasMarksman = true;
  });

  analysis.isMagicHeavy    = analysis.magicDmg >= 3 || (analysis.magicDmg >= 2 && analysis.mixedDmg >= 1);
  analysis.isPhysicalHeavy = analysis.physicalDmg >= 3 || (analysis.physicalDmg >= 2 && analysis.mixedDmg >= 1);
  analysis.isCCHeavy       = analysis.ccCount >= 3;
  analysis.isRangedHeavy   = analysis.isRanged >= 3;

  return analysis;
}

function analyzeEnemyItems(enemyItemNames) {
  const analysis = {
    hasGrievous: false, hasBrutalAD: false, hasTankItems: false,
    hasLifesteal: false, hasArmorPen: false, hasMagicPen: false,
    hasCritBuild: false, hasShieldBuster: false,
    counterRecommendations: []
  };

  const grievousItems   = ["Chempunk Chainsword","Mortal Reminder","Morellonomicon","Executioner's Calling","Thornmail"];
  const armorPenItems   = ["Lord Dominik's","Mortal Reminder","Youmuu's Ghostblade","Duskblade","Edge of Night","Serpent's Fang"];
  const magicPenItems   = ["Sorcerer's Shoes","Shadowflame","Void Staff","Cryptbloom","Luden's Tempest"];
  const critItems       = ["Infinity Edge","Phantom Dancer","Kraken Slayer","Galeforce","Rapid Firecannon","Runaan's Hurricane"];
  const tankItems       = ["Jak'Sho","Warmog's Armor","Heartsteel","Gargoyle Stoneplate","Frozen Heart","Randuin's Omen"];
  const lifesteelItems  = ["Bloodthirster","Blade of the Ruined King","Ravenous Hydra","Death's Dance","Immortal Shieldbow"];

  enemyItemNames.forEach(itemName => {
    const item = ITEM_DATA[itemName];
    if (!item) return;

    if (grievousItems.includes(itemName))  analysis.hasGrievous = true;
    if (armorPenItems.includes(itemName))  analysis.hasArmorPen = true;
    if (magicPenItems.includes(itemName))  analysis.hasMagicPen = true;
    if (critItems.includes(itemName))      analysis.hasCritBuild = true;
    if (tankItems.includes(itemName))      analysis.hasTankItems = true;
    if (lifesteelItems.includes(itemName)) analysis.hasLifesteal = true;
  });

  // Counter-Empfehlungen basierend auf Gegner-Items
  if (analysis.hasCritBuild) {
    analysis.counterRecommendations.push({
      item: "Randuin's Omen",
      priority: "HOCH",
      reason: "Gegner bauen Crit – Randuin's reduziert ihren Crit-Schaden um 20% passiv. Pflicht-Counter."
    });
  }
  if (analysis.hasArmorPen) {
    analysis.counterRecommendations.push({
      item: "Gargoyle Stoneplate",
      priority: "MITTEL",
      reason: "Gegner penetrieren Armor – mehr HP durch Stoneplate-Active macht ihre Pen weniger effektiv."
    });
  }
  if (analysis.hasMagicPen) {
    analysis.counterRecommendations.push({
      item: "Force of Nature",
      priority: "HOCH",
      reason: "Gegner bauen Magic Pen – mehr MR damit ihr Pen nicht durch dein MR schneidet."
    });
  }
  if (analysis.hasLifesteal) {
    analysis.counterRecommendations.push({
      item: "Thornmail",
      priority: "HOCH",
      reason: "Gegner healen durch Lifesteal – Thornmail appliert Grievous Wounds on-hit und reflektiert Schaden."
    });
  }
  if (analysis.hasTankItems) {
    analysis.counterRecommendations.push({
      item: "Lord Dominik's",
      priority: "HOCH",
      reason: "Gegner stacken Tank-Items – Lord Dominik's gibt %Armor Penetration und bonus Schaden gegen hohe HP."
    });
  }

  return analysis;
}

function getBuildRecommendation(myChamp, myLane, mode, enemies, enemyItems) {
  const champData  = CHAMPION_DATA[myChamp];
  const buildData  = CHAMPION_BUILDS[myChamp] || getGenericBuild(myChamp);
  const teamAnalysis = analyzeEnemyTeam(enemies);
  const itemAnalysis = enemyItems.length > 0 ? analyzeEnemyItems(enemyItems) : null;

  if (!champData || !buildData) return null;

  const result = {
    starter: {}, boots: {}, items: [], situational: null,
    counterItems: [], tip: "", patch: "", mode_note: ""
  };

  // === STARTER ITEM ===
  const laneEnemy = teamAnalysis.directLaneEnemy;
  const enemyIsRanged = laneEnemy?.data?.ranged || teamAnalysis.isRangedHeavy;

  if (mode === 'Swift Play') {
    result.starter = {
      name: "Keines – du startest mit 900 Gold",
      why: `In Swift Play startest du mit Level 3 und 900 Gold. Kauf direkt ${enemyIsRanged ? buildData.boots_default : 'dein erstes Component-Item'} und ein Component zum ersten Core-Item.`
    };
    result.mode_note = "Swift Play: Level 3 Start, 900 Gold, schnellere Spiele – priorisiere schnell dein erstes Kernitem.";
  } else if (mode === 'ARAM') {
    result.starter = {
      name: champData.dmgType === 'magic' ? "Doran's Ring" : "Doran's Blade",
      why: "In ARAM gibt's keine Recall-Option – starte mit Doran's für Sustain. Kauf Elixirs wenn möglich."
    };
    result.mode_note = "ARAM: Eine Lane, kein Recall – baue defensiver und priorisiere AoE-Items für den konstanten Teamfight.";
  } else {
    const isRangedLane = enemyIsRanged || (myLane === 'Bot Lane (ADC)');
    result.starter = {
      name: isRangedLane ? buildData.starter_vs_ranged : buildData.starter_vs_melee,
      why:  isRangedLane ? buildData.starter_reason_ranged : buildData.starter_reason_melee
    };
  }

  // === BOOTS ===
  let bootsChoice = buildData.boots_default;
  let bootsReason = buildData.boots_reason_default;

  if (teamAnalysis.isMagicHeavy && teamAnalysis.isCCHeavy) {
    bootsChoice = buildData.boots_vs_ap || "Mercury's Treads";
    bootsReason = buildData.boots_reason_ap || "Viel Magic Damage UND CC im Gegnerteam – Mercury's Treads sind Pflicht.";
  } else if (teamAnalysis.isMagicHeavy) {
    bootsChoice = buildData.boots_vs_ap || "Mercury's Treads";
    bootsReason = `${Math.round(teamAnalysis.magicDmg + teamAnalysis.mixedDmg * 0.5)} AP-Champs im Gegnerteam – ${bootsReason || "Mercury's Treads für Magic Resist."}`;
  } else if (teamAnalysis.isRangedHeavy && buildData.boots_vs_ms) {
    bootsChoice = buildData.boots_vs_ms;
    bootsReason = buildData.boots_reason_ms || "Viele ranged Gegner – Swiftness Boots helfen dir ranzukommen.";
  }

  result.boots = { name: bootsChoice, why: bootsReason };

  // === CORE BUILD ===
  const coreItems = [...buildData.core];
  const coreReasons = [...buildData.core_reasons];

  // ARAM: bevorzuge AoE und Teamfight-Items
  if (mode === 'ARAM') {
    coreReasons[0] = coreReasons[0] + " (In ARAM besonders wertvoll wegen dem ständigen Teamfight.)";
  }

  result.items = coreItems.map((item, i) => ({
    name: item,
    why:  coreReasons[i] || ""
  }));

  // === SITUATIONAL ITEM ===
  if (buildData.situational) {
    let situKey = null;

    if (teamAnalysis.hasHealing)                   situKey = 'vs_heavy_healing';
    else if (teamAnalysis.isMagicHeavy)            situKey = 'vs_ap_burst';
    else if (teamAnalysis.hasTank)                 situKey = 'vs_tank';
    else if (teamAnalysis.isRangedHeavy)           situKey = 'vs_ranged_poke';
    else if (teamAnalysis.hasCritBuild)            situKey = 'vs_crit';

    if (situKey && buildData.situational[situKey]) {
      result.situational = buildData.situational[situKey];
    }
  }

  // === GEGNER-ITEM COUNTER ===
  if (itemAnalysis && itemAnalysis.counterRecommendations.length > 0) {
    result.counterItems = itemAnalysis.counterRecommendations;
  }

  // === MATCHUP TIP ===
  const tips = [];
  if (laneEnemy) {
    const ld = laneEnemy.data;
    if (ld.ranged && !champData.ranged) {
      tips.push(`${laneEnemy.name} ist ranged – hugg die Minions um Poke zu minimieren und warte auf einen Fehler um rein zu gehen.`);
    }
    if (ld.cc === 'hard' && champData.mobility === 'low') {
      tips.push(`Vorsicht vor ${laneEnemy.name}'s CC – du bist immobil und kannst ihn nicht einfach doden.`);
    }
    if (ld.roles.includes('juggernaut') && champData.ranged) {
      tips.push(`${laneEnemy.name} ist ein Juggernaut – nutze deine Range und poke ihn von außen. Geh nie in AA-Range.`);
    }
  }

  if (teamAnalysis.isCCHeavy) tips.push("Sehr viel CC im Gegnerteam – nimm Tenacity-Rune (Unflinching) und Mercury's Treads.");
  if (teamAnalysis.hasMobile && !champData.ranged) tips.push("Viele mobile Gegner – bau Stridebreaker oder Iceborn Gauntlet als Alternative wenn du sie nicht criegen kannst.");

  tips.push(buildData.notes);
  result.tip = tips[0] || buildData.notes;
  result.extra_tips = tips.slice(1);

  return result;
}
