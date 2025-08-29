const http=require("http")
const server=http .createServer((req,res)=>
{
    res.write("Hello, what are you doing. do you like pizza");
    res.end();
})
server.listen(4444,()=>{
    console.log("server is  running on port 4444")
});

