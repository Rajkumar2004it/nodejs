var product=require('./product');
var http=require('http');
var productlist=product.gap();


const serv=http.createServer((req,res)=>{
    res.writeHead(200,'content-type','text/json')

if(req.url=="/addproducts" && req.method=="GET"){
    res.end(JSON.stringify(productlist))
    
}
else if(req.url=="/pushproducts" && req.method=="POST"){
            let newproduct="";
            req.on('data',(chunk)=>{
                newproduct+=chunk;
            
            })
            req.on('end',()=>{
                productlist.push(JSON.parse(newproduct))
                res.end("product pushed")
                
            })
}




})
var port=4999;
serv.listen(port,()=>{
  console.log(`server running on http://localhost:${port}`)
})


