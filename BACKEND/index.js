const http = require('http');
const PORT = 4000;
const sum = require('./apiCalls')
const fs=require('fs').promises
// const datawrite=require('./usefsmodule');
const { dataWrite, dataRead, dataDelete, readFileAsync } = require('./userfsmodule')
const server = http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'X-Requested-With,content-type');
  res.setHeader('Access-Control-Allow-Credentials', true);
  //res.setHeader('Content-Type',"application/json");
  //res.end("<h2 style=color:red>Hiii...Welcome to Node Server</h2>");
  //res.end(JSON.stringify({msg:"hiiii...jSON format"}))

  if (req.url == "/msg" && req.method == "GET") {
    res.setHeader('Content-Type', "application/json")
    res.end(JSON.stringify({ msg: "Hiii...inside /msg endpoint" }))
  }
  else if (req.url == "/data" && req.method == "GET") {
    res.setHeader('Content-Type', "application/json")

    const data = await sum();

    res.end(JSON.stringify({ msg: data }))
  }

  else if (req.url == "/data" && req.method == "POST") {
    res.setHeader('Content-Type', "application/json")


    res.end(JSON.stringify({ msg: "/data post method calling" }))

  }
  else if (req.url == "/datawrite" && req.method == "GET") {
    res.setHeader('Content-Type', "application/json")
    const data = dataWrite();
    res.end(JSON.stringify({ msg: data }));
  }
  else if (req.url == "/dataread" && req.method == "GET") {
    res.setHeader('Content-Type', "application/json")
    const data = dataRead();
    res.end(JSON.stringify({ msg: data }));
  }

  else if (req.url == "/datadelete" && req.method == "GET") {
    res.setHeader('Content-Type', "application/json")
    const data = dataDelete();
    res.end(JSON.stringify({ msg: data }));
  }

  else if (req.url == "/datareadAsync" && req.method == "GET") {
    res.setHeader('Content-Type', "application/json")
    const data = await readFileAsync();
    res.end(JSON.stringify({ msg: data }));
  }

  else if (req.url == "/register" && req.method == "POST") {

  let arr=[];
  let body="";
  req.on('data', chunk=>{
    body+= chunk;
  })

  req.on('end', async()=>{
    const {id, name,email,role,active}=JSON.parse(body);
    console.log(name+email+role);
    try {
      const fsdata= await fs.readFile('data.json',{encoding:'utf-8'})
      arr=JSON.parse(fsdata);
    } catch (err) {
      arr = [];
    }
    const status = arr.find(ele=>ele.email==email)
      if(status){
        res.setHeader('Content-Type', "application/json")
        res.end(JSON.stringify({ msg: "user already registered." }));}else{

        arr.push({id,name,email,role,active})
        await fs.writeFile('data.json', JSON.stringify(arr))
        res.setHeader('Content-Type', "application/json")
        res.end(JSON.stringify({ msg: "Registration Successful." }));}

  })


  }
});

server.listen(PORT, () => {
  console.log("Server is live on" + PORT)
})