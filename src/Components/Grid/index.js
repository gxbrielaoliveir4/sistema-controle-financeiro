import react from "react";
import GridItem from '../GridItem'
import * as C from './styles'

const Grid = ({itens,setItens}) => {
  const onDelete = (ID) => {
    const newArray = itens.filter((transaction) => transaction.id !== ID);
    setItens(newArray);
    localStorage.setItem("transactions", JSON.stringify(newArray));
  };
  
  return(
    <C.Table>
        <C.Thead>
            <C.Tr>
               <C.Th whidth={40} Descrição></C.Th>
               <C.Th whidth={40} Valor></C.Th>
               <C.Th whidth={10} alignCenter>
                Tipo
               </C.Th>
               <C.Th whidth={10}></C.Th>
            </C.Tr>
        </C.Thead>
        <C.TBody>
            {itens?.map((item,index)=> (
               <GridItem key={index} item={item} onDelete={onDelete} /> 
            ))
             
            }
        </C.TBody>
    </C.Table>
  )
}

export default Grid;