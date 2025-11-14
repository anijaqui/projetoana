import express from 'express';

const app = express();
const porta = 3000


app.use(express.urlencoded({extended:true}));


let listaFornecedor = [
    {
        cnpj: "12.345.678/0001-90",
        razaoSocial: "Moraes & Irmãos Ltda",
        nomeFantasia: "Loja do 1,99",
        endereco: "Rua Exemplo, 123",
        cidade: "São Paulo",
        uf: "SP",
        cep: "01000-000",
        email: "contato@moraesirmaos.com.br",
        telefone: "(11) 99999-0000"
    },
];

//usuario predefinido para o login
let listaUsuario =[
    {
        usuario: "admin@gmail.com",
        senha: "admin"
    }
];



app.get('/',(req,res)=>{
    res.send(`
        <!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Menu Exemplo</title>
    <style>
        /* Estilo básico para o menu */
        body {
            font-family: Arial, sans-serif;
        }
        nav {
            background-color: #333;
            color: white;
            padding: 10px;
        }
        nav ul {
            list-style: none;
            margin: 0;
            padding: 0;
            display: flex;
        }
        nav li {
            position: relative;
        }
        nav li a {
            color: white;
            text-decoration: none;
            padding: 10px 15px;
            display: block;
        }
        nav li a:hover {
            background-color: #555;
        }
        /* Submenu */
        nav li ul {
            display: none;
            position: absolute;
            top: 40px;
            left: 0;
            background-color: #444;
            min-width: 150px;
            z-index: 1000;
        }
        nav li:hover ul {
            display: block;
        }
        nav li ul li {
            width: 100%;
        }
    </style>
</head>
<body>
    <nav>
        <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/login">Login</a></li>
            <li><a href="/logout">Logout</a></li>
        </ul>
    </nav>
    <h1>Menu</h1>

</body>
</html>


`);

});




//PARTE DO FORNECEDOR
app.get('/formFornecedor',(req,res)=>{
    let html = `
        <!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cadastro de Empresa</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f7f7f7;
            padding: 20px;
        }
        form {
            background-color: white;
            padding: 20px;
            max-width: 500px;
            margin: auto;
            border-radius: 8px;
            box-shadow: 0 0 10px rgba(0,0,0,0.1);
        }
        label {
            display: block;
            margin-top: 15px;
            font-weight: bold;
        }
        input {
            width: 100%;
            padding: 8px;
            margin-top: 5px;
            box-sizing: border-box;
        }
        button {
            margin-top: 20px;
            padding: 10px 15px;
            background-color: #333;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
        }
        button:hover {
            background-color: #555;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 30px;
            background-color: white;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 0 10px rgba(0,0,0,0.1);
        }

        thead {
            background-color: #333;
            color: white;
        }

        thead th {
            padding: 12px;
            text-align: left;
        }

        tbody td {
            padding: 10px;
            border-bottom: 1px solid #ccc;
        }

        tbody tr:nth-child(even) {
            background-color: #f2f2f2;
        }

        tbody tr:hover {
            background-color: #e0e0e0;
        }

        h2 {
            text-align: center;
            margin-top: 40px;
        }

        a {
            display: inline-block;
            margin-top: 10px;
            text-decoration: none;
            color: #333;
            font-weight: bold;
        }

        a:hover {
            color: #555;
        }
    </style>
</head>
<body>
    <h2>Cadastro de Empresa</h2>
    <form action="/formulario" method="POST">
        <label for="cnpj">CNPJ</label>
        <input type="text" id="cnpj" name="cnpj" placeholder="00.000.000/0000-00" required>

        <label for="razao_social">Razão Social / Nome do Fornecedor</label>
        <input type="text" id="razaoSocial" name="razaoSocial" placeholder="Moraes & Irmãos Ltda" required>

        <label for="nome_fantasia">Nome Fantasia</label>
        <input type="text" id="nomeFantasia" name="nomeFantasia" placeholder="Loja do 1,99" required>

        <label for="endereco">Endereço</label>
        <input type="text" id="endereco" name="endereco" placeholder="Rua Exemplo, 123" required>

        <label for="cidade">Cidade</label>
        <input type="text" id="cidade" name="cidade" placeholder="São Paulo" required>

        <label for="uf">UF</label>
        <input type="text" id="uf" name="uf" placeholder="SP" maxlength="2" required>

        <label for="cep">CEP</label>
        <input type="text" id="cep" name="cep" placeholder="00000-000" required>

        <label for="email">E-mail</label>
        <input type="email" id="email" name="email" placeholder="exemplo@email.com" required>

        <label for="telefone">Telefone</label>
        <input type="tel" id="telefone" name="telefone" placeholder="(11) 99999-9999" required>

        <button type="submit">Cadastrar Empresa</button>
        <a href='/menuValidado'>Voltar</a>
    </form>

     <h2>Lista de Fornecedores</h2>
    <table>
        <thead>
            <tr>
                <th>CNPJ</th>
                <th>Razão Social</th>
                <th>Nome Fantasia</th>
                <th>Endereço</th>
                <th>Cidade</th>
                <th>UF</th>
                <th>CEP</th>
                <th>Email</th>
                <th>Telefone</th>
            </tr>
        </thead>
        <tbody>
`;

for(let i=0; i<listaFornecedor.length; i++)
{
    html += `<tr>
                <td>${listaFornecedor[i].cnpj}</td>
                <td>${listaFornecedor[i].razaoSocial}</td>
                <td>${listaFornecedor[i].nomeFantasia}</td>
                <td>${listaFornecedor[i].endereco}</td>
                <td>${listaFornecedor[i].cidade}</td>
                <td>${listaFornecedor[i].uf}</td>
                <td>${listaFornecedor[i].cep}</td>
                <td>${listaFornecedor[i].email}</td>
                <td>${listaFornecedor[i].telefone}</td>
            </tr>`;
}

html += `
        </tbody>
            </table>
        </body>
</html>
`


res.send(html);

});


