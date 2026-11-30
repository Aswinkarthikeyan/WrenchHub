import mongoose from "mongoose";

const wrenchSchema = new mongoose.Schema({
    username:String,
    useremail:{type:String, unique:true},
    userphone:{type:String, unique:true},
    userrole:{type:String,enum:['customer','admin'],default:'customer'},
    userpassword:{type:String, minlength:5}
},{
    timestamps:true
})

const wrenchModel = mongoose.model("users", wrenchSchema)
export default wrenchModel