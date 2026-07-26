# 本地运行与部署

## 本地运行

### 直接打开

双击 `index.html` 即可运行大部分功能。

### 静态服务器（推荐）

```bash
python3 -m http.server 8080
```

访问：

```text
http://localhost:8080
```

也可以使用项目内的 `serve.sh` 或 `serve.bat`。

## GitHub Pages

仓库：

```text
https://github.com/NanchiSu0831/Nanchi
```

线上地址：

```text
https://nanchisu0831.github.io/Nanchi/
```

工作流：

```text
.github/workflows/pages.yml
```

触发分支：

- `master`
- `main`
- 手动 `workflow_dispatch`

## 更新线上版本

将修改提交并推送到 `master`：

```bash
git add index.html styles.css app.js README.md
git commit -m "Refine robot visualizer"
git push origin master
```

GitHub Actions 会自动重新部署。

## 部署失败时的检查顺序

1. `Settings → Pages → Source` 是否为 `GitHub Actions`
2. `Actions` 页面中失败的是哪一步
3. 仓库 Actions 权限是否允许 GitHub 官方 Actions
4. `index.html` 是否位于上传目录根部
5. 工作流 `path` 是否仍为 `.`
