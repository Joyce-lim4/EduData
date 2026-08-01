const http = require("http");

const alunos = [
    { id: 1, nome: "Ana", curso: "Ciência de Dados" },
    { id: 2, nome: "Carlos", curso: "Desenvolvimento Web" },
    { id: 3, nome: "Maria", curso: "Banco de Dados" }
];

const server = http.createServer((req, res) => {

    res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8"
    });

    let html = `
    <!DOCTYPE html>
    <html>
    <head>
        <title>EduData</title>
        <style>
            body{
                font-family: Arial;
                background:#f4f4f4;
                text-align:center;
            }

            table{
                margin:auto;
                border-collapse:collapse;
                width:70%;
                background:white;
            }

            th,td{
                border:1px solid #ddd;
                padding:10px;
            }

            th{
                background:#1976d2;
                color:white;
            }

            h1{
                color:#1976d2;
            }
        </style>
    </head>

    <body>

    <h1>EduData</h1>

    <h2>Lista de Alunos</h2>

    <table>

    <tr>
        <th>ID</th>
        <th>Nome</th>
        <th>Curso</th>
    </tr>
`;

alunos.forEach(aluno=>{

html+=`
<tr>
<td>${aluno.id}</td>
<td>${aluno.nome}</td>
<td>${aluno.curso}</td>
</tr>
`;

});

html+=`
</table>

<p>Projeto executando em Docker.</p>

</body>

</html>
`;

res.end(html);

});

server.listen(3000,()=>{
console.log("EduData iniciado.");
});