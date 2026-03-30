const express = require ("express")
const cors = require ('cors')
const app = express ()

app.use(express.json())
app.use(cors());

const postsRoutes = require('./routes/posts.routes')

app.use(postsRoutes);

module.exports = app;