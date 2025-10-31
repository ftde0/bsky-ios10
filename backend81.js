const express = require("express");
const config = require("./config.json")
const https = require("https")
const fs = require("fs")
const port = config.httpPort

const app = express();
app.listen(port, () => {
    console.log("bsky-ios10");
});
app.use(express.raw({
    "type": () => true,
    "limit": "2mb"
}))

if(config.useHttps) {
    const server = https.createServer({
        cert: fs.readFileSync(config.httpsCert),
        key: fs.readFileSync(config.httpsKey)
    }, app).listen(config.httpsPort)
}

app.get("/config.json", (req, res) => {
    res.sendStatus(403)
})

app.use(express.static("./"))

app.get("/static/*", (req, res) => {
	res.sendStatus(404)
})

const index = fs.readFileSync("./index.html").toString()
app.get("/*", (req, res) => {
	res.set("content-type", "text/html")
	res.send(index)
})