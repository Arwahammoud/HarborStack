//setup
const express = require('express');
const dotenv = require('dotenv');
dotenv.config();
const app = express();


//middleware
app.use(express.json());

app.use((req, res, next) => {
    console.log(
        `[${new Date().toISOString()}] ${req.method} ${req.originalUrl} - ${req.ip}`
    );
    next();
})

//fake database
let { crews, shifts } = require("./data");

//api/endpoint/routes
//CRUDS

//READ all
app.get('/api/v1/crews', (req,res)=>{
    res.status(200).json({
        message : "Get all crews successfully" ,
        data : crews
    });
})

//SEARCHE
app.get('/api/v1/crews/filter',(req,res)=>{
    const name = req.query.name;
    if(!name){
        return res.status(400).json({
            message : "wrong Input",
            data : null
        })
    }
    const data = crews.filter(e => e.name.includes(name));
    return res.status(200).json({
            message : "Get All Filter crew Successfully",
            data :data

})}
)


//READ By ID (one)
app.get('/api/v1/crews/:id' , (req,res)=>{
    const id = +req.params.id ; 
    const crew = crews.find(e => e.id === id);
    if(!crew)
    {
        return res.status(404).json({
            message : "This Crew Does NOt Exits",
            data : null
        });
    }
    return res.status(200).json({
        message : "Get Crew By ID Successfully" ,
        data : crew 
    })
})

//CREATE
app.post('/api/v1/crews',(req,res)=>{
    const {name , role, active } = req.body ;
    const data = {
        id : new Date().getTime() , name , role , active 
    }    
    crews.push(data);

    res.status(201).json({
        message : "Added New Crew Successfully" ,
        data 
    })    
})    

//UPDATE
app.put('/api/v1/crews/:id',(req,res) => {
    const id =  +req.params.id ;
    const crew = crews.find(e => e.id === id);
    if(!crew)
    {
        return res.status(404).json({
            message : "This Crew Does NOt Exits",
            data : null
        })
    }
    const {name , role ,active } = req.body ;
    crew.name = name ;
    crew.role = role;
    crew.active = active;
    
    res.status(201).json({
        message : "This Crew By ID Updated Successfully",
        data : crew
    })
})


//DELETE
app.delete('/api/v1/crews/:id', (req, res) => {
    const id = +req.params.id;
    crews = crews.filter(e => e.id !== id);
    res.status(200).json({
        message: "Delete crew Successfully",
        data: null
    });
});


//=======================================
//=======================================
//shifts routes


//READ all
app.get('/api/v1/shifts', (req,res)=>{
    res.status(200).json({
        message : "Get all shifts successfully" ,
        data : shifts
    });
})


//READ By ID (one)
app.get('/api/v1/shifts/:id' , (req,res)=>{
    const id = +req.params.id ; 
    const shift = shifts.find(e => e.id === id);
    if(!shift)
    {
        return res.status(404).json({
            message : "This shift Does NOt Exits",
            data : null
        });
    }
    return res.status(200).json({
        message : "Get shift By ID Successfully" ,
        data : shift 
    })
})


//CREATE
app.post('/api/v1/shifts', (req,res)=>{
    const  { crewId, berth, startsAt, endsAt }= req.body ;
    const data = {
        id : new Date().getTime() , crewId , berth , startsAt ,endsAt
    }    
    shifts.push(data);

    res.status(201).json({
        message : "Added New shift Successfully" ,
        data 
    })    
})    

//UPDATE
app.put('/api/v1/shifts/:id',(req,res) => {
    const id =  +req.params.id ;
    const shift = shifts.find(e => e.id === id);
    if(!shift)
    {
        return res.status(404).json({
            message : "This shift Does NOt Exits",
            data : null
        })
    }
    const {crewId , berth ,startsAt ,endsAt} = req.body ;
    shift.crewId = crewId ;
    shift.berth = berth;
    shift.startsAt = startsAt;
    shift.endsAt = endsAt;
    
    res.status(201).json({
        message : "This shift By ID Updated Successfully",
        data : shift
    })
})

//DELETE
app.delete('/api/v1/shifts/:id', (req, res) => {
    const id = +req.params.id;
    shifts = shifts.filter(e => e.id !== id);
    res.status(200).json({
        message: "Delete shift Successfully",
        data: null
    });
});


//listen
const port = process.env.PORT || 3000 ;
app.listen(port , ()=> {
    console.log(`Server is running on PORT : ${port}`)
});