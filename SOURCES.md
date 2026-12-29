# Lumora Music · Build 6

首次打开「探索曲库」默认关闭 YouTube Music 的首页推荐、搜索入口和手机端歌曲的远程音频回退。仍保留缓存查找和原有账户、视频、投屏等组件，这个开关不能当作系统级网络屏蔽。未预装第三方在线服务。

## 搜索和播放

1. 首页或搜索页 → 音源管理。可以手动添加 Monochrome 兼容服务、自定义曲库，也可从 HTTPS 直链或本地文件导入。仅使用可信且有权播放的服务。
2. 检查地址后启用。在探索曲库选择一个标签，输入关键词再点搜索。选择单一服务只向它查询。选择「全部已启用」会把搜索词发送到每个已启用的曲库及插件，最多并发三个任务，同时查询本地资料库。资料库标签查询已加入资料库的歌曲，收藏记录不保证存在可播放文件。需要 YouTube Music 时在音源管理手动开启，再从搜索页选择。
3. 选择结果优先使用该服务。开启本地优先时先查本地。服务不可用时按设置尝试其他启用的服务，使用歌名、歌手和时长匹配。自定义搜索结果使用服务独立 ID，不把外部曲目 ID 作为 YouTube ID。
4. 如只想听本地或个人音乐，可保持 YouTube Music 关闭。无可播放文件或服务时不会自动启用它。

## 第六版 JS 插件

音源管理 → JavaScript · 插件管理 → 安装本地录音示例 → 运行并检查能力 → 启用。回到探索曲库，点示例标签，搜索 Demo。播放前将自己的录音放进 iPhone 文件 App 的 Lumora Music 文稿下的 Lumora 文件夹，命名为 demo.m4a、demo.mp3、demo.flac、demo.aac 或 demo.wav。示例不含音频。

从本地文件或 HTTPS 直链导入 UTF-8 JS，单个最多 1 MiB，最多 12 个插件，全部序列化后最多 1500000 字节。禁用状态下不会参与搜索。手动检查也会执行初始化，只运行可信代码。同名插件须先删除旧版。第五版只留存名称和版本的脚本需要重新导入。保留 @lumoraBase 的旧声明式脚本仍按服务器配置导入，不执行代码。JSON 格式见下文。

每次请求创建独立的非持久 WebKit 页面和 Worker，按请求重新初始化，设计执行时限约 3.5 秒。提供 window.lx 的 on、send、EVENT_NAMES、currentScriptInfo、基础 buffer 转换及 Promise。仅实现部分 LX 事件约定。脚本不能直接请求外部服务，lx.request 会报错。未实现 LX 原生网络、加密、账号和文件系统接口。请勿在脚本中写入密钥。能力检查是声明检查，不证明歌曲可播放。

search 是 Lumora 扩展事件。只有 musicUrl 的脚本不能搜索。查询返回 tracks 数组或直接返回数组。musicUrl 只接受 local: 加 1–100 位英文字母、数字、下划线或短横线，由应用在 Lumora 文件夹内定位用户录音。不接受 URL 或任意文件路径。在线授权服务仍使用下方独立的 HTTPS 曲库协议。

```js
/*!
 * @name Lumora 本地录音示例
 * @version 1.0
 */
const {on, send, EVENT_NAMES} = window.lx
on(EVENT_NAMES.request,async ({action,info})=>{
  if(action==='search')return [{id:'demo',title:'我的录音 Demo',artist:'Lumora'}].filter(t=>(t.title+t.artist).toLowerCase().includes(info.query.toLowerCase()))
  if(action==='musicUrl' && info.musicInfo.id==='demo')return 'local:demo'
})
await send(EVENT_NAMES.inited,{status:true,sources:{local:{name:'录音',type:'music',actions:['search','musicUrl']}}})
```

## 目录协议

自定义曲库使用 GET /search?q={关键词}&limit=40，Monochrome 模式使用 GET /catalog/search/tracks?q={关键词}&limit=40。返回下方 tracks 格式。曲目 ID 允许 1 至 100 位 ASCII 字母、数字、下划线或短横线。可在搜索结果内提供同源的 url 和 format，也可实现下方索引接口，以便重新打开后恢复播放。仅有按 ID 查询的 Build 4 服务可能不支持搜索。索引未命中时也会尝试按名称查询对应目录。

## 服务器管理
1. 在下方服务器分组中改名、测试连接、启用或删除。测试向根地址发送 GET，只显示 HTTP 状态及耗时。根路径 404 不一定代表曲库不可用，200 也不保证能播歌。更换地址后需重新启用。
2. 使用上移和下移调整顺序。默认先试已启用的服务器，再用已开启的 YouTube Music。可将 YouTube Music 提到所有服务器之前。若启用本地文件，本地始终排第一。关闭自动切换仅尝试第一项。每个服务查询时限 6.5 秒，多个无法连接的服务可能延长等待。
3. 「导入或复制服务器列表」可复制文本备份或粘贴 JSON 数组。按地址合并，已有项不变，新项关闭，总数最多 24。下例为占位域名，不提供音乐。
   
```json
[
  {"name":"我的授权目录","base":"https://library.example.org","mono":true},
  {"name":"个人录音","base":"https://recordings.example.org","mono":false}
]
```

本地文件放入 iPhone 文件 App 中 Lumora Music 文稿的 Lumora 文件夹，按 YouTube 歌曲 ID 命名，例如 demo123.flac。支持 flac、m4a、mp3、aac、wav。播放优先级用于手机上的歌曲音频。下载、投屏、视频和视频搜索沿用上游行为。

## 服务端协议

启用后，服务会收到请求的歌曲 ID，目录匹配还会发送第一位歌手和标题。只配置你信任且有权使用的服务。索引响应须为 HTTP 200、UTF-8 JSON，最大 64 KiB。媒体地址需为同主机、同端口的 HTTPS 地址。请返回有权播放且 iOS 可解码的文件。

- 自定义曲库查询 GET /custom/{songId}.json，provider 为 custom。
- Monochrome 兼容模式先查询 GET /monochrome/{songId}.json，兼容 Build 3。provider 为 monochrome。

```json
{"id":"demo123","provider":"custom","format":"m4a","url":"https://recordings.example.org/audio/demo123.m4a"}
```

### Monochrome 目录适配范围

Monochrome 直接索引未命中时（例如 404），请求 GET /catalog/search/tracks?q={artist+title}&limit=12。按 Monochrome 风格解析 tracks。下例为自有服务返回的模拟数据。

```json
{"tracks":[{"trackId":"rec01","title":"Demo","artistNames":["Artist"],"duration":182,"playable":true,"format":"flac","url":"https://library.example.org/audio/rec01.flac"}]}
```

标题与第一位歌手忽略大小写、空格和标点后匹配。双方时长已知时相差不得大于 5 秒，开启无损优先后优先选择声明为 FLAC 或 WAV 的匹配项。格式取自服务器声明，未测量实际音质。如果候选没有 url，则查询 /monochrome/{trackId}.json。音频交付使用 Lumora 授权文件协议，未接入官方受限播放后端。仅有 Monochrome 网页地址无法直接使用。
