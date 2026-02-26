// ELDEN TEXT - A Souls-like Text Adventure

const gameState = {
    currentScene: 'start',
    deaths: 0,
    inventory: [],
    flags: {}
};

// Scene definitions
const scenes = {
    start: {
        title: "The Tarnished Awakening",
        text: `You awaken at the edge of the Lands Between, your memory fragmented like shattered glass. The Erdtree burns golden in the distance, its light both beckoning and foreboding.

A withered finger points toward the path ahead. You are Tarnished—dead, yet alive. To stand before the Elden Ring and become Elden Lord, or to perish in the attempt... that is your fate.

The fog gate looms before you.`,
        choices: [
            { text: "Enter the fog gate", next: "limgrave_path" },
            { text: "Search your surroundings", next: "search_start" },
            { text: "Rest and gather your thoughts", next: "rest_death" }
        ]
    },
    
    search_start: {
        title: "The Wastes",
        text: `You search the barren ground around you. Among the rocks and bones, you find:

• A broken sword hilt
• A flask of Crimson Tears (healing)
• A strange golden seed

The fog gate awaits. There is no other path.`,
        choices: [
            { text: "Take the sword and enter the fog", next: "limgrave_path", action: () => addItem('broken_sword') },
            { text: "Drink the flask and enter", next: "limgrave_path", action: () => { gameState.flags.healed = true; } },
            { text: "Plant the golden seed", next: "seed_death" }
        ]
    },
    
    rest_death: {
        title: "The Price of Hesitation",
        text: `You sit to rest, but in the Lands Between, hesitation is death.

A stray dog, maddened by the Scarlet Rot, emerges from the shadows. Before you can rise, it is upon you.`,
        death: true,
        deathText: "YOU DIED",
        choices: [
            { text: "Try again", next: "start" }
        ]
    },
    
    seed_death: {
        title: "The Golden Curse",
        text: `You plant the golden seed in the ashen soil. It sprouts instantly, growing into a twisted sapling that wraps around your arm.

The Erdtree's blessing becomes your curse. The roots pierce your flesh, drinking your life essence to fuel its growth.`,
        death: true,
        deathText: "YOU DIED",
        choices: [
            { text: "Try again", next: "start" }
        ]
    },
    
    limgrave_path: {
        title: "Limgrave - The First Step",
        text: `The fog clears to reveal Limgrave—a land of rolling hills, ancient ruins, and ever-present danger. A Site of Grace glows nearby, its golden light offering respite.

To your left, a castle rises against the storm clouds. To your right, a cave mouth exhales cold air. Ahead, a figure in golden armor patrols the road.`,
        choices: [
            { text: "Approach the Site of Grace", next: "site_of_grace" },
            { text: "Challenge the knight", next: "knight_fight" },
            { text: "Enter the cave", next: "murkwater_cave" },
            { text: "Head toward the castle", next: "castle_approach" }
        ]
    },
    
    site_of_grace: {
        title: "Site of Grace",
        text: `The golden light washes over you. Your wounds close, your strength returns. 

Melina appears—a spectral maiden offering an accord. "I can play the role of maiden," she says, "turning runes into strength. In exchange... take me to the Erdtree."

The light reveals new paths.`,
        choices: [
            { text: "Accept Melina's accord", next: "melina_accepted", action: () => { gameState.flags.melina = true; } },
            { text: "Refuse and rest", next: "grace_rest" },
            { text: "Attack Melina", next: "melina_betrayal" }
        ]
    },
    
    melina_accepted: {
        title: "The Accord",
        text: `Melina smiles faintly. "Then it's settled. I shall be your maiden, Tarnished."

She grants you the ability to level up with runes. Your potential expands.

"Beware the Fingers," she warns. "Not all guidance leads to truth."`,
        choices: [
            { text: "Travel to Stormveil Castle", next: "castle_approach" },
            { text: "Explore the Murkwater Cave", next: "murkwater_cave" },
            { text: "Seek the Weeping Peninsula", next: "weeping_peninsula" }
        ]
    },
    
    grace_rest: {
        title: "Rest Without Purpose",
        text: `You rest at the Site of Grace, but without a maiden, you cannot grow stronger. The Lands Between do not forgive stagnation.

Night falls. The Howl of the Deathbirds echoes across Limgrave.`,
        choices: [
            { text: "Face the Deathbird", next: "deathbird_fight" },
            { text: "Flee into the night", next: "night_flee_death" }
        ]
    },
    
    melina_betrayal: {
        title: "The Sin of Betrayal",
        text: `You raise your weapon against the maiden. Melina's eyes flash with sorrow, not anger.

"I expected better, Tarnished."

She vanishes in a burst of black flame. The flame consumes you from within—your treachery turned against you.`,
        death: true,
        deathText: "YOU DIED",
        choices: [
            { text: "Try again", next: "start" }
        ]
    },
    
    knight_fight: {
        title: "The Tree Sentinel",
        text: `The golden knight turns. This is no mere soldier—it is a Tree Sentinel, guardian of the Erdtree's honor.

Its golden halberd gleams with deadly light.`,
        choices: [
            { text: "Charge head-on", next: hasItem('broken_sword') ? "knight_death" : "knight_death_bare" },
            { text: "Use the terrain", next: "knight_terrain" },
            { text: "Flee", next: "knight_flee" }
        ]
    },
    
    knight_death: {
        title: "A Lesson in Hubris",
        text: `Your broken sword shatters against the Sentinel's golden armor. The halberd descends like divine judgment.

The Tree Sentinel does not even speak as you fall.`,
        death: true,
        deathText: "YOU DIED",
        choices: [
            { text: "Try again", next: "start" }
        ]
    },
    
    knight_death_bare: {
        title: "Unarmed and Unwise",
        text: `You face a demigod's guardian with nothing but your fists. The Tree Sentinel's halberd ends your ambition before it begins.

Perhaps you should have searched for a weapon first.`,
        death: true,
        deathText: "YOU DIED",
        choices: [
            { text: "Try again", next: "start" }
        ]
    },
    
    knight_terrain: {
        title: "Tactical Retreat",
        text: `You use the rocks and ruins to evade the Sentinel's devastating attacks. The guardian is powerful but predictable.

After an exhausting battle, you find an opening—a gap in the golden armor at the neck.`,
        choices: [
            { text: "Strike the weak point", next: "knight_victory" },
            { text: "Continue evading", next: "knight_exhaustion" }
        ]
    },
    
    knight_victory: {
        title: "Victory",
        text: `Your strike lands true. The Tree Sentinel crashes to the ground, its golden light fading.

You claim its halberd—a weapon of immense power. The path to Stormveil Castle lies open.`,
        choices: [
            { text: "Take the halberd and continue", next: "castle_approach", action: () => addItem('golden_halberd') }
        ]
    },
    
    knight_exhaustion: {
        title: "The Cost of Caution",
        text: `You evade and evade, but the Sentinel does not tire. You do.

A misstep. The halberd catches your leg. The second strike ends the fight.`,
        death: true,
        deathText: "YOU DIED",
        choices: [
            { text: "Try again", next: "start" }
        ]
    },
    
    knight_flee: {
        title: "Prudent Withdrawal",
        text: `You retreat from the Sentinel's patrol route. There is no shame in knowing when to fight and when to flee.

The cave beckons, or perhaps the castle through another path.`,
        choices: [
            { text: "Enter Murkwater Cave", next: "murkwater_cave" },
            { text: "Circle around to the castle", next: "castle_approach" }
        ]
    },
    
    murkwater_cave: {
        title: "Murkwater Cave",
        text: `The cave is dark and damp. The sound of dripping water echoes endlessly. 

You find bloodstains on the stone—many have died here. At the deepest chamber, a Bloody Finger Nerijus emerges from the shadows.

"Your runes... will be mine."`,
        choices: [
            { text: "Fight the invader", next: "nerijus_fight" },
            { text: "Call for help", next: "nerijus_help" },
            { text: "Offer runes", next: "nerijus_betrayal" }
        ]
    },
    
    nerijus_fight: {
        title: "The Bloody Finger",
        text: `Nerijus attacks with frenzied aggression, his red dagger seeking your throat. He is fast—faster than you expected.`,
        choices: [
            { text: "Parry the attack", next: hasItem('broken_sword') ? "nerijus_victory" : "nerijus_death" },
            { text: "Block and counter", next: "nerijus_counter" },
            { text: "Dodge roll", next: "nerijus_dodge" }
        ]
    },
    
    nerijus_death: {
        title: "Outmatched",
        text: `Without a proper weapon, you cannot parry Nerijus's frenzied attacks. His dagger finds your heart.

"Weak..." he whispers as you fall.`,
        death: true,
        deathText: "YOU DIED",
        choices: [
            { text: "Try again", next: "start" }
        ]
    },
    
    nerijus_victory: {
        title: "Redemption",
        text: `Your parry is perfect. Nerijus staggers, and your counter-strike ends his invasion.

He dissolves into runes, leaving behind a Furled Finger—an item for summoning allies.`,
        choices: [
            { text: "Take the Furled Finger", next: "cave_exit", action: () => addItem('furled_finger') },
            { text: "Leave it and exit", next: "cave_exit" }
        ]
    },
    
    nerijus_counter: {
        title: "A Costly Exchange",
        text: `You block his dagger, but the impact shatters your guard. His second strike comes before you can recover.

The Bloody Finger claims another victim.`,
        death: true,
        deathText: "YOU DIED",
        choices: [
            { text: "Try again", next: "start" }
        ]
    },
    
    nerijus_dodge: {
        title: "The Dance of Death",
        text: `You roll past his attacks, but Nerijus anticipates your movement. His dagger follows your roll.

Sometimes, aggression is the only answer.`,
        death: true,
        deathText: "YOU DIED",
        choices: [
            { text: "Try again", next: "start" }
        ]
    },
    
    nerijus_help: {
        title: "Unexpected Aid",
        text: `You cry out for help. To your surprise, a golden summon sign appears—a fellow Tarnished answers your call.

Together, you overwhelm Nerijus. Victory through cooperation.`,
        choices: [
            { text: "Thank the phantom and continue", next: "cave_exit" }
        ]
    },
    
    nerijus_betrayal: {
        title: "The Price of Cowardice",
        text: `You offer your runes freely. Nerijus laughs as he takes them... and your life anyway.

"Never trust a Bloody Finger."`,
        death: true,
        deathText: "YOU DIED",
        choices: [
            { text: "Try again", next: "start" }
        ]
    },
    
    cave_exit: {
        title: "Emergence",
        text: `You exit the cave, blinking in the daylight. The castle looms closer now, its walls scarred by ancient battles.

A message on the ground reads: "Try jumping." Below it, a cliff drops into darkness.`,
        choices: [
            { text: "Ignore the message and take the road", next: "castle_approach" },
            { text: "Try jumping", next: "cliff_death" },
            { text: "Write your own message", next: "message_written" }
        ]
    },
    
    cliff_death: {
        title: "The Oldest Trick",
        text: `You jump. The message was a lie—a classic troll from another Tarnished.

The fall is long. The landing is sudden.`,
        death: true,
        deathText: "YOU DIED",
        choices: [
            { text: "Try again", next: "start" }
        ]
    },
    
    message_written: {
        title: "The Chain Continues",
        text: `You write "Try finger, but hole" and continue on your way. The tradition of cryptic messages lives on.

The road to Stormveil Castle awaits.`,
        choices: [
            { text: "Continue to the castle", next: "castle_approach" }
        ]
    },
    
    castle_approach: {
        title: "Stormveil Castle",
        text: `The castle gates are barred, but a side entrance yawns open—a gap in the walls where the stone has crumbled.

Inside, you hear the clash of steel and the roar of something inhuman. Godrick the Grafted awaits, but many dangers stand between you and the demigod.`,
        choices: [
            { text: "Enter through the gap", next: "castle_interior" },
            { text: "Scale the outer wall", next: "castle_wall" },
            { text: "Use the main gate (bait)", next: "gate_death" }
        ]
    },
    
    gate_death: {
        title: "The Grafted Scion",
        text: `You approach the main gate. It opens—but not for you. A Grafted Scion, a monstrosity of fused limbs, descends from above.

It is a boss meant for those who escape its initial ambush. You walked right into its lair.`,
        death: true,
        deathText: "YOU DIED",
        choices: [
            { text: "Try again", next: "start" }
        ]
    },
    
    castle_wall: {
        title: "The Ramparts",
        text: `You scale the outer wall, avoiding the main defenses. From the ramparts, you see the full scope of Stormveil's corruption.

Exiled knights patrol below. A massive war dog snarls in the courtyard. And somewhere above, the sound of grafting—flesh meeting flesh in unnatural union.`,
        choices: [
            { text: "Drop down silently", next: "courtyard_stealth" },
            { text: "Snipe from above", next: "rampart_snipe" },
            { text: "Charge in", next: "courtyard_charge" }
        ]
    },
    
    courtyard_stealth: {
        title: "Shadows and Silence",
        text: `You drop down behind a crumbling statue, unseen. The war dog passes mere feet away, sniffing the air but finding nothing.

Ahead, a lift leads deeper into the castle.`,
        choices: [
            { text: "Take the lift", next: "lift_descent" },
            { text: "Explore the courtyard", next: "courtyard_explore" }
        ]
    },
    
    rampart_snipe: {
        title: "The Archer",
        text: `You have no bow. The thought of sniping was optimistic at best.

Your hesitation alerts the knights below. Arrows fly upward. One finds its mark.`,
        death: true,
        deathText: "YOU DIED",
        choices: [
            { text: "Try again", next: "start" }
        ]
    },
    
    courtyard_charge: {
        title: "Glory and Gore",
        text: `You charge into the courtyard, screaming a battle cry. The war dog turns, the knights raise their swords, and you are overwhelmed by numbers.

Valor without strategy is merely suicide.`,
        death: true,
        deathText: "YOU DIED",
        choices: [
            { text: "Try again", next: "start" }
        ]
    },
    
    courtyard_explore: {
        title: "Hidden Treasures",
        text: `You find a hidden alcove containing a Smithing Stone and a note: "The Grafted fears fire."

Useful information. The lift still awaits.`,
        choices: [
            { text: "Take the lift", next: "lift_descent", action: () => { gameState.flags.fire_weakness = true; } }
        ]
    },
    
    lift_descent: {
        title: "Into the Depths",
        text: `The lift descends into the heart of Stormveil. The air grows thick with the smell of blood and grafted flesh.

You emerge in a grand hall. At the far end, upon a throne of corpses, sits Godrick the Grafted. He turns his many eyes upon you.

"Foul Tarnished... in search of the Elden Ring. Emboldened by the flame of ambition."`,
        choices: [
            { text: "Challenge Godrick", next: "godrick_fight" },
            { text: "Use Nepheli Loux's summon sign", next: "godrick_summon", condition: () => hasItem('furled_finger') },
            { text: "Retreat", next: "retreat_death" }
        ]
    },
    
    retreat_death: {
        title: "No Escape",
        text: `You turn to flee, but the lift has risen. Godrick laughs—a sound like breaking bones.

"None leave my domain. None but the grafted!"`,
        death: true,
        deathText: "YOU DIED",
        choices: [
            { text: "Try again", next: "start" }
        ]
    },
    
    godrick_fight: {
        title: "The Grafted Demigod",
        text: `Godrick rises from his throne, revealing the full horror of his form—dozens of arms grafted onto his body, wielding axes, swords, and dragon heads.

"Someone must extinguish thy flame!"`,
        choices: [
            { text: "Dodge the axe swing", next: "godrick_phase2" },
            { text: "Block the attack", next: "godrick_block_death" },
            { text: "Use fire (if known)", next: "godrick_fire", condition: () => gameState.flags.fire_weakness }
        ]
    },
    
    godrick_block_death: {
        title: "Overwhelming Force",
        text: `You raise your shield, but Godrick's axe shatters it—and you—with a single blow.

The Grafted does not know mercy.`,
        death: true,
        deathText: "YOU DIED",
        choices: [
            { text: "Try again", next: "start" }
        ]
    },
    
    godrick_phase2: {
        title: "The Dragon's Fury",
        text: `You dodge the axe, striking back. Godrick howls in pain—and rage.

"I am the lord of all that is golden!" He grafts a dragon head onto his arm and breathes fire across the arena.

The heat is unbearable.`,
        choices: [
            { text: "Roll through the flames", next: "godrick_victory" },
            { text: "Run from the fire", next: "godrick_fire_death" },
            { text: "Attack during the breath", next: "godrick_counter" }
        ]
    },
    
    godrick_fire_death: {
        title: "Consumed",
        text: `You run, but the flames follow. Godrick's dragon head tracks your movement, bathing the hall in fire.

Your ambition burns along with your flesh.`,
        death: true,
        deathText: "YOU DIED",
        choices: [
            { text: "Try again", next: "start" }
        ]
    },
    
    godrick_counter: {
        title: "A Desperate Gambit",
        text: `You charge through the flames, weapon raised. Your strike lands—but so does the dragon's breath.

You trade blows, but Godrick has more limbs to spare.`,
        death: true,
        deathText: "YOU DIED",
        choices: [
            { text: "Try again", next: "start" }
        ]
    },
    
    godrick_fire: {
        title: "Exploiting Weakness",
        text: `You remember the note—Godrick fears fire. You strike with flame, and the Grafted screams in genuine terror.

His grafted limbs writhe, rejecting his body. The dragon head turns on him.`,
        choices: [
            { text: "Press the advantage", next: "godrick_victory" }
        ]
    },
    
    godrick_summon: {
        title: "Warrior by Warrior",
        text: `You summon Nepheli Loux, warrior by adoption. Together, you face the Grafted.

She draws the dragon's fire while you strike at Godrick's true body. The coordination is perfect.`,
        choices: [
            { text: "Deliver the final blow", next: "godrick_victory" }
        ]
    },
    
    godrick_victory: {
        title: "Demigod Slain",
        text: `Your final strike severs Godrick's head from his many shoulders. The Grafted falls, his ambition finally ended.

A Great Rune rises from his corpse—power beyond measure. You have claimed your first demigod's blessing.

The path to the Erdtree opens. You are one step closer to becoming Elden Lord.`,
        choices: [
            { text: "Claim the Great Rune", next: "ending_elden_lord" },
            { text: "Reject the power", next: "ending_tarnished" }
        ]
    },
    
    weeping_peninsula: {
        title: "The Weeping Peninsula",
        text: `You travel south to the Weeping Peninsula, a land of eternal mourning. Here, the demigod Morgott's influence is weak, but other dangers lurk.

A castle called Morne stands at the peninsula's tip, its lord driven mad by grief.`,
        choices: [
            { text: "Enter Castle Morne", next: "castle_morne" },
            { text: "Return to Limgrave", next: "limgrave_path" }
        ]
    },
    
    castle_morne: {
        title: "The Ironsmith's Fall",
        text: `Castle Morne is in ruins. The servants have rebelled, and Lord Irneus has been driven to madness.

At the highest tower, you find him—weeping over a sword, his daughter's final gift. He attacks you, seeing enemies in every shadow.`,
        choices: [
            { text: "Put him out of his misery", next: "irneus_death" },
            { text: "Try to reason", next: "irneus_reason" },
            { text: "Leave him be", next: "morne_leave" }
        ]
    },
    
    irneus_death: {
        title: "Mercy or Murder?",
        text: `You strike down the mad lord. As he falls, clarity returns to his eyes.

"Irene... I couldn't protect..."

He dies with his daughter's name on his lips. You take the Grafted Blade Greatsword—a weapon of tragedy.`,
        choices: [
            { text: "Leave Castle Morne", next: "morne_ending" }
        ]
    },
    
    irneus_reason: {
        title: "Words in the Dark",
        text: `You speak softly, trying to reach through his madness. For a moment, he hesitates.

But grief has eaten too deep. He attacks, and you are forced to defend yourself. The outcome is the same.`,
        choices: [
            { text: "End his suffering", next: "irneus_death" }
        ]
    },
    
    morne_leave: {
        title: "The Path of Peace",
        text: `You turn away, leaving the mad lord to his grief. Not all battles need to be fought. Not all treasures need to be claimed.

You depart the Weeping Peninsula, your conscience clear but your power unchanged.`,
        choices: [
            { text: "Return to Limgrave", next: "limgrave_path" }
        ]
    },
    
    morne_ending: {
        title: "A Warrior's End",
        text: `You leave Castle Morne with the Grafted Blade, a weapon born from tragedy. Its weight reminds you of the cost of ambition.

Perhaps there are other ways to reach the Erdtree. Perhaps strength alone is not the answer.`,
        choices: [
            { text: "Seek the Frenzied Flame", next: "ending_frenzied" },
            { text: "Continue as Tarnished", next: "ending_tarnished" }
        ]
    },
    
    deathbird_fight: {
        title: "Death's Herald",
        text: `The Deathbird descends—a skeletal horror that predates the Erdtree. Its scythe harvests souls.

You fight, but the Deathbird is an ancient power. Without holy damage, it cannot be truly slain.`,
        choices: [
            { text: "Fight on", next: "deathbird_death" },
            { text: "Flee", next: "night_flee_death" }
        ]
    },
    
    deathbird_death: {
        title: "Death Blight",
        text: `The Deathbird's scythe passes through your defense. Death blight spreads from the wound, turning your flesh to stone.

You become another statue in the night.`,
        death: true,
        deathText: "YOU DIED",
        choices: [
            { text: "Try again", next: "start" }
        ]
    },
    
    night_flee_death: {
        title: "The Night Has Teeth",
        text: `You flee into the darkness, but the night of the Lands Between is hungry. Something catches your scent—something worse than the Deathbird.

You never see what kills you.`,
        death: true,
        deathText: "YOU DIED",
        choices: [
            { text: "Try again", next: "start" }
        ]
    },
    
    // Endings
    ending_elden_lord: {
        title: "The Elden Lord",
        text: `You claim the Great Rune, and power floods through you. This is only the beginning—three more demigods stand between you and the Erdtree.

But today, you have proven yourself worthy. You are Tarnished no longer.

You are Elden Lord in the making.

[THE JOURNEY CONTINUES...]`,
        ending: true,
        endingText: "ELDEN LORD ENDING",
        choices: [
            { text: "Play again", next: "start" }
        ]
    },
    
    ending_tarnished: {
        title: "The Tarnished Path",
        text: `You reject the Great Rune's power. Godrick's ambition dies with him, and you choose to walk your own path.

Without the demigods' blessings, the Erdtree will not open for you. But you are free—free from the Two Fingers, free from the Greater Will.

Perhaps that is its own kind of victory.

[THE TARNISHED ENDING]`,
        ending: true,
        endingText: "TARNISHED ENDING",
        choices: [
            { text: "Play again", next: "start" }
        ]
    },
    
    ending_frenzied: {
        title: "The Frenzied Flame",
        text: `You seek the Three Fingers, deep beneath the capital. Their embrace burns away your fingerprints, your identity, your very self.

The Frenzied Flame offers true equality—all will be one, all will be melted together. No more suffering. No more difference. No more you.

You become the Lord of Chaos.

[THE LORD OF FRENZIED FLAME ENDING]`,
        ending: true,
        endingText: "FRENZIED FLAME ENDING",
        choices: [
            { text: "Play again", next: "start" }
        ]
    }
};

