// Item Datenbank
// counters: was kontert dieses Item (wenn Gegner es baut)
// type: offensive / defensive / utility
// countered_by: womit man dieses Item kontert

const ITEM_DATA = {
  // === STARTER ITEMS ===
  "Doran's Blade":     { type:"starter", dmg:"physical", stats:["ad","lifesteal","hp"],       counters:[], tags:["early_sustain","ad_start"] },
  "Doran's Ring":      { type:"starter", dmg:"magic",    stats:["ap","hp","mana"],             counters:[], tags:["early_sustain","ap_start"] },
  "Doran's Shield":    { type:"starter", dmg:"none",     stats:["hp","regen"],                 counters:[], tags:["defensive_start","poke_counter"] },
  "Long Sword":        { type:"starter", dmg:"physical", stats:["ad"],                         counters:[], tags:["early_ad","component"] },
  "Amplifying Tome":   { type:"starter", dmg:"magic",    stats:["ap"],                         counters:[], tags:["early_ap","component"] },
  "Cull":              { type:"starter", dmg:"physical", stats:["ad","gold_gen"],               counters:[], tags:["farm_start","adc"] },

  // === BOOTS ===
  "Plated Steelcaps":  { type:"boots",   dmg:"none",     stats:["armor","aa_reduction"],       counters:["physical","aa_heavy"],  tags:["armor_boots","anti_adc"] },
  "Mercury's Treads":  { type:"boots",   dmg:"none",     stats:["mr","tenacity"],              counters:["magic","cc_heavy"],     tags:["mr_boots","anti_cc"] },
  "Sorcerer's Shoes":  { type:"boots",   dmg:"magic",    stats:["mpen"],                       counters:[], tags:["ap_boots","mpen"] },
  "Ionian Boots":      { type:"boots",   dmg:"none",     stats:["cdr"],                        counters:[], tags:["cdr_boots","ability_heavy"] },
  "Berserker's Greaves":{ type:"boots",  dmg:"physical", stats:["as"],                         counters:[], tags:["as_boots","adc"] },
  "Boots of Swiftness":{ type:"boots",   dmg:"none",     stats:["ms","slow_reduction"],        counters:["slow_heavy"],           tags:["ms_boots","anti_slow"] },
  "Mobility Boots":    { type:"boots",   dmg:"none",     stats:["ms_out_of_combat"],           counters:[], tags:["roam_boots","support","jungle"] },

  // === MYTHIC / CORE ITEMS ===
  // Tanks / Fighters
  "Sunfire Aegis":     { type:"mythic",  dmg:"magic",    stats:["hp","armor","mr"],            counters:["melee_heavy","sustained_fight"], tags:["tank","bruiser","aoe_damage"] },
  "Heartsteel":        { type:"mythic",  dmg:"physical", stats:["hp","hp_scaling"],            counters:[], tags:["tank","hp_stack","juggernaut"] },
  "Iceborn Gauntlet":  { type:"mythic",  dmg:"physical", stats:["armor","cdr","slow"],         counters:["mobile","aa_heavy"],    tags:["tank","anti_dash","fighter"] },
  "Trinity Force":     { type:"mythic",  dmg:"physical", stats:["ad","as","ms","spellblade"],  counters:[], tags:["fighter","bruiser","split_push"] },
  "Divine Sunderer":   { type:"mythic",  dmg:"physical", stats:["ad","cdr","shred","sustain"], counters:["tank","high_hp"],        tags:["anti_tank","bruiser","sustain"] },
  "Stridebreaker":     { type:"mythic",  dmg:"physical", stats:["ad","hp","slow"],             counters:["mobile","kiting"],       tags:["anti_mobile","bruiser","gap_close"] },
  "Titanic Hydra":     { type:"legendary",dmg:"physical",stats:["hp","ad","aoe"],              counters:[], tags:["hp_stack","aoe","bruiser"] },
  "Ravenous Hydra":    { type:"legendary",dmg:"physical",stats:["ad","omnivamp","aoe"],        counters:[], tags:["sustain","aoe","fighter"] },

  // AP Mage
  "Luden's Tempest":   { type:"mythic",  dmg:"magic",    stats:["ap","mpen","ms"],             counters:[], tags:["ap","burst","poke","roam"] },
  "Shadowflame":       { type:"legendary",dmg:"magic",   stats:["ap","mpen_low_shield"],       counters:["shield_heavy"],         tags:["anti_shield","ap","burst"] },
  "Zhonya's Hourglass":{ type:"legendary",dmg:"magic",   stats:["ap","armor","stasis"],        counters:["assassin","physical_burst"], tags:["defensive","ap","anti_assassin"] },
  "Banshee's Veil":    { type:"legendary",dmg:"magic",   stats:["ap","mr","spellblock"],       counters:["cc_heavy","poke"],      tags:["defensive","ap","anti_cc"] },
  "Rabadon's Deathcap":{ type:"legendary",dmg:"magic",   stats:["ap","ap_amp"],                counters:[], tags:["ap","scaling","late_game"] },
  "Void Staff":        { type:"legendary",dmg:"magic",   stats:["ap","mpen_pct"],              counters:["mr_stack"],             tags:["anti_mr","ap","penetration"] },
  "Cryptbloom":        { type:"legendary",dmg:"magic",   stats:["ap","mpen_pct","heal_shield"],counters:["mr_stack"],             tags:["anti_mr","ap","support"] },
  "Stormsurge":        { type:"mythic",   dmg:"magic",   stats:["ap","mpen","ms_passive"],     counters:[], tags:["ap","burst","assassin_mage"] },
  "Hextech Rocketbelt":{ type:"mythic",   dmg:"magic",   stats:["ap","mpen","dash"],           counters:[], tags:["ap","engage","gap_close"] },

  // AD Carry / Physical
  "Kraken Slayer":     { type:"mythic",  dmg:"physical", stats:["ad","as","true_dmg"],         counters:["tank","high_hp"],        tags:["anti_tank","adc","marksman"] },
  "Galeforce":         { type:"mythic",  dmg:"physical", stats:["ad","as","crit","dash"],      counters:[], tags:["adc","burst","mobility"] },
  "Infinity Edge":     { type:"legendary",dmg:"physical",stats:["ad","crit_amp"],              counters:[], tags:["adc","crit","scaling"] },
  "Phantom Dancer":    { type:"legendary",dmg:"physical",stats:["as","crit","shield"],         counters:["burst"],                 tags:["adc","anti_burst","crit"] },
  "Runaan's Hurricane":{ type:"legendary",dmg:"physical",stats:["as","crit","aoe"],            counters:[], tags:["adc","aoe","teamfight"] },
  "Rapid Firecannon":  { type:"legendary",dmg:"physical",stats:["as","crit","range"],          counters:[], tags:["adc","poke","range"] },
  "Lord Dominik's":    { type:"legendary",dmg:"physical",stats:["ad","armor_pen_pct"],         counters:["tank","armor_stack"],    tags:["anti_tank","adc","penetration"] },
  "Mortal Reminder":   { type:"legendary",dmg:"physical",stats:["ad","armor_pen_pct","grievous"],counters:["tank","healing"],     tags:["anti_heal","anti_tank","adc"] },
  "Blade of the Ruined King":{ type:"legendary",dmg:"physical",stats:["ad","as","lifesteal","shred"],counters:["high_hp","tank"],  tags:["anti_tank","sustain","duelist"] },

  // Assassin AD
  "Duskblade":         { type:"mythic",  dmg:"physical", stats:["ad","lethality","invis"],     counters:["squishy","low_armor"],  tags:["assassin","lethality","burst"] },
  "Eclipse":           { type:"mythic",  dmg:"physical", stats:["ad","lethality","shield"],    counters:[], tags:["assassin","bruiser","lethality"] },
  "Serpent's Fang":    { type:"legendary",dmg:"physical",stats:["ad","lethality","shield_reduce"],counters:["shield_heavy"],     tags:["anti_shield","lethality","assassin"] },
  "Edge of Night":     { type:"legendary",dmg:"physical",stats:["ad","lethality","spellshield"],counters:["cc_heavy","poke"],    tags:["anti_cc","lethality","assassin"] },
  "Youmuu's Ghostblade":{ type:"legendary",dmg:"physical",stats:["ad","lethality","ms"],       counters:[], tags:["assassin","lethality","roam"] },

  // Tank / Defensive
  "Warmog's Armor":    { type:"legendary",dmg:"none",    stats:["hp","hp_regen"],              counters:[], tags:["tank","sustain","hp"] },
  "Gargoyle Stoneplate":{ type:"legendary",dmg:"none",   stats:["armor","mr","hp_active"],     counters:["mixed_dmg"],            tags:["tank","teamfight","engage"] },
  "Thornmail":         { type:"legendary",dmg:"none",    stats:["armor","hp","grievous","reflect"],counters:["healing","aa_heavy"],tags:["anti_heal","anti_adc","tank"] },
  "Randuin's Omen":    { type:"legendary",dmg:"none",    stats:["armor","hp","crit_reduce","slow"],counters:["crit_heavy","adc"],  tags:["anti_crit","anti_adc","tank"] },
  "Dead Man's Plate":  { type:"legendary",dmg:"physical",stats:["armor","hp","ms"],            counters:[], tags:["tank","engage","ms"] },
  "Force of Nature":   { type:"legendary",dmg:"none",    stats:["mr","hp","ms_passive"],       counters:["magic","ap_heavy"],     tags:["anti_ap","mr","tank"] },
  "Spirit Visage":     { type:"legendary",dmg:"none",    stats:["mr","hp","cdr","heal_amp"],   counters:["magic","ap_heavy"],     tags:["anti_ap","sustain","tank"] },
  "Abyssal Mask":      { type:"legendary",dmg:"none",    stats:["mr","hp","mpen_aura"],        counters:["magic"],                tags:["tank","ap_support","mr"] },
  "Hollow Radiance":   { type:"legendary",dmg:"magic",   stats:["mr","hp","anti_magic_dmg"],   counters:["ap_heavy"],             tags:["anti_ap","tank"] },
  "Jak'Sho":           { type:"mythic",   dmg:"none",    stats:["armor","mr","hp","scaling"],  counters:["mixed_dmg"],            tags:["tank","scaling","mixed_resist"] },
  "Kaenic Rookern":    { type:"legendary",dmg:"none",    stats:["mr","hp","magic_immunity"],   counters:["ap_burst"],             tags:["anti_ap","tank","hard_counter"] },
  "Frozen Heart":      { type:"legendary",dmg:"none",    stats:["armor","cdr","mana","as_reduce"],counters:["aa_heavy","adc"],    tags:["anti_adc","tank","as_reduce"] },

  // Utility / Healing
  "Sterak's Gage":     { type:"legendary",dmg:"physical",stats:["hp","ad","shield"],           counters:["burst"],                tags:["anti_burst","bruiser","survive"] },
  "Immortal Shieldbow":{ type:"mythic",   dmg:"physical",stats:["ad","as","crit","lifeshield"],counters:["burst"],                tags:["anti_burst","adc","survive"] },
  "Death's Dance":     { type:"legendary",dmg:"physical",stats:["ad","armor","cdr","delay_dmg"],counters:["burst"],               tags:["anti_burst","fighter","sustain"] },
  "Bloodthirster":     { type:"legendary",dmg:"physical",stats:["ad","lifesteal","shield"],    counters:[], tags:["sustain","adc","lifesteal"] },
  "Essence Reaver":    { type:"legendary",dmg:"physical",stats:["ad","cdr","mana"],            counters:[], tags:["fighter","cdr","ability_spam"] },
  "Spear of Shojin":   { type:"legendary",dmg:"physical",stats:["hp","ad","cdr_passive"],      counters:[], tags:["fighter","cdr","ability_spam"] },

  // Grievous Wounds
  "Morellonomicon":    { type:"legendary",dmg:"magic",   stats:["ap","mpen","grievous"],       counters:["healing"],              tags:["anti_heal","ap","mage"] },
  "Executioner's Calling":{ type:"component",dmg:"physical",stats:["ad","grievous"],           counters:["healing"],              tags:["anti_heal","early","cheap"] },
  "Chempunk Chainsword":{ type:"legendary",dmg:"physical",stats:["ad","hp","grievous"],        counters:["healing"],              tags:["anti_heal","fighter"] },

  // Supports
  "Locket of the Iron Solari":{ type:"mythic",dmg:"none",stats:["armor","mr","cdr","shield_active"],counters:["aoe_burst"],      tags:["support","tank","team_shield"] },
  "Shurelya's Battlesong":{ type:"mythic", dmg:"magic",  stats:["ap","cdr","ms_active"],      counters:[], tags:["support","engage","ms"] },
  "Moonstone Renewer":{ type:"mythic",    dmg:"magic",   stats:["ap","cdr","heal_scale"],      counters:[], tags:["support","enchanter","sustain_heal"] },
  "Staff of Flowing Water":{ type:"legendary",dmg:"magic",stats:["ap","cdr","ms_buff"],        counters:[], tags:["support","enchanter","buff"] },
  "Redemption":        { type:"legendary",dmg:"magic",   stats:["hp","cdr","aoe_heal"],        counters:[], tags:["support","teamfight","aoe_heal"] },

  // Special
  "Wit's End":         { type:"legendary",dmg:"mixed",   stats:["mr","as","mr_shred"],         counters:["magic","ap_heavy"],     tags:["anti_ap","fighter","bruiser"] },
  "Maw of Malmortius": { type:"legendary",dmg:"physical",stats:["ad","mr","shield"],           counters:["ap_burst","magic"],     tags:["anti_ap_burst","fighter","shield"] },
  "Guinsoo's Rageblade":{ type:"legendary",dmg:"mixed",  stats:["as","ap","on_hit"],           counters:[], tags:["on_hit","fighter","marksman"] },
  "Nashor's Tooth":    { type:"legendary",dmg:"magic",   stats:["ap","as","on_hit"],           counters:[], tags:["ap","fighter","on_hit"] },
  "Riftmaker":         { type:"mythic",   dmg:"magic",   stats:["ap","hp","omni","true_dmg"],  counters:[], tags:["ap","bruiser","sustain"] },
  "Rod of Ages":       { type:"mythic",   dmg:"magic",   stats:["ap","hp","mana","scaling"],   counters:[], tags:["ap","scaling","sustain","mage"] },
  "Night Harvester":   { type:"mythic",   dmg:"magic",   stats:["ap","hp","ms"],               counters:[], tags:["ap","roam","bruiser"] },
};

const ITEM_NAMES = Object.keys(ITEM_DATA);
