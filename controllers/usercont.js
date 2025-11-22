const  getusers=(req,res)=>
{
    res.send(`Fetching all users`)
}

const postusers=(req,res)=>
{
    res.send(`Adding a new user`)
}

const getuserByid=(req,res)=>
{
    const id=req.params.id
    res.send(`Fectching user id ${id}`)
}

module.exports={
    getusers,
    postusers,
    getuserByid
}