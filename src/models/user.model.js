const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");



const userSchema = new mongoose.Schema({
    email:{
        type:String,
        required:[true,"EMAIL is required"] ,
        trim:true , 
        lowercase:true , 
match:[/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,"invalid email"]
,unique:[true,"Email already exist"]   
},
name:{
      type: String,
        required:[true,"Name is required"] ,

},
password:{
    type:String,
    required:[true,"password is required for creating an account"]
    , minlength:[6,"password should be contain mimimum 6 character"]
    , select:false 
},
systemUser:{
    type:Boolean,
    default:false,
    immutable:true,
    select:false
}


},{
timestamps:true 
})

// here we are going to hashing the password 
userSchema.pre("save",async function(next){
if(!this.isModified("password")){
    return 
}
const hash = await bcrypt.hash(this.password,10)
this.password=hash
return 
})


// compare candidate password against stored hash
userSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password);
}




const userModel = mongoose.model("user",userSchema)


module.exports = userModel