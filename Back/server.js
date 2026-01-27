const express = require('express');
const cors = require('cors');

const app = express();

app.use(express.json())
app.use(cors());

const port = 8500;

const users = [
    {id: 'Hiten', tasks: ['abc','xyz']},
    {id: 'Ruhani', tasks: ['pyq','hij']},
]

app.get('/:id', (req, res) => {

    const id = req.params.id;
    const user = users.find((user) => String(user.id) === String(id))

    if(user)
    {
        res.json({
            user,
        });

        return
    }

    res.json({
        message: 'User Not Found',
    });
})

app.post('/:id/:opr', (req, res) => {

    var { data } = req.body;

    const id = req.params.id;
    const opr = req.params.opr;
    if(opr === "add")
    {
        const user = users.find((user) => String(user.id) === id);

        user.tasks.push(data);
    }
    else if(opr === "del")
    {
        const user = users.find((user) => String(user.id) === id);

        for (i = 0; i < user.tasks.length; i++)
        {
            if (data === user.tasks[i])
            {
                user.tasks.splice(i ,1);
            }
        }
    }
    else if(opr === "new")
    {
        users.push({id: id, tasks: []});

        res.json({
            state: "done",
        })
        return;
    }
    
})

app.listen(port, () => {
    console.log(`server listening on port ${port}`);
})