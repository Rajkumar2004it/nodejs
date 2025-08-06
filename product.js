const product=[{
      productid:'1',
       productname: 'Headphones',
      productdescription: 'Noise-cancelling over-ear headphones',
      productimage: 'https://www.theaudiostore.in/cdn/shop/files/sony-wh-ch720n-noise-canceling-wireless-headphones-black-43220896874751.webp?v=1744396394',
      productcategory: 'Electronics',
      productprice: 2999
    },
    {
      productid:'2',
  productname: 'Smart Watch',
  productdescription: 'Fitness tracker with heart rate monitor and GPS',
  productimage: 'https://m.media-amazon.com/images/I/61SagNg1+aL.jpg',
  productcategory: 'Wearables',
  productprice: 3499
},
    {
      productid:'3',
      productname: 'Running Shoes',
      productdescription: 'Lightweight running shoes for men',
      productimage: 'https://www.asics.co.in/media/catalog/product/1/0/1011b891_400_sr_rt_glb-base.jpg?optimize=high&bg-color=255%2C255%2C255&fit=cover&height=375&width=500&auto=webp&format=pjpg',
      productcategory: 'Footwear',
      productprice: 1499
    }];

    function getallpro(){
        return product;
    }
    exports.gap=getallpro;


