import e from "express";
import express from "express";
const app = express();
const port = 3000;

app.use(express.json());
// get express from "express";

app.get("/", (req, res) => {
  res.send("Hello World!");
});

// route change example
app.get("/ab", (req, res) => {
  res.json({ name: "John", age: 30, city: "New York" });
});

app.post("/abc", (req, res) => {
  res.json({ name: "John", age: 30, city: "New York" });
});

// post Mathod Example

app.post("/data", (req, res) => {
  let body = req.body;
  console.log("jhdjhfdjkhdjkh");
  res.send(body);
});

let users = [
  {
    id: 1,
    name: "Shuvo Ahmed",
    email: "shuvo@example.com",
    age: 24,
  },
  {
    id: 2,
    name: "Mitu Rahman",
    email: "mitu@example.com",
    age: 22,
  },
  {
    id: 3,
    name: "Rakib Hasan",
    email: "rakib@example.com",
    age: 27,
  },
  {
    id: 4,
    name: "Nusrat Jahan",
    email: "nusrat@example.com",
    age: 25,
  },
  {
    id: 5,
    name: "Tanvir Khan",
    email: "tanvir@example.com",
    age: 23,
  },
];

// // for all users
// app.get('/user', (req, res) => {
//   res.json(users);
// })

// this is daynamic route

app.get("/user/:id",(req,res)=>{
   let is= req.params.id

   const exuser= users.find((e)=>(e.id==is))

if(!exuser){
    return res.send("User not found")
}

res.json(exuser)

})

// listen port 3000
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
