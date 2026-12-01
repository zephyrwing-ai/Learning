import http from 'node:http'
import { getDataFromDB } from './database/db.js'

const PORT = 8000

const server = http.createServer(async (req, res) => {
    
    const destinations = await getDataFromDB()
    if(req.url === '/api' && req.method === 'GET'){
        res.setHeader("content-type", "application/json")
        res.statusCode = 200
        res.end(JSON.stringify(destinations))
    }else if (req.url.startsWith('/api/continent') && req.method === 'GET'){
        const continent = req.url.split('/').pop()
        const result = destinations.filter(destination => {
            destination.continent.toLowerCase() === continent.toLowerCase()
        })
        res.setHeader("content-type", "application/json")
        res.statusCode = 200
        res.end(JSON.stringify(result))
    }
    else {
        res.statusCode = 404
        res.setHeader("content-type", "application/json")
        res.end(JSON.stringify({error: "not found", message: "The requested route does not exist"}))
    }
})
console.log("Hello Node!")

server.listen(PORT, () => console.log(`server running on port: ${PORT}`))