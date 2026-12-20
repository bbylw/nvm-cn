import CodeBlock from '../components/CodeBlock.jsx'
import { A, Mini, Note, Section, Sub } from '../components/ui.jsx'
import { VERSION } from '../nav.js'
import { useState } from 'react'

function InstallCmd() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(
        `curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/${VERSION}/install.sh | bash`,
      )
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="hero-install corners" style={{ '--i': 4 }}>
      <span className="install-tag">curl</span>
      <code className="install-cmd">
        curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/{VERSION}
        /install.sh | bash
      </code>
      <button type="button" onClick={copy}>
        {copied ? '已复制 ✓' : '复制'}
      </button>
    </div>
  )
}

const DEMO_LINES = [
  ['cmd', 'nvm install 24'],
  ['out', 'Now using node v24.14.0 (npm v11.9.0)'],
  ['cmd', 'node -v'],
  ['out', 'v24.14.0'],
  ['cmd', 'nvm use 20'],
  ['out', 'Now using node v20.20.1 (npm v10.8.2)'],
  ['out', '就这么简单。'],
]

export function Hero() {
  return (
    <div className="hero" id="intro">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="hero-eyebrow" style={{ '--i': 0 }}>
            <span className="eyebrow-chip">{VERSION}</span>
            <span className="eyebrow-en">Node Version Manager</span>
            <span className="eyebrow-sep" aria-hidden="true">
              /
            </span>
            中文文档
          </p>
          <h1 className="hero-wordmark" style={{ '--i': 1 }}>
            nvm
            <span className="wordmark-caret" aria-hidden="true" />
          </h1>
          <p className="hero-tagline" style={{ '--i': 2 }}>
            Node.js 的<em>版本管理器</em> —— 按用户安装，按 shell 调用。
          </p>
          <p className="hero-sub" style={{ '--i': 3 }}>
            通过命令行快速安装和使用不同版本的 node。适用于任何符合 POSIX 标准的 shell，
            尤其支持 unix、macOS 与 Windows WSL。就这么简单！
          </p>
          <InstallCmd />
          <div className="hero-cta" style={{ '--i': 5 }}>
            <a className="btn btn-primary" href="#install-script">
              立即安装
            </a>
            <a className="btn btn-ghost" href="#usage">
              浏览用法 ↓
            </a>
          </div>
        </div>

        <div className="hero-terminal-wrap" style={{ '--i': 2 }}>
          <figure className="terminal corners" aria-label="nvm 使用演示">
            <figcaption className="terminal-bar">
              <span className="term-live">
                <i aria-hidden="true" />
                DEMO
              </span>
              <span className="term-title">~/.nvm — zsh</span>
            </figcaption>
            <div className="terminal-body">
              {DEMO_LINES.map(([kind, text], idx) => (
                <p key={idx} className={`term-line term-${kind}`} style={{ '--i': idx }}>
                  {kind === 'cmd' ? (
                    <>
                      <span className="term-prompt">$</span> {text}
                    </>
                  ) : kind === 'end' ? null : (
                    text
                  )}
                </p>
              ))}
              <p className="term-line term-cmd" style={{ '--i': DEMO_LINES.length }}>
                <span className="term-prompt">$</span> <span className="caret" aria-hidden="true" />
              </p>
            </div>
            <figcaption className="terminal-foot">sh · dash · ksh · zsh · bash</figcaption>
          </figure>
        </div>
      </div>
    </div>
  )
}

const PROFILE_SNIPPET = `export NVM_DIR="$([ -z "\${XDG_CONFIG_HOME-}" ] && printf %s "\${HOME}/.nvm" || printf %s "\${XDG_CONFIG_HOME}/nvm")"
[ -s "$NVM_DIR/nvm.sh" ] && \\. "$NVM_DIR/nvm.sh" # This loads nvm`

const PROFILE_NO_USE = `export NVM_DIR="$([ -z "\${XDG_CONFIG_HOME-}" ] && printf %s "\${HOME}/.nvm" || printf %s "\${XDG_CONFIG_HOME}/nvm")"
[ -s "$NVM_DIR/nvm.sh" ] && \\. "$NVM_DIR/nvm.sh" --no-use # 加载 nvm，但不自动 use 默认版本`

