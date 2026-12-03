import express from "express";

const app = express()
const port = 3000




app.get('/', (req, res) => {
    console.log(req.url);
    
})


app.get('/about', (req, res) => {
    console.log(req.method);
    
})

app.get('/allStudents/:myId', (req, res)=>{
    let student = req.params.myId

console.log(`student id is ${student}`);

})










app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})