const express = require('express');
const app = express();
const port = 3000;

app.get('/test1', (req, res) => {
  res.send( {firstName: 'John', lastName: 'Doe', organization: 'OpenAI'} );
});

app.post('/test2', (req, res) => {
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


