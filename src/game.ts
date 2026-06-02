import fs from "fs";
import readline from "readline";

interface UserData {
    username: string;
    gold: number;
    level: number;
    xp: number;
    enemiesSlain: number;
    treesChopped: number;
    oresMined: number;
}

let username: string;
const userDataFilePath: string = "src/userData.json";
let userData: UserData;

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

class Enemy {
    private health: number;
    private attackDamage: number;
    private amountOfGold: number;

    public constructor(
        health: number,
        attackDamage: number,
        amountOfGold: number,
    ) {
        this.health = health;
        this.attackDamage = attackDamage;
        this.amountOfGold = amountOfGold;
    }

    public takeDamage(amount: number) {
        this.health -= amount;
        if (this.health < 0) {
            this.health = 0;
        }
    }

    public isDead(): boolean {
        return this.health <= 0;
    }

    public getStats() {
        return {
            attackDamage: this.attackDamage,
            health: this.health,
            amountOfGold: this.amountOfGold,
        };
    }

    public getAmountOfGold() {
        return this.amountOfGold;
    }
}

function randomNumberGenerator(min: number, max: number) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateLowLevelScrub() {
    const health: number = randomNumberGenerator(30, 50);
    const attackDamage: number = randomNumberGenerator(5, 10);
    const amountOfGold: number = randomNumberGenerator(5, 15);

    const lowLevelScrub: Enemy = new Enemy(health, attackDamage, amountOfGold);

    return lowLevelScrub;
}

function mine() {}
function chop() {}
function battle() {
    if (userData.level <= 5) {
        const enemy = generateLowLevelScrub();
        let playerHealth = 100;

        function playerTurn() {
            if (playerHealth <= 0) {
                console.log("You died!");
                return;
            }

            const playerDamage: number = randomNumberGenerator(5, 15);

            rl.question(
                `Enemy: ${enemy.getStats().health} HP. "A" to attack: `,
                (option) => {
                    if (option.toLowerCase() === "a") {
                        enemy.takeDamage(playerDamage);
                        console.log(
                            `You have dealt ${playerDamage} damage to the Enemy. Their health: ${enemy.getStats().health}`,
                        );
                    }
                    enemyTurn();
                },
            );
        }

        function enemyTurn() {
            if (enemy.isDead()) {
                console.log(
                    `You win! The Enemy dropped ${enemy.getAmountOfGold()} gold.`,
                );
                return;
            }

            playerHealth -= enemy.getStats().attackDamage;
            console.log(
                `The Enemy dealt ${enemy.getStats().attackDamage} damage to you. Your health is: ${playerHealth}`,
            );
            playerTurn();
        }

        playerTurn();
    }
}

function gameLoop() {
    console.log(userData);
    rl.question(
        "What would you like to do (Mine, Chop, Battle): ",
        (option: string) => {
            switch (option.toLowerCase()) {
                case "mine":
                    mine();
                case "chop":
                    chop();
                case "battle":
                    battle();
            }
        },
    );
}

function getUserData(username: string) {
    const users: any = JSON.parse(fs.readFileSync(userDataFilePath, "utf-8"));

    users.forEach((data: any) => {
        if (data["username"] == username) {
            userData = data;
            gameLoop();
        }
    });
}

function firstTimePlaying() {
    console.log(
        "You're a freshly-crowned dungeon lord who's inherited a damp, empty cave and a single ambition: build the largest pile of gold the underworld has ever seen.",
    );

    rl.question(
        "What would you like your username to be: ",
        (chosenUserName: string) => {
            const initialUserData = {
                username: chosenUserName,
                gold: 0,
                level: 0,
                xp: 0,
                enemiesSlain: 0,
                treesChopped: 0,
                oresMined: 0,
            };

            const users: any = JSON.parse(
                fs.readFileSync(userDataFilePath, "utf-8"),
            );

            users.push(initialUserData);

            fs.writeFileSync(
                userDataFilePath,
                JSON.stringify(users, null, 4),
                "utf-8",
            );
        },
    );
}

function main() {
    rl.question("Have you played before? (Y/N): ", (test: string) => {
        if (test.toLowerCase() === "y") {
            rl.question("What's your username?: ", (username: string) => {
                getUserData(username);
            });
        } else if (test.toLowerCase() === "n") {
            firstTimePlaying();
        } else {
            console.log("Invalid option!");
            main();
        }
    });
}

main();
