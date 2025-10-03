const path = require('path');
const express = require('express')
var morgan = require('morgan')
const hbs  = require('express-handlebars');
const app = express()
const port = 3000


//route
const route = require('./routes');

app.use(express.static(path.join(__dirname, 'public')));

//template engine
app.engine('hbs', hbs.engine({
    extname: '.hbs'
}));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'resources/views'));
console.log(path.join(__dirname, 'resources/views'))


//Routes init
route(app);


app.listen(port, () => {
    console.log(`Example app listening on port http://localhost:${port}`)
})