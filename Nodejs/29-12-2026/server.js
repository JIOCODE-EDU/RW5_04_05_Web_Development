const http = require("node:http");


const server = http.createServer((req , res) => {
  res.end("Hello Nodejs Server")
})

server.listen(3000 , () => {
  console.log("Server start on port 3000");
  
})