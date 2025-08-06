var http=require('http');
const server=http.createServer((req,res)=>{
    res.writeHead(200,'content-type','text/json');
    res.end("hello world")
})
var port=4302;
server.listen(port,()=>{
    console.log(`server running on http://localhost:${port}`)
})