app.post('/formulario', (req,res)=>{
    const {cnpj,razaoSocial,nomeFantasia,endereco,cidade,uf,cep,email,telefone} = req.body;

    if(!cnpj || !razaoSocial || !nomeFantasia || !endereco || !cidade || !uf ||!cep || !email || !telefone)
    {
        //nao validou, entao re-envia o form de volta
        let html = `
            <!DOCTYPE html>
            <html lang="pt-BR">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Cadastro de Empresa</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        background-color: #f7f7f7;
                        padding: 20px;
                    }
                    form {
                        background-color: white;
                        padding: 20px;
                        max-width: 500px;
                        margin: auto;
                        border-radius: 8px;
                        box-shadow: 0 0 10px rgba(0,0,0,0.1);
                    }
                    label {
                        display: block;
                        margin-top: 15px;
                        font-weight: bold;
                    }
                    input {
                        width: 100%;
                        padding: 8px;
                        margin-top: 5px;
                        box-sizing: border-box;
                    }
                    button {
                        margin-top: 20px;
                        padding: 10px 15px;
                        background-color: #333;
                        color: white;
                        border: none;
                        border-radius: 5px;
                        cursor: pointer;
                    }
                    button:hover {
                        background-color: #555;
                    }

                    table {
                        width: 100%;
                        border-collapse: collapse;
                        margin-top: 30px;
                        background-color: white;
                        border-radius: 8px;
                        overflow: hidden;
                        box-shadow: 0 0 10px rgba(0,0,0,0.1);
                    }

                    thead {
                        background-color: #333;
                        color: white;
                    }

                    thead th {
                        padding: 12px;
                        text-align: left;
                    }

                    tbody td {
                        padding: 10px;
                        border-bottom: 1px solid #ccc;
                    }

                    tbody tr:nth-child(even) {
                        background-color: #f2f2f2;
                    }

                    tbody tr:hover {
                        background-color: #e0e0e0;
                    }

                    h2 {
                        text-align: center;
                        margin-top: 40px;
                    }

                    a {
                        display: inline-block;
                        margin-top: 10px;
                        text-decoration: none;
                        color: #333;
                        font-weight: bold;
                    }

                    a:hover {
                        color: #555;
                    }
                </style>
            </head>
            <body>
                <h2>Cadastro de Empresa</h2>
                <form action="/formulario" method="POST">
                    <label for="cnpj">CNPJ</label>
                    <input type="text" id="cnpj" name="cnpj" placeholder="00.000.000/0000-00" required>

                    <label for="razao_social">Razão Social / Nome do Fornecedor</label>
                    <input type="text" id="razaoSocial" name="razaoSocial" placeholder="Moraes & Irmãos Ltda" required>

                    <label for="nome_fantasia">Nome Fantasia</label>
                    <input type="text" id="nomeFantasia" name="nomeFantasia" placeholder="Loja do 1,99" required>

                    <label for="endereco">Endereço</label>
                    <input type="text" id="endereco" name="endereco" placeholder="Rua Exemplo, 123" required>

                    <label for="cidade">Cidade</label>
                    <input type="text" id="cidade" name="cidade" placeholder="São Paulo" required>

                    <label for="uf">UF</label>
                    <input type="text" id="uf" name="uf" placeholder="SP" maxlength="2" required>

                    <label for="cep">CEP</label>
                    <input type="text" id="cep" name="cep" placeholder="00000-000" required>

                    <label for="email">E-mail</label>
                    <input type="email" id="email" name="email" placeholder="exemplo@email.com" required>

                    <label for="telefone">Telefone</label>
                    <input type="tel" id="telefone" name="telefone" placeholder="(11) 99999-9999" required>

                    <button type="submit">Cadastrar Empresa</button>
                    <a href='/menuValidado'>Voltar</a>
                </form>

                <h2>Lista de Fornecedores</h2>
                <table>
                    <thead>
                        <tr>
                            <th>CNPJ</th>
                            <th>Razão Social</th>
                            <th>Nome Fantasia</th>
                            <th>Endereço</th>
                            <th>Cidade</th>
                            <th>UF</th>
                            <th>CEP</th>
                            <th>Email</th>
                            <th>Telefone</th>
                        </tr>
                    </thead>
                    <tbody>
            `;

            for(let i=0; i<listaFornecedor.length; i++)
            {
                html += `<tr>
                        <td>${listaFornecedor[i].cnpj}</td>
                        <td>${listaFornecedor[i].razaoSocial}</td>
                        <td>${listaFornecedor[i].nomeFantasia}</td>
                        <td>${listaFornecedor[i].endereco}</td>
                        <td>${listaFornecedor[i].cidade}</td>
                        <td>${listaFornecedor[i].uf}</td>
                        <td>${listaFornecedor[i].cep}</td>
                        <td>${listaFornecedor[i].email}</td>
                        <td>${listaFornecedor[i].telefone}</td>
                        </tr>`;
            }

            html += `
                    </tbody>
                        </table>
                    </body>
            </html>
            `
        res.send(html);
    }

    //tudo ok, isere na lista

    listaFornecedor.push({cnpj,razaoSocial,nomeFantasia,endereco,cidade,uf,cep,email,telefone});
    console.log(listaFornecedor);

    res.redirect('/formFornecedor');
});

