import React from 'react';
import Contador from './Contador'
import { createRoot } from 'react-dom/client';
import { useReducer } from 'react';

function reducer(model, action) {
  const index = action.payload;
  switch (action.type) {
    case "incrementar":
      if (model[index] < 10) {
        const newModel = [...model];
        newModel[index]++;
        return newModel;
      } else {
        return model;
      }
    case "decrementar":
      if (model[index] > 0) {
        const newModel = [...model];
        newModel[index]--;
        return newModel;
      } else {
        return model;
      }
  }
}


function App() {
    const [model, dispatch] = useReducer(reducer, [0, 3, 4, 5]); 

    return <div>
              {model.map((x, i) => 
                    <Contador valor={x} 
                              key={i}
                              onIncrementar={() => dispatch({type: 'incrementar', payload: i})}
                              onDecrementar={() => dispatch({type: 'decrementar', payload: i})}
                              />)}
          </div>;
}


const root = createRoot(document.getElementById('app'));
root.render(<App/>);

