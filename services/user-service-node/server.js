// const express = require("express");
// const app = express();

// app.use(express.json());

// app.get("/", (req,res)=>{
//     res.send("User Service Running");
// });

// app.listen(5000, ()=>{
//     console.log("Server running on port 5000");
// });
require("dotenv").config();
const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");

const app = express();

connectDB(); 

app.use(cors());
app.use(express.json());

app.use("/api/auth",authRoutes);    

app.listen(process.env.PORT,()=>{
  console.log(`Server running on port ${process.env.PORT}`);
});
