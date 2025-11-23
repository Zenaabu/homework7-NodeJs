// Zena Abu Mifleh - 326226297 + Marsel Khoury - 212232987

const http = require("http"); // Import Node.js core module
const url = require("url"); // Import url module
const fs = require("fs"); // Import fs module
const path = require("path"); // saving the current path

// creating a server
const server = http.createServer(function (req, res) {
  let pathNameFull = req.url; // saving the url that we got from the service (request)
  pathNameObj = url.parse(pathNameFull, true);
  pathName = pathNameObj.pathname;
  console.log(pathName);

  // if we are in the root directory then:
  if (pathName === "/") {
    const htmlPath = path.join(__dirname, "templates", "page.html"); // save the path to page.html
    const fileStream = fs.createReadStream(htmlPath, "UTF-8"); // read the file as a string
    res.writeHead(200, { "Content-Type": "text/html" }); // the status is ok(200), sending an html file
    fileStream.pipe(res); // Take the file data as it is being read and send it directly to the browser.
  }

  // if the url ends with html (its an html file) then:
  else if (req.url.match("[.]html$")) {
    const htmlPath = path.join(__dirname, "templates", req.url); // save the path to the page(it could be any html page)
    const fileStream = fs.createReadStream(htmlPath, "UTF-8"); // read the file as a string
    res.writeHead(200, { "Content-Type": "text/html" }); // the status is ok(200), sending an html file
    fileStream.pipe(res); // Take the file data as it is being read and send it directly to the browser.
  }

  // it the url end with css (its a css file) then:
  else if (req.url.match("[.]css$")) {
    const cssPath = path.join(__dirname, "templates", req.url); // save the path to the style (css) file
    const fileStream = fs.createReadStream(cssPath, "UTF-8"); // read the file as a string
    res.writeHead(200, { "Content-Type": "text/css" }); // the status is ok(200), sending a css file
    fileStream.pipe(res); // Take the file data as it is being read and send it directly to the browser.
  }

  // if the url ends with jpg (its an image) then:
  else if (req.url.match("[.]jpg$")) {
    const imgPath = path.join(__dirname, req.url); // save the path to the image
    const fileStream = fs.createReadStream(imgPath); // read the file as a buffer (keep it as an image)
    res.writeHead(200, { "Content-Type": "image/jpg" }); // the status is ok(200), sending an image
    fileStream.pipe(res); // Take the file data as it is being read and send it directly to the browser.
  }

  // else - there is an error
  else {
    res.writeHead(404, { "Content-Type": "text/html" }); // the status is not found(404), sending an html text
    res.end("<h1>Page not found</h1>"); // the html text we send to the browser
  }
});
server.listen(3000); //listen for any incoming requests
console.log("Node.js web server at port 3000 is running..");