const DOCKER_SIMPLE = `# 使用 bash 作为 shell
SHELL ["/bin/bash", "-o", "pipefail", "-c"]

# 创建一个同时被交互式与非交互式 bash shell source 的脚本文件
ENV BASH_ENV="\${HOME:-/root}/.bash_env"
RUN touch "\${BASH_ENV}"
RUN echo '. "\${BASH_ENV}"' >> ~/.bashrc

# 下载并安装 nvm
RUN curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.42.0/install.sh | PROFILE="\${BASH_ENV}" bash
RUN echo node > .nvmrc
RUN nvm install`

const DOCKER_CICD = `FROM ubuntu:latest
ARG NODE_VERSION=20

# install curl
RUN apt update && apt install curl -y

# install nvm
RUN curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.42.0/install.sh | bash

# set env
ENV NVM_DIR="\${HOME:-/root}/.nvm"

# install node
RUN bash -c "source $NVM_DIR/nvm.sh && nvm install $NODE_VERSION"

# set ENTRYPOINT for reloading nvm-environment
ENTRYPOINT ["bash", "-c", "source $NVM_DIR/nvm.sh && exec \\\"\$@\\\"", "--"]

# set cmd to bash
CMD ["/bin/bash"]`

const ANSIBLE = `- name: Install nvm
  ansible.builtin.shell: >
    curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.42.0/install.sh | bash
  args:
    creates: "{{ ansible_facts.env.HOME }}/.nvm/nvm.sh"`

const GIT_INSTALL_STEPS = `cd ~/ # 从任意位置执行，回到用户配置根目录
git clone https://github.com/nvm-sh/nvm.git .nvm
cd ~/.nvm
git checkout v0.42.0
. ./nvm.sh`

const GIT_PROFILE = `export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \\. "$NVM_DIR/nvm.sh"  # This loads nvm
[ -s "$NVM_DIR/bash_completion" ] && \\. "$NVM_DIR/bash_completion"  # This loads nvm bash_completion`

const MANUAL_INSTALL = `export NVM_DIR="$HOME/.nvm" && (
  git clone https://github.com/nvm-sh/nvm.git "$NVM_DIR"
  cd "$NVM_DIR"
  git checkout \`git describe --abbrev=0 --tags --match "v[0-9]*" $(git rev-list --tags --max-count=1)\`
) && \\. "$NVM_DIR/nvm.sh"`

const MANUAL_UPGRADE = `(
  cd "$NVM_DIR"
  git fetch --tags origin
  git checkout \`git describe --abbrev=0 --tags --match "v[0-9]*" $(git rev-list --tags --max-count=1)\`
) && \\. "$NVM_DIR/nvm.sh"`

