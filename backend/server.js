const express = require("express")
const app = express();
const multer = require("multer")

const upload = multer({ dest: 'files/' })

app.post("/postFile", upload.single("file"), (req, res) => {
    console.log(req.file);
    console.log(req.body)

    res.json({ message: "file recieved"})
})

app.listen(3000, () => {
    console.log("Server running")
})