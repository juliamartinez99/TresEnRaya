import { useState} from 'react';
const Boton = (props) => {

    return (
        <button onClick={props.onClick}>
            {props.icono}
        </button>
    );

};

export default Boton;