export function InstallSections() {
  return (
    <>
      <Section id="install-script" title="安装与更新脚本" kicker="安装与更新">
        <p>
          要<strong>安装</strong>或<strong>更新</strong> nvm
          ，你可以手动下载并运行{' '}
          <A href={`https://github.com/nvm-sh/nvm/blob/${VERSION}/install.sh`}>安装脚本</A>
          ，或者使用以下 <A href="https://curl.se">cURL</A> 或{' '}
          <A href="https://www.gnu.org/software/wget/">Wget</A> 命令：
        </p>
        <CodeBlock code={`curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/${VERSION}/install.sh | bash`} />
        <CodeBlock code={`wget -qO- https://raw.githubusercontent.com/nvm-sh/nvm/${VERSION}/install.sh | bash`} />
        <p>
          运行以上任一命令都会下载一个脚本并运行它。该脚本会将 nvm 仓库克隆到{' '}
          <code>~/.nvm</code>，并尝试将下面的 source 行添加到正确的 profile 文件（
          <code>~/.bashrc</code>、<code>~/.bash_profile</code>、<code>~/.bash_login</code>、
          <code>~/.zshrc</code> 或{' '}
          <code>~/.profile</code>）中。如果你发现安装脚本更新了错误的 profile 文件，请设置{' '}
          <code>$PROFILE</code> 环境变量为 profile 文件的路径，然后重新运行安装脚本。
        </p>
        <Sub id="profile-snippet" title="Profile 片段">
          <CodeBlock code={PROFILE_SNIPPET} />
        </Sub>
        <Mini title="补充说明">
          <ul>
            <li>
              如果环境变量 <code>$XDG_CONFIG_HOME</code> 存在，nvm
              文件会被放置到该目录下。
            </li>
            <li>
              你可以在上述脚本末尾加上 <code>--no-use</code>
              ，以推迟使用 <code>nvm</code>，直到你手动 <code>use</code> 它：
              <CodeBlock code={PROFILE_NO_USE} />
            </li>
            <li>
              你可以使用 <code>NVM_SOURCE</code>、<code>NVM_DIR</code>、
              <code>PROFILE</code> 和 <code>NODE_VERSION</code>{' '}
              变量来自定义安装来源、目录、profile 和版本。例如：
              <code>curl ... | NVM_DIR="path/to/nvm"</code>
              。请确保 <code>NVM_DIR</code> 末尾不包含斜杠。
            </li>
            <li>
              安装程序可以使用 <A href="https://git-scm.com/">git</A>、
              <code>curl</code> 或 <code>wget</code> 来下载 nvm，具体取决于哪个可用。
            </li>
            <li>
              你可以指示安装程序不要编辑你的 shell 配置（例如，如果你已经通过{' '}
              <A href="https://github.com/ohmyzsh/ohmyzsh/tree/master/plugins/nvm">
                zsh nvm 插件
              </A>{' '}
              获取补全），方法是在运行 <code>install.sh</code> 之前设置{' '}
              <code>PROFILE=/dev/null</code>：
              <CodeBlock
                code={`PROFILE=/dev/null bash -c 'curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.42.0/install.sh | bash'`}
              />
            </li>
          </ul>
        </Mini>
      </Section>

      <Section id="install-docker" title="在 Docker 中安装" kicker="安装与更新">
        <p>
          当以非交互式 shell 调用 bash 时（例如在 <A href="https://www.docker.com">Docker</A>{' '}
          容器中），任何常规的 profile 文件都不会被加载。为了像平常一样使用{' '}
          <code>nvm</code>、<code>node</code> 和{' '}
          <A href="https://www.npmjs.com">npm</A>，你可以指定特殊的{' '}
          <code>BASH_ENV</code> 变量，bash 在非交互式调用时会加载它。
        </p>
        <CodeBlock lang="dockerfile" code={DOCKER_SIMPLE} />
        <Sub id="docker-cicd" title="在 Docker 中安装用于 CI/CD 任务">
          <p>
            更健壮，适用于 CI/CD 任务，可以在交互式和非交互式容器中运行。参见{' '}
            <A href="https://github.com/nvm-sh/nvm/issues/3531">#3531</A>。
          </p>
          <CodeBlock lang="dockerfile" code={DOCKER_CICD} />
          <p>
            此示例默认安装 nodejs 20.x.y 版本，也可以很容易地通过 docker build 参数覆盖版本：
          </p>
          <CodeBlock code={`docker build -t nvmimage --build-arg NODE_VERSION=19 .`} />
          <p>镜像创建后，你可以交互式启动容器并运行命令：</p>
          <CodeBlock
            lang="terminal"
            code={`$ docker run --rm -it nvmimage

root@0a6b5a237c14:/# nvm -v
0.42.0

root@0a6b5a237c14:/# node -v
v19.9.0

root@0a6b5a237c14:/# npm -v
9.6.3`}
          />
          <p>非交互式示例：</p>
          <CodeBlock
            lang="terminal"
            code={`user@host:/tmp/test $ docker run --rm -it nvmimage node -v
v19.9.0
user@host:/tmp/test $ docker run --rm -it nvmimage npm -v
9.6.3`}
          />
        </Sub>
      </Section>

      <Section id="troubleshooting-linux" title="Linux 故障排除" kicker="安装与更新">
        <p>
          在 Linux 上，运行安装脚本后，如果你得到 <code>nvm: command not found</code>
          ，或者在输入 <code>command -v nvm</code>{' '}
          后终端没有任何反馈，只需关闭当前终端，打开一个新终端，然后再次尝试验证即可。
        </p>
        <p>或者，你可以在命令行上为不同的 shell 运行以下命令：</p>
        <ul>
          <li>
            <em>bash</em>：<code>source ~/.bashrc</code>
          </li>
          <li>
            <em>zsh</em>：<code>source ~/.zshrc</code>
          </li>
          <li>
            <em>ksh</em>：<code>. ~/.profile</code>
          </li>
        </ul>
        <p>这些命令应该能识别 nvm 命令。</p>
      </Section>

      <Section id="troubleshooting-macos" title="macOS 故障排除（安装）" kicker="安装与更新">
        <p>
          自 OS X 10.9 起，<code>/usr/bin/git</code> 已由{' '}
          <A href="https://developer.apple.com/xcode/">Xcode</A>{' '}
          命令行工具预设，这意味着我们无法正确检测 Git 是否已安装。在运行安装脚本之前，你需要手动安装
          Xcode 命令行工具，否则会失败（参见{' '}
          <A href="https://github.com/nvm-sh/nvm/issues/1782">#1782</A>）。
        </p>
        <p>
          如果在运行安装脚本后得到 <code>nvm: command not found</code>，可能是以下原因之一：
        </p>
        <ul>
          <li>
            自 macOS 10.15 起，默认 shell 是 <code>zsh</code>，nvm 会查找{' '}
            <code>.zshrc</code> 来更新，但默认并未安装。使用 <code>touch ~/.zshrc</code>{' '}
            创建一个，然后重新运行安装脚本。
          </li>
          <li>
            如果你使用 bash（之前的默认 shell），你的系统可能没有该命令的{' '}
            <code>.bash_profile</code>、<code>.bash_login</code> 或 <code>.bashrc</code>{' '}
            文件。使用 <code>touch ~/.bash_profile</code> 或 <code>touch ~/.bashrc</code>{' '}
            创建其中一个，然后重新运行安装脚本。接着运行{' '}
            <code>. ~/.bash_profile</code> 或 <code>. ~/.bashrc</code>{' '}
            来识别 nvm 命令。
          </li>
          <li>
            你之前使用过 <code>bash</code>，但安装了 <code>zsh</code>
            。你需要手动将 <A href="#profile-snippet">这些行</A> 添加到{' '}
            <code>~/.zshrc</code> 并运行 <code>. ~/.zshrc</code>。
          </li>
          <li>
            你可能需要重启终端实例或运行 <code>. ~/.nvm/nvm.sh</code>
            。重启终端/打开新标签页或窗口，或者运行 source 命令都会加载该命令和新的配置。
          </li>
          <li>如果以上没有帮助，你可能需要重启终端实例。尝试在终端中打开新标签页/窗口并重试。</li>
        </ul>
        <p>如果上述方法没有解决问题，你可以尝试以下操作：</p>
        <ul>
          <li>
            如果你使用 bash，可能是你的 <code>.bash_profile</code>（或 <code>~/.bash_login</code>，或{' '}
            <code>~/.profile</code>）没有正确加载你的 <code>~/.bashrc</code>
            。你可以通过添加 <code>source ~/&lt;你的_profile文件&gt;</code> 到其中来修复。
          </li>
          <li>
            尝试将 <A href="#profile-snippet">安装部分的片段</A>
            （用于查找正确的 nvm 目录并加载 nvm）添加到你常用的 profile（
            <code>~/.bash_profile</code>、<code>~/.bash_login</code>、<code>~/.zshrc</code>、
            <code>~/.profile</code> 或 <code>~/.bashrc</code>）中。
          </li>
          <li>
            有关此问题及可能的解决方法，请{' '}
            <A href="https://github.com/nvm-sh/nvm/issues/576">参见此处</A>。
          </li>
        </ul>
        <Note type="warn">
          对于搭载 Apple Silicon 芯片的 Mac，node 自 v16.0.0
          起提供 <strong>arm64</strong> 架构的 Darwin 包，并从 v14.17.0
          起在从源码编译时提供实验性 arm64 支持。如果在使用 nvm 安装 node
          时遇到问题，请更新到这些版本或更高版本。
        </Note>
      </Section>

      <Section id="ansible" title="Ansible" kicker="安装与更新">
        <p>你可以使用一个任务：</p>
        <CodeBlock lang="yaml" code={ANSIBLE} />
      </Section>

      <Section id="verify-installation" title="验证安装" kicker="安装与更新">
        <p>要验证 nvm 是否已安装，执行：</p>
        <CodeBlock code={`command -v nvm`} />
        <p>
          如果安装成功，应该输出 <code>nvm</code>。请注意{' '}
          <code>which nvm</code> 不会生效，因为 <code>nvm</code>{' '}
          是一个被 source 的 shell 函数，而不是可执行二进制文件。
        </p>
        <Note>
          在 Linux 上，运行安装脚本后，如果你得到 <code>nvm: command not found</code>
          ，或者在输入 <code>command -v nvm</code>{' '}
          后终端没有任何反馈，只需关闭当前终端，打开一个新终端，然后再次尝试验证即可。
        </Note>
      </Section>

      <Section id="important-notes" title="重要说明" kicker="安装与更新">
        <p>
          如果你运行的系统没有可用的预打包二进制文件，这意味着你将要从源码安装 node 或{' '}
          <A href="https://iojs.org">io.js</A>
          ，你需要确保系统有 C++ 编译器。对于 OS X，Xcode 可以胜任；对于基于 Debian/Ubuntu
          的 GNU/Linux，<code>build-essential</code> 和 <code>libssl-dev</code>{' '}
          包可以胜任。
        </p>
        <Note>
          nvm 在某些情况下也支持 Windows。它应该能通过 WSL（Windows 子系统
          Linux）工作，具体取决于 WSL 的版本。它也应该能与{' '}
          <A href="https://gitforwindows.org/">Git Bash</A>（MSYS）或{' '}
          <A href="https://cygwin.com">Cygwin</A> 一起工作。除此之外，Windows
          上有几个替代方案，它们既不受我们支持，也不是由我们开发的：
        </Note>
        <ul>
          <li>
            <A href="https://github.com/coreybutler/nvm-windows">nvm-windows</A>
          </li>
          <li>
            <A href="https://github.com/marcelklehr/nodist">nodist</A>
          </li>
          <li>
            <A href="https://github.com/jasongin/nvs">nvs</A>
          </li>
        </ul>
        <p>
          <strong>注意：</strong> 使用 Cygwin 时，请通过{' '}
          <A href="https://cygwin.com/install.html">Cygwin 的安装程序</A> 安装 <code>curl</code>{' '}
          包。在你的 Cygwin 终端中运行 <code>command -v curl</code>，确保它指向 Cygwin 的{' '}
          <code>curl</code>（例如 <code>/usr/bin/curl</code>），而不是某个 Windows
          可执行文件。Windows 版本的 <code>curl</code> 可能无法将下载内容写入 Cygwin 路径（参见{' '}
          <A href="https://github.com/nvm-sh/nvm/issues/2515">#2515</A>）。
        </p>
        <Note type="warn">
          nvm 不支持 Fish（参见{' '}
          <A href="https://github.com/nvm-sh/nvm/issues/303">#303</A>
          ）。存在几个替代方案，同样既不受我们支持，也不是由我们开发的：
        </Note>
        <ul>
          <li>
            <A href="https://github.com/edc/bass">bass</A> 允许你在 fish shell
            中使用为 Bash 编写的工具
          </li>
          <li>
            <A href="https://github.com/brigand/fast-nvm-fish">fast-nvm-fish</A>{' '}
            仅适用于版本号（而非别名），但不会明显拖慢你的 shell 启动速度
          </li>
          <li>
            <A href="https://github.com/derekstavis/plugin-nvm">plugin-nvm</A> 是{' '}
            <A href="https://github.com/oh-my-fish/oh-my-fish">Oh My Fish</A>{' '}
            的插件，使 nvm 及其补全在 fish shell 中可用
          </li>
          <li>
            <A href="https://github.com/jorgebucaran/nvm.fish">nvm.fish</A> ——
            你会爱上的 Node.js 版本管理器，专为 Fish 打造
          </li>
          <li>
            <A href="https://github.com/FabioAntunes/fish-nvm">fish-nvm</A> ——
            围绕 nvm 的 fish 封装，会延迟加载 nvm 直到真正使用
          </li>
        </ul>
        <Note type="warn">
          我们在 FreeBSD 上仍有一些问题，因为 FreeBSD 没有官方的预构建二进制文件，而且从源码编译可能需要
          补丁；请参见问题单{' '}
          <A href="https://github.com/nvm-sh/nvm/issues/900">#900</A> 与{' '}
          <A href="https://github.com/nodejs/node/issues/3716">nodejs/node#3716</A>。
        </Note>
        <ul>
          <li>
            在 OS X 上，如果你没有安装 Xcode 并且不想下载约 4.3GB
            的文件，你可以安装 Command Line Tools，参考{' '}
            <A href="https://osxdaily.com/2014/02/12/install-command-line-tools-mac-os-x/">
              这篇博客文章
            </A>
            。
          </li>
          <li>
            在 OS X 上，如果你有/曾经安装过“系统”node 并且想要全局安装模块，请记住：
            <ul>
              <li>
                使用 nvm 时，你不需要 <code>sudo</code> 来通过 <code>npm -g</code>{' '}
                全局安装模块 —— 不要执行 <code>sudo npm install -g grunt</code>，而是执行{' '}
                <code>npm install -g grunt</code>
              </li>
              <li>
                如果你有 <code>~/.npmrc</code> 文件，请确保它不包含任何{' '}
                <code>prefix</code> 设置（这与 nvm 不兼容）
              </li>
              <li>
                你可以保留之前的“系统”node 安装，但 nvm
                只对当前用户账户可用。这可能会导致版本不匹配，因为其他用户会使用{' '}
                <code>/usr/local/lib/node_modules/*</code>
                ，而你的用户账户使用 <code>~/.nvm/versions/node/vX.X.X/lib/node_modules/*</code>
              </li>
            </ul>
          </li>
        </ul>
        <p>
          <A href="https://brew.sh">Homebrew</A>{' '}
          安装不受支持。如果你在使用 homebrew 安装的 nvm 时遇到问题，请先{' '}
          <code>brew uninstall</code> 它，然后按照本页说明安装，再提交问题。
        </p>
        <Note type="tip">
          如果你使用 zsh，可以很方便地将 nvm 安装为 zsh 插件：安装{' '}
          <A href="https://github.com/lukechilds/zsh-nvm">zsh-nvm</A> 并运行{' '}
          <code>nvm upgrade</code> 来升级。你还可以设置{' '}
          <code>NVM_AUTO_USE=true</code> 让它自动检测并使用 <code>.nvmrc</code> 文件。
        </Note>
        <p>
          Git v1.7 之前的版本在通过 https 协议从 GitHub 克隆 nvm
          源码时可能会遇到问题，而 v1.17.10 之前的 git 无法克隆标签，因此所需的 git
          最低版本是 v1.7.10。如果你对这个话题感兴趣，请参阅 GitHub 的{' '}
          <A href="https://help.github.com/articles/https-cloning-errors/">
            HTTPS 克隆错误
          </A>{' '}
          文章。
        </p>
      </Section>

      <Section id="git-install" title="使用 Git 安装" kicker="安装与更新">
        <p>如果你安装了 git（需要 git v1.7.10+）：</p>
        <ol>
          <li>在你用户配置的根目录克隆此仓库</li>
          <li>检出最新版本 v0.42.0</li>
          <li>通过从你的 shell 中 source 它来激活 nvm</li>
        </ol>
        <CodeBlock code={GIT_INSTALL_STEPS} />
        <p>
          然后将以下行添加到你的 <code>~/.bashrc</code>、<code>~/.profile</code> 或{' '}
          <code>~/.zshrc</code> 文件中，以便在登录时自动 source 它（你可能需要添加到多个文件）：
        </p>
        <CodeBlock code={GIT_PROFILE} />
      </Section>

      <Section id="manual-install" title="手动安装" kicker="安装与更新">
        <p>对于完全手动安装，先将 nvm 仓库克隆到 <code>$HOME/.nvm</code>，然后加载 nvm：</p>
        <CodeBlock code={MANUAL_INSTALL} />
        <p>
          然后将 <A href="#git-install">Git 安装一节中的 profile 片段</A>{' '}
          添加到你的 <code>~/.bashrc</code>、<code>~/.profile</code> 或{' '}
          <code>~/.zshrc</code> 中，以便在登录时自动加载。
        </p>
      </Section>

      <Section id="manual-upgrade" title="手动升级" kicker="安装与更新">
        <p>使用 git 手动升级（需要 git v1.7.10+）：切换到 <code>$NVM_DIR</code>，拉取最新更改，检出最新版本并激活：</p>
        <CodeBlock code={MANUAL_UPGRADE} />
      </Section>
    </>
  )
}
