const express = require('express');
const app = express();
const PORT=3000;

app.use(express.json());

app.get('/', (req,res) => {
    res.json({
        message:'hey there'
    });
});

app.get('/api/info', (req, res) => {
    res.json({
        version: '1.0.0',
        system:'working'
    });
});

app.get('/api/greet/:name', (req,res) => {
    res.json({
        message:`Hello, ${req.params.name}!`
    });
});

app.post('/api/feedback', (req,res) => {
    const { name, feedback } = req.body;

    res.json({
        received:true,
        name,
        feedback
    });
});

app.use((req,res) => {
    res.status(404).json({
        error:'page not found'
    });
});

app.listen(PORT,() =>{
    console.log(`server is running on http://localhost:${PORT}`);
});