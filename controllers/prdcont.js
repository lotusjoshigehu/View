const path=require('path')


const getproducts= (req,res)=>
{
    res.sendFile(path.join(__dirname,"..","view","product.html"))//get req with html
}

const getproductByid=(req,res)=>
{
    const id=req.params.id
    res.send(`Fetching user with ID:${id}`)
}

const putproducts=(req,res)=>
{
    res.send(`updating the product details`)
}

const postproducts=(req,res)=>
{
    res.send(`adding a new product`)
}

const deleteproducts=(req,res)=>
{ 
    res.send(`Deleting a product`)
    
}


module.exports={
    getproducts,
    getproductByid,
    postproducts,
    deleteproducts,
    putproducts

}