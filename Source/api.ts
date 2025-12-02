import express from "express";
import router from "./Router/Produto.router"

const app = express();
const port = 3000;
app.listen(port,() => {
    console.log ("Rodando na porta 3000; http://localhost:3000")
})

app.use(express.json());
app.use("/", router)

export default app;