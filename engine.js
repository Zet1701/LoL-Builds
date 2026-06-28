function analyzeEnemyTeam(enemies) {
  const a = {
    magicDmg:0, physicalDmg:0, mixedDmg:0,
    ccCount:0, hasHardCC:false,
    isRanged:0, isMelee:0,
    hasHealing:false, hasTank:false, hasAssassin:false, hasMarksman:false,
    hasMobile:false, hasCrit:false,
    directLaneEnemy:null, enemyCount:0
  };
  const healers = ["Aatrox","Dr. Mundo","Tryndamere","Vladimir","Soraka","Yuumi","Nami","Lulu","Sona","Yone","Gwen","Warwick","Olaf","Sylas","Milio","Nidalee","Warwick"];
  const critChamps = ["Tryndamere","Yasuo","Yone","Jinx","Caitlyn","Vayne","Samira","Draven","Aphelios","Xayah","Kalista","Yunara"];

  enemies.forEach(e => {
    if (!e.name) return;
    const d = CHAMPION_DATA[e.name];
    if (!d) return;
    a.enemyCount++;
    if (e.isLaneEnemy) a.directLaneEnemy = { name: e.name, data: d };
    if (d.dmgType==='magic')    a.magicDmg++;
    if (d.dmgType==='physical') a.physicalDmg++;
    if (d.dmgType==='mixed')    a.mixedDmg++;
    if (d.cc==='hard') { a.hasHardCC=true; a.ccCount++; }
    if (d.ranged) a.isRanged++; else a.isMelee++;
    if (healers.includes(e.name)) a.hasHealing = true;
    if (critChamps.includes(e.name)) a.hasCrit = true;
    if (d.roles.includes('tank'))     a.hasTank = true;
    if (d.roles.includes('assassin')) a.hasAssassin = true;
    if (d.roles.includes('marksman')) a.hasMarksman = true;
    if (d.mobility==='high') a.hasMobile = true;
  });

  a.isMagicHeavy    = a.magicDmg >= 3 || (a.magicDmg >= 2 && a.mixedDmg >= 1);
  a.isPhysHeavy     = a.physicalDmg >= 3 || (a.physicalDmg >= 2 && a.mixedDmg >= 1);
  a.isCCHeavy       = a.ccCount >= 3;
  a.isRangedHeavy   = a.isRanged >= 3;
  return a;
}

function analyzeEnemyItems(names) {
  const counters = [];
  const crit     = ["Infinity Edge","Phantom Dancer","Rapid Firecannon","Galeforce","Kraken Slayer","Runaan's Hurricane"];
  const armor_pen = ["Lord Dominik's","Mortal Reminder","Youmuu's Ghostblade","Duskblade","Edge of Night"];
  const magic_pen = ["Sorcerer's Shoes","Shadowflame","Void Staff","Cryptbloom","Luden's Tempest"];
  const tank_items = ["Jak'Sho","Warmog's Armor","Heartsteel","Gargoyle Stoneplate","Frozen Heart","Randuin's Omen","Sunfire Aegis"];
  const lifesteal  = ["Bloodthirster","Blade of the Ruined King","Ravenous Hydra","Immortal Shieldbow"];
  const shields    = ["Immortal Shieldbow","Sterak's Gage","Serpent's Fang","Phantom Dancer"];

  const hasCrit    = names.some(n => crit.includes(n));
  const hasArmPen  = names.some(n => armor_pen.includes(n));
  const hasMagPen  = names.some(n => magic_pen.includes(n));
  const hasTank    = names.some(n => tank_items.includes(n));
  const hasLifest  = names.some(n => lifesteal.includes(n));

  if (hasCrit)   counters.push({ item:"Randuin's Omen",   priority:"HOCH",   reason:"Gegner bauen Crit-Items – Randuin's Omen reduziert ihren Crit-Schaden um 20% passiv. Kaufe es so früh wie möglich." });
  if (hasArmPen) counters.push({ item:"Gargoyle Stoneplate", priority:"MITTEL", reason:"Gegner bauen Armor-Penetration – mehr HP durch Stoneplate-Active macht ihre Penetration weniger effektiv gegen dich." });
  if (hasMagPen) counters.push({ item:"Force of Nature",  priority:"HOCH",   reason:"Gegner bauen Magic Penetration – stacke MR damit ihre Pen nicht durch dein Resist schneidet." });
  if (hasLifest) counters.push({ item:"Thornmail",         priority:"HOCH",   reason:"Gegner haben Lifesteal – Thornmail appliert Grievous Wounds on-hit und reflektiert Schaden." });
  if (hasTank)   counters.push({ item:"Lord Dominik's",   priority:"HOCH",   reason:"Gegner bauen Tank-Items – Lord Dominik's gibt %Armor Penetration und bonus Schaden gegen hohe HP." });

  // Alt-Build-Detection
  const detectedAltBuilds = [];
  names.forEach(itemName => {
    if (["Sunfire Aegis","Jak'Sho","Heartsteel"].includes(itemName)) {
      detectedAltBuilds.push({ type:'tank', item: itemName });
    }
    if (["Riftmaker","Nashor's Tooth","Rod of Ages"].includes(itemName)) {
      detectedAltBuilds.push({ type:'ap', item: itemName });
    }
    if (["Guinsoo's Rageblade","Wit's End","Blade of the Ruined King"].includes(itemName)) {
      detectedAltBuilds.push({ type:'onhit', item: itemName });
    }
    if (["Duskblade","Youmuu's Ghostblade","Edge of Night"].includes(itemName)) {
      detectedAltBuilds.push({ type:'lethality', item: itemName });
    }
  });

  return { counters, detectedAltBuilds };
}

