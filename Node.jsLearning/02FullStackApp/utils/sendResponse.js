
export function sendResponse(res, statusCode, contenType, payload){

    res.statusCode = statusCode
    res.setHeader('content-Type', contenType)
    res.end(payload)
}