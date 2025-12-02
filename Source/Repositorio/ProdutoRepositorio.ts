import { db } from "../config/Database"
import { Produto } from "../Entidade/ClasseProduto"

export class ProdutoRepositorio {

async InserirDB(produto: Produto){
    try{
        await db.execute(
            "insert into Produto(Cod, Nome, Quantidade, Valor) values(?,?,?,?)",
            [produto.Cod, produto.Nome, produto.Quantidade, produto.Valor]
        )
    }
    catch (error: unknown){
        console.log(error)
    }
}

async AtualizarDB(Quantidade: number, Valor: number, Cod: string){
    try{
        await db.execute(
            "Update Produto set Quantidade = ?, Valor = ? where Cod = ?",
            [Quantidade, Valor, Cod]
        )
    }
    catch (error){
        console.log("Falha ao atualizar produto")
        throw error
    }
}

async RetornarDB(){
    try{
        const [rows] = await db.query ("Select * from Produto")
        return rows
    }
    catch (error){
        console.log("Falha ao listar produto")
        throw error
    }
}

async ExcluirDB(Cod: string){
    try{
        await db.execute("Delete from Produto where Cod = ?",
        [Cod]);
    }
    catch (error){
        console.log("Falha ao excluir produto")
        throw error
    }
}
}