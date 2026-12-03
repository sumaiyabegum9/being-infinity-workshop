const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
app.use(express.static("fronted"));

app.listen(port, function(){
    console.log("server is running on : http://localhost:" + port);
})