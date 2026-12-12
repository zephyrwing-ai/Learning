import { getData } from "../utils/getData.js";
import { sendResponse } from "../utils/sendResponse.js";
import { parseJSONBody } from "../utils/parseJSONBody.js";



export async function handleGet(res){
    const data = await getData()
    const content = JSON.stringify(data)
    sendResponse(res, 200, 'application/json', content)
}

export function handlePost(req, res) {
    try{
        const rawBody = parseJSONBody(req)
        sendResponse(res, 201, 'application/json', JSON.stringify(rawBody))
    }catch(err){
        sendResponse(res, 400, 'application/json', JSON.stringify({error:err}))
    }
    
}