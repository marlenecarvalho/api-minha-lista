import { useContext } from "react";
import { FruitListContext, type Fruit } from "../../../providers/FruitListContext";



export const FruitCard = ({ fruit }: {fruit: Fruit}) => {
    const { removeList } = useContext(FruitListContext);

    return(
        <li>
            <p>{fruit.fruit}</p>
            <button onClick={() => removeList(fruit.id)}>Remover</button>

        </li>
    )
}