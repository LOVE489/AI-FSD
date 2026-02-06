//const fs = require('fs');
//function error(err) {
//  if (err) {
//    console.error('Error occurred:', err.message);
//  }else{
//    console.log('Operation completed successfully.');
//  }
//}
//fs.writeFile('C:\\Users\\Asus\\OneDrive\\Documents\\rough folder\\AI-FSD\\log.txt', 'Operation completed.', error);
//fs.appendFile('C:\\Users\\Asus\\OneDrive\\Documents\\rough folder\\AI-FSD\\log.txt', '\nnew append item', error);
//fs.rename('C:\\Users\\Asus\\OneDrive\\Documents\\rough folder\\AI-FSD\\log.txt', 'C:\\Users\\Asus\\OneDrive\\Documents\\rough folder\\AI-FSD\\renamed_log.txt', error);
//fs.unlink('C:\\Users\\Asus\\OneDrive\\Documents\\rough folder\\AI-FSD\\renamed_log.txt', error);
// const http = require('http');
// const server = http.createServer((req, res) => {
//   if(req.url === '/'){
//     res.end('Welcome to the Home Page!');
//   }
//   else if(req.url === '/about'){
//     res.end('This is the About Page.');
//   }
//   else if(req.url === '/contact'){
//     res.end('Contact us at contact@example.com');
//   }
//   else{
//     res.writeHead(404);
//     res.end('404 Page Not Found');
//   }
// } );
// server.listen(3000, () => {
//   console.log('Server is running at http://localhost:3000/');
// });
// const express = require('express');
// const app = express();

// app.use((req, res, next) => {
//   console.log('404 Page Not Found');
//   next();
// });

// app.get('/', (req, res) => {
//   res.send('Welcome to the Home Page!');
// });

// app.get('/about', (req, res) => {
//   res.send('Welcome to the About Page!');
// });

// app.get('/contact', (req, res) => {
//   res.send('Welcome to the Contact Page!');
// });

// app.listen(3000, () => {
//   console.log('Express server is running at http://localhost:3000/');
// });