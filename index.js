

let saldo = 0
let nivel = ""
function saldodePartidas(vitorias,derrotas){
    saldo = vitorias - derrotas
    return saldo
}

function avaliarsaldo(saldo){
    if (saldo <= 10){
        nivel = "ferro"
    }
    else if (saldo > 10 && saldo <= 20){
        nivel = "Bronze"
    }
    else if( saldo > 20 && saldo <= 50){
        nivel = "Prata"
    }
    else if( saldo > 50 && saldo <= 80){
        nivel = "ouro"
    }
    else if( saldo > 80 && saldo <= 90){
        nivel = "Diamante"
    }
    else if( saldo > 90 && saldo <= 100){
        nivel = "Lendário"
    }
    else{
        nivel = "Imortal"
    }

  return nivel;
    
}

function main(vitorias,derrotas){
    let saldofinal = saldodePartidas(vitorias,derrotas);
    let nivelfinal = avaliarsaldo(saldofinal);

    return console.log("O Herói tem de saldo de " + saldofinal + " está no nível de " + nivelfinal);

}

main(80 , 10);

