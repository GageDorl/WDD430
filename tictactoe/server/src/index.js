import express from 'express';
import cors from 'cors';

const games = [];
const port = process.env.PORT;
const app = express();
app.use(cors());
app.use(express.json());

const currentPath = process.cwd();
const topPath = currentPath.substring(0, currentPath.length - 7);


app.get('/boards', (req, res) => {
    res.send(games);
})

app.post('/boards', (req, res) => {
    let newBoard = req.body;
    games.push(newBoard);
    res.status(201).send();
})

app.get('/styles/:file', (req, res) => {
    res.sendFile(topPath + '/client/styles/' + req.params.file)
})

app.get('/js/:file', (req, res) => {
    res.sendFile(topPath + '/client/js/' + req.params.file)
});

app.get('/', (req, res) => {
    res.sendFile(topPath + '/client/index.html')
})

app.listen( port, () => {
    console.log(`Server is running on port: ${port}`);
});