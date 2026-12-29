# Lumora Music 播放音源

打开设置中的播放页面，找到「播放音源」。默认使用原有 YouTube Music 播放流程，包括原有缓存。Monochrome、JioSaavn 两项为自定义授权曲库入口，默认关闭。两项共用下方的 JSON 协议，需要用户自己的兼容服务，不能直接填平台首页，也不含服务账号、公共解析站或音频解密功能。

1. 填写有权使用的 HTTPS 曲库根地址，保存后手动启用对应开关。修改地址会重置开关。启用后该服务器将知道请求的歌曲 ID 和设备网络地址。
2. 「音源优先级」提供三项的六种排列。没有启用或没有地址的项目会被跳过。
3. 默认开启自动切换。找不到匹配项、单次曲库查询超过 4.5 秒、返回无效数据或播放器报告加载失败时会尝试后续项。原有播放器仍可能先重试。关闭自动切换只尝试首个启用项。
4. 可选「优先播放本地文件」。在 iPhone 文件 App 的 Lumora Music 文稿中创建 Lumora 文件夹，放入以 YouTube 歌曲 ID 命名的自有录音，如 demo123.flac。查找顺序为 flac、m4a、mp3、aac、wav。若关闭自动切换且找不到文件，该歌曲会播放失败。
5. 在新增的全屏唱片主题中查看当前来源。歌曲搜索、歌单和元数据仍走原有服务。此设置针对 iPhone 音频播放，未扩展投屏、视频或下载。播客、上传歌曲及原有本地曲目沿用原流程。

## 兼容接口

假设根地址为 https://library.example.org/catalog 。按配置项分别发送 GET 请求到下列路径，示例域名只用于说明。

- /catalog/monochrome/demo123.json
- /catalog/jiosaavn/demo123.json

命中返回 HTTP 200 和不超过 8192 字节的 UTF-8 JSON。缺失时返回 404。客户端不向索引服务提供平台账号。根地址不能含凭据、查询参数或片段。

```json
{"id":"demo123","provider":"monochrome","format":"flac","url":"https://library.example.org/audio/demo123.flac"}
```

另一项将 provider 改为 jiosaavn。id 必须与请求一致，url 必须为与根地址同主机同端口的 HTTPS 地址，格式与本地文件扩展名相同。服务需自行维护歌曲 ID 与有权播放的音频之间的映射，并支持 iOS 播放器访问。只使用可信服务。
