// 导入 express 模块
const express = require('express');
const cors = require('cors');

// 创建 Express 应用
const app = express();
const PORT = 3001; // 指定端口号

//跨域本地访问，调试用，要删除
app.use(cors());

// 定义根路由
app.get('/api', (req, res) => {
  res.send('Hello, Express!');
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});