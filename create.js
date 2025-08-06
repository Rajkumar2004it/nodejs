

var http=require('http');
const serv=http.createServer((req,res)=>{
  res.writeHead(200,'content-type','text/json');

  if(req.url=="/home" && req.method=="GET"){
    res.end("home loaded")
  }
  else if(req.url=="/products"&& req.method=="GET"){
    res.end("loaded product successfully");
  }
})
var port=4999;
serv.listen(port,()=>{
  console.log(`server running on http://localhost:${port}`)
})

