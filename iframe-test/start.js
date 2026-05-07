const fs = require('fs');
const os = require('os');
const path = require('path');
const httpServer = require('http-server');

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '127.0.0.1';

const PROJECT_FILES = ['index.html', 'iframe-content.html'];

function ensureRuntimeStaticDir() {
  const runtimeDir = path.join(os.tmpdir(), 'iframe-test-static');
  if (!fs.existsSync(runtimeDir)) {
    fs.mkdirSync(runtimeDir, { recursive: true });
  }

  for (const fileName of PROJECT_FILES) {
    const src = path.join(__dirname, fileName);
    const dest = path.join(runtimeDir, fileName);
    fs.copyFileSync(src, dest);
  }

  return runtimeDir;
}

function start() {
  const root = ensureRuntimeStaticDir();

  const server = httpServer.createServer({
    root,
    cache: -1,
    cors: true,
    showDir: true,
    autoIndex: true,
    robots: true,
    gzip: false,
    extensions: ['html']
  });

  server.listen(PORT, HOST, () => {
    console.log('iframe 测试服务已启动');
    console.log(`访问地址: http://${HOST}:${PORT}`);
    console.log(`静态目录: ${root}`);
  });
}

start();