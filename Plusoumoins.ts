let lune: number = 12
let soleil: number = 0
let eclipse: number = -12

if (lune > soleil) {
    if (lune > eclipse) {
        if (eclipse > soleil){
            console.log("lune>eclipse>soleil")
        }
        else if (soleil > eclipse) {
            console.log("lune>soleil>eclipse")
        }    
    }
}

else if (soleil > lune) {
    if (soleil > eclipse) {
        if (lune > eclipse){
            console.log("soleil>lune>eclipse")
        }
        else if (eclipse > lune) {
            console.log("soleil>eclipse>lune")
        }
    }
}

else if (eclipse > lune) {
    if (eclipse > soleil) {
        if (lune > soleil){
            console.log("eclipse>lune>soleil")
        }
        else if (soleil > lune) {
            console.log("eclipse>soleile>lune")
        }
    }
}
