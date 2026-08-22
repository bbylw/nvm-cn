import CodeBlock from '../components/CodeBlock.jsx'
import { A, Note, Section, Sub } from '../components/ui.jsx'

const COMPLETION_SOURCE = `[[ -r $NVM_DIR/bash_completion ]] && \\. $NVM_DIR/bash_completion`

const COMPLETION_OUT = `$ nvm <Tab>
alias               deactivate          install             list-remote         reinstall-packages  uninstall           version
cache               exec                install-latest-npm  ls                  run                 unload              version-remote
current             help                list                ls-remote           unalias             use                 which`

const COMPLETION_ALIAS = `$ nvm alias <Tab>
default      iojs         lts/*        lts/argon    lts/boron    lts/carbon   lts/dubnium  lts/erbium   node         stable       unstable`

const COMPAT_NPMRC = `prefix='some/path'`

const ALPINE_313 = `apk add -U curl bash ca-certificates openssl ncurses coreutils python3 make gcc g++ libgcc linux-headers grep util-linux binutils findutils
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.7/install.sh | bash`

const ALPINE_OLD = `apk add -U curl bash ca-certificates openssl ncurses coreutils python2 make gcc g++ libgcc linux-headers grep util-linux binutils findutils
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.7/install.sh | bash`

const UNINSTALL_STEPS = `$ nvm_dir="\${NVM_DIR:-~/.nvm}"
$ nvm unload
$ rm -rf "$nvm_dir"`

const UNINSTALL_PROFILE = `export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \\. "$NVM_DIR/nvm.sh" # This loads nvm
[[ -r $NVM_DIR/bash_completion ]] && \\. $NVM_DIR/bash_completion`

const DOCKER_DEV_BUILD = `docker build -t nvm-dev .`

const DOCKER_DEV_IMAGES = `$ docker images

REPOSITORY         TAG                 IMAGE ID            CREATED             SIZE
nvm-dev            latest              9ca4c57a97d8        7 days ago          650 MB`

const DOCKER_DEV_RUN = `$ docker run -h nvm-dev -it nvm-dev

nvm@nvm-dev:~/.nvm$`

