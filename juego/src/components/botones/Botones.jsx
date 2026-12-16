import { useState } from "react";
// import Boton from "./Boton";
import "./Botones.css";
import Boton from './Boton';

const Botones = (props) => {

    const [icono, setIcono] = useState("_");

    // const [todos, setTodos] = useState([]);
    const cuadricula = [];

    for(let i = 0; i < 9; i++){

        cuadricula.push(<Boton />);

    }

    const comprobarGanadores = () =>{

        for(let btn of cuadricula){
            if(btn.key % 3 === 0 && btn.icono === 'X'){
                alert('has ganado')
            }
        }

    }

    return <div className='cuadricula'>{cuadricula}</div>
}

export default Botones;