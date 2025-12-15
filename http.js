const http=require('http')
const server=http.createServer((req,res)=>{
    if(req.url==='/'){
res.write('welcome');
    }
    if(req.url==='about'){
        res.write('short history')
    }
res.end(`<h1>oops</h1>`)
})
//req incoming request
//res sending back
server.listen(5000)