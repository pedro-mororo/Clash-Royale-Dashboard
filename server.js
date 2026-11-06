/* import {createServer} from 'node:http';

const server = createServer((request, response) => {
    console.log(response.write("OI! Tudo bem?"));
    return response.end();
});

server.listen(7777); */

import {fastify} from "fastify";

const server = fastify();

/* 
get serve para mostrar/retornar coisas diferentes dependendo da rota escolhida
pelo usuario 
server.get('/', ()=>{})
        ^    ^        ^
        |    |        |
    Método Rota    Função que
                   vai ser realizada
                   quando entrar na Rota
*/

server.get('/', ()=>{ 
    return "Hello World!";
})

server.listen({
    port: 7777,
})