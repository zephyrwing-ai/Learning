import http from 'node:http'
import { getDataFromDB } from './database/db.js'
import { sendJSONResponse } from './utils/sendJSONResponse.js'
import { getDataByPathPara } from './utils/getDataByPathParams.js'

const PORT = 8000

const server = http.createServer(async (req, res) => {
    
    const destinations = await getDataFromDB()
    if(req.url === '/api' && req.method === 'GET'){
        sendJSONResponse(res, 200, destinations)
    }else if (req.url.startsWith('/api/continent') && req.method === 'GET'){
        const continent = req.url.split('/').pop()
        result = getDataByPathPara(destinations, 'continent', continent)
        
        sendJSONResponse(res, 200, result)
    }else if (req.url.startsWith('/api/country') && req.method === 'GET'){
        const country = req.url.split('/').pop()
        const result = getDataByPathPara(destinations, 'country', country)
    
        sendJSONResponse(res, 200, result)
    }
    else {
        sendJSONResponse(res, 404, ({
            error: "not found", 
            message: "The requested route does not exist"
        })
        )
    }
})
console.log("Hello Node!")

server.listen(PORT, () => console.log(`server running on port: ${PORT}`))