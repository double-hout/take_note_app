const express = require('express')
const db = require('./database')
const xlsx = require('xlsx')
// const app = new express()
const app = express()

app.use(express.json())// for send data from brower to json
app.use(express.static('public'))// for connecting with public folder(html, css, js)

app.get('/notes', (req, res) => {
    const notes = db.prepare('SELECT * FROM notes ORDER BY create_at DESC').all()
    res.json(notes)
})

app.post('/notes', (req, res) => {
    const {title, content} = req.body
    const result = db.prepare('INSERT INTO notes (title, content) VALUES (?,?)').run(title,content)
    res.json({id: result.lastInsertRowid, title, content})
})

app.delete('/notes/:id', (req, res) => {
    db.prepare('DELETE FROM notes WHERE id = ?').run(req.params.id)
    res.json({message: 'note deleted'})
})

// for export to excel

app.get('/export', (req, res) => {
    const notes = db.prepare('SELECT * FROM notes').all()
    //convert data in json to sheet in xlsx from db
    const worksheet = xlsx.utils.json_to_sheet(notes)
    //create an empty file to store muti sheets
    const workbook = xlsx.utils.book_new()
    //add data to workbook
    xlsx.utils.book_append_sheet(workbook, worksheet, 'notes')
    // convert workbook to binary data, buffer: prepare for download, booktype: type to down
    const buffer = xlsx.write(workbook, {type: 'buffer', bookType: 'xlsx'})
    //send data to browser
    
    res.setHeader(
    'Content-Disposition',
    'attachment; filename=Note.xlsx'
    )

    res.setHeader(
        'Content-Type',
        //inform the browser of filename
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    )
    res.send(buffer)
})

app.listen(3000, () => {
    console.log('server running at http://localhost:3000')
})