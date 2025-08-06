var product=require('./product');
var http=require('http');
var productlist=product.gap();


const serv=http.createServer((req,res)=>{
    res.writeHead(200,'content-type','text/json')

if(req.url=="/addproducts" && req.method=="GET"){
    res.end(JSON.stringify(productlist))
    
}
else if(req.url.startsWith("/product/") && req.method=="DELETE"){
    const id=req.url.split('/')[2];
    const index=productlist.findIndex(e=>e.productid==id);
    if(index!=-1){
        productlist.splice(index,1);
        res.end("product deleted successfully")
    }
    else{
        res.end("product not found")
    }
}



})
var port=4999;
serv.listen(port,()=>{
  console.log(`server running on http://localhost:${port}`)
})
