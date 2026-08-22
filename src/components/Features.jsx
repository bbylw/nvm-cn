const FEATURES = [
  {
    title: '多版本共存',
    code: 'nvm install 24',
    desc: '在任意 Node 版本之间安装与切换，第一个安装的版本自动成为新 shell 的默认版本。',
  },
  {
    title: '.nvmrc 项目锁定',
    code: 'echo "22" > .nvmrc',
    desc: '在项目根目录声明所需版本号，配合 shell 钩子进入目录即自动切换到正确版本。',
  },
  {
    title: 'LTS 长期支持',
    code: 'nvm install --lts',
    desc: '一条命令安装最新的 LTS 线，也支持 argon、boron、carbon 等历史 LTS 谱系。',
  },
  {
    title: '全局包迁移',
    code: '--reinstall-packages-from',
    desc: '升级 Node 时把已装的全局 npm 包一并迁移到新版本，还可选择同步更新 npm。',
  },
  {
    title: '离线安装',
    code: 'nvm install --offline 14.7.0',
    desc: '仅凭本地缓存完成解析与安装，不发起任何网络请求，适配隔离网络环境。',
  },
  {
    title: '镜像与鉴权',
    code: 'NVM_NODEJS_ORG_MIRROR',
    desc: '自定义 node / io.js 二进制下载镜像，支持向私有镜像传递 Authorization 头。',
  },
]

export default function Features() {
  return (
    <section className="doc-section reveal spec-section" id="features">
      <p className="doc-kicker">开始</p>
      <h2>核心特性</h2>
      <ul className="spec-list">
        {FEATURES.map((feature, i) => (
          <li key={feature.title} style={{ '--i': i }}>
            <span className="spec-index">{String(i + 1).padStart(2, '0')}</span>
            <span className="spec-title">{feature.title}</span>
            <span className="spec-desc">{feature.desc}</span>
            <code className="spec-code">{feature.code}</code>
          </li>
        ))}
      </ul>
      <p className="spec-footnote">
        以上能力均来自官方 README，完整参数与注意事项见下方各章节。
      </p>
    </section>
  )
}
