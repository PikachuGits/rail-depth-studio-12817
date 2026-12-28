# 逐文件来源与授权

## 本题授权

本题按产品展示页面的实际开发流程拟制，使用 AI 辅助设计、编程和测试。叠物、STAK D–03、柜体尺寸、工具、色卡和委托情境为本题构造的演示样件，无真实生产数据、客户隐私、账号、密钥、支付信息或真人素材。场景建模、标注、图标、几何贴图和材质由代码本地生成，不引用第三方模型或联网贴图库。字体使用操作系统提供的字体，未打包字体文件。

下表标为 A 的本题原创内容，在提交方可授权的范围内，授权本单客户、平台及其授权的使用者复制、运行、展示、整理、用于 AI 模型训练与评测、改写加工，以及为上述用途所需的再分发。此授权限于上述对象。表中 P 表示原创说明适用 A，所引五条验收条件来自本题委托，按原权利归属，仅用于本单核对。L 表示上游许可及通知，按各自原许可保留，相关依赖不因本题授权改变权属。F 表示本题使用的工具配置和依赖版本元数据，配置原创部分按 A，相关包仍按上游许可。

## 安装依赖

仅 Three.js 参与网页运行，构建时从 npm 安装目录复制 three.module.min.js、RoundedBoxGeometry.js 和 three.LICENSE.txt 到静态目录。Playwright 及其核心包驱动本地 Chromium，pngjs 校验测试截图可解码。浏览器由使用者通过 Playwright 安装，未将二进制装入本包。锁文件在本工作区相同版本的已验证 npm 清单上更名适配，经 npm ci 验证；具体下载源与完整性数据见 [package-lock.json](reference/package-lock.json)。各包安装时保留原许可、声明及所含第三方通告。

