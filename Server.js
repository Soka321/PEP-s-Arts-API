const bycrypt = require('bycrpt');
const cors = require('cors');
const express = require('express');
const pool = require('pg'); //database connection

const pool = new Pool({
    user : 'Postgres',
    host : 'localhost',
    database : 'MyDatabase',
    password : 'Gates03#',
    port : 5432
});
pool.connect();
 const app = express();
 app.use(cors()); 
 app.use(express.json());

 app.get('/Exhibitions', async (req,res) =>{

    try{
        const result = await pool.query('Select * From Exhibition , Returning *');
        res.status(201).send(result.rows); // sending all the rows from table

    }catch(error)
    {
        res.status(500).send("error getting Exhibitions"); // sending all the rows from table
        console.error("error with server!");
    }
 });