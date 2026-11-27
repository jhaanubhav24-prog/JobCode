import jwt from "jsonwebtoken";

const createToken = (id,email,firstName,role)=>{
    if(!id || !email || !firstName)
    {
        throw new Error('Please Provide id email and firstName');
    }

    const token = jwt.sign({id,email,firstName,role:role || ""},process.env.JWT_KEY,{expiresIn:"10m"});

    return token;
}

export default createToken;