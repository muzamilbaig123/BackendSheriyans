import userModel from "../models/user.js";
import becrypt from "bcryptjs"
import { generatTokens } from "../utils/auth.js";


const registrController = async (req, res) => {

    const {email , name , password } = req.body;


    const isUserExists = await userModel.findOne({email});


    // user agr already hai tw
    if(isUserExists){
        return res.status(400).json({
            message: "User is already exists",
            errors: [
                {
                    path: "email", 
                    message: "User is alread exists"
                }
            ]
        })
    }

    const user = await userModel.create({
        name,
        email,
        passwordHash: await becrypt.hash(password, 12)
    })


    const { accessToken, refreshToken } = generatTokens({userId: user._id}) 

    user.refreshToken = refreshToken
    await user.save()

    res.cookie("refreshToken", refreshToken, {
        httpOnly: true
    })

    res.status(201).json({
        message: "user registred successfully",
        data: {
            user: {
                name: user.name,
                email: user.email
            }
        },
        accessToken
    })



}



export default registrController;