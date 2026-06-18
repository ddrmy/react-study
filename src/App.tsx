import { Button } from "./components/button"

export function App(){
    return  (
        <div >
            <Button onClick={() => alert("Criar")} name="Criar"/>
            <Button name="Editar"/>
            <Button name="Excluir"/>
        </div>
    )
}