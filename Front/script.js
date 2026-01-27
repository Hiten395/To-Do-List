var currentTasks = 0;
var user;

const btn = document.getElementById("add");

    function Start() {
        user = document.getElementById("startinput").value;
        var main = document.getElementById("main");
        var head = document.getElementById("head");


        fetch(`http://localhost:8500/${user}`)
        .then((res) => {
            if (!res.ok)
            {
                return res.text().then((body) => {
                    const err = new Error(`Request failed:`);
                    throw err;
                  });
            }
            else
            {
                return res.json();
            }
        })
        .then((data) => {

            var tasks = data.user.tasks;
        
            head.innerHTML = `🚀 Today's Agenda`

            main.innerHTML = `<div id="tasks">
                
            </div>

            <button id="add" onclick="AddGoal()">Add Goal</button>
            <br>
            <div id="input">
                
            </div>`

            for (i = 0; i < tasks.length; i++)
            {
                AddServerGoal(tasks[i]);
            }
        })
        .catch((err) => {
            console.log(err);
        })

    }

    function AddGoal() {
        var div = document.getElementById('input');

        div.innerHTML = `<input type="text" id="task">
        <br>
        <button id="Finalise" onclick="AddGoalFinal()">Add</button>`;

    }

    function AddGoalFinal() {
        var div = document.getElementById('input');

        var task = document.getElementById("task").value;

        console.log(task);

        fetch(`http://localhost:8500/${user}/add`,{
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({data: task}),
        });

        div.innerHTML = ``;

        var tasks = document.getElementById('tasks');

        var alltasks = tasks.innerHTML;

        tasks.innerHTML = alltasks + `<div class="tasks" id="${currentTasks}"><h4 class="currenttasks">${task}</h4><button class="complete" onclick="DeleteTask(this)">Complete</button></div>`

        currentTasks++;
    }

    function AddServerGoal(task)
    {
        var tasks = document.getElementById('tasks');

        var alltasks = tasks.innerHTML;

        tasks.innerHTML = alltasks + `<div class="tasks" id="${currentTasks}"><h4 class="currenttasks">${task}</h4><button class="complete" onclick="DeleteTask(this)">Complete</button></div>`

        currentTasks++;
    }

    function DeleteTask(button) {
        var parent = button.closest('.tasks');
        var text = parent.children[0].innerHTML;

        fetch(`http://localhost:8500/${user}/del`,{
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({data: text}),
        })

        var id = parent.id;
        var target = document.getElementById(id);
        target.remove();
    }

    function New()
    {
        user = document.getElementById("startinput").value;

        fetch(`http://localhost:8500/${user}/new`,{
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({data: user}),
        }).then((res) => {
            if (res.ok)
            {
                Start();
            }
            else
            {
                var p = document.getElementById("notif");
                p.innerHTML = `Server is not operational`;
            }  
        })
    }

    function toggleTheme() {
      document.body.classList.toggle('dark');
    }

    function updateProgress(index, checkbox) {
      progressBars[index].style.width = checkbox.checked ? '100%' : '0%';
    }

    function setMood(el) {
      document.querySelectorAll('.mood span').forEach(m => m.classList.remove('active'));
      el.classList.add('active');
    }