function getBuildRecommendation(myChamp, myLane, mode, enemies, enemyItemNames) {
  const champData = CHAMPION_DATA[myChamp];
  if (!champData) return null;

  // Jungle-spezifischer Build für bestimmte Champs
  const buildKey = (myLane === 'Jungle' && CHAMPION_BUILDS[myChamp + '_jungle'])
    ? myChamp + '_jungle'
    : myChamp;

  const buildData = CHAMPION_BUILDS[buildKey] || getGenericBuild(myChamp, myLane);
  if (!buildData) return null;

  const team = analyzeEnemyTeam(enemies);
  const itemAnalysis = enemyItemNames.length > 0 ? analyzeEnemyItems(enemyItemNames) : { counters:[], detectedAltBuilds:[] };

  const result = {
    starter:{}, boots:{}, items:[], situational:[], counterItems:[],
    altBuildWarnings:[], coaching:{}, tip:"", mode_note:""
  };

  // STARTER
  if (mode === 'Swift Play') {
    result.starter = { name:"Kein Starter – 900 Gold direkt", why:"In Swift Play startest du mit Level 3 und 900 Gold. Kaufe direkt ein Component zum ersten Core-Item und dein Boot-Component." };
    result.mode_note = "Swift Play: Level 3 Start, 900 Gold, keine Voidgrubs/Herald – priorisiere schnelles erstes Core-Item.";
  } else if (mode === 'ARAM') {
    result.starter = { name: champData.dmgType === 'magic' ? "Doran's Ring" : "Doran's Blade",
      why:"ARAM: kein Recall möglich. Starte mit Doran's für Sustain – du kannst nicht nachkaufen wenn du weit unten bist." };
    result.mode_note = "ARAM: Eine Lane, konstanter Teamfight – baue AoE-Items und priorisiere Teamfight-Stärke über Lane-Dominanz.";
  } else {
    const laneEnemy = team.directLaneEnemy;
    const rangedEnemy = laneEnemy?.data?.ranged || team.isRangedHeavy;
    result.starter = {
      name: rangedEnemy ? buildData.starter_vs_ranged : buildData.starter_vs_melee,
      why:  rangedEnemy ? buildData.starter_reason_ranged : buildData.starter_reason_melee
    };
  }

  // BOOTS
  let bootsName = buildData.boots_default;
  let bootsReason = buildData.boots_reason_default;
  if (team.isMagicHeavy || team.isCCHeavy) {
    bootsName   = buildData.boots_vs_ap    || "Mercury's Treads";
    bootsReason = buildData.boots_reason_ap || "Viel Magic Damage und/oder CC – Mercury's Treads mit Tenacity.";
  } else if (team.isRangedHeavy && buildData.boots_vs_kite) {
    bootsName   = buildData.boots_vs_kite;
    bootsReason = buildData.boots_reason_kite;
  }
  result.boots = { name: bootsName, why: bootsReason };

  // CORE (6 Items)
  result.items = buildData.core.map(item => ({ name: item.name, why: item.reason }));

  // SITUATIONAL
  if (buildData.situational && buildData.situational.length > 0) {
    buildData.situational.forEach(sit => {
      let show = false;
      if (sit.trigger === 'vs_healing'   && team.hasHealing)     show = true;
      if (sit.trigger === 'vs_crit_adc'  && team.hasCrit)        show = true;
      if (sit.trigger === 'vs_ap_heavy'  && team.isMagicHeavy)   show = true;
      if (sit.trigger === 'vs_tanks'     && team.hasTank)        show = true;
      if (sit.trigger === 'vs_shields')                           show = true;
      if (sit.trigger === 'split_push')                           show = true;
      if (sit.trigger === 'vs_burst'     && team.hasAssassin)    show = true;
      if (sit.trigger === 'vs_cc'        && team.isCCHeavy)      show = true;
      if (sit.trigger === 'on_hit_build')                         show = true;
      if (sit.trigger === 'vs_mr_stack'  && team.hasTank)        show = true;
      if (sit.trigger === 'late_game')                            show = true;
      if (sit.trigger === 'vs_tank_heavy'&& team.hasTank)        show = true;
      if (sit.trigger === 'vs_ap_burst'  && team.isMagicHeavy)   show = true;
      if (sit.trigger === 'vs_poke'      && team.isRangedHeavy)  show = true;
      if (show) result.situational.push(sit);
    });
    if (result.situational.length === 0 && buildData.situational.length > 0) {
      result.situational.push(buildData.situational[0]);
    }
  }

  // GEGNER-ITEM COUNTER
  result.counterItems = itemAnalysis.counters;

  // ALT-BUILD WARNINGS
  if (itemAnalysis.detectedAltBuilds.length > 0 && buildData.alt_build_responses) {
    const types = [...new Set(itemAnalysis.detectedAltBuilds.map(d => d.type))];
    types.forEach(type => {
      const key = Object.keys(buildData.alt_build_responses).find(k => {
        return buildData.alt_build_responses[k].trigger && type === 'tank'
          ? buildData.alt_build_responses[k].trigger.includes('Sunfire') || buildData.alt_build_responses[k].trigger.includes('Jak')
          : true;
      });
      if (key) result.altBuildWarnings.push(buildData.alt_build_responses[key]);
    });
  }

  // COACHING
  result.coaching = buildData.coaching || {};

  // TIP
  const laneEnemy = team.directLaneEnemy;
  if (laneEnemy) {
    const ld = laneEnemy.data;
    if (ld.ranged && !champData.ranged) {
      result.tip = `${laneEnemy.name} ist ranged gegen dich als Melee – hugg die Minions, provoziere keine langen Poke-Phasen. Warte auf einen Fehler und dann commit mit allem.`;
    } else if (ld.cc === 'hard' && champData.mobility === 'low') {
      result.tip = `Vorsicht vor ${laneEnemy.name}'s Hard-CC – du bist immobil. Hug Minions, nutze Flash defensiv, kaufe Tenacity.`;
    } else if (ld.roles.includes('juggernaut') && champData.ranged) {
      result.tip = `${laneEnemy.name} ist ein Juggernaut – nutze deine Distanz und poke von außerhalb der E/Grab-Range. Geh nie in Melee-Range unnötig.`;
    } else {
      result.tip = buildData.coaching?.early || `Spiele ${myChamp} geduldig early – dein erster Power-Spike kommt mit dem ersten Core-Item.`;
    }
  } else {
    result.tip = buildData.coaching?.early || `${myChamp}: Farm sicher early und warte auf deinen ersten Item-Spike.`;
  }

  return result;
}
