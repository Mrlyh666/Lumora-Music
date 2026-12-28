# Lumora Music

**Independent iOS development preview.** This repository contains a reproducible source patch and build workflow rather than a full mirror of the upstream tree. It reconstructs the modified project from the fixed Metrolist commit and its submodules. See [source patch](patches/lumora-ios.patch), [attribution](MOCHY_PORT_NOTICE.md), and [GPL-3.0 license](LICENSE). The actual device build, Apple signing, and runtime validation are separate steps.

## Build on GitHub Actions

[Open Actions](https://github.com/Mrlyh666/Lumora-Music/actions). Choose **Build Lumora Music IPA** and run it on `main`, or review the run triggered by the workflow commit. On success, download the `Lumora-Music-iOS` artifact, containing `Lumora-Music.ipa` and its SHA-256 checksum. The IPA is not an Apple-signed install package; it requires valid signing before iPhone installation.

---

# 中文说明：Lumora Music — iOS 开发预览

Lumora Music 是一个独立的开源 iOS 移植预览，而非 Mochy Music 或 Metrolist 作者的官方版本。以 Metrolist 的 Kotlin Multiplatform iOS 工程为基础，并参照 Mochy Music 的黑灰外观。保留原作者、许可证和贡献者声明。

## 当前改造内容

- iOS 专用深色黑灰默认主题、全屏封面、动态专辑渐变、模糊迷你播放器、浮动导航、细进度条及单色控制；外观设置提供 Lumora appearance 预设。
- 主屏幕显示名称 Lumora Music；原创 L 波形图标；独立 Bundle ID `com.mrlyh666.lumora.music`、Widget ID `com.mrlyh666.lumora.music.widget`、App Group `group.com.mrlyh666.lumora.music`，独立 Keychain 服务。
- About 增加 Lumora 和上游来源声明。保留已有 iOS 播放、歌词、歌单、收藏、后台与锁屏功能的上游实现；功能仍需要真机验证。
- 不声称原 Mochy 功能完整迁移：Android 专属旗舰编辑器、iPod/转盘/床头时钟布局、动态扩展包、专属音效未迁移。未新增未授权取流、下载或绕过 DRM 的代码。仅访问获得合法授权的内容。
- 设置及应用身份不与 Metrolist 共用；内部工程和类名保留以减少构建风险。原第三方 Discord OAuth 回调仍保留，应用改名后尚未验证，若同时安装两款应用可能发生回调冲突；不宣称拥有上游网站域名。

## Windows + GitHub Actions 构建

1. 在 GitHub 新建公开仓库 Lumora-Music，初始化 README，默认分支 main。
2. 在仓库创建 `.github/workflows/build-lumora-ipa.yml` 文件，将仓库中的 `.github/workflows/build-lumora-ipa.yml` 全部复制进去并提交。工作流自包含完整文本补丁，不必另传完整源码；自动检出固定上游及子模块，生成原创图标并编译。
3. 提交后自动触发 Actions。也可以在 Actions → Build Lumora Music IPA → Run workflow 手动运行。若 Actions 被禁用，请启用。工作流选用 GitHub 标准 xcode-27 runner 和 Xcode 27.1；仓库/账号需要具备该 runner 的可用性。公开仓库标准 GitHub-hosted runner 通常免费，请勿启用未经授权的付费 runner。
4. 工作流成功后，在 Run 页面 Artifacts 下载 Lumora-Music-iOS ZIP，解压得到 Lumora-Music.ipa、SHA256、来源声明。失败时保留日志；本预览没有预先生成的 IPA。
5. IPA 为脚本打出的 ad-hoc 包，尚需 Apple 授权签名及有效设备配置才能安装到未越狱 iPhone。使用正常 Xcode 开发签名或 AltStore Classic 等设备签名工具；不需要向 AI 发送 Apple 密码或证书。若 App Group 或 Widget 签名不兼容，需要在签名后核验或针对设备调整；这两个功能目前未验证。

## Mac 本地构建

- macOS、Xcode 27.1、JDK（见上游 setup-jdk action）、Android SDK（见上游工程配置）。
- ZIP 已附固定版本 metroproto 与 libopus；Git 检出后请运行 `git submodule update --init --recursive`。
- 在项目根目录执行：
  ```bash
  chmod +x gradlew scripts/build_ios.sh
  python3 scripts/generate_lumora_icon.py
  ./gradlew :shared:linkReleaseFrameworkIosArm64 --no-configuration-cache
  ./scripts/build_ios.sh --ipa
  ```
- 上游脚本输出 dist/Metrolist.ipa（内部构建名），云端工作流会另命名为 Lumora-Music.ipa。Xcode 工程为 iosApp/iosApp.xcodeproj。应用最低版本配置为 iOS 15.0、Widget 为 iOS 17.0，本次目标为 iOS 17+ 并需真机测试。

## 验证情况

- 固定 Metrolist SHA：743a0fdbab27db6d5003f37505e2625be7c4d9c2。
- Mochy 参考 SHA：22988d9c91ebffb2831db8164d02a35ad44acf73。
- 已通过：补丁正向和反向检查、资源转义检查、iOS 构建脚本静态检查、工作流 YAML 解析及内嵌补丁比对、Shell 语法检查、Info.plist 显示名与后台音频声明。
- 未通过 macOS 实际编译验证（当前工作环境 Linux，无 Xcode）；未进行真机 UI、音频、登录、后台、Widget 或签名安装测试。新增外观说明暂使用英文默认资源，避免修改上游 Crowdin 翻译。
- 首次真机测试：启动、设置、合法音源、播放/暂停/下一首、后台锁屏、歌词、收藏和播放列表持久化、恢复预设、Widget 签名与链接。

## 开源与来源

Mochy Music：https://github.com/realidkroo/Mochy-Music
Metrolist：https://github.com/MetrolistGroup/Metrolist
参见 MOCHY_PORT_NOTICE.md、LICENSE、README.md。
