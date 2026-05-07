项目名称：iframe-test-exe

一、项目简介
这是一个用于测试 iframe 行为的本地工具页面，主要用于验证：
1) iframe 加载与刷新
2) sandbox / allow 权限组合
3) 父子页面 postMessage 通信
4) 同源访问 DOM 的成功/失败表现
5) iframe 显示区域控制（含锁定宽高比）

二、主要文件说明
- index.html：主测试面板页面
- iframe-content.html：本地 iframe 示例内容页
- start.js：本地静态服务启动入口
- package.json：依赖与打包脚本配置
- dist/iframe-test.exe：打包产物（Windows 可执行文件）

三、开发运行命令（在 iframe-test 目录执行）
1) 启动本地服务
h:\IframeTestTool\iframe-test\.tools\node-v20.15.1-win-x64\node.exe start.js
说明：启动后按终端提示访问本地地址进行调试。

2) 使用 npm 脚本启动（使用内置 npm）
h:\IframeTestTool\iframe-test\.tools\node-v20.15.1-win-x64\npm.cmd run start
说明：等价于 node start.js，适合统一走 package.json 脚本。

四、重新打包 EXE 命令（在 iframe-test 目录执行）
1) 标准打包命令（使用 package.json 中的脚本）
h:\IframeTestTool\iframe-test\.tools\node-v20.15.1-win-x64\npm.cmd run build:exe
命令注释：
- 调用脚本：build:exe
- 实际执行：pkg . --targets node18-win-x64 --output dist/iframe-test.exe
- 含义：
  - pkg .                以当前项目为入口打包
  - --targets node18-win-x64  目标平台为 Windows x64（Node 18 运行时）
  - --output ...         指定输出 exe 路径与文件名

2) 打包前如需安装依赖（首次或依赖变化时）
h:\IframeTestTool\iframe-test\.tools\node-v20.15.1-win-x64\npm.cmd install
说明：安装 package.json 中声明的依赖后再执行打包。

五、当前打包产物
- dist/iframe-test.exe

六、补充说明
- 如果系统提示找不到 npm，请优先使用项目内置路径下的 npm.cmd（见上文命令）。
- 若需更改 exe 名称或目标平台，可修改 package.json 的 scripts.build:exe。