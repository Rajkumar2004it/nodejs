var product=require('./product');
var http=require('http');
var productlist=product.gap();


const serv=http.createServer((req,res)=>{
    res.writeHead(200,'content-type','text/json')

if(req.url=="/addproducts" && req.method=="GET"){
    res.end(JSON.stringify(productlist))
    
}
})
var port=4999;
serv.listen(port,()=>{
  console.log(`server running on http://localhost:${port}`)
})


