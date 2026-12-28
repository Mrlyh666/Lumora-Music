# Lumora Music

基于 [Metrolist](https://github.com/MetrolistGroup/Metrolist) 的独立 iOS 预览版，外观与特色播放器参考 [Mochy Music](https://github.com/realidkroo/Mochy-Music)。请参阅 [署名](MOCHY_PORT_NOTICE.md) 和 [GPL-3.0](LICENSE)。

## 如何使用新版播放器

播放音乐后，在播放器菜单选择全屏播放器。默认显示黑胶模式。点顶部的模式名称可切换布局，设置 → 外观 → 全屏播放器中也可恢复标准布局。

* 黑胶模式使用当前专辑封面作为唱片中心，播放时旋转，暂停后停止。
* 复古转盘支持沿圆环拖动定位，完整一圈对应一首歌的总时长。也可以使用进度条、切歌、随机和循环按钮。
* 床头时钟按设备本地时间显示，提供睡眠定时入口。没有强制常亮，自动锁屏仍受系统设置控制。
* 歌词按钮返回常规歌词界面。视频和一起听访客使用上游播放器。新模式包含简体中文、繁体中文和英文标签。
* 新图标采用青紫渐变的唱片和播放键。桌面图标和关于页面使用同一份图稿。

这些布局是独立实现的版本。未移植 Android 专属旗舰编辑器、插件系统、其他音源及高级音效。首次安装请测试播放、暂停、切歌、拖动定位、锁屏、后台播放、歌词和小组件。仅使用获得授权的音乐和服务。

## 编译与安装

在 [Actions](https://github.com/Mrlyh666/Lumora-Music/actions) 中运行 Build Lumora Music IPA。构建成功后下载 Lumora-Music-iOS，解压后取 dist 目录下的 IPA。安装需要有效 Apple 签名与设备授权。请勿提交 Apple 密码、私钥或证书。小组件依赖 App Group 权限。目标设备为 iOS 17 及以上，未做真机验证。

## Source and build

The [workflow](.github/workflows/build-lumora-ipa.yml) checks out Metrolist at `743a0fdbab27db6d5003f37505e2625be7c4d9c2` with submodules, applies the embedded [base changes](patches/lumora-ios.patch) then [player changes](patches/decks.patch), verifies and converts [the artwork](assets/vinyl.jpg.b64) using macOS sips, and builds the arm64 framework and app. Keep the repository files together when reproducing this build. The internal executable name remains Metrolist. The app identifier is `com.mrlyh666.lumora.music`. The original Discord callback is retained and untested.
