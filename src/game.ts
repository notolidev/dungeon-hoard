import readline from "readline";

let username: string;
let hasPlayedBefore: boolean = false;

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

function initialise() {
    rl.question("Have you played before? (Y/N): ", (test: string) => {
        console.log(test);
    });
}

initialise();
