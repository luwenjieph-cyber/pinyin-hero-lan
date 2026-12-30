# 拼音勇者 · Pinyin Hero

**抢先体验 · Early access · Acceso anticipado**

[开始游戏](https://luwenjieph-cyber.github.io/pinyin-hero-lan/play/?lang=zh) — 一边练拼音，一边击退怪物。

[Play](https://luwenjieph-cyber.github.io/pinyin-hero-lan/play/?lang=en) — Type pinyin to fight off monsters.

[Jugar](https://luwenjieph-cyber.github.io/pinyin-hero-lan/play/?lang=es) — Escribe en pinyin para derrotar monstruos.

[游戏海报 · Poster](https://luwenjieph-cyber.github.io/pinyin-hero-lan/play/poster.png) · [游戏厅 · Arcade](https://luwenjieph-cyber.github.io/wenjie-games/)

**网页单机版 1.1.0 · Web 1.1.0 · 2026-12-30**

[下载网页版 · Download offline · Descargar ZIP (337 MB)](https://github.com/luwenjieph-cyber/pinyin-hero-lan/releases/download/web-preview-20261221/pinyin-hero-lan-web-preview.zip) · [署名](play/NOTICE.txt) · [西语发音来源](play/src/voices/ES-CREDITS.md)

新增复习本、错题本和词灵冒险。解压全部文件后打开 `拼音勇者.html`，保留旁边的 `src` 文件夹。旧存档留在原来的浏览器和网址。网页的界面语言与已经保存的学习目标可以不同，学习目标可在设置中调整。

Unzip the full folder, keep `src` alongside `拼音勇者.html` and open that file in your browser. Your existing learning settings and progress are stored in the original browser.

Extrae la carpeta completa. Abre `拼音勇者.html` junto a la carpeta `src`. La partida y las preferencias se guardan en el navegador de origen.

SHA-256 `b53d119b700eba3434d9edbe4bac0d7bcfbc16105e2f63a7c1581b5e84f1e782`

本次只更新网页单机版。联机入口和原有联机包不变。ZIP 内的“候选”字样是打包时的说明。iOS、Android 和 Windows 的版本独立发布。

![拼音勇者 · Pinyin Hero](play/poster.png)

---

# 拼音勇者 · Pinyin Hero

看见「水」就输入 **shui**，拼对即可攻击。单人冒险可离线游玩。在「设置 → 语言」切换中文、英文、西班牙语和双语提示。

See 水 and type **shui** to attack. Play solo offline, or start a game with friends over Wi-Fi. Choose Chinese, English or Spanish in **Settings → Language**.

## 单人冒险 · Offline adventure

**[直接开玩 · Play now](https://luwenjieph-cyber.github.io/pinyin-hero-lan/play/)**

无需安装，打开即玩。游戏进度保存在当前浏览器。

No installation required. Your progress is saved in this browser.

- [Android APK 和 Windows x64 下载、校验值和更新记录 · Downloads, checksums and release notes](https://github.com/luwenjieph-cyber/pinyin-hero-lan/releases/latest)
- [游戏帮助与隐私 · Support and privacy](https://luwenjieph-cyber.github.io/pinyin-hero-lan/help.html)

支持 Android 8 及以上版本。Windows 便携版适用于 Windows 10/11 x64，未做代码签名，需安装 WebView2 和 .NET Framework 4.8。

The Android package requires Android 8 or later. The unsigned portable Windows version needs Windows 10/11 x64, WebView2 and .NET Framework 4.8.

## 热点联机 · Hotspot multiplayer

Connect the phones to the same hotspot or Wi-Fi network. Stay online for pairing. One player hosts and shares the room QR code. Choose 1v1, 2v2 or co-op. Friends can join from their browsers without installing the game.

[打开游戏](https://luwenjieph-cyber.github.io/pinyin-hero-lan/)　[下载游戏包](https://luwenjieph-cyber.github.io/pinyin-hero-lan/pinyin-hero-lan.zip)

1. 让一部手机开热点，其他手机连上这个热点。也可以一起连同一个 Wi-Fi。开房和扫码时保留互联网连接。
2. 房主打开游戏，填写昵称，选择玩法、难度和输入语言，点「创建房间」。
3. 朋友用手机相机扫**房间里的二维码**，也可以打开房主复制的邀请链接。填写昵称后加入，点「准备」。2V2 房主可以用「同队」调整搭档，换队后需要重新准备。
4. 房主等人齐后点「开始对战」。倒计时后直接输入拼音或英文，不打声调和空格。电脑也可以使用实体键盘，退格删一个字母，回车清空输入。

### 玩法

- **1V1 和 2V2** 每队共享 180 点生命。击败的怪物会退进传送门，约 0.9 秒后抵达另一队。橙色标记代表对面送来的怪物，清掉它就能送回去。场地满时来袭怪会排队，队列越长，场上怪物推进越快。第 45 秒和第 105 秒增加难度。生命先耗尽的一方输。3 分钟结束时先比得分，同分再比剩余生命，仍相同则平局。
- **双人守护** 两人共守一处阵地，合计击败 12 只怪后合力打首领。逐字输入高亮内容，在 3 分钟内击败首领获胜。
- 联机使用统一战斗属性。不会载入单机角色、装备、存档或排行榜。

### 手机与连接

直接扫码就能玩。也可以在 iPhone Safari 分享菜单选择「添加到主屏幕」，或在安卓浏览器菜单选择「安装应用」。下载包解压后请打开 index.html。部分手机的文件预览器不会执行网页脚本，这时请用上面的在线入口。

初次加载通过 GitHub Pages，开房配对使用公共 PeerJS 信令服务交换连接信息。对战走 WebRTC 数据通道，房主设备判定战斗，不经中继转发战斗数据。请勿公开分享房间邀请链接。只有加入房间的玩家需要看到你的昵称，请使用游戏昵称。

开战后无需公网，须保持热点开启，所有人留在游戏页面，尤其是房主。不要切换网络或锁屏。若浏览器询问本地网络访问，请允许该游戏访问。连接失败时检查是否存在访客隔离，改用另一部手机开热点或普通家庭 Wi-Fi。房主退出或刷新会结束房间。
