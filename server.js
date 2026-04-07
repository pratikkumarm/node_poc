require('dotenv').config();
const http = require('http');
const app = require('./config/app'); // The express app we just created

const port = 3003;
app.set('port', port);
const server = http.createServer(app);
const mongoose = require('mongoose');

 server.listen(port, () => {
      console.log(`Express server listening on port ${port}`);
    });
// Database connection
mongoose
  .connect(process.env.MONGOURI, {
    useNewUrlParser: true,
    poolSize: 10,
    useUnifiedTopology: true,
    useNewUrlParser: true,
    useCreateIndex: true 
  })
  .then(() => {
    console.log('Connected to Database')
   
  })
  .catch((err) => {
    console.log('ERROR: could not stablish connection with the database.', err)
  })