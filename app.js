const http = require('http');

const server = http.createServer((req, res) => {
    console.log(req.url);


    if(req.url === '/'){
        res.end('Welcome to our homepage');
    }
    else if(req.url === '/about'){
        res.end('Here is our short history');
    }
    else if (req.url === '/profile'){
        res.end('This is the profile page');
    }else{
        res.end('Wrong page!');
    }
});

console.log('Server is running on port http://localhost:3000');
server.listen(3000);
