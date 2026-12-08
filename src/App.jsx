const works = [
  { k: 'Windows 基础环境', d: 'Win11Debloat 关掉遥测和推荐位，setup.ps1 一次配好扩展名、剪贴板历史、长路径。' },
  { k: 'SSH 与 GitHub', d: '生成 ed25519 密钥，config 里写好别名，gh 登录后建私有仓库并推送。' },
  { k: 'WSL 与 Linux', d: 'Ubuntu 24.04 跑在 WSL2 上，从 apt 装包到用 systemctl 看服务都走了一遍。' },
  { k: 'Python 环境', d: 'Miniforge 建 py7，uv 建 .venv，两个解释器各跑一次同一份脚本对照结果。' },
  { k: '终端美化', d: 'Windows Terminal + Maple Mono NF CN 字体，oh-my-posh 提示符带 git 分支，fastfetch 开机自报。' },
  { k: 'Linux 基础命令', d: '在实验室服务器上练 pwd / mkdir / cd / ls / touch / cp / mv，搭出一个两层目录。' },
]

export default function App() {
  return (
    <div className="page">
      <div className="glow" aria-hidden="true" />

      <header className="hero">
        <div className="avatar">堃</div>
        <div>
          <h1>王昊堃</h1>
          <p className="sub">26 级人工智能 · 上海中侨大学 · 终端服务部</p>
        </div>
      </header>

      <p className="intro">
        这学期我在做的，是把一台 Windows 笔记本和实验室的 Linux 服务器都收拾成能顺手干活的样子：
        环境能一键重装、密钥能免密登录、Python 能隔离干净、终端看着舒服。
        下面这些，都是我亲手跑过一遍的东西。
      </p>

      <section>
        <h2>这学期做过的</h2>
        <ul className="cards">
          {works.map((w) => (
            <li key={w.k}>
              <h3>{w.k}</h3>
              <p>{w.d}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>找到我</h2>
        <p className="links">
          <a href="https://github.com/whk-123456" target="_blank" rel="noreferrer">GitHub · whk-123456</a>
          <span>·</span>
          <a href="https://github.com/whk-123456/wanghaokun-page" target="_blank" rel="noreferrer">这个页面的源码</a>
        </p>
      </section>

      <footer>
        用 React + Vite 写成，构建成静态文件后发布在 GitHub Pages 上。
      </footer>
    </div>
  )
}
