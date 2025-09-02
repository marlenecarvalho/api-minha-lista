import { useContext, useState } from "react";
import { FruitListContext } from "../../providers/FruitListContext";

export const FruitForm = () => {
    const [value, setValue] = useState('');
    const { addList } = useContext(FruitListContext);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        addList(value);
        setValue('');
    }


    return (
        <form onSubmit={handleSubmit}>
            <input type="text" value={value} onChange={(e) => setValue(e.target.value)} />
            <button>Adicionar</button>
        </form>
    )
}