const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// 設定模板引擎為 EJS
app.set('view engine', 'ejs');

app.get('/hero', (req, res) => {
    // 定義三國英雄資料陣列
    const heroes = [
        { name: '劉備', skill: '仁德' },
        { name: '關羽', skill: '青龍偃月' },
        { name: '張飛', skill: '萬夫莫敵' },
        { name: '趙雲', skill: '龍膽' },
        { name: '諸葛亮', skill: '空城計' }
    ];

    // 渲染 hero.ejs，並傳入資料與你的學號
    res.render('hero', { 
        heroList: heroes,
        studentID: '24113102' 
    });
});

app.listen(PORT, () => {
    console.log(`伺服器運行中：http://localhost:${PORT}/hero`);
});