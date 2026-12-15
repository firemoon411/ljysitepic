# ljysitepic · 李濬荣图片站

和 [ljysite](https://github.com/firemoon411/ljysite) 同一套样式的图片站。纯静态页面，直接打开 `index.html` 就能看。

## 四种浏览方式
1. **日历**：年 → 月 → 日，有图片的日子显示缩略图和张数
2. **专辑**：按 U-KISS / UNB / 个人 / OST / 合作 / MV 分组
3. **出演角色**：电视剧、电影、音乐剧角色
4. **活动 · 采访 · 杂志**：演唱会、见面会、签售会、发布会、颁奖典礼、采访、杂志

每张图片可以打多个标签（只记造型和场景，如 眼镜、帽子、西装；常用标签在 `data.js` 的 `TAG_PRESET`），各页面都能按标签筛选，也有单独的标签页。

## 怎么加图片
最简单：打开网站上的 `add.html`（首页「＋ 加照片」），填好表单，它会生成文件名和要粘贴的一行，照着三步做。

手动加：
1. 把图片放进 `photos/`（建议按年份分文件夹，比如 `photos/2025/`）
2. 打开 `data.js`，在 `PHOTOS` 里加一行：

```js
{id: "p0001", src: "photos/2025/last-dance-01.webp", date: "2025-09-22", album: "last-dance", by: "别人", from: "官方", part: "概念照", tags: ["黑发", "眼镜"], cap: "Last Dance 概念照"},
```

- `album` / `role` / `act` 填 `ALBUMS` / `ROLES` / `ACTS` 里的 id，可以都不填
- `by` 写 本人 / 好友 / 官方 / 媒体 / 粉丝 之一，`from` 写发在哪或谁发的（如 "X"、"MBC 官方"），`source` 放原帖链接
- `part` 是小类：专辑分 概念照 / 打歌舞台 / 签售 / 幕后花絮；角色分 剧照 / 海报 / 片场花絮 / 宣传照；活动分 现场 / 后台 / 官方照 / 媒体照片（在 `data.js` 的 `SUBS` 里改）
- 新的杂志、采访在 `ACTS` 里加一条，`type` 写「杂志」或「采访」
- 带 `sample: true` 的是示例数据，加了真实图片后删掉

## 文件
- `index.html`：页面
- `data.js`：专辑、角色、活动、图片数据
- `img/covers/`、`img/roles/`：专辑封面和角色图（从 ljysite 复制）
- `photos/`：放图片
