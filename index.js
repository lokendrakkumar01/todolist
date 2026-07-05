let express = require('express');
let app = express();
let bodyParser = require('body-parser');
let path = require('path');
let methodOverride = require('method-override');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));

let todos = [
  { id: 1, task: 'Complete weekly project', status: 'Pending' },
  { id: 2, task: 'Review Express.js basics', status: 'Completed' },
];

app.get('/', (req, res) => {
  res.redirect('/todos');
});

app.get('/todos', (req, res) => {
  res.render('index', { todos });
});

app.post('/todos', (req, res) => {
  let { task } = req.body;
  todos.push({
    id: Date.now(),
    task: task,
    status: 'Pending',
  });
  res.redirect('/todos');
});

app.get('/todos/:id', (req, res) => {
  let { id } = req.params;
  let todo = todos.find(t => t.id == Number(id));
  if (!todo) {
    res.send('Task not found');
  } else {
    res.render('show', { todo });
  }
});

app.get('/todos/:id/edit', (req, res) => {
  let { id } = req.params;
  let todo = todos.find(t => t.id == Number(id));
  if (!todo) {
    res.send('Task not found');
  } else {
    res.render('edit', { todo });
  }
});

app.put('/todos/:id', (req, res) => {
  let { id } = req.params;
  let { task, status } = req.body;
  todos = todos.map(t => {
    if (t.id == Number(id)) {
      return { id: Number(id), task, status };
    }
    return t;
  });
  res.redirect('/todos');
});

app.delete('/todos/:id', (req, res) => {
  let { id } = req.params;
  todos = todos.filter(t => t.id != Number(id));
  res.redirect('/todos');
});

const port = process.env.PORT || 3002;
app.listen(port, '0.0.0.0', () => {
  console.log(`app is running at port ${port}`);
});
