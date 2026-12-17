import React from 'react';

export default function Contador({ valor = 0, onIncrementar = () => {}, onDecrementar = () => {} }) {
    return <div>
        <button onClick={onIncrementar}>+</button>
        <div className="contador">{valor}</div>
        <button onClick={onDecrementar}>-</button>
    </div> 
}

