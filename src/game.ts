import fs from "fs";
import readline from "readline";

let username: string;
const userDataFilePath: string = "src/userData.json";
let userData: object;

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

class Enemy {
    private health: number;

    public constructor(health: number) {
        this.health = health;
    }
}

function mine() {}
function chop() {}
function battle() {}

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
