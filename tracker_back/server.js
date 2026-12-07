const express = require('express')
const cors = require('cors');

const app = express();

//fix a error fetch CORS problem 
app.use(cors())
//we don't need to convert json to obj every time when we get data from req
app.use(express.json())

//starts the server on port 5000
app.listen(5000,() => {
    console.log('Server started successfully')
})
