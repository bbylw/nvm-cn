import CodeBlock from '../components/CodeBlock.jsx'
import { A, Note, Section, Sub } from '../components/ui.jsx'

const CACHE_ERROR = `curl: (33) HTTP server doesn't seem to support byte ranges. Cannot resume.`

const PROBLEMS_SOURCE = `nvm install -s 0.8.6`

const VIM_FIX = `sudo chmod ugo-x /usr/libexec/path_helper`

const ROSETTA = `softwareupdate --install-rosetta`

const ARCH_SHELL = `arch -x86_64 zsh`

const SOURCE_NVM = `$ source "\${NVM_DIR}/nvm.sh"`

const INSTALL_SHARED_ZLIB = `nvm install v12.22.1 --shared-zlib`

const EXIT_NATIVE = `$ exit
$ arch
arm64`

const CHECK_ARCH = `$ node -p process.arch
x64`

const WSL_FIX = `sudo rm /etc/resolv.conf
sudo bash -c 'echo "nameserver 8.8.8.8" > /etc/resolv.conf'
sudo bash -c 'echo "[network]" > /etc/wsl.conf'
sudo bash -c 'echo "generateResolvConf = false" >> /etc/wsl.conf'
sudo chattr +i /etc/resolv.conf`

const ZSH_INSECURE = `zsh compinit: insecure directories, run compaudit for list.
Ignore insecure directories and continue [y] or abort compinit [n]? y`

