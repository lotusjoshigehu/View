const getcart=(req,res)=>
{
    res.send(`Fetching all cart`)
}

const postcart=(req,res)=>
{
    res.send(`Adding a new cart`)
}

const getcartByid=(req,res)=>
{
    const id=req.params.id
    res.send(`Fectching cart by id ${id}`)
}

module.exports={
    getcart,
    postcart,
    getcartByid
}