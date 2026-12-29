# Lumora Music · Build 4 音源管理

在设置的播放器页面找到「音源管理」。新装默认使用原有 YouTube Music 流程，服务是否可用取决于网络、地区及账号。更新时保留符合格式的 Build 3 Monochrome 地址和开关。旧 JioSaavn 配置不再读取。未预置第三方曲库服务器。

## 添加和使用

1. 选择「+ Monochrome」或「+ 自定义曲库」，填写可信授权服务的 HTTPS 根地址。不要填平台网页、账号、密钥或带查询参数的地址。配置存入应用偏好设置。
2. 在下方服务器分组中改名、测试连接、启用或删除。测试向根地址发送 GET，只显示 HTTP 状态及耗时。根路径 404 不一定代表曲库不可用，200 也不保证能播歌。更换地址后需重新启用。
3. 使用上移和下移调整顺序。默认先试已启用的服务器，再用 YouTube Music。可将 YouTube Music 提到所有服务器之前。若启用本地文件，本地始终排第一。关闭自动切换仅尝试第一项。每个服务查询时限 6.5 秒，多个无法连接的服务可能延长等待。
4. 「导入或复制服务器列表」可复制文本备份或粘贴 JSON 数组。按地址合并，已有项不变，新项关闭，总数最多 24。下例为占位域名，不提供音乐。
   
```json
[
  {"name":"我的授权目录","base":"https://library.example.org","mono":true},
  {"name":"个人录音","base":"https://recordings.example.org","mono":false}
]
```

本地文件放入 iPhone 文件 App 中 Lumora Music 文稿的 Lumora 文件夹，按 YouTube 歌曲 ID 命名，例如 demo123.flac。支持 flac、m4a、mp3、aac、wav。播放优先级用于手机上的歌曲音频。下载、投屏、视频和主搜索目录沿用上游行为。

## 服务端协议

启用后，服务会收到请求的歌曲 ID，目录匹配还会发送第一位歌手和标题。只配置你信任且有权使用的服务。索引响应须为 HTTP 200、UTF-8 JSON，最大 64 KiB。媒体地址需为同主机、同端口的 HTTPS 地址。请返回有权播放且 iOS 可解码的文件。

- 自定义曲库查询 GET /custom/{songId}.json，provider 为 custom。
- Monochrome 兼容模式先查询 GET /monochrome/{songId}.json，兼容 Build 3。provider 为 monochrome。

```json
{"id":"demo123","provider":"custom","format":"m4a","url":"https://recordings.example.org/audio/demo123.m4a"}
```

### Monochrome 目录适配范围

直接索引未命中时（例如 404），请求 GET /catalog/search/tracks?q={artist+title}&limit=12。按 Monochrome 风格解析 tracks。下例为自有服务返回的模拟数据。

```json
{"tracks":[{"trackId":"rec01","title":"Demo","artistNames":["Artist"],"duration":182,"playable":true,"format":"flac","url":"https://library.example.org/audio/rec01.flac"}]}
```

标题与第一位歌手忽略大小写、空格和标点后匹配。双方时长已知时相差不得大于 5 秒，开启无损优先后优先选择声明为 FLAC 或 WAV 的匹配项。格式取自服务器声明，未测量实际音质。如果候选没有 url，则查询 /monochrome/{trackId}.json。音频交付使用 Lumora 授权文件协议，未接入官方受限播放后端。仅有 Monochrome 网页地址无法直接使用。
