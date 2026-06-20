import express from 'express'
import { MongoClient, ObjectId } from 'mongodb';
import path from 'path'



const app = express();
const publicpath = path.resolve('public')
app.use(express.static(publicpath));
app.set("view engine", "ejs")

const dbname = "node-project";
const collectionname = "todo";
const url = "mongodb://localhost:27017"
const client = new MongoClient(url)

const connection = async () => {
    const connect = await client.connect();
    return await connect.db(dbname)
}


app.use(express.urlencoded({ extended: true }))
app.get("/", async (req, resp) => {

    const db = await connection();
    const collection = db.collection(collectionname);
    const result = await collection.find().toArray();
    console.log(result)

    resp.render("list", { result })
})

app.get("/add", (req, resp) => {
    resp.render("add")
})

app.get("/update", (req, resp) => {
    resp.render("update")
})

app.post("/sucess", async (req, resp) => {
    const db = await connection();
    const collection = db.collection(collectionname)
    const result = await collection.insertOne(req.body)
    if (result) {
        resp.render("sucess")
    } else {
        resp.redirect("/add")
    }

})


app.get("/delete/:id", async (req, resp) => {
    const db = await connection();
    const collection = db.collection(collectionname)
    const result = await collection.deleteOne({ _id: new ObjectId(req.params.id) })
    if (result) {
        resp.redirect("/")
    } else {
        resp.send("some error")
    }
})

app.get("/update/:id", async (req, resp) => {
    const db = await connection();
    const collection = db.collection(collectionname)
    const result = await collection.findOne({ _id: new ObjectId(req.params.id) })
    if (result) {
        resp.render("update",{result});
    } else {
        resp.send("some error")
    }

})



app.listen(3200)