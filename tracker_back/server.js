const express = require('express')
const cors = require('cors');
const Database = require('better-sqlite3')
const db = new Database('tracker.db')
db.exec(`
    CREATE TABLE IF NOT EXISTS activitiesList(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    time INTEGER NOT NULL,
    color TEXT NOT NULL,
    date TEXT NOT NULL
    )
    `)

const app = express();

//fix a error fetch CORS problem 
app.use(cors())
//we don't need to convert json to obj every time when we get data from req
app.use(express.json())

//starts the server on port 5000
app.listen(5000,() => {
    console.log('Server started successfully')
})

app.get('/activities',(req,res) => {
    const activities = db.prepare('SELECT * FROM activitiesList').all();
    res.json(activities)
})

app.post('/activities',(req,res) => {
    const {title,time,color,date} = req.body;
    if(!title || !time || !color || !date || time < 0) {
        return res.status(400).json({error:'invalid activity data'})
    }
    const existing = db
    .prepare('SELECT * FROM activitiesList WHERE title = ? AND date = ?')
    .get(title,date)
    if(existing) {
        const newTime = existing.time + time;
        db
        .prepare('UPDATE activitiesList SET time = ? WHERE id = ?')
        .run(newTime, existing.id)
        return res.json({...existing,time:newTime})
    }
    const result = db
    .prepare('INSERT INTO activitiesList(title,time,color,date) VALUES(?,?,?,?)')
    .run(title,time,color,date)
    res.status(201).json(
        {
            id : result.lastInsertRowid,
            title,
            time,
            color,
            date
        }
    )
})

