import http from "node:http";
import { serveStatic } from "./utils/serveStatic.js";
import {handleGet} from '../handlers/routeHandlers.js'
import {getData} from './utils/getData.js'

const PORT = 8000;

console.log(getData)

const server = http.createServer(async (req, res) => {


if(req.url==='/api'){

    if(req.method==='GET'){
return await handleGet(res)
    }
    if(req.method==='POST'){
          return await  handleGet(req,res)
    }


}
    else if (!req.url.startsWith('/api')) {
        return await serveStatic(req, res, __dirname) 
    }
}) 

server.listen(PORT, ()=> console.log(`Connected on port: ${PORT}`))
 