import jwt from "jsonwebtoken";

const createToken = (id,email,firstName)=>{
    if(!id || !email || !firstName)
    {
        throw new Error('Please Provide id email and firstName');
    }

    const token = jwt.sign({id,email,firstName},process.env.JWT_KEY,{expiresIn:"10m"});

    return token;
}

export default createToken;