// Helper functions
function addItem(item) {
    if (!gameState.inventory.includes(item)) {
        gameState.inventory.push(item);
    }
}

function hasItem(item) {
    return gameState.inventory.includes(item);
}

function updateStats() {
    document.getElementById('death-counter').textContent = `Deaths: ${gameState.deaths}`;
}

function renderScene(sceneId) {
    const scene = scenes[sceneId];
    if (!scene) {
        console.error(`Scene ${sceneId} not found`);
        return;
    }
    
    gameState.currentScene = sceneId;
    
    // Update story text
    const storyDiv = document.getElementById('story-text');
    let html = '';
    
    if (scene.title) {
        html += `<div class="scene-title">${scene.title}</div>`;
    }
    
    if (scene.death) {
        html += `<div class="death-message">${scene.deathText || 'YOU DIED'}</div>`;
        document.getElementById('game-screen').classList.add('death-screen');
        gameState.deaths++;
        updateStats();
    } else if (scene.ending) {
        html += `<div class="ending-message">${scene.endingText}</div>`;
        document.getElementById('game-screen').classList.add('victory-screen');
    } else {
        document.getElementById('game-screen').classList.remove('death-screen', 'victory-screen');
    }
    
    html += `<p>${scene.text.replace(/\n/g, '</p><p>')}</p>`;
    storyDiv.innerHTML = html;
    
    // Update choices
    const choicesDiv = document.getElementById('choices');
    choicesDiv.innerHTML = '';
    
    scene.choices.forEach(choice => {
        // Check condition if present
        if (choice.condition && !choice.condition()) {
            return;
        }
        
        const btn = document.createElement('button');
        btn.className = 'choice-btn';
        btn.textContent = choice.text;
        btn.onclick = () => {
            if (choice.action) {
                choice.action();
            }
            renderScene(choice.next);
        };
        choicesDiv.appendChild(btn);
    });
}

// Initialize game
document.addEventListener('DOMContentLoaded', () => {
    renderScene('start');
});
