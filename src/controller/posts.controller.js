const {insertpost} = require('../models/posts.model')

function create(req, res) {

    let body = req.body;
    insertpost(body);
}
module.exports = {create}