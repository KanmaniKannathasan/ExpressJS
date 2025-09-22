const express = require('express');
const app=express();
const port = 3051;
app.use(express.json());

const students=[
  { id: 1, name: "Alice Johnson", rollNumber: "R001" },
  { id: 2, name: "Bob Smith", rollNumber: "R002" },
  { id: 3, name: "Charlie Brown", rollNumber: "R003" },
  { id: 4, name: "Diana Prince", rollNumber: "R004" }
];
const results=[
  { rollNumber: "R001", subject: "Math", marks: 85 },
  { rollNumber: "R001", subject: "Science", marks: 90 },
  { rollNumber: "R002", subject: "Math", marks: 70 },
  { rollNumber: "R002", subject: "Science", marks: 75 },
  { rollNumber: "R003", subject: "Math", marks: 60 },
  { rollNumber: "R003", subject: "Science", marks: 65 },
  { rollNumber: "R004", subject: "Math", marks: 95 },
  { rollNumber: "R004", subject: "Science", marks: 92 }
];


app.get('/students',(req,res)=>{
    res.json(students);
});
app.get('/students/:id',(req,res)=>{
    const id = req.params.id;
    const student = students.find((ele)=>{ // if we put filter here then the single value will be returned in an array which is not a good practise so using find for finding single element
        return ele.id== parseInt(id); // parse to convert any datatype coming in id as Integer 
    });
    // Handling Erros First
    if(!student){ //if the record is not found
        return res.status(404).json({});
    }
    res.json(student);
        /*
    if(student){
        res.json(student);
    }else{
        res.status(404).json({}); // If not found return empty js object
    } */
});
app.post('/students',(req,res)=>{
    const newstudent = req.body;
    newstudent.id = Date.now();
    students.push(newstudent);
    res.status(200).json(newstudent);

})

app.get('/results',(req,res)=>{
    const rollnumber = req.query.rollNumber;
    const studentResults= results.filter((ele)=>{
            return ele.rollNumber== rollnumber;
    });
        if(!studentResults){
            return res.status(404).json([]);
        }
        res.json(studentResults); // http://localhost:3020/results?rollNumber=R002 - is the link to hit the url for query parameter
        /*
        if(studentResults.length === 0){
            res.status(404).json([]);
        }
        else{
            res.json(studentResults);
        }
        */
    }); 
    //res.send('route paramter invoked '+id);
app.listen(port,()=>{
    console.log(`Server is running in port ${port}`);
})