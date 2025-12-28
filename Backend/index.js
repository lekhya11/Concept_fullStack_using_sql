const express = require("express");
const path = require("path");
const { open } = require("sqlite");
const sqlite3 = require("sqlite3");
const bcrypt = require("bcrypt");
//get the jwt package
const jwt = require("jsonwebtoken");

const dbpath = path.join(__dirname, "database", "fullstack.db");

const cors = require("cors");

const app = express();

app.use(cors());


app.use(express.json());

let db = null;

const intialDBandServer = async () => {
  try {
    db = await open({
      filename: dbpath,
      driver: sqlite3.Database,
    });

    app.listen(3004, () => {
      console.log("Server is running.....");
    });
  } catch (err) {
    console.log("Error:", err.message);
  }
};

intialDBandServer();

//Register / sign up user
app.post("/users/", async (request, response) => {
  const { username, name, password, email } = request.body;
  const hashedPassword = await bcrypt.hash(password, 10);

  const selectUser = `select * from users where username = '${username}';`;

  const result = await db.get(selectUser);

  if (result === undefined) {
    const createUser = `insert into users (username,name,password,email)
    values(
    '${username}',
    '${name}',
    '${hashedPassword}',
    '${email}');`;
      await db.run(createUser);
      response.json({ message: "User created successfully" });

  } else {
      response.status(400);
      response.status(400).json({ message: "User already exists" });

  }

 
});

//login verification
app.post("/login", async(request, response) => {
  const { username, password } = request.body
  const dbUser = `select * from users where username='${username}';`;
  const result = await db.get(dbUser);
  if (result === undefined) {
    response.status(400).json({ message: "User Invalid" });
    return
  } 
  
  const checkedPassword = await bcrypt.compare(password, result.password)
  if (checkedPassword === true) {
    const payload = { username: username }
    //creating a jwt token
    const jwtToken = jwt.sign(payload, "My_secret_token")
    //only one response can be sent per request
    // response.json({ jwtToken: jwtToken })
    // response.json({message:"Login Successfull"})

    response.status(200).json({
      message: "Login Successful",
      jwtToken:jwtToken
    })
  } else {
    response.status(400).json({message: "Invalid password"})
  }
})


app.get("/concepts/", async (req, res) => {
  let jwtToken;
  const authHeader = req.headers.authorization;
  if (authHeader !== undefined) {
    jwtToken = authHeader.split(" ")[1];
  }

  if (jwtToken === undefined) {
    res.status(401).json({ message: "Invalid Access Token" })
    return
  }
  jwt.verify(jwtToken, "My_secret_token", async (error, payload) => {
    if (error) {
     res.status(401).json({ message: "Invalid Access Token" })

    } else {
      const concepts = await db.all("SELECT * FROM concepts ORDER BY created_at DESC");
      res.json(concepts);
    }
  })
 
})

// jwt.sign(payload, createSecretKey, callBack)
// payload => user Information
// secretKey =>
// callback function optional  
// jwt.verify(jwtToken,createSecretKey,callback)

module.exports = app;
