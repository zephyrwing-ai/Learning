import path from 'node:path';
import { sendResponse } from './sendResponse.js'
import fs from 'node:fs/promises'


export async function serveStatic (req, res, basepath) {
    const filePath = path.join(basepath, 'public', 'index.html')
    try {
        const content = await fs.readFile(filePath)
        sendResponse(res, 200, 'text/html', content)
    }catch (err) {
        console.log(err)
    }
    console.log(filePath)
}

