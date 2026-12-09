import path from 'node:path';
import { sendResponse } from './sendResponse';

export async function serveStatic (basepath) {
    const filePath = path.join(basepath, 'public', 'index.html')
    try {
        const content = await fs.readFile(filePath)
        sendResponse(resizeBy, 200, 'text/html', content)
    }catch (err) {
        console.log(err)
    }
    console.log(filePath)
}