//PARTE LOGIN

app.get('/login', (req,res)=>{
     res.send(`
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Login</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    background-color: #f7f7f7;
                    padding: 20px;
                }

                form {
                    background-color: white;
                    padding: 20px;
                    max-width: 400px;
                    margin: 50px auto;
                    border-radius: 8px;
                    box-shadow: 0 0 10px rgba(0,0,0,0.1);
                }

                h2 {
                    text-align: center;
                    margin-bottom: 20px;
                }

                label {
                    display: block;
                    margin-top: 15px;
                    font-weight: bold;
                }

                input {
                    width: 100%;
                    padding: 8px;
                    margin-top: 5px;
                    box-sizing: border-box;
                }

                button {
                    margin-top: 20px;
                    padding: 10px 15px;
                    background-color: #333;
                    color: white;
                    border: none;
                    border-radius: 5px;
                    cursor: pointer;
                    width: 100%;
                }

                button:hover {
                    background-color: #555;
                }
            </style>
        </head>
        <body>

            <form action="/login" method="POST">
                <h2>Login</h2>

                <label for="usuario">Usuário</label>
                <input type="text" id="usuario" name="usuario" placeholder="Digite seu usuário" required>

                <label for="senha">Senha</label>
                <input type="password" id="senha" name="senha" placeholder="Digite sua senha" required>

                <button type="submit">Entrar</button>
                <a href='/menuValidado'>Voltar</a>
            </form>

        </body>
        </html>
    `);
})


app.post('/login', (req,res)=>{
    
    const{usuario,senha} = req.body;

    if(!usuario || !senha)
    {
        res.redirect('/login');
    }

    const validado = listaUsuario.find((u) =>{
        return u.usuario === usuario && u.senha === senha;
    });
    console.log(validado);

    if(validado)
    {
        res.redirect('/menuValidado');
    }
    else
    {
        res.redirect('/login');
    }
})



app.get('/menuValidado', (req,res)=>{
    res.send(`
            <!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Menu Exemplo</title>
    <style>
        /* Estilo básico para o menu */
        body {
            font-family: Arial, sans-serif;
        }
        nav {
            background-color: #333;
            color: white;
            padding: 10px;
        }
        nav ul {
            list-style: none;
            margin: 0;
            padding: 0;
            display: flex;
        }
        nav li {
            position: relative;
        }
        nav li a {
            color: white;
            text-decoration: none;
            padding: 10px 15px;
            display: block;
        }
        nav li a:hover {
            background-color: #555;
        }
        /* Submenu */
        nav li ul {
            display: none;
            position: absolute;
            top: 40px;
            left: 0;
            background-color: #444;
            min-width: 150px;
            z-index: 1000;
        }
        nav li:hover ul {
            display: block;
        }
        nav li ul li {
            width: 100%;
        }
    </style>
        </head>
        <body>
            <nav>
                <ul>
                    <li><a href="index.html">Home</a></li>
                    <li>
                        <a href="#">Cadastros</a>
                        <ul>
                            <li><a href="/formCli">Cliente</a></li>
                            <li><a href="/formFornecedor">Fornecedor</a></li>
                            <li><a href="/fromProd">Produto</a></li>
                        </ul>
                    </li>
                    <li><a href="/logout">Logout</a></li>
                </ul>
            </nav>

            <h1>BEM VINDO, LOGIN EFETUADO COM SUCESSO! </h1>
        </body>
        </html>
        `)
});


app.get('/logout',(req,res)=>{
    res.redirect("/");
})

app.listen(porta,()=>{
    console.log(`Servidor rodando: localhost:${porta}`);
})