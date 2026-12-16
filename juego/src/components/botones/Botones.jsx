import { useState } from "react";
import "./Botones.css";
import Boton from "./Boton";

const Botones = () => {

    // creamos el array con todos los valores que necesitamos para hacer el tres en raya
    const [celdas, setCeldas] = useState([
        " ", " ", " ",
        " ", " ", " ",
        " ", " ", " "
    ]);

    const cambiarCelda = (indice) => {

        // creamos un array nuevo y le añadimos los elementos del array celdas
        const nuevasCeldas = [...celdas];

        // comprobamos la simbologia del incice seleccionado
        if (nuevasCeldas[indice] === " ") {
            nuevasCeldas[indice] = "X";
        } else if (nuevasCeldas[indice] === "X") {
            nuevasCeldas[indice] = "O";
        } else {
            nuevasCeldas[indice] = " ";
        }

        // modificamos el array celdas añadiendo el nuevo array
        setCeldas(nuevasCeldas);

        // comprobamos si hay alguna combinacion ganadora
        comprobarganador(nuevasCeldas);

    };

    // creamos un array con todas las combinaciones ganadoras posibles
    const ganadores = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

    // funcion que entra en cada una de las combinaciones del array y comprueba si hay coincidencias
    const comprobarganador = (tablero) =>{
        let ganar = false;
        ganadores.forEach(element => {
            // console.log(celdas[element[0]])
            if(tablero[element[0]] != ' ' && tablero[element[0]] === tablero[element[1]] && tablero[element[1]] === tablero[element[2]]){
                alert('HA GANADO ' + tablero[element[0]] );
                ganar = true;
                return;
            }
            
        });
        let contador = 0;
        tablero.forEach(element =>{
            if(element !== ' '){
                contador++;
            }
        })
        if(contador === tablero.length && !ganar){
            alert('empate');
        }
    }

    // devolvemos para que se pueda visualizar
    return (
        <div className="cuadricula">

            {celdas.map((icono, indice) => (
                <Boton
                    key={indice}
                    icono={icono}
                    onClick={() => cambiarCelda(indice)}
                />
            ))}

        </div>
    );
};

export default Botones;