export function ReferenceSections() {
  return (
    <>
      <Section id="running-tests" title="运行测试" kicker="参考">
        <p>
          测试使用 <A href="https://git.sdf.org/tlevine/urchin">Urchin</A>{' '}
          编写。像这样安装 Urchin 及其它依赖：
        </p>
        <CodeBlock code={`npm install`} />
        <p>
          有慢测试和快测试。慢测试会执行诸如安装 node 并检查是否使用了正确版本之类的操作；快测试会伪造这些以测试诸如别名和卸载之类的操作。从
          nvm git 仓库的根目录，分别这样运行快测试与慢测试：
        </p>
        <CodeBlock code={`npm run test/fast
npm run test/slow`} />
        <p>或者一次性运行所有测试：</p>
        <CodeBlock code={`npm test`} />
        <Note>注意：避免在测试运行时运行 nvm。</Note>
      </Section>

      <Section id="environment-variables" title="环境变量" kicker="参考">
        <p>nvm 暴露以下环境变量：</p>
        <ul>
          <li>
            <code>NVM_DIR</code> —— nvm 的安装目录。
          </li>
          <li>
            <code>NVM_BIN</code> —— 活动 node 版本的 node、npm 和全局包的安装位置。
          </li>
          <li>
            <code>NVM_INC</code> —— node 的 include 文件目录（用于为 node 构建 C/C++ 插件）。
          </li>
          <li>
            <code>NVM_CD_FLAGS</code> —— 用于保持与 zsh 的兼容性。
          </li>
          <li>
            <code>NVM_RC_VERSION</code> —— 正在使用的 .nvmrc 文件中的版本。
          </li>
        </ul>
        <p>
          此外，nvm 在切换版本时会修改 <code>PATH</code>，以及（如果存在）{' '}
          <code>MANPATH</code> 和 <code>NODE_PATH</code>。
        </p>
        <p>以下环境变量可设置以配置 nvm install：</p>
        <ul>
          <li>
            <code>NVM_NO_SOURCE_FALLBACK</code> —— 当为 <code>1</code>
            时，二进制下载失败会中止，而不是静默回退到（慢得多的）源码编译；相当于{' '}
            <code>-b</code> 标志的持久形式，且与 <code>-s</code> 互斥。
          </li>
          <li>
            <code>NVM_INSTALL_LOCK_TIMEOUT</code> —— 在放弃之前，等待同一版本的并发安装完成的秒数（默认{' '}
            <code>600</code>）。超时时，nvm 会打印锁路径，以便可以删除被杀死的安装遗留的锁。
          </li>
          <li>
            <code>NVM_INSTALL_LOCK_STALE</code> —— 超过此分钟数后，安装锁会被假定为已放弃并自动抢占；{' '}
            <code>0</code>（默认值）表示永不抢占。
          </li>
        </ul>
        <Note type="tip">
          <code>nvm install &lt;version&gt;</code>{' '}
          会获取一个每个版本的咨询锁（位于 <code>$NVM_DIR/.cache/locks</code>{' '}
          下的一个目录），因此两个 shell 同时安装同一版本不会破坏其版本目录；安装不同版本时永远不会互相阻塞。
        </Note>
      </Section>

      <Section id="bash-completion" title="Bash 补全" kicker="参考">
        <p>
          要激活，你需要 source <code>bash_completion</code>。将下面的 source 行放在你的
          profile（<code>.bashrc</code>、<code>.bash_profile</code>）中 nvm 的 source 行下方：
        </p>
        <CodeBlock code={COMPLETION_SOURCE} />
        <Sub id="completion-usage" title="用法">
          <p>
            输入命令后按 <kbd>Tab</kbd> 即可补全：
          </p>
          <CodeBlock lang="text" code={COMPLETION_OUT} />
          <CodeBlock lang="text" code={COMPLETION_ALIAS} />
          <CodeBlock
            lang="text"
            code={`$ nvm use <Tab>
my_alias        default        v10.22.0       v12.18.3       v14.8.0`}
          />
        </Sub>
      </Section>

      <Section id="compatibility-issues" title="兼容性问题" kicker="参考">
        <p>
          如果你设置了一些非默认设置，nvm 会遇到一些问题（参见{' '}
          <A href="https://github.com/nvm-sh/nvm/issues/606">#606</A>）。以下已知会导致问题：
        </p>
        <ul>
          <li>
            在 <code>~/.npmrc</code> 内：
            <CodeBlock code={COMPAT_NPMRC} />
          </li>
          <li>
            环境变量：<code>$NPM_CONFIG_PREFIX</code>、<code>$PREFIX</code>
          </li>
          <li>
            Shell 设置：<code>set -e</code>
          </li>
        </ul>
      </Section>

      <Section id="alpine-linux" title="在 Alpine Linux 上安装 nvm" kicker="参考">
        <p>
          为了提供最佳性能（及其它优化），当你运行 <code>nvm install X</code>{' '}
          时，nvm 会下载并安装预编译的 Node（和 npm）二进制文件。Node 项目为这些预编译二进制文件进行编译、测试并托管，它们是为主流/传统
          Linux 发行版（如 Debian、Ubuntu、CentOS、RedHat 等）构建的。
        </p>
        <p>
          Alpine Linux 与主流发行版不同：它基于 BusyBox，使用不同的 C/C++ 栈 musl。这使得为主流发行版构建的二进制程序与
          Alpine Linux 不兼容，因此不能简单地在 Alpine 上安装预编译版本 —— 如果你这样做，很可能会看到
          “...does not exist” 错误。
        </p>
        <p>
          <code>nvm install</code> 有一个 <code>-s</code>{' '}
          标志，用于请求 nvm 下载 Node 源码并在本地编译。如果你确实想要或需要在 Alpine Linux 上安装
          nvm，你应该能够通过从你的 Alpine shell 运行以下内容来实现，具体取决于你使用的版本：
        </p>
        <Sub id="alpine-313" title="Alpine Linux 3.13+">
          <CodeBlock code={ALPINE_313} />
        </Sub>
        <Sub id="alpine-old" title="Alpine Linux 3.5 - 3.12">
          <CodeBlock code={ALPINE_OLD} />
        </Sub>
        <Note type="warn">
          Alpine 3.5 只能安装到 v6.9.5 的 NodeJS 版本，Alpine 3.6 只能到 v6.10.3，Alpine 3.7 到
          v8.9.3，Alpine 3.8 到 v8.14.0，Alpine 3.9 到 v10.19.0，Alpine 3.10 到 v10.24.1，Alpine
          3.11 到 v12.22.6，Alpine 3.12 到 v12.22.12，Alpine 3.13 和 3.14 到 v14.20.0，Alpine 3.15
          和 3.16 到 v16.16.0。Alpine 3.5 - 3.12 需要包 python2 来构建较旧的 NodeJS 版本；Alpine
          3.13+ 需要 python3 来成功构建较新的 NodeJS 版本。
        </Note>
        <p>
          Node 项目有一些意愿但没有具体计划（由于构建、测试和支持的开销）来提供 Alpine 兼容的二进制文件。作为一个潜在的替代方案，
          <A href="https://github.com/mhart">@mhart</A>（一位 Node 贡献者）有一些{' '}
          <A href="https://github.com/mhart/alpine-node">预装了 Node 以及可选 npm 的 Alpine Linux Docker 镜像</A>。
        </p>
      </Section>

      <Section id="uninstalling" title="卸载 / 移除" kicker="参考">
        <p>要手动移除 nvm，首先使用 <code>nvm unload</code>{' '}
          从你的终端会话中移除 nvm 命令，然后删除安装目录：</p>
        <CodeBlock code={UNINSTALL_STEPS} />
        <p>
          接着编辑 <code>~/.bashrc</code>（或其它 shell 资源配置）并移除以下行：
        </p>
        <CodeBlock code={UNINSTALL_PROFILE} />
      </Section>

      <Section id="docker-dev" title="用于开发环境的 Docker" kicker="参考">
        <p>
          为了让开发和测试更轻松，官方提供了一个用于开发用途的 Dockerfile。它基于一个 Ubuntu 基础镜像，该镜像已用 nvm
          开发所需的必要且有用的工具准备好了。要构建该环境的 docker 镜像，请在 nvm 仓库的根目录执行：
        </p>
        <CodeBlock code={DOCKER_DEV_BUILD} />
        <p>
          这会将你当前的 nvm 工作副本与预定义的开发环境打包成一个名为 <code>nvm-dev</code>{' '}
          的 Docker 镜像。构建后你应该会在镜像列表中看到它：
        </p>
        <CodeBlock lang="terminal" code={DOCKER_DEV_IMAGES} />
        <p>要启动并进入基于该镜像的容器：</p>
        <CodeBlock lang="terminal" code={DOCKER_DEV_RUN} />
        <Note type="warn">
          构建镜像需要几分钟，镜像大小约为 650MB，因此不适合生产用途。有关 Docker 的更多信息，请参阅其{' '}
          <A href="https://www.docker.com/">官方网站</A> 和{' '}
          <A href="https://docs.docker.com/">文档</A>。
        </Note>
      </Section>
    </>
  )
}
