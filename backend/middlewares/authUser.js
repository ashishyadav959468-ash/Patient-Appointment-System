import jwt from 'jsonwebtoken'

const authUser = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    
    if (!authHeader) {
      return res.json({ success: false, message: "No Token Provided" });
    }

    
    if (!authHeader.startsWith("Bearer ")) {
      return res.json({ success: false, message: "Invalid Token Format" });
    }

    
    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.json({ success: false, message: "Token Missing" });
    }

   
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.userId = decoded.id;
    next();

  } catch (error) {
    console.log("JWT ERROR:", error.message); 
    res.json({ success: false, message: "Invalid Token" });
  }
};

export default authUser;