import promptSync from "prompt-sync";
const prompt = promptSync()

let day: number = Number(prompt("Un chiffre entre 1 et 7 "))

switch (day) {
    case 1:
        console.log("Lundi");
        break;
    case 2:
        console.log("Mardi");
        break;
    case 3:
        console.log("Mercredi");
        break;
    default:
}
