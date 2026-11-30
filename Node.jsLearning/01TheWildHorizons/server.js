import http from 'node:http'
const PORT = 8000

const server = http.createServer((req, res) => {
    res.end("Hello from the server!")
})
console.log("Hello Node!")

server.listen(PORT, () => console.log(`server running on port: ${PORT}`))