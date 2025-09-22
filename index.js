const express = require("express")
const app = express()
const mongoose = require("mongoose")
const Contacts=require('./models/ContactData')


// connection with MongoDb

mongoose.connect('mongodb://127.0.0.1:27017/ContactData',{
    useNewUrlParser:true,
    useUnifiedTopology:true
}).then(()=>{console.log("mongoDB connected successfully...")}).catch(err=>{console.log("not connected")})


//middileware
 app.set('view engine','ejs')
//  app.set('views', path.join(__dirname, 'views'));
 app.use(express.urlencoded({extended:false}))

app.get('/',async(req,res)=>{
  const contacts = await Contacts.find();
  //res.json(contacts);
  res.render('Home',{contacts}) 
})
app.get('/show-contact/:id',async(req,res)=>{
  const contact=await Contacts.findOne({_id:req.params.id})
  console.log(contact);
  res.render('show-contact',{contact})
})
app.get('/add-contact',(req,res)=>{
  res.render('add-contact')
})
app.post('/add-contact',async(req,res)=>{
 await Contacts.create(req.body)
  res.render('add-contact')
})
app.get('/update/:id',async(req,res)=>{
   const contact = await Contacts.findById(req.params.id)
   res.render('update',{contact})
  
})
app.post('/update/:id',async(req,res)=>{
   console.log(req.body)
  await Contacts.findByIdAndUpdate(req.params.id,req.body)
  //console.log(req.body)
  res.redirect('/')
 //res.render('update')
})
app.get('/delete/:id',async(req,res)=>{
    await Contacts.findByIdAndDelete(req.params.id)
    res.redirect("/")

  //res.render('Home')
})

app.listen(3000,(req,res)=>{
    console.log("SERVER HAS BEEN CONNECTED SUCCESSFULLY");
})

