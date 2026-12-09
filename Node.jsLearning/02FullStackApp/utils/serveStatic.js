import path from 'node:path';

export function serveStatic (basepath) {
    const filePath = path.join(basepath, 'public', 'index.html')
    console.log(filePath)
}

