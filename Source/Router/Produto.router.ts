import { Router } from 'express';
import { inserirProduto, atualizarProduto, listarProduto, excluirProduto } from '../Controller/ProdutoController';

const router = Router();

router.post("/InserirProduto", inserirProduto);

router.put("/AtualizarProduto/:Cod", atualizarProduto);

router.get("/ListarProduto", listarProduto);

router.delete("/ExcluirProduto/:Cod", excluirProduto);

export default router;