KINGRABBIT — 追光入夜 / 星空摄影作品集

这是已经放入你提供的 10 张真实摄影作品的网站，可离线浏览。
双击 index.html 即可打开，无需安装软件或构建。
全部照片位于 images/，直接复制原文件，未改色、未裁切、未重新压缩。
首页背景会随屏幕比例作视觉裁切；作品页和展映界面完整显示原图。
三个系列：夜的尺度 / 时间的形状 / 星空下的我们。
作品名称与简介为可修改的策展文案，未推测拍摄地点、日期或设备。

发布到 GitHub Pages：
1. 登录 https://github.com/kingrabbit236 对应账号。
2. 创建 Public 仓库：kingrabbit236.github.io，勾选 Add README。
3. Add file > Upload files，上传本文件夹内的全部文件及 images 文件夹。
   index.html 必须在仓库最外层；不要只上传 ZIP，也不要额外套一层文件夹。
4. Settings > Pages > Deploy from a branch > main > / (root) > Save。
5. 等待部署成功后访问 https://kingrabbit236.github.io 。
   本文件包不表示网站已经上线；目前尚未推送到 GitHub。
参考：https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

更新作品：
编辑 photos.js 中的 title、subtitle、src、alt、collection、layout。
collection 与 COLLECTIONS 中的 id 对应。
layout 控制展览布局：wide=全宽，left=左侧，right=右侧，closing=收尾。
设置 hero:true 的横幅照片会进入首页精选。
更新首页初始图时，也可以同步修改 index.html 的 #hero-image，
脚本加载后会自动以 photos.js 中的第一张精选为准。

文件：
index.html  页面结构和简介
style.css   色彩和布局
photos.js   照片、标题、系列和排序
script.js   展映、键盘和触控交互
images/     你的 10 张摄影作品
favicon.svg 网站图标
LICENSE.txt 网页代码许可

网站代码采用 MIT 许可；摄影作品保留所有权利，不属于代码开源许可范围。
所有资源均为本地文件，没有字体、图片或脚本 CDN 依赖。

