import { createContext, useState } from "react";

export interface Fruit {
    fruit: string,
    id: string
}
export const FruitListContext = createContext<{ fruitList: Fruit[], addList: (fruit: string) => void, removeList: (fruitId: string) => void  }>({ fruitList: [], addList: () => {}, removeList: () => {} });

export const FruitListProvider = ({ children } : { children : React.ReactNode }) => {
    const [fruitList, setFruitList] = useState<Fruit[]>([]);
    
    // criar funções
    const addList = (fruit : string) => {
        setFruitList([...fruitList, { fruit, id: crypto.randomUUID() }]); 
    }
    const removeList = (fruitId : string) => {
        const newList = fruitList.filter( fruit => fruit.id !== fruitId);
        setFruitList(newList); 
    }
    return (
        <FruitListContext.Provider value={{ fruitList, addList, removeList }}>
            {children}
        </FruitListContext.Provider>

    )
}