export function HelpSections() {
  return (
    <>
      <Section id="problems" title="问题" kicker="故障排除">
        <ul>
          <li>
            如果你尝试安装某个 node 版本但安装失败，请务必运行{' '}
            <code>nvm cache clear</code> 以删除缓存的 node 下载，否则你可能会遇到如下错误：
            <CodeBlock code={CACHE_ERROR} />
          </li>
          <li>
            我的 <code>sudo node</code> 在哪？查看{' '}
            <A href="https://github.com/nvm-sh/nvm/issues/43">#43</A>。
          </li>
          <li>
            在 node 的 v0.8.6 版本发布后，nvm 尝试从二进制包安装。但在某些系统上，由于共享库不兼容，官方二进制包无法工作。在这种情况下，使用{' '}
            <code>-s</code> 选项强制从源码安装：
            <CodeBlock code={PROBLEMS_SOURCE} />
          </li>
          <li>
            如果设置 <code>default</code>{' '}
            别名没有在新 shell 中建立 node 版本（即 <code>nvm current</code> 返回{' '}
            <code>system</code>
            ），请确保系统的 node PATH 是在你的 shell profile 中 nvm.sh 的 source 行之前设置的（参见{' '}
            <A href="https://github.com/nvm-sh/nvm/issues/658">#658</A>）。
          </li>
        </ul>
      </Section>

      <Section id="macos-troubleshooting" title="macOS 深度排查" kicker="故障排除">
        <Sub id="vim-node" title="vim shell 中找不到 nvm node 版本">
          <p>
            如果你将 node 版本设置为系统版本以外的版本（例如 <code>nvm use 6.2.1</code>），打开 vim
            并运行 <code>:!node -v</code>，你应该看到 v6.2.1；如果你看到的仍是系统版本（如
            v0.12.7），你需要运行：
          </p>
          <CodeBlock lang="shell" code={VIM_FIX} />
          <p>
            关于此问题的更多信息见{' '}
            <A href="https://github.com/dotphiles/dotzsh#mac-os-x">dotphiles/dotzsh</A>。
          </p>
        </Sub>
        <Sub id="npm-prefix" title='nvm 与 npm 配置 "prefix" 选项不兼容'>
          <p>
            此问题的一些解决方案可以在{' '}
            <A href="https://github.com/nvm-sh/nvm/issues/1245">#1245</A> 找到。
          </p>
          <p>
            还有另一个导致此问题的边界情况：<code>$HOME</code>{' '}
            路径与用户主目录的实际名称<strong>不匹配</strong>。你必须确保{' '}
            <code>$HOME</code> 中的用户目录名称，与从运行 <code>ls /Users/</code>{' '}
            看到的用户目录名称大小写一致（参见{' '}
            <A href="https://github.com/nvm-sh/nvm/issues/2261">#2261</A>）。要更改用户目录和/或账户名称，请按照{' '}
            <A href="https://support.apple.com/en-us/HT201548">Apple 官方说明</A> 操作。
          </p>
        </Sub>
        <Sub id="homebrew-zsh" title="Homebrew 使 zsh 目录不安全">
          <p>如果你看到如下提示：</p>
          <CodeBlock code={ZSH_INSECURE} />
          <p>
            Homebrew 会导致诸如 <code>/usr/local/share/zsh/site-functions</code> 和{' '}
            <code>/usr/local/share/zsh</code>{' '}
            之类的不安全目录。这<strong>不是</strong> nvm 的问题 —— 而是 Homebrew
            的问题。有关解决方案请参阅{' '}
            <A href="https://github.com/zsh-users/zsh-completions/issues/680">
              zsh-completions#680
            </A>
            。
          </p>
        </Sub>
        <Sub id="apple-silicon" title="搭载 Apple Silicon 芯片的 Mac">
          <p>
            对 Apple Silicon 芯片架构的实验性支持在 node.js v15.3 中添加，完整支持在 v16.0 中添加。因此，如果你像往常一样尝试安装较旧版本的
            node，你很可能会遇到编译错误，或运行代码时的内存不足错误。想在 Apple Silicon Mac 上运行 v16.0
            之前的版本，最好编译 node 以面向 x86_64 Intel 架构，以便{' '}
            <A href="https://support.apple.com/en-us/HT211861">Rosetta 2</A>{' '}
            可以将 x86_64 处理器指令翻译成基于 ARM 的 Apple Silicon 指令。
          </p>
          <ol className="steps">
            <li>
              安装 Rosetta（如果尚未安装）：
              <CodeBlock code={ROSETTA} />
            </li>
            <li>
              打开一个使用 Rosetta 运行的 shell：
              <CodeBlock code={ARCH_SHELL} />
              <p>
                注意：此终端会话现在在 zsh 中运行。如果 zsh 不是你常用的 shell，nvm
                可能不会被自动 source，请手动加载：
              </p>
              <CodeBlock code={SOURCE_NVM} />
            </li>
            <li>
              安装你感兴趣的任何较旧版本的 node（以 12.22.1 为例）。这会获取 node 源码并编译它，将花费几分钟：
              <CodeBlock code={INSTALL_SHARED_ZLIB} />
              <Note type="tip">
                你可能好奇为什么包含 <code>--shared-zlib</code>：Apple 系统 clang
                编译器的某些损坏版本会导致之后执行 <code>npm install</code> 时出现 “incorrect data check”
                错误。包含该标志可以避免这个麻烦。更多详情见{' '}
                <A href="https://github.com/nodejs/node/issues/39313">
                  nodejs/node#39313
                </A>
                。
              </Note>
            </li>
            <li>
              退出回到你的原生 shell：
              <CodeBlock code={EXIT_NATIVE} />
              <p>
                注意：如果你在第二步中选择了 “Open using Rosetta”
                而不是运行 CLI 命令，你在这里会看到 i386。除非有其它理由勾选该框，否则现在可以取消勾选它。
              </p>
            </li>
            <li>
              检查以确保架构正确。x64 是 x86_64 的缩写，这是你想看到的：
              <CodeBlock code={CHECK_ARCH} />
            </li>
          </ol>
          <p>现在你应该可以像往常一样使用 node 了。</p>
        </Sub>
      </Section>

      <Section id="wsl-troubleshooting" title="WSL 故障排除" kicker="故障排除">
        <p>
          如果你在 WSL-2 上安装时遇到 <code>Could not resolve host:
          raw.githubusercontent.com</code>{' '}
          这类错误 —— 你可以 <code>ping 8.8.8.8</code>，却无法 ping 域名 ——
          这可能是由于你的杀毒软件、VPN 或其它原因造成的。
        </p>
        <p>在你的根目录运行以下命令即可解决：</p>
        <CodeBlock code={WSL_FIX} />
        <p>
          这会删除 WSL 自动生成的 <code>resolv.conf</code> 文件，创建一个新文件并写入{' '}
          <code>nameserver 8.8.8.8</code>，然后创建一个 <code>wsl.conf</code>{' '}
          文件并添加相应配置以防止该文件被自动生成。你可以通过运行{' '}
          <code>cat /etc/resolv.conf</code> 检查文件内容。
        </p>
      </Section>

      <Section id="maintainers" title="维护者与许可" kicker="项目信息">
        <div className="meta-grid">
          <div className="meta-card">
            <h3>维护者</h3>
            <p>
              目前，唯一的维护者是 <A href="https://github.com/ljharb">@ljharb</A> ——
              我们非常欢迎更多的维护者，并希望随着时间的推移将更多人加入团队。{' '}
              <A href="https://github.com/nvm-sh/nvm/blob/master/GOVERNANCE.md">
                Governance
              </A>{' '}
              会随着项目的发展被重新评估。
            </p>
          </div>
          <div className="meta-card">
            <h3>项目支持</h3>
            <p>仅支持最新版本（目前为 v0.40.7）。</p>
          </div>
          <div className="meta-card">
            <h3>企业支持</h3>
            <p>
              如果你无法更新到最新版本的 nvm，
              <A href="https://openjsf.org/ecosystem-sustainability-program">
                我们的合作伙伴
              </A>{' '}
              为所有不受支持的版本提供商业安全修复，例如{' '}
              <A href="https://www.herodevs.com/support?utm_source=OpenJS&utm_medium=Link&utm_campaign=nvm_openjs">
                HeroDevs Never-Ending Support
              </A>
              。
            </p>
          </div>
          <div className="meta-card">
            <h3>许可证与版权</h3>
            <p>
              参见{' '}
              <A href="https://github.com/nvm-sh/nvm/blob/master/LICENSE.md">
                LICENSE.md
              </A>
              。Copyright <A href="https://openjsf.org">OpenJS Foundation</A> 和 nvm
              贡献者。保留所有权利。有关商标信息，请参阅 OpenJS Foundation 的{' '}
              <A href="https://trademark-policy.openjsf.org/">商标政策</A> 和{' '}
              <A href="https://trademark-list.openjsf.org/">商标列表</A>。
            </p>
          </div>
        </div>
        <p className="legal-links">
          <A href="https://openjsf.org/">The OpenJS Foundation</A> ·{' '}
          <A href="https://terms-of-use.openjsf.org/">使用条款</A> ·{' '}
          <A href="https://privacy-policy.openjsf.org/">隐私政策</A> ·{' '}
          <A href="https://bylaws.openjsf.org/">公司章程</A> ·{' '}
          <A href="https://code-of-conduct.openjsf.org">行为准则</A> ·{' '}
          <A href="https://trademark-policy.openjsf.org/">商标政策</A> ·{' '}
          <A href="https://www.linuxfoundation.org/cookies/">Cookie 政策</A>
        </p>
      </Section>
    </>
  )
}
