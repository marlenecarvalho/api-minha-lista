import { useContext } from "react"
import { FruitCard } from "./FruitCard"
import { FruitListContext, type Fruit } from "../../providers/FruitListContext";


export const FruitList = () => {
    const { fruitList } = useContext(FruitListContext);

    return (
       <ul>
        {fruitList.map((fruit: Fruit) => <FruitCard key={fruit.id} fruit={fruit} />)}
       </ul>
    )
}