// ======================
// COMBAT UTILITIES
// ======================

function calculateAttack(attack, defense, critical) {
    function calculateDamage() {
        let baseDamage = attack - defense;
        if (baseDamage < 0) return 0;
        return critical ? baseDamage * 2 : baseDamage;
    }
    return calculateDamage;
}

function calculateFinalDamage({ attack, defense, reduceHalf }) {
    const originalDamage = calculateAttack(attack, defense, false)();
    let finalDamage = originalDamage;

    if (reduceHalf) {
        finalDamage = finalDamage / 2;
    }

    return {
        damage: finalDamage,
        originalDamage
    };
}

function getRandomValues(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function winner(playerLife, machineLife) {
    if (playerLife > machineLife) {
        console.log("You won the battle!");
    } else if (playerLife < machineLife) {
        console.log("You lost!");
    } else if (playerLife <= 0 && machineLife <= 0) {
        console.log("Draw!");
    }
}

// ======================
// MOVES
// ======================

function getRandomMachineMove() {
    const moves = ["Attack", "Defend"];
    const index = getRandomValues(0, moves.length - 1);
    return moves[index];
}

function getPlayerMove(player) {
    const question = prompt("--- Attack | Defend ---");
    player.movement.type = question;
    applyAction(player, question);
    return player;
}

function getMachineMove(machine) {
    applyAction(machine, getRandomMachineMove());
}

function applyAction(player, action) {
    switch (action) {
        case "Attack":
            player.movement.type = "Attack";
            player.attack = getRandomValues(0, 100);
            break;
        case "Defend":
            player.movement.type = "Defend";
            player.defense = getRandomValues(0, 100);
            break;
        default:
            player.movement.type = "No action";
            player.attack = 0;
            player.defense = 0;
            break;
    }
    return player;
}

// ======================
// LOGS
// ======================

function printMovement(movement, player) {
    console.log(`${player} ${movement}`);
}

function logTurn(turnsPlayed, playerMove, playerAttack, machineMove, machineAttack, damage) {
    console.log(
`Turn ${turnsPlayed}
Player ${playerMove} with ${playerAttack}
Enemy ${machineMove} with ${machineAttack}
💥 Damage dealt: ${damage}`
    );
}

// ======================
// LIFE STATE
// ======================

function stateLivePlayer(playerLife, machineLife) {
    return !(playerLife <= 0 || machineLife <= 0);
}

// ======================
// GAME
// ======================

const play = () => {

    function save() {
        const player = {
            playerLife: 100,
            movement: { type: "" },
            attack: 0,
            defense: 0,
            id: "Player"
        };

        const machine = {
            playerLife: 100,
            movement: { type: "" },
            attack: 0,
            defense: 0,
            id: "Machine"
        };

        return {
            battle(machine, player, turnsPlayed) {

                getPlayerMove(player);
                printMovement(player.movement.type, player.id);

                getMachineMove(machine);
                printMovement(machine.movement.type, machine.id);

                const playerMove = player.movement.type;
                const machineMove = machine.movement.type;

                if (machineMove === "Attack" && playerMove === "Attack") {

                    const playerDmg = calculateFinalDamage({
                        attack: player.attack,
                        defense: player.defense,
                        reduceHalf: false
                    });

                    const machineDmg = calculateFinalDamage({
                        attack: machine.attack,
                        defense: machine.defense,
                        reduceHalf: false
                    });

                    player.playerLife -= machineDmg.damage;
                    machine.playerLife -= playerDmg.damage;

                    logTurn(
                        turnsPlayed,
                        playerMove,
                        player.attack,
                        machineMove,
                        machine.attack,
                        playerDmg.damage
                    );

                } else if (playerMove === "Defend" && machineMove === "Attack") {

                    const playerDmg = calculateFinalDamage({
                        attack: machine.attack,
                        defense: player.defense,
                        reduceHalf: true
                    });

                    player.playerLife -= playerDmg.damage;

                    logTurn(
                        turnsPlayed,
                        playerMove,
                        player.attack,
                        machineMove,
                        machine.attack,
                        playerDmg.damage
                    );

                } else if (playerMove === "Attack" && machineMove === "Defend") {

                    const machineDmg = calculateFinalDamage({
                        attack: player.attack,
                        defense: machine.defense,
                        reduceHalf: true
                    });

                    machine.playerLife -= machineDmg.damage;

                    logTurn(
                        turnsPlayed,
                        playerMove,
                        player.attack,
                        machineMove,
                        machine.attack,
                        machineDmg.damage
                    );
                }

                console.log(`❤️ Player Life: ${player.playerLife}`);
                console.log(`💀 Machine Life: ${machine.playerLife}`);
                console.log("────────────────────────────");
            },

            getPlayer() { 
                return player; 
            },
            getMachine() { 
                return machine; 
            }
        };
    }

    const cartridge = save();
    const gameTurns = 5;
    let turnsPlayed = 1;
    let isLivePlayer = true;
    const playerLife = cartridge.getPlayer().playerLife;
    const machineLife = cartridge.getMachine().playerLife;

    prompt("Welcome to combat. Press Enter.");

    do {
        cartridge.battle(cartridge.getMachine(), cartridge.getPlayer(), turnsPlayed);
        isLivePlayer = stateLivePlayer(
            cartridge.getPlayer().playerLife,
            cartridge.getMachine().playerLife
        );
        turnsPlayed++;
    } while (turnsPlayed <= gameTurns && isLivePlayer);

    winner(playerLife, machineLife);

    console.log("🏁 End of combat");
};

play();
