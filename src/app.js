const express = require('express');
const app = express();
const port = 3000;

app.get('/user', 
    (req, res, next) => {
    //route handler for GET request to /user
    console.log('Request received at user1 endpoint');
    res.send({ firstName: 'John', lastName: 'Doe', organization: 'OpenAI' });
    next();
},
(req, res) => {
    console.log('Request received at user2 endpoint');
    res.send({ message: 'Hello from user2 endpoint' });
});

app.post('/test2', (req, res) => {
    //route handler for POST request to /test2
  res.send( "data save successfully" );
});


app.use("/hello", (req, res) => {
  res.send("Hello, World! there");
});

app.use("/reference", (req, res) => {
  res.send("Hello, anyone there for reference?");
});

app.use("/org", (req, res) => {
  res.send("Hello, yes here for reference?");
});


app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});


