import { useState } from "react"
import { FruitForm } from "../../FruitForm"
import { FruitList } from "../../FruitList"
interface Noticia {
    id: number
    title: string
    author: string
    content: string
}
export const HomePage = () => {
    const [noticias, setNoticias] = useState<Noticia[]>([])

    // pegar um post com uma função async onde vai aguardar a requisição ser carregada
    const getPost =  async () => {
        const response = await fetch(" https://blog-fake-api.onrender.com/news")
        //armazenar no estado criado
        const json = await response.json()
        setNoticias(json)
    }

    return (
        <main>
            <FruitForm />
            <FruitList />
            {/* renderizando a api no botao e criando map para mostrar as noticias */}
            <button onClick={getPost}>Notícias</button>
            <ul>
                {noticias.map(noticia => (
                    <li key={noticia.id}>
                        <h2>{noticia.title} - {noticia.author}</h2>
                        <p>{noticia.content}</p>

                    </li>
                ))}
            </ul>
        </main>
    )
}