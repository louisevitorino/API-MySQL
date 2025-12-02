import { Request, Response } from "express";
import {Produto} from '../Entidade/ClasseProduto';
import { ProdutoRepositorio } from "../Repositorio/ProdutoRepositorio";

const Repositorio = new ProdutoRepositorio();

export async function inserirProduto (req: Request, resp: Response) {
try{
    const {Cod, Nome, Quantidade, Valor} = req.body;
    const produto = new Produto(Cod, Nome, Quantidade, Valor);
    await Repositorio.InserirDB(produto)
    return resp.send ("Produto cadastrado com sucesso!")
}
catch (error: unknown){
    return resp.send ("Falha ao cadastrar produto")
}
}

export async function atualizarProduto (req: Request, resp: Response) {
try{
    const {Quantidade, Valor} = req.body;
    const Cod = req.params.Cod;
    await Repositorio.AtualizarDB(Quantidade, Valor, Cod)
    return resp.send ("Produto atualizado com sucesso!")
}
catch (error: unknown){
    return resp.send ("Falha ao atualizar produto")
}
}

export async function listarProduto (req: Request, resp: Response) {
try{
    const linhas = await Repositorio.RetornarDB()
    return resp.send (linhas)
}
catch (error: unknown){
    return resp.send ("Falha ao listar produto")
}
}

export async function excluirProduto (req: Request, resp: Response) {
try{
    const Cod = req.params.Cod;
    await Repositorio.ExcluirDB(Cod)
    return resp.send ("Produto excluído com sucesso!")
}
catch (error: unknown){
    return resp.send ("Falha ao excluir produto")
}
}