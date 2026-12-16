import { useState } from "react";

const Boton = (props) => {

    const [icono, setIcono] = useState("_");
    
    const switchIcon = () => {

        setIcono((x) => {
            if(x === '_'){
                return 'X';
            }else if(x === 'X'){
                return 'O';
            }else if(x === 'O'){
                return '_';
            }
        })
    }
    return <button onClick={switchIcon}>{icono}</button>

}

export default Boton;