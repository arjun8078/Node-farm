const fs=require('fs')
const http=require('http')
const url=require('url')

const replaceTemplate=require('./modules/replaceTemplate')
//////////////////////////////////////////////////////////////////////////////////
//Files

//Blocking,synchrousnus code
// const textIn=fs.readFileSync('./txt/input.txt','utf-8')
// console.log(textIn);

// const textOut=`This is about avacado ${textIn} /n created on ${Date.now()}`
// fs.writeFileSync('./txt/Output.txt',textOut)
// console.log('File writen');

// const viewOut=fs.readFileSync('./txt/Output.txt','utf-8')
// console.log(viewOut);


//Non-Blocking,asynchrousnus code
// fs.readFile('./txt/start.txt','utf-8',(err,data1)=>{
//     fs.readFile(`./txt/${data1}.txt`,'utf-8',(err,data2)=>{
//     console.log(data2);  
//         fs.readFile(`./txt/append.txt`,'utf-8',(err,data3)=>{
//             console.log(data3);  
//     fs.writeFile('./txt/final.txt',`${data2}\n${data3}`,'utf-8',err=>{
//         console.log("Data is writted suceesfully");
//         fs.readFile('./txt/final.txt','utf-8',(err,data4)=>{
//             console.log(data4);
            
//         })
//     })
// }) 
// }) 
// })
// console.log('Reading file......');


//////////////////////////////////////////////////////////////////////////////////
//SERVER


const data=fs.readFileSync(`${__dirname}/dev-data/data.json`,'utf-8')
const tempOverview=fs.readFileSync(`${__dirname}/templates/template-overview.html`,'utf-8')
const teempProduct=fs.readFileSync(`${__dirname}/templates/template-product.html`,'utf-8')
const tempCard=fs.readFileSync(`./templates/template-card.html`,'utf-8')
const productData=JSON.parse(data)
// console.log(productData);


const server=http.createServer((req,res)=>{
  

    const {query,pathname}=url.parse(req.url,true);
    console.log('pathname: ', pathname);
    
    
    const pathName=req.url
    console.log('pathName: ', pathName);
    //OverView
    if(pathname=='/'|| pathname=='/overview'){
        res.writeHead(404,{
            'content-type':'text/html',
            'my-own-header':"Hello my header"
        })
        const cardsHtml=productData.map(el=>replaceTemplate(tempCard,el)).join('');
   
         let output=tempOverview.replace('{%PRODUCTS_CARDS%}',cardsHtml)
         

        res.end(output)
    }
    //Product
    else if(pathname == '/product'){
          res.writeHead(404,{
            'content-type':'text/html',
            'my-own-header':"Hello my header"
        })
        console.log(query);
        const product=productData[query.id]
        const output=replaceTemplate(teempProduct,product)
        res.end(output)

    }
    //API
    else if(pathname === '/api'){
            res.writeHead(200,{
            'content-type':'application/json',
            'my-own-header':"Hello my header"
        })
         res.end(data)
    }
    //Error
    else{
        res.writeHead(404,{
            'content-type':'text/html',
            'my-own-header':"Hello my header"
        })
        res.end("<h1>Page not found</h1>")
    }
})

server.listen(8000,'127.0.0.1',()=>{
    console.log('Server is listening in port 8000');
    
})