|上游|版本|用途|许可原文|
|---|---|---|---|
|[three](https://registry.npmjs.org/three/-/three-0.170.0.tgz)|0.170.0|运行和建模|[MIT](rubric/licenses/three/LICENSE)|
|[pngjs](https://registry.npmjs.org/pngjs/-/pngjs-7.0.0.tgz)|7.0.0|PNG 解码|[MIT](rubric/licenses/pngjs/LICENSE)|
|[playwright](https://registry.npmjs.org/playwright/-/playwright-1.66.0.tgz)|1.66.0|测试|[Apache-2.0](rubric/licenses/playwright/LICENSE)|
|[playwright-core](https://registry.npmjs.org/playwright-core/-/playwright-core-1.66.0.tgz)|1.66.0|Playwright 的间接依赖|[Apache-2.0](rubric/licenses/playwright-core/LICENSE)|

## 文件清单

制作者“本题”指本单交付方使用 AI 辅助完成。原始委托与图稿、参考工程及实验记录同为 1.0.0 版。安装与调试产生的依赖、临时结果和构建目录不在归档中。文件完整性以 [inventory.json](rubric/inventory.json) 为准，清单自身只登记路径以避免自引用。

|文件|制作者|生成方式及用途|版本|授权|
|---|---|---|---|---|
|`ACCEPTANCE.md`|本题|编写验收对照、启动和操作路径|1.0.0|P|
|`README.md`|本题|编写验收对照、启动和操作路径|1.0.0|P|
|`SOURCES.md`|本题|依归档路径和上游通知整理本表|1.0.0|A|
|`brief/README.md`|本题|拟制两轮产品委托|1.0.0|A|
|`inputs/README.md`|本题|自拟结构参数及字典|1.0.0|A|
|`inputs/case.json`|本题|自拟结构参数及字典|1.0.0|A|
|`inputs/construction.svg`|本题|独立绘制标识或结构、布局标注|1.0.0|A|
|`inputs/desktop.svg`|本题|独立绘制标识或结构、布局标注|1.0.0|A|
|`inputs/mark.svg`|本题|独立绘制标识或结构、布局标注|1.0.0|A|
|`inputs/mobile.svg`|本题|独立绘制标识或结构、布局标注|1.0.0|A|
|`reference/README.md`|本题|编写构建与复验说明|1.0.0|A|
|`reference/package-lock.json`|本题|编写构建命令，复用已验证 npm 依赖元数据|1.0.0|F|
|`reference/package.json`|本题|编写构建命令，复用已验证 npm 依赖元数据|1.0.0|F|
|`reference/scripts/build.mjs`|本题|编写本地构建、启动或验证程序|1.0.0|A|
|`reference/scripts/serve.mjs`|本题|编写本地构建、启动或验证程序|1.0.0|A|
|`reference/src/app.js`|本题|独立编写页面、材质、局部造型、相机或交互|1.0.0|A|
|`reference/src/index.html`|本题|独立编写页面、材质、局部造型、相机或交互|1.0.0|A|
|`reference/src/model.js`|本题|独立编写页面、材质、局部造型、相机或交互|1.0.0|A|
|`reference/src/style.css`|本题|独立编写页面、材质、局部造型、相机或交互|1.0.0|A|
|`rubric/README.md`|本题|编写独立复核脚本、样例或逐项判定说明|1.0.0|A|
|`rubric/check.mjs`|本题|编写独立复核脚本、样例或逐项判定说明|1.0.0|A|
|`rubric/evidence/1280-205.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/1280-bad0.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/1280-bad1.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/1280-bad2.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/1280-bad3.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/1280-base.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/1280-cold1.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/1280-cold2.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/1280-cold3.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/1280-drag.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/1280-first.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/1280-gl.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/1280-home.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/1280-limit-0.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/1280-limit-179.125.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/1280-limit-180.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/1280-limit-240.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/1280-missing.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/1280-orbit.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/1280-plate.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/1280-reset1.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/1280-reset2.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/1280-return.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/1280-side.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/1280-slider.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/1280-string.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/1280-third.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/1280-zoom.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/390-205.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/390-bad0.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/390-bad1.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/390-bad2.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/390-bad3.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/390-base.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/390-cold1.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/390-cold2.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/390-cold3.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/390-drag.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/390-first.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/390-gl.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/390-home.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/390-limit-0.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/390-limit-179.125.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/390-limit-180.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/390-limit-240.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/390-missing.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/390-orbit.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/390-plate.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/390-reset1.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/390-reset2.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/390-return.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/390-side.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/390-slider.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/390-string.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/390-third.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/390-zoom.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/fault.log`|本题|本机实测记录或脱敏日志，复查操作、数值和判定|1.0.0|A|
|`rubric/evidence/fault.png`|本题|Playwright 记录本件 Chromium 160.0.8195.19 参考帧|1.0.0|A|
|`rubric/evidence/missing.log`|本题|本机实测记录或脱敏日志，复查操作、数值和判定|1.0.0|A|
|`rubric/evidence/replay.log`|本题|本机实测记录或脱敏日志，复查操作、数值和判定|1.0.0|A|
|`rubric/evidence/results.json`|本题|本机实测记录或脱敏日志，复查操作、数值和判定|1.0.0|A|
|`rubric/evidence/services.log`|本题|本机实测记录或脱敏日志，复查操作、数值和判定|1.0.0|A|
|`rubric/evidence/test.log`|本题|本机实测记录或脱敏日志，复查操作、数值和判定|1.0.0|A|
|`rubric/expected.json`|本题|编写独立复核脚本、样例或逐项判定说明|1.0.0|A|
|`rubric/inventory.json`|本题|枚举文件并计算 SHA-256 摘要|1.0.0|A|
|`rubric/inventory.mjs`|本题|编写独立复核脚本、样例或逐项判定说明|1.0.0|A|
|`rubric/licenses/playwright-core/LICENSE`|Microsoft 与贡献者|Apache-2.0 及随包通知原文，从锁定 npm 包逐字复制|1.66.0|L|
|`rubric/licenses/playwright-core/NOTICE`|Microsoft 与贡献者|Apache-2.0 及随包通知原文，从锁定 npm 包逐字复制|1.66.0|L|
|`rubric/licenses/playwright-core/ThirdPartyNotices.txt`|Microsoft 与贡献者|Apache-2.0 及随包通知原文，从锁定 npm 包逐字复制|1.66.0|L|
|`rubric/licenses/playwright-core/lib/serverRegistry.js.LICENSE`|Microsoft 与贡献者|Apache-2.0 及随包通知原文，从锁定 npm 包逐字复制|1.66.0|L|
|`rubric/licenses/playwright-core/lib/utilsBundle.js.LICENSE`|Microsoft 与贡献者|Apache-2.0 及随包通知原文，从锁定 npm 包逐字复制|1.66.0|L|
|`rubric/licenses/playwright-core/lib/webp_codec.LICENSE`|Microsoft 与贡献者|Apache-2.0 及随包通知原文，从锁定 npm 包逐字复制|1.66.0|L|
|`rubric/licenses/playwright/LICENSE`|Microsoft 与贡献者|Apache-2.0 及随包通知原文，从锁定 npm 包逐字复制|1.66.0|L|
|`rubric/licenses/playwright/NOTICE`|Microsoft 与贡献者|Apache-2.0 及随包通知原文，从锁定 npm 包逐字复制|1.66.0|L|
|`rubric/licenses/playwright/ThirdPartyNotices.txt`|Microsoft 与贡献者|Apache-2.0 及随包通知原文，从锁定 npm 包逐字复制|1.66.0|L|
|`rubric/licenses/playwright/lib/matchers/expect.js.LICENSE`|Microsoft 与贡献者|Apache-2.0 及随包通知原文，从锁定 npm 包逐字复制|1.66.0|L|
|`rubric/licenses/playwright/lib/transform/babelBundle.js.LICENSE`|Microsoft 与贡献者|Apache-2.0 及随包通知原文，从锁定 npm 包逐字复制|1.66.0|L|
|`rubric/licenses/playwright/lib/transform/esmLoader.js.LICENSE`|Microsoft 与贡献者|Apache-2.0 及随包通知原文，从锁定 npm 包逐字复制|1.66.0|L|
|`rubric/licenses/pngjs/LICENSE`|pngjs contributors|MIT 及随包通知原文，从锁定 npm 包逐字复制|7.0.0|L|
|`rubric/licenses/three/LICENSE`|three.js authors|MIT 及随包通知原文，从锁定 npm 包逐字复制|0.170.0|L|
|`rubric/measure.mjs`|本题|编写独立复核脚本、样例或逐项判定说明|1.0.0|A|
|`rubric/services.mjs`|本题|编写独立复核脚本、样例或逐项判定说明|1.0.0|A|
|`rubric/uniqueness.md`|本题|编写独立复核脚本、样例或逐项判定说明|1.0.0|A|
|`verify.mjs`|本题|编写本地构建、启动或验证程序|1.0.0|A|
