import promptSync from "prompt-sync";
const prompt = promptSync()

console.log("Tu est la derniere chance pout tuer le dragon")
const r1: string = "r1"
const r2: string = "r2"

console.log('Tu est dans une foret ou vas tu gauche (r1) ou droite (r2) ? ')
let choice: string = prompt("r1 ou r2")
while (choice != r1 && choice != r2) {
    choice = prompt('Tu est dans une foret ou vas tu gauche (r1) ou droite (r2) ? ')
}

if (choice == r1) {
    console.log('Tu est arrivé devant une ville tu y rentre (r1) ou tu passe ton chamin (r2) ? ')
    let choice: string = prompt("r1 ou r2")
    while (choice != r1 && choice != r2) {
        choice = prompt('Tu est arrivé devant une ville tu y rentre (r1) ou tu passe ton chamin (r2) ? ')
    }

    if (choice == r1) {
        console.log('Tu est dans un marché tu vol (r1) ou tu achete (r2) ? ')
        let choice: string = prompt("r1 ou r2")
        while (choice != r1 && choice != r2) {
            choice = prompt('Tu est dans un marché tu vol (r1) ou tu achete (r2) ? ')
        }
        if (choice == r1) {
            console.log('Tu t es fait prendre tu a perdu ')
        }
        else {
            console.log('Tu achete épée (r1) ou une pomme (r2) ? ')
            let choice: string = prompt("r1 ou r2")
            while (choice != r1 && choice != r2) {
                choice = prompt('Tu achete épée (r1) ou une pomme (r2) ? ')
            }
            if (choice == r1) {
                console.log('Avec ton épée tu vas combattre le dragon')
                console.log('le dragon tu fuis (r1) ou tu attaque a ton tour (r2) ? ')
                let choice: string = prompt("r1 ou r2")
                while (choice != r1 && choice != r2) {
                    choice = prompt('le dragon tu fuis (r1) ou tu attaque a ton tour (r2) ? ')
                }
                if (choice == r1) {
                    console.log('Tu meurs')
                }
                else {
                    console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                    let choice: string = prompt("r1 ou r2")
                    while (choice != r1 && choice != r2) {
                        choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                    }
                }
                if (choice == r1) {
                    console.log('tu a reussi a réussi a le taper maintenant ');
                    console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                    let choice: string = prompt("r1 ou r2")
                    while (choice != r1 && choice != r2) {
                        choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                    }
                    if (choice == r2) {
                        console.log('tu a reussi a réussi a esquiver son coups maintenant ');
                        console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                        let choice: string = prompt("r1 ou r2")
                        while (choice != r1 && choice != r2) {
                            choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                        }
                        if (choice == r1) {
                            console.log('tu a reussi a vaincu le dragon avec l épée du marchand bravo ')
                        }
                        else
                            console.log('tu n a pas réussi a esquiver soncoups tu est mort')
                    }
                    else
                        console.log('tu n a pas réussi a esquiver soncoups tu est mort')
                }
                else
                    console.log('tu n a pas réussi a esquiver soncoups tu est mort')
            }
            else {
                console.log('Sans rien tu vas combattre le dragon')
                console.log('le dragon arrive tu fuis (r1) ou tu attaque a ton tour (r2) ? ')
                let choice: string = prompt("r1 ou r2")
                while (choice != r1 && choice != r2) {
                    choice = prompt('le dragon arrive tu fuis (r1) ou tu attaque a ton tour (r2) ? ')
                }
                if (choice == r1) {
                    console.log('Tu meurs')
                }
                else {
                    console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                    let choice: string = prompt("r1 ou r2")
                    while (choice != r1 && choice != r2) {
                        choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                    }
                }
                if (choice == r1) {
                    console.log('tu a reussi a réussi a le taper maintenant ');
                    console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                    let choice: string = prompt("r1 ou r2")
                    while (choice != r1 && choice != r2) {
                        choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                    }
                    if (choice == r2) {
                        console.log('tu a reussi a réussi a esquiver son coups maintenant ');
                        console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                        let choice: string = prompt("r1 ou r2")
                        while (choice != r1 && choice != r2) {
                            choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                        }
                        if (choice == r2) {
                            console.log('tu a reussi a reréussi a esquiver son coups maintenant ');
                            console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                            let choice: string = prompt("r1 ou r2")
                            while (choice != r1 && choice != r2) {
                                choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                            }
                            if (choice == r2) {
                                console.log('tu a reussi a rereréussi a esquiver son coups maintenant ');
                                console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                let choice: string = prompt("r1 ou r2")
                                while (choice != r1 && choice != r2) {
                                    choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                }
                                if (choice == r2) {
                                    console.log('tu a reussi a rerereréussi a esquiver son coups maintenant ');
                                    console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                    let choice: string = prompt("r1 ou r2")
                                    while (choice != r1 && choice != r2) {
                                        choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                    }

                                    if (choice == r1) {
                                        console.log('tu a reussi a vaincu le dragon avec enormement d essaie j ai pas tord et je le sais ')
                                    }
                                    else
                                        console.log('tu n a pas réussi a esquiver son coups tu est mort')
                                }
                                else
                                    console.log('tu n a pas réussi a esquiver son coups tu est mort')
                            }
                            else
                                console.log('tu n a pas réussi a esquiver son coups tu est mort')
                        }
                        else
                            console.log('tu n a pas réussi a esquiver son coups tu est mort')
                    }
                    else
                        console.log('tu n a pas réussi a esquiver son coups tu est mort')
                }
                else
                    console.log('tu n a pas réussi a esquiver son coups tu est mort')
            }
        }
    }
}
else {
    console.log('Tu devant un lac tu baigne (r1) ou tu pars (r2) ? ')
    let choice: string = prompt("r1 ou r2")
    while (choice != r1 && choice != r2) {
        choice = prompt('Tu devant un lac tu baigne (r1) ou tu pars (r2) ? ')
    }
    if (choice == r1) {
        console.log('Maintenanttu te pose (r1) ou tu pars (r2) ? ')
        let choice: string = prompt("r1 ou r2")
        while (choice != r1 && choice != r2) {
            choice = prompt('Maintenanttu te pose (r1) ou tu pars (r2) ? ')
        }
        if (choice == r1) {
            console.log('Pour te poser un feu de camps (r1) ou tu dors (r2) ? ')
            let choice: string = prompt("r1 ou r2")
            while (choice != r1 && choice != r2) {
                choice = prompt('Maintenanttu te pose (r1) ou tu pars (r2) ? ')
            }









        }
        else {
            console.log('Maintenanttu tu peux aller a gauche (r1) ou droite (r2) ? ')
            let choice: string = prompt("r1 ou r2")
            while (choice != r1 && choice != r2) {
                choice = prompt('Maintenanttu tu peux aller a gauche (r1) ou droite (r2) ? ')
            }
            if (choice == r1) {
                console.log('Tu vois une grotte tu l ignore (r1) ou tu rentre dedans (r2) ? ')
                let choice: string = prompt("r1 ou r2")
                while (choice != r1 && choice != r2) {
                    choice = prompt('Tu vois une grotte tu l ignore (r1) ou tu rentre dedans (r2) ? ')
                }
                if (choice == r1) {
                    console.log('Tu croise une épée dans la pierre ')
                    console.log('Tu la prends (r1) ou tu pars(r2) ');
                    let choice: string = prompt("r1 ou r2")
                    while (choice != r1 && choice != r2) {
                        choice = prompt('Tu la prends (r1) ou tu pars(r2) ')
                    }
                    if (choice == r1) {

                    }
                    else {
                        console.log('Tu est arrivé devant une ville tu y rentre (r1) ou tu passe ton chamin (r2) ? ')
                        let choice: string = prompt("r1 ou r2")
                        while (choice != r1 && choice != r2) {
                            choice = prompt('Tu est arrivé devant une ville tu y rentre (r1) ou tu passe ton chamin (r2) ? ')
                        }

                        if (choice == r1) {
                            console.log('Tu est dans un marché tu vol (r1) ou tu achete (r2) ? ')
                            let choice: string = prompt("r1 ou r2")
                            while (choice != r1 && choice != r2) {
                                choice = prompt('Tu est dans un marché tu vol (r1) ou tu achete (r2) ? ')
                            }
                            if (choice == r1) {
                                console.log('Tu t es fait prendre tu a perdu ')
                            }
                            else {
                                console.log('Tu achete épée (r1) ou une pomme (r2) ? ')
                                let choice: string = prompt("r1 ou r2")
                                while (choice != r1 && choice != r2) {
                                    choice = prompt('Tu achete épée (r1) ou une pomme (r2) ? ')
                                }
                                if (choice == r1) {
                                    console.log('Avec ton épée tu vas combattre le dragon')
                                    console.log('le dragon tu fuis (r1) ou tu attaque a ton tour (r2) ? ')
                                    let choice: string = prompt("r1 ou r2")
                                    while (choice != r1 && choice != r2) {
                                        choice = prompt('le dragon tu fuis (r1) ou tu attaque a ton tour (r2) ? ')
                                    }
                                    if (choice == r1) {
                                        console.log('Tu meurs')
                                    }
                                    else {
                                        console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                        let choice: string = prompt("r1 ou r2")
                                        while (choice != r1 && choice != r2) {
                                            choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                        }
                                    }
                                    if (choice == r1) {
                                        console.log('tu a reussi a réussi a le taper maintenant ');
                                        console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                        let choice: string = prompt("r1 ou r2")
                                        while (choice != r1 && choice != r2) {
                                            choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                        }
                                        if (choice == r2) {
                                            console.log('tu a reussi a réussi a esquiver son coups maintenant ');
                                            console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                            let choice: string = prompt("r1 ou r2")
                                            while (choice != r1 && choice != r2) {
                                                choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                            }
                                            if (choice == r1) {
                                                console.log('tu a reussi a vaincu le dragon avec l épée du marchand bravo ')
                                            }
                                            else
                                                console.log('tu n a pas réussi a esquiver soncoups tu est mort')
                                        }
                                        else
                                            console.log('tu n a pas réussi a esquiver soncoups tu est mort')
                                    }
                                    else
                                        console.log('tu n a pas réussi a esquiver soncoups tu est mort')
                                }
                                else {
                                    console.log('Sans rien tu vas combattre le dragon')
                                    console.log('le dragon arrive tu fuis (r1) ou tu attaque a ton tour (r2) ? ')
                                    let choice: string = prompt("r1 ou r2")
                                    while (choice != r1 && choice != r2) {
                                        choice = prompt('le dragon arrive tu fuis (r1) ou tu attaque a ton tour (r2) ? ')
                                    }
                                    if (choice == r1) {
                                        console.log('Tu meurs')
                                    }
                                    else {
                                        console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                        let choice: string = prompt("r1 ou r2")
                                        while (choice != r1 && choice != r2) {
                                            choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                        }
                                        if (choice == r1) {
                                            console.log('tu a reussi a réussi a le taper maintenant ');
                                            console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                            let choice: string = prompt("r1 ou r2")
                                            while (choice != r1 && choice != r2) {
                                                choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                            }
                                            if (choice == r2) {
                                                console.log('tu a reussi a réussi a esquiver son coups maintenant ');
                                                console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                                let choice: string = prompt("r1 ou r2")
                                                while (choice != r1 && choice != r2) {
                                                    choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                                }
                                                if (choice == r2) {
                                                    console.log('tu a reussi a reréussi a esquiver son coups maintenant ');
                                                    console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                                    let choice: string = prompt("r1 ou r2")
                                                    while (choice != r1 && choice != r2) {
                                                        choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                                    }
                                                    if (choice == r2) {
                                                        console.log('tu a reussi a rereréussi a esquiver son coups maintenant ');
                                                        console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                                        let choice: string = prompt("r1 ou r2")
                                                        while (choice != r1 && choice != r2) {
                                                            choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                                        }
                                                        if (choice == r2) {
                                                            console.log('tu a reussi a rerereréussi a esquiver son coups maintenant ');
                                                            console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                                            let choice: string = prompt("r1 ou r2")
                                                            while (choice != r1 && choice != r2) {
                                                                choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                                            }

                                                            if (choice == r1) {
                                                                console.log('tu a reussi a vaincu le dragon avec enormement d essaie j ai pas tord et je le sais ')
                                                            }
                                                            else
                                                                console.log('tu n a pas réussi a esquiver son coups tu est mort')
                                                        }
                                                        else
                                                            console.log('tu n a pas réussi a esquiver son coups tu est mort')
                                                    }
                                                    else
                                                        console.log('tu n a pas réussi a esquiver son coups tu est mort')
                                                }
                                                else
                                                    console.log('tu n a pas réussi a esquiver son coups tu est mort')
                                            }
                                            else
                                                console.log('tu n a pas réussi a esquiver son coups tu est mort')
                                        }
                                        else
                                            console.log('tu n a pas réussi a esquiver son coups tu est mort')
                                    }
                                }

                            }
                        }
                    }
                }
            }
            else {
                console.log('Tu rentre et tu crois un ourse il s apprete a t aggresser');
                console.log('Tu l affronte a main nue (r1) ou tu fuis (r2) ? ')
                let choice: string = prompt("r1 ou r2")
                while (choice != r1 && choice != r2) {
                    choice = prompt('Tu l affronte a main nue (r1) ou tu fuis (r2) ? ')
                }
                if (choice == r1) {
                    console.log('Tu meurs')
                }
                else {
                    {
                        console.log('Tu est arrivé devant une ville tu y rentre (r1) ou tu passe ton chamin (r2) ? ')
                        let choice: string = prompt("r1 ou r2")
                        while (choice != r1 && choice != r2) {
                            choice = prompt('Tu est arrivé devant une ville tu y rentre (r1) ou tu passe ton chamin (r2) ? ')
                        }

                        if (choice == r1) {
                            console.log('Tu est dans un marché tu vol (r1) ou tu achete (r2) ? ')
                            let choice: string = prompt("r1 ou r2")
                            while (choice != r1 && choice != r2) {
                                choice = prompt('Tu est dans un marché tu vol (r1) ou tu achete (r2) ? ')
                            }
                            if (choice == r1) {
                                console.log('Tu t es fait prendre tu a perdu ')
                            }
                            else {
                                console.log('Tu achete épée (r1) ou une pomme (r2) ? ')
                                let choice: string = prompt("r1 ou r2")
                                while (choice != r1 && choice != r2) {
                                    choice = prompt('Tu achete épée (r1) ou une pomme (r2) ? ')
                                }
                                if (choice == r1) {
                                    console.log('Avec ton épée tu vas combattre le dragon')
                                    console.log('le dragon tu fuis (r1) ou tu attaque a ton tour (r2) ? ')
                                    let choice: string = prompt("r1 ou r2")
                                    while (choice != r1 && choice != r2) {
                                        choice = prompt('le dragon tu fuis (r1) ou tu attaque a ton tour (r2) ? ')
                                    }
                                    if (choice == r1) {
                                        console.log('Tu meurs')
                                    }
                                    else {
                                        console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                        let choice: string = prompt("r1 ou r2")
                                        while (choice != r1 && choice != r2) {
                                            choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                        }
                                    }
                                    if (choice == r1) {
                                        console.log('tu a reussi a réussi a le taper maintenant ');
                                        console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                        let choice: string = prompt("r1 ou r2")
                                        while (choice != r1 && choice != r2) {
                                            choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                        }
                                        if (choice == r2) {
                                            console.log('tu a reussi a réussi a esquiver son coups maintenant ');
                                            console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                            let choice: string = prompt("r1 ou r2")
                                            while (choice != r1 && choice != r2) {
                                                choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                            }
                                            if (choice == r1) {
                                                console.log('tu a reussi a vaincu le dragon avec l épée du marchand bravo ')
                                            }
                                            else
                                                console.log('tu n a pas réussi a esquiver soncoups tu est mort')
                                        }
                                        else
                                            console.log('tu n a pas réussi a esquiver soncoups tu est mort')
                                    }
                                    else
                                        console.log('tu n a pas réussi a esquiver soncoups tu est mort')
                                }
                                else {
                                    console.log('Sans rien tu vas combattre le dragon')
                                    console.log('le dragon arrive tu fuis (r1) ou tu attaque a ton tour (r2) ? ')
                                    let choice: string = prompt("r1 ou r2")
                                    while (choice != r1 && choice != r2) {
                                        choice = prompt('le dragon arrive tu fuis (r1) ou tu attaque a ton tour (r2) ? ')
                                    }
                                    if (choice == r1) {
                                        console.log('Tu meurs')
                                    }
                                    else {
                                        console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                        let choice: string = prompt("r1 ou r2")
                                        while (choice != r1 && choice != r2) {
                                            choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                        }
                                    }
                                    if (choice == r1) {
                                        console.log('tu a reussi a réussi a le taper maintenant ');
                                        console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                        let choice: string = prompt("r1 ou r2")
                                        while (choice != r1 && choice != r2) {
                                            choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                        }
                                        if (choice == r2) {
                                            console.log('tu a reussi a réussi a esquiver son coups maintenant ');
                                            console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                            let choice: string = prompt("r1 ou r2")
                                            while (choice != r1 && choice != r2) {
                                                choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                            }
                                            if (choice == r2) {
                                                console.log('tu a reussi a reréussi a esquiver son coups maintenant ');
                                                console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                                let choice: string = prompt("r1 ou r2")
                                                while (choice != r1 && choice != r2) {
                                                    choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                                }
                                                if (choice == r2) {
                                                    console.log('tu a reussi a rereréussi a esquiver son coups maintenant ');
                                                    console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                                    let choice: string = prompt("r1 ou r2")
                                                    while (choice != r1 && choice != r2) {
                                                        choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                                    }
                                                    if (choice == r2) {
                                                        console.log('tu a reussi a rerereréussi a esquiver son coups maintenant ');
                                                        console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                                        let choice: string = prompt("r1 ou r2")
                                                        while (choice != r1 && choice != r2) {
                                                            choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                                        }

                                                        if (choice == r1) {
                                                            console.log('tu a reussi a vaincu le dragon avec enormement d essaie j ai pas tord et je le sais ')
                                                        }
                                                        else
                                                            console.log('tu n a pas réussi a esquiver son coups tu est mort')
                                                    }
                                                    else
                                                        console.log('tu n a pas réussi a esquiver son coups tu est mort')
                                                }
                                                else
                                                    console.log('tu n a pas réussi a esquiver son coups tu est mort')
                                            }
                                            else
                                                console.log('tu n a pas réussi a esquiver son coups tu est mort')
                                        }
                                        else
                                            console.log('tu n a pas réussi a esquiver son coups tu est mort')
                                    }
                                    else
                                        console.log('tu n a pas réussi a esquiver son coups tu est mort')
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    else {
        console.log('Tu est arrivé devant une ville tu y rentre (r1) ou tu passe ton chamin (r2) ? ')
        let choice: string = prompt("r1 ou r2")
        while (choice != r1 && choice != r2) {
            choice = prompt('Tu est arrivé devant une ville tu y rentre (r1) ou tu passe ton chamin (r2) ? ')
        }

        if (choice == r1) {
            console.log('Tu est dans un marché tu vol (r1) ou tu achete (r2) ? ')
            let choice: string = prompt("r1 ou r2")
            while (choice != r1 && choice != r2) {
                choice = prompt('Tu est dans un marché tu vol (r1) ou tu achete (r2) ? ')
            }
            if (choice == r1) {
                console.log('Tu t es fait prendre tu a perdu ')
            }
            else {
                console.log('Tu achete épée (r1) ou une pomme (r2) ? ')
                let choice: string = prompt("r1 ou r2")
                while (choice != r1 && choice != r2) {
                    choice = prompt('Tu achete épée (r1) ou une pomme (r2) ? ')
                }
                if (choice == r1) {
                    console.log('Avec ton épée tu vas combattre le dragon')
                    console.log('le dragon tu fuis (r1) ou tu attaque a ton tour (r2) ? ')
                    let choice: string = prompt("r1 ou r2")
                    while (choice != r1 && choice != r2) {
                        choice = prompt('le dragon tu fuis (r1) ou tu attaque a ton tour (r2) ? ')
                    }
                    if (choice == r1) {
                        console.log('Tu meurs')
                    }
                    else {
                        console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                        let choice: string = prompt("r1 ou r2")
                        while (choice != r1 && choice != r2) {
                            choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                        }
                    }
                    if (choice == r1) {
                        console.log('tu a reussi a réussi a le taper maintenant ');
                        console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                        let choice: string = prompt("r1 ou r2")
                        while (choice != r1 && choice != r2) {
                            choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                        }
                        if (choice == r2) {
                            console.log('tu a reussi a réussi a esquiver son coups maintenant ');
                            console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                            let choice: string = prompt("r1 ou r2")
                            while (choice != r1 && choice != r2) {
                                choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                            }
                            if (choice == r1) {
                                console.log('tu a reussi a vaincu le dragon avec l épée du marchand bravo ')
                            }
                            else
                                console.log('tu n a pas réussi a esquiver soncoups tu est mort')
                        }
                        else
                            console.log('tu n a pas réussi a esquiver soncoups tu est mort')
                    }
                    else
                        console.log('tu n a pas réussi a esquiver soncoups tu est mort')
                }
                else {
                    console.log('Sans rien tu vas combattre le dragon')
                    console.log('le dragon arrive tu fuis (r1) ou tu attaque a ton tour (r2) ? ')
                    let choice: string = prompt("r1 ou r2")
                    while (choice != r1 && choice != r2) {
                        choice = prompt('le dragon arrive tu fuis (r1) ou tu attaque a ton tour (r2) ? ')
                    }
                    if (choice == r1) {
                        console.log('Tu meurs')
                    }
                    else {
                        console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                        let choice: string = prompt("r1 ou r2")
                        while (choice != r1 && choice != r2) {
                            choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                        }
                    }
                    if (choice == r1) {
                        console.log('tu a reussi a réussi a le taper maintenant ');
                        console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                        let choice: string = prompt("r1 ou r2")
                        while (choice != r1 && choice != r2) {
                            choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                        }
                        if (choice == r2) {
                            console.log('tu a reussi a réussi a esquiver son coups maintenant ');
                            console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                            let choice: string = prompt("r1 ou r2")
                            while (choice != r1 && choice != r2) {
                                choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                            }
                            if (choice == r2) {
                                console.log('tu a reussi a reréussi a esquiver son coups maintenant ');
                                console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                let choice: string = prompt("r1 ou r2")
                                while (choice != r1 && choice != r2) {
                                    choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                }
                                if (choice == r2) {
                                    console.log('tu a reussi a rereréussi a esquiver son coups maintenant ');
                                    console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                    let choice: string = prompt("r1 ou r2")
                                    while (choice != r1 && choice != r2) {
                                        choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                    }
                                    if (choice == r2) {
                                        console.log('tu a reussi a rerereréussi a esquiver son coups maintenant ');
                                        console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                        let choice: string = prompt("r1 ou r2")
                                        while (choice != r1 && choice != r2) {
                                            choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                        }

                                        if (choice == r1) {
                                            console.log('tu a reussi a vaincu le dragon avec enormement d essaie j ai pas tord et je le sais ')
                                        }
                                        else
                                            console.log('tu n a pas réussi a esquiver son coups tu est mort')
                                    }
                                    else
                                        console.log('tu n a pas réussi a esquiver son coups tu est mort')
                                }
                                else
                                    console.log('tu n a pas réussi a esquiver son coups tu est mort')
                            }
                            else
                                console.log('tu n a pas réussi a esquiver son coups tu est mort')
                        }
                        else
                            console.log('tu n a pas réussi a esquiver son coups tu est mort')
                    }
                    else
                        console.log('tu n a pas réussi a esquiver son coups tu est mort')
                }
            }
        }
        else {
            console.log('Tu est arrivé devant une ville tu y rentre (r1) ou tu passe ton chamin (r2) ? ')
            let choice: string = prompt("r1 ou r2")
            while (choice != r1 && choice != r2) {
                choice = prompt('Tu est arrivé devant une ville tu y rentre (r1) ou tu passe ton chamin (r2) ? ')
            }

            if (choice == r1) {
                console.log('Tu est dans un marché tu vol (r1) ou tu achete (r2) ? ')
                let choice: string = prompt("r1 ou r2")
                while (choice != r1 && choice != r2) {
                    choice = prompt('Tu est dans un marché tu vol (r1) ou tu achete (r2) ? ')
                }
                if (choice == r1) {
                    console.log('Tu t es fait prendre tu a perdu ')
                }
                else {
                    console.log('Tu achete épée (r1) ou une pomme (r2) ? ')
                    let choice: string = prompt("r1 ou r2")
                    while (choice != r1 && choice != r2) {
                        choice = prompt('Tu achete épée (r1) ou une pomme (r2) ? ')
                    }
                    if (choice == r1) {
                        console.log('Avec ton épée tu vas combattre le dragon')
                        console.log('le dragon tu fuis (r1) ou tu attaque a ton tour (r2) ? ')
                        let choice: string = prompt("r1 ou r2")
                        while (choice != r1 && choice != r2) {
                            choice = prompt('le dragon tu fuis (r1) ou tu attaque a ton tour (r2) ? ')
                        }
                        if (choice == r1) {
                            console.log('Tu meurs')
                        }
                        else {
                            console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                            let choice: string = prompt("r1 ou r2")
                            while (choice != r1 && choice != r2) {
                                choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                            }
                        }
                        if (choice == r1) {
                            console.log('tu a reussi a réussi a le taper maintenant ');
                            console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                            let choice: string = prompt("r1 ou r2")
                            while (choice != r1 && choice != r2) {
                                choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                            }
                            if (choice == r2) {
                                console.log('tu a reussi a réussi a esquiver son coups maintenant ');
                                console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                let choice: string = prompt("r1 ou r2")
                                while (choice != r1 && choice != r2) {
                                    choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                }
                                if (choice == r1) {
                                    console.log('tu a reussi a vaincu le dragon avec l épée du marchand bravo ')
                                }
                                else
                                    console.log('tu n a pas réussi a esquiver soncoups tu est mort')
                            }
                            else
                                console.log('tu n a pas réussi a esquiver soncoups tu est mort')
                        }
                        else
                            console.log('tu n a pas réussi a esquiver soncoups tu est mort')
                    }
                    else {
                        console.log('Sans rien tu vas combattre le dragon')
                        console.log('le dragon arrive tu fuis (r1) ou tu attaque a ton tour (r2) ? ')
                        let choice: string = prompt("r1 ou r2")
                        while (choice != r1 && choice != r2) {
                            choice = prompt('le dragon arrive tu fuis (r1) ou tu attaque a ton tour (r2) ? ')
                        }
                        if (choice == r1) {
                            console.log('Tu meurs')
                        }
                        else {
                            console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                            let choice: string = prompt("r1 ou r2")
                            while (choice != r1 && choice != r2) {
                                choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                            }
                        }
                        if (choice == r1) {
                            console.log('tu a reussi a réussi a le taper maintenant ');
                            console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                            let choice: string = prompt("r1 ou r2")
                            while (choice != r1 && choice != r2) {
                                choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                            }
                            if (choice == r2) {
                                console.log('tu a reussi a réussi a esquiver son coups maintenant ');
                                console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                let choice: string = prompt("r1 ou r2")
                                while (choice != r1 && choice != r2) {
                                    choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                }
                                if (choice == r2) {
                                    console.log('tu a reussi a reréussi a esquiver son coups maintenant ');
                                    console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                    let choice: string = prompt("r1 ou r2")
                                    while (choice != r1 && choice != r2) {
                                        choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                    }
                                    if (choice == r2) {
                                        console.log('tu a reussi a rereréussi a esquiver son coups maintenant ');
                                        console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                        let choice: string = prompt("r1 ou r2")
                                        while (choice != r1 && choice != r2) {
                                            choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                        }
                                        if (choice == r2) {
                                            console.log('tu a reussi a rerereréussi a esquiver son coups maintenant ');
                                            console.log('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                            let choice: string = prompt("r1 ou r2")
                                            while (choice != r1 && choice != r2) {
                                                choice = prompt('Tu attaque (r1) ou tu esquive (r2) le dragon ? ')
                                            }

                                            if (choice == r1) {
                                                console.log('tu a reussi a vaincu le dragon avec enormement d essaie j ai pas tord et je le sais ')
                                            }
                                            else
                                                console.log('tu n a pas réussi a esquiver son coups tu est mort')
                                        }
                                        else
                                            console.log('tu n a pas réussi a esquiver son coups tu est mort')
                                    }
                                    else
                                        console.log('tu n a pas réussi a esquiver son coups tu est mort')
                                }
                                else
                                    console.log('tu n a pas réussi a esquiver son coups tu est mort')
                            }
                            else
                                console.log('tu n a pas réussi a esquiver son coups tu est mort')
                        }
                        else
                            console.log('tu n a pas réussi a esquiver son coups tu est mort')
                    }
                }
            }
        }
    }
}
