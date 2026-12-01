import http from 'node:http'
import { getDataFromDB } from './database/db.js'

const PORT = 8000

const server = http.createServer(async (req, res) => {
    
    const destinations = await getDataFromDB()
    if(req.url === '/api' && req.method === 'GET'){
        res.setHeader("content-type", "application/json")
        res.statusCode = 200
        res.end(JSON.stringify(destinations))
    }
})
console.log("Hello Node!")

server.listen(PORT, () => console.log(`server running on port: ${PORT}`))