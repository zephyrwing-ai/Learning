import http, { createServer } from 'node:http'
import {serveStatic} from './utils/serveStatic.js'
import { sendResponse } from './utils/sendResponse.js'
import { getContentType } from './utils/getContentType.js'

const PORT = 8000
const __dirname = import.meta.dirname
const server = http.createServer(async (req, res) => {
    
    const publicDir = path.join(__dirname, 'public')
    const pathToResource = path.join(
        publicDir, 
        req.url === '/' ? 'index.html' : req.url)
    const ext = path.extname(pathToResource)
    const contentType = getContentType(ext)
    const content = await serveStatic(req, res, pathToResource)
    


})

server.listen(PORT, () => console.log(`Connected on port: ${PORT}`))