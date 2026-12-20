export const VERSION = 'v0.42.0'

export const NAV = [
  {
    group: '开始',
    items: [
      { id: 'intro', label: '项目介绍' },
      { id: 'features', label: '核心特性' },
    ],
  },
  {
    group: '安装与更新',
    items: [
      { id: 'install-script', label: '安装与更新脚本' },
      { id: 'install-docker', label: '在 Docker 中安装' },
      { id: 'troubleshooting-linux', label: 'Linux 故障排除' },
      { id: 'troubleshooting-macos', label: 'macOS 故障排除' },
      { id: 'ansible', label: 'Ansible' },
      { id: 'verify-installation', label: '验证安装' },
      { id: 'important-notes', label: '重要说明' },
      { id: 'git-install', label: '使用 Git 安装' },
      { id: 'manual-install', label: '手动安装' },
      { id: 'manual-upgrade', label: '手动升级' },
    ],
  },
  {
    group: '用法',
    items: [
      { id: 'usage', label: '基本用法' },
      { id: 'long-term-support', label: '长期支持 (LTS)' },
      { id: 'version-categories', label: '版本类别' },
      { id: 'migrating-packages', label: '迁移全局包' },
      { id: 'offline-install', label: '离线安装' },
      { id: 'default-packages', label: '默认全局包' },
      { id: 'iojs', label: 'io.js' },
      { id: 'system-node', label: '系统版本 Node' },
      { id: 'listing-versions', label: '列出版本' },
      { id: 'pruning-old-versions', label: '清理旧版本' },
      { id: 'custom-colors', label: '自定义颜色' },
      { id: 'restore-path', label: '恢复 PATH' },
      { id: 'default-node-version', label: '设置默认版本' },
      { id: 'mirror', label: '使用镜像' },
      { id: 'platforms-without-official-binaries', label: '没有官方二进制文件的平台' },
      { id: 'nvmrc', label: '.nvmrc' },
      { id: 'shell-integration', label: 'Shell 集成' },
    ],
  },
  {
    group: '参考',
    items: [
      { id: 'running-tests', label: '运行测试' },
      { id: 'environment-variables', label: '环境变量' },
      { id: 'bash-completion', label: 'Bash 补全' },
      { id: 'compatibility-issues', label: '兼容性问题' },
      { id: 'alpine-linux', label: 'Alpine Linux' },
      { id: 'uninstalling', label: '卸载 / 移除' },
      { id: 'docker-dev', label: '开发环境 Docker' },
    ],
  },
  {
    group: '故障排除',
    items: [
      { id: 'problems', label: '问题' },
      { id: 'macos-troubleshooting', label: 'macOS 深度排查' },
      { id: 'wsl-troubleshooting', label: 'WSL 故障排除' },
      { id: 'maintainers', label: '维护者与许可' },
    ],
  },
]

export const ALL_IDS = NAV.flatMap((g) => g.items.map((i) => i.id))
