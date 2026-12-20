import CodeBlock from '../components/CodeBlock.jsx'
import { A, Mini, Note, Section, Sub } from '../components/ui.jsx'

const BASH_CDNVM = `cdnvm() {
    command cd "$@" || return $?
    nvm_path="$(nvm_find_up .nvmrc | command tr -d '\\n')"

    # 如果没有 .nvmrc 文件，使用默认 nvm 版本
    if [[ ! $nvm_path = *[^[:space:]]* ]]; then

        declare default_version
        default_version="$(nvm version default)"

        # 如果没有默认版本，将其设为 \`node\`
        # 这会使用你机器上的最新版本
        if [ $default_version = 'N/A' ]; then
            nvm alias default node
            default_version=$(nvm version default)
        fi

        # 如果当前版本不是默认版本，切换到默认版本
        if [ "$(nvm current)" != "\${default_version}" ]; then
            nvm use default
        fi
    elif [[ -s "\${nvm_path}/.nvmrc" && -r "\${nvm_path}/.nvmrc" ]]; then
        declare nvm_version
        # 交给 nvm 解析 .nvmrc，这样注释会被忽略，无效或符号链接的 .nvmrc 的内容也不会
        # 再传递给其他 nvm 命令（它们可能会把它打印出来）
        nvm_version="$(nvm_process_nvmrc "\${nvm_path}/.nvmrc")" || return

        declare locally_resolved_nvm_version
        # \`nvm ls\` 会检查所有本地可用的版本
        # 如果有多个匹配的版本，取最新的一个
        # 移除 \`->\` 和 \`*\` 字符以及空格
        # 如果没有找到本地版本，\`locally_resolved_nvm_version\` 将为 \`N/A\`
        locally_resolved_nvm_version=$(nvm ls --no-colors "\${nvm_version}" | command tail -1 | command tr -d '\\->*' | command tr -d '[:space:]')

        # 如果尚未安装，则安装它
        # \`nvm install\` 会隐式地使用新安装的版本
        if [ "\${locally_resolved_nvm_version}" = 'N/A' ]; then
            nvm install "\${nvm_version}";
        elif [ "$(nvm current)" != "\${locally_resolved_nvm_version}" ]; then
            nvm use "\${nvm_version}";
        fi
    fi
}

alias cd='cdnvm'
cdnvm "$PWD" || exit`

const ZSH_LOAD_NVMRC = `# place this after nvm initialization!
autoload -U add-zsh-hook

load-nvmrc() {
  # 在 Tab 补全时跳过（补全可能会在子 shell 中运行 cd）
  (( $+compstate )) && return
  local nvmrc_path
  nvmrc_path="$(nvm_find_nvmrc)"

  if [ -n "$nvmrc_path" ]; then
    local nvmrc_version
    # 交给 nvm 解析 .nvmrc，这样注释会被忽略，无效或符号链接的 .nvmrc 的内容也不会
    # 再传递给其他命令
    nvmrc_version="$(nvm_process_nvmrc "\${nvmrc_path}")" || return

    local nvmrc_node_version
    nvmrc_node_version=$(nvm version "\${nvmrc_version}")

    if [ "$nvmrc_node_version" = "N/A" ]; then
      nvm install
    elif [ "$nvmrc_node_version" != "$(nvm version)" ]; then
      nvm use
    fi
  elif [ -n "$(PWD=$OLDPWD nvm_find_nvmrc)" ] && [ "$(nvm version)" != "$(nvm version default)" ]; then
    echo "Reverting to nvm default version"
    nvm use default
  fi
}

add-zsh-hook chpwd load-nvmrc
load-nvmrc`

const FISH_NVM = `# ~/.config/fish/functions/nvm.fish
function nvm
  bass source ~/.nvm/nvm.sh --no-use ';' nvm $argv
end

# ~/.config/fish/functions/nvm_find_nvmrc.fish
function nvm_find_nvmrc
  bass source ~/.nvm/nvm.sh --no-use ';' nvm_find_nvmrc
end`

const FISH_LOAD = `# ~/.config/fish/functions/load_nvm.fish
function load_nvm --on-variable="PWD"
  set -l default_node_version (nvm version default)
  set -l node_version (nvm version)
  set -l nvmrc_path (nvm_find_nvmrc)
  if test -n "$nvmrc_path"
    # 交给 nvm 解析 .nvmrc，这样注释会被忽略，无效或符号链接的 .nvmrc 的内容也不会
    # 再传递给其他命令。
    # bass 会将其参数作为 bash 代码执行，因此通过环境变量传入路径和版本。
    set -lx NVMRC_PATH $nvmrc_path
    set -lx NVMRC_VERSION (bass source ~/.nvm/nvm.sh --no-use ';' nvm_process_nvmrc '"$NVMRC_PATH"')
    or return
    set -l nvmrc_node_version (nvm version '"$NVMRC_VERSION"')
    if test "$nvmrc_node_version" = "N/A"
      nvm install '"$NVMRC_VERSION"'
    else if test "$nvmrc_node_version" != "$node_version"
      nvm use $nvmrc_node_version
    end
  else if test "$node_version" != "$default_node_version"
    echo "Reverting to default Node version"
    nvm use default
  end
end

# ~/.config/fish/config.fish
# 必须在初始化时调用它，否则监听目录切换不会生效
load_nvm > /dev/stderr`

export function UsageSections() {
  return (
    <>
      <Section id="usage" title="基本用法" kicker="用法">
        <p>要下载、编译并安装最新版本的 node：</p>
        <CodeBlock code={`nvm install node # "node" 是 latest 版本的别名`} />
        <p>要安装特定版本的 node：</p>
        <CodeBlock code={`nvm install 22.11.0 # 或 24.0.0 等`} />
        <p>要设置一个别名（请确保别名不包含任何空格或斜杠）：</p>
        <CodeBlock code={`nvm alias my_alias v22.11.0`} />
        <p>
          第一个安装的版本会成为默认版本。新的 shell 会以默认的 node 版本启动（例如，通过{' '}
          <code>nvm alias default</code> 指定）。
        </p>
        <p>
          你可以使用 <code>ls-remote</code> 列出可用版本，然后在任何新的 shell
          中直接使用已安装的版本：
        </p>
        <CodeBlock code={`nvm ls-remote`} />
        <p>
          要隐藏低于某个版本的版本，请使用 <code>--min=</code>
          ，或者在你的 shell profile 等位置将 <code>NVM_MIN</code> 设置为同类的版本；
          <code>--min=</code> 会覆盖它。<code>nvm install</code> 和{' '}
          <code>nvm version-remote</code> 也接受它，并且会失败而不是选择一个低于它的版本：
        </p>
        <CodeBlock
          code={`nvm ls-remote --min=20
nvm ls-remote --only=lts --min=v18.2`}
        />
        <p>
          当没有给出任何版本或 <code>--lts</code>{' '}
          过滤条件时，该列表还会标记 <code>node</code> 别名将会安装的版本，以及你自己的每一个别名会解析到的版本。每种标注总是从同一列开始，因此输出可以用{' '}
          <code>cut -c</code> 或类似工具来截取：
        </p>
        <CodeBlock
          lang="text"
          code={`        v20.9.0   (Latest LTS: Iron)                        (Aliases: work)
        v21.0.0
        v21.1.0
        v21.2.0                            (Latest: node)   (Aliases: default)`}
        />
        <CodeBlock code={`nvm use node`} />
        <p>或者你可以直接运行它：</p>
        <CodeBlock code={`nvm run node --version`} />
        <p>或者，在子 shell 中以所需的 node 版本运行任意命令：</p>
        <CodeBlock code={`nvm exec 22.11 node --version`} />
        <p>你也可以获取该版本可执行文件的安装路径：</p>
        <CodeBlock code={`nvm which 22.11`} />
        <Sub id="usage-aliases" title="特殊默认别名">
          <p>
            作为版本指针（如 “22”、“24.0” 或 “22.11.0”）的替代，你可以在{' '}
            <code>nvm install</code>、<code>nvm use</code>、<code>nvm run</code>、{' '}
            <code>nvm exec</code>、<code>nvm which</code>{' '}
            等命令中使用以下特殊默认别名：
          </p>
          <ul>
            <li>
              <code>node</code>：安装最新版本的{' '}
              <A href="https://nodejs.org/en/">node</A>
            </li>
            <li>
              <code>iojs</code>：安装最新版本的{' '}
              <A href="https://iojs.org/en/">io.js</A>
            </li>
            <li>
              <code>stable</code>：此别名已废弃，仅真正适用于 node v0.12
              及更早版本。目前它是 <code>node</code> 的别名。
            </li>
            <li>
              <code>unstable</code>：此别名指向 node v0.11 ——
              最后一个“不稳定”的 node 版本，因为在 1.0 之后所有 node 版本都是稳定的（在{' '}
              <A href="https://semver.org">SemVer</A>{' '}
              中，版本号传达的是破坏性变更，而非稳定性）。
            </li>
            <li>
              <code>current</code>：当前 shell 中处于活动状态的版本。它<strong>不受</strong>{' '}
              <code>.nvmrc</code> 影响。当你想显式引用活动版本时很有用 —— 例如{' '}
              <code>nvm which current</code>{' '}
              始终打印活动 node 的路径，无论是否存在 .nvmrc 文件。
            </li>
          </ul>
        </Sub>
      </Section>

      <Section id="long-term-support" title="长期支持 (LTS)" kicker="用法">
        <p>
          Node 有一个长期支持（LTS）的{' '}
          <A href="https://github.com/nodejs/Release#release-schedule">时间表</A>。你可以在别名和{' '}
          <code>.nvmrc</code> 文件中使用 <code>lts/*</code> 表示最新的 LTS，使用{' '}
          <code>lts/argon</code> 表示 “argon” 线的 LTS 版本，以此类推。
        </p>
        <p>以下命令均支持 LTS 参数：</p>
        <CodeBlock
          lang="text"
          code={`nvm install  [--lts] [--lts=argon] ['lts/*'] [lts/argon]
nvm uninstall [--lts] [--lts=argon] ['lts/*'] [lts/argon]
nvm use       [--lts] [--lts=argon] ['lts/*'] [lts/argon]
nvm exec      [--lts] [--lts=argon] ['lts/*'] [lts/argon]
nvm run       [--lts] [--lts=argon] ['lts/*'] [lts/argon]
nvm ls-remote [--lts] [--lts=argon] ['lts/*'] [lts/argon]
nvm version-remote [--lts] [--lts=argon] ['lts/*'] [lts/argon]`}
        />
        <Note>
          每当你的本地 nvm 副本连接到 https://nodejs.org
          时，它都会为所有可用的 LTS 线重新创建相应的本地别名。这些别名（存储在{' '}
          <code>$NVM_DIR/alias/lts</code> 下）由 nvm 管理，你不应修改、删除或创建这些文件 ——
          你的更改会被撤销，并且篡改这些文件可能会导致很可能不受支持的 bug。
        </Note>
        <p>要获取最新的 LTS 版本 node 并迁移你已安装的现有包：</p>
        <CodeBlock code={`nvm install --reinstall-packages-from=current 'lts/*'`} />
      </Section>

      <Section id="version-categories" title="版本类别" kicker="用法">
        <p>每个 node 版本都恰好属于以下类别之一：</p>
        <ul>
          <li>
            <code>alpha</code>：Alpha 预发布版本，例如 <code>v27.0.0-alpha.1.0.0</code>
            ，位于某个主版本的首次发布之前
          </li>
          <li>
            <code>lts</code>：在镜像的 <code>index.tab</code> 中标记为 LTS 的版本
          </li>
          <li>
            <code>non-lts</code>：任何其他 node 版本
          </li>
          <li>
            <code>iojs</code>：来自 io.js 镜像的任何 io.js 版本
          </li>
        </ul>
        <p>
          默认情况下，<code>nvm</code> 会从除 <code>alpha</code>{' '}
          以外的每个类别中选择版本，因此 <code>nvm install node</code>、
          <code>nvm install 27</code> 和 <code>nvm ls-remote</code> 永远不会选中或显示
          Alpha 版本。每个选择或列出版本的命令都接受 <code>--only=</code>
          ，后跟一个以逗号分隔的类别列表，以改为从这些类别中选择；Alpha
          版本（即使是精确的版本号）只有在包含 <code>alpha</code> 时才会被选中：
        </p>
        <CodeBlock
          code={`nvm ls-remote --only=alpha
nvm install --only=alpha 27
nvm use --only=alpha,lts,non-lts 27.0.0-alpha.1.0.0`}
        />
        <p>
          要更改默认值，可以在你的 shell profile 等位置将 <code>NVM_ONLY</code>
          设置为同类的列表；<code>--only=</code> 会覆盖它。LTS 选择（<code>--lts</code>、
          <code>--lts=&lt;name&gt;</code> 或 <code>lts/</code>{' '}
          版本）会通过匹配的 <code>lts/</code>{' '}
          别名来选取版本，因此它只会选取 LTS 版本，并且不能与排除了 <code>lts</code> 的{' '}
          <code>--only=</code> 组合使用。
        </p>
        <p>
          别名也可以存储 <code>--only=</code>，因此{' '}
          <code>nvm alias default --only=alpha node</code>{' '}
          会让包括 Alpha 在内的最新已安装 node 版本成为默认版本。
        </p>
        <p>
          区分已安装的 <code>lts</code> 和 <code>non-lts</code> 版本，依据的是{' '}
          <code>nvm</code>{' '}
          每次下载可用版本列表时所记录的 LTS 状态；如果它从未记录过，第一个需要该信息的命令会下载一次该列表。
        </p>
      </Section>

      <Section id="migrating-packages" title="迁移全局包" kicker="用法">
        <Sub id="migrate-while-installing" title="安装时迁移全局包">
          <p>如果你想安装新版本的 Node.js 并从之前的版本迁移 npm 包：</p>
          <CodeBlock code={`nvm install --reinstall-packages-from=node node`} />
          <p>
            这会首先识别你正在从哪个版本迁移包，然后从远程服务器解析要安装的新版本并安装它，最后将
            npm 包从之前的 Node 版本重新安装到新版本。
          </p>
          <p>你也可以这样安装并迁移来自特定 Node 版本的 npm 包：</p>
          <CodeBlock
            code={`nvm install --reinstall-packages-from=5 6
nvm install --reinstall-packages-from=iojs v4.2`}
          />
          <p>
            请注意，重新安装包<strong>显式地不会更新 npm 版本</strong> ——
            这是为了确保 npm 不会被意外升级到新 node 版本下损坏的版本。要同时更新 npm，请添加{' '}
            <code>--latest-npm</code> 标志：
          </p>
          <CodeBlock code={`nvm install --reinstall-packages-from=default --latest-npm 'lts/*'`} />
          <p>或者，你可以随时运行以下命令，在当前 node 版本上获取最新的受支持 npm 版本：</p>
          <CodeBlock code={`nvm install-latest-npm`} />
          <p>
            如果你已经遇到类似 “npm does not support Node.js”
            的错误，你需要：（1）回退到之前的 node 版本；（2）删除新创建的 node 版本；（3）使用{' '}
            <code>--latest-npm</code> 标志重新运行你的 <code>nvm install</code>。
          </p>
        </Sub>
        <Sub id="reinstall-packages-between" title="在已安装版本之间迁移全局包">
          <p>
            <code>--reinstall-packages-from</code> 与 <code>nvm install</code>{' '}
            绑定。要在你已经安装的版本之间迁移全局 npm 包而不重新安装任何东西，请先{' '}
            <code>nvm use</code> 目标版本，再独立运行 <code>nvm reinstall-packages</code>：
          </p>
          <CodeBlock code={`nvm use 22.22.2
nvm reinstall-packages 22.20.0`} />
          <p>
            这会将所有全局包从 22.20.0 重新安装到当前活动版本（22.22.2）中。与{' '}
            <code>--reinstall-packages-from</code> 一样，npm 版本本身不会改变。
          </p>
          <p>
            npm 不会记录全局包是从哪里安装的，因此这两个命令都会按名称和版本从你配置的 npm
            registry 重新安装每个全局包，并且只会重新链接通过 <code>npm link</code>{' '}
            链接的包。从 tarball、git URL 或其他 registry
            安装的全局包，会改为按名称从你的 registry
            获取，因此如果其他人已经在那里发布了该名称和版本，安装的就会是他们的包。请避免使用未在你所配置的
            registry 上发布的全局包。
          </p>
        </Sub>
      </Section>

      <Section id="offline-install" title="离线安装" kicker="用法">
        <p>
          如果你之前下载过某个 node 版本（或者它仍在缓存中），你可以使用{' '}
          <code>--offline</code> 标志在无任何网络访问的情况下安装它：
        </p>
        <CodeBlock code={`nvm install --offline 22.11.0`} />
        <p>
          这会仅使用本地安装的版本和缓存的下载来解析版本，不会尝试下载任何东西。这在隔离网络环境、飞机上，或者你想避免网络延迟时很有用。
        </p>
        <p>
          只有在校验和通过验证之后，下载内容才会被添加到缓存（<code>$NVM_DIR/.cache</code>
          ）中。<code>--offline</code> 不会再次验证缓存的归档文件，因此通过其他方式放入缓存的内容会被原样信任。
        </p>
        <p>
          你可以将 <code>--offline</code> 与 <code>--lts</code>{' '}
          组合，以安装最新的缓存 LTS 版本（只要 LTS 别名已由先前的{' '}
          <code>nvm ls-remote --lts</code> 填充）：
        </p>
        <CodeBlock code={`nvm install --offline --lts`} />
      </Section>

      <Section id="default-packages" title="安装时从文件设置默认全局包" kicker="用法">
        <p>
          如果你有一个默认包列表，希望每次安装新版本时都安装 ——
          只需将包名每行一个添加到文件 <code>$NVM_DIR/default-packages</code>{' '}
          中。你可以添加 npm 在命令行上能接受的任何包参数：
        </p>
        <CodeBlock code={`# $NVM_DIR/default-packages

rimraf
object-inspect@1.0.2
stevemao/left-pad`} />
      </Section>

      <Section id="iojs" title="io.js" kicker="用法">
        <Note type="warn">
          io.js 是 Node.js 的一个分支，创建于 2014 年并于 2015 年合并回来。io.js 发布了
          v1、v2 和 v3 版本线；合并后，node.js 从 v4 开始发布。
        </Note>
        <p>如果你想安装 io.js：</p>
        <CodeBlock code={`nvm install iojs`} />
        <p>如果你想安装新版本的 io.js 并从之前的版本迁移 npm 包：</p>
        <CodeBlock code={`nvm install --reinstall-packages-from=iojs iojs`} />
        <p>适用于 node 的迁移 npm 包的相同指南也适用于 io.js。</p>
      </Section>

      <Section id="system-node" title="系统版本 Node" kicker="用法">
        <p>如果你想使用系统安装的 node 版本，可以使用特殊的默认别名 “system”：</p>
        <CodeBlock code={`nvm use system
nvm run system --version`} />
      </Section>

      <Section id="listing-versions" title="列出版本" kicker="用法">
        <p>如果你想查看安装了哪些版本：</p>
        <CodeBlock code={`nvm ls`} />
        <p>如果你想查看有哪些版本可供安装：</p>
        <CodeBlock code={`nvm ls-remote`} />
      </Section>

      <Section id="pruning-old-versions" title="清理旧版本" kicker="用法">
        <p>
          要清理旧的、未使用的 Node.js 版本，请使用 <code>nvm prune</code>：
        </p>
        <CodeBlock code={`nvm prune`} />
        <p>
          这会卸载所有已安装版本，只保留每个主版本组中的最新版本（<code>v0.x</code>{' '}
          则保留每个次版本组中的最新版本；例如，如果你有 <code>v16.1.0</code> 和{' '}
          <code>v16.2.0</code>，它会保留 <code>v16.2.0</code>），然后向你显示它将要移除的内容，并在删除任何内容之前请求确认。
        </p>
        <ul>
          <li>
            <strong>安全性</strong>：当前活动版本，以及任何别名（包括{' '}
            <code>default</code>）指向的版本，<strong>永远不会</strong>被移除，即使它们不是所在组中的最新版本。
          </li>
          <li>
            <strong>
              <code>.nvmrc</code> 文件
            </strong>
            ：<code>nvm prune</code> 无法知道你的项目 <code>.nvmrc</code>{' '}
            文件需要哪些版本，因此可能会移除其中之一；请先用 <code>--dry-run</code> 预览。
          </li>
          <li>
            <strong>确认</strong>：<code>nvm prune</code> 会列出将要移除的版本，并在删除前请求确认。传入{' '}
            <code>--force</code> 可跳过提示，例如用于脚本中。
          </li>
          <li>
            <strong>全局模块</strong>：如果即将卸载的版本包含全局 npm 模块（随附的{' '}
            <code>npm</code> 和 <code>corepack</code> 除外），<code>nvm prune</code>{' '}
            会发出警告。
          </li>
          <li>
            <strong>预览</strong>：使用 <code>nvm prune --dry-run</code>{' '}
            查看将移除哪些版本，而无需提示或删除任何内容。
          </li>
          <li>
            <strong>保留次版本</strong>：使用 <code>nvm prune --minor</code>{' '}
            来保留每个<strong>次版本</strong>发布组中的最新版本，而不是主版本组。
          </li>
        </ul>
      </Section>

      <Section id="custom-colors" title="自定义颜色" kicker="用法">
        <p>
          你可以设置五种颜色，用于显示版本和别名信息，这些颜色会替换默认颜色。初始颜色为：
          <code>g b y r e</code>。颜色代码：
        </p>
        <div className="color-grid">
          {[
            ['r/R', '红 / 粗体红', '#f85149'],
            ['g/G', '绿 / 粗体绿', '#46d178'],
            ['b/B', '蓝 / 粗体蓝', '#58a6ff'],
            ['c/C', '青 / 粗体青', '#39c5cf'],
            ['m/M', '品红 / 粗体品红', '#d2a8ff'],
            ['y/Y', '黄 / 粗体黄', '#e3b341'],
            ['k/K', '黑 / 粗体黑', '#333a42'],
            ['e/W', '浅灰 / 白', '#d6dee9'],
          ].map(([code, label, color]) => (
            <span className="color-chip" key={code}>
              <i style={{ background: color }} />
              <code>{code}</code>
              <em>{label}</em>
            </span>
          ))}
        </div>
        <CodeBlock code={`nvm set-colors rgBcm`} />
        <Sub id="persisting-custom-colors" title="持久化自定义颜色">
          <p>
            如果你想让自定义颜色在退出 shell 后依然保留，请在你的 shell profile 中导出{' '}
            <code>NVM_COLORS</code> 变量。例如，如果你想使用青色、品红、绿色、粗体红和粗体黄：
          </p>
          <CodeBlock code={`export NVM_COLORS='cmgRY'`} />
        </Sub>
        <Sub id="suppressing-colorized-output" title="抑制彩色输出">
          <p>
            <code>nvm help</code>（或 <code>-h</code> / <code>--help</code>）、
            <code>nvm ls</code>、<code>nvm ls-remote</code> 和 <code>nvm alias</code>{' '}
            通常会产生彩色输出。你可以通过 <code>--no-colors</code>{' '}
            选项（或设置环境变量 <code>TERM=dumb</code>）来禁用颜色：
          </p>
          <CodeBlock code={`nvm ls --no-colors
nvm help --no-colors
TERM=dumb nvm ls`} />
        </Sub>
      </Section>

      <Section id="restore-path" title="恢复 PATH" kicker="用法">
        <p>要恢复你的 PATH，你可以停用它：</p>
        <CodeBlock code={`nvm deactivate`} />
      </Section>

      <Section id="default-node-version" title="设置默认 node 版本" kicker="用法">
        <p>要为任何新 shell 设置要使用的默认 Node 版本，请使用别名 “default”：</p>
        <CodeBlock
          code={`nvm alias default node   # 这指的是最新安装的 node 版本
nvm alias default 22     # 这指的是最新安装的 v22.x 版本 node
nvm alias default 22.11  # 这指的是最新安装的 v22.11.x 版本 node
nvm alias default --lts node     # 这指的是最新安装的 LTS 版本 node
nvm alias default --lts=jod 22   # 这指的是 "jod" LTS 线中最新安装的 v22.x 版本 node`}
        />
        <p>
          nvm 每次下载可用版本列表时，都会记录每个版本的 LTS 状态，因此 <code>--lts</code>{' '}
          别名知道哪些已安装版本是 LTS。
        </p>
      </Section>

      <Section id="mirror" title="使用 node 二进制文件的镜像" kicker="用法">
        <p>要使用 node 二进制文件的镜像，请设置 <code>$NVM_NODEJS_ORG_MIRROR</code>：</p>
        <CodeBlock
          code={`export NVM_NODEJS_ORG_MIRROR=https://nodejs.org/dist
nvm install node

NVM_NODEJS_ORG_MIRROR=https://nodejs.org/dist nvm install 22.11`}
        />
        <p>要使用 io.js 二进制文件的镜像，请设置 <code>$NVM_IOJS_ORG_MIRROR</code>：</p>
        <CodeBlock
          code={`export NVM_IOJS_ORG_MIRROR=https://iojs.org/dist
nvm install iojs-v1.0.3

NVM_IOJS_ORG_MIRROR=https://iojs.org/dist nvm install iojs-v1.0.3`}
        />
        <p>
          某些平台和架构在默认主机上根本没有二进制文件；参见{' '}
          <a href="#platforms-without-official-binaries">没有官方二进制文件的平台</a>。
        </p>
        <p>
          默认情况下，<code>nvm use</code> 不会创建 “current” 符号链接。将{' '}
          <code>$NVM_SYMLINK_CURRENT</code> 设置为 “true” 以启用此行为，这对 IDE
          有时很有用。请注意，在启用此环境变量的情况下在多个 shell 标签页中使用 nvm
          可能会导致竞态条件。
        </p>
        <Sub id="auth-header-to-mirror" title="向镜像传递 Authorization 头">
          <p>
            要向镜像 url 传递 Authorization 头，请设置 <code>$NVM_AUTH_HEADER</code>：
          </p>
          <CodeBlock code={`NVM_AUTH_HEADER="Bearer secret-token" nvm install node`} />
          <p>
            该头只会随指向某个镜像下 URL 的请求发送，绝不会发送给任何其他主机。如果{' '}
            <code>$NVM_NODEJS_ORG_MIRROR</code> 和 <code>$NVM_IOJS_ORG_MIRROR</code>{' '}
            中恰好只设置了一个，则只有该镜像会收到它；如果两者都设置了，则两者都会收到；如果两者都未设置，则由默认镜像（
            <code>https://nodejs.org/dist</code> 和 <code>https://iojs.org/dist</code>
            ）收到。
          </p>
          <p>
            nvm 优先使用的 <code>curl</code> 7.58.0
            及更高版本，会在镜像重定向到另一个主机时丢弃该头。当只有 <code>wget</code>{' '}
            可用时，nvm 只会在重定向仍停留于同一来源（协议、主机和端口）时才让 GNU Wget
            跟随重定向，否则就会失败（因为 <code>wget</code>{' '}
            会把该头发送到那里）；请配合使用会把下载转交给其他主机的镜像的 <code>curl</code>
            。其他 <code>wget</code>（例如 BusyBox
            的）无法被阻止跟随重定向，并会把该头发送到镜像重定向到的任何地方。
          </p>
          <p>
            nvm 会把该头放在配置文件中交给 <code>curl</code> 和 GNU Wget（对于 GNU Wget，是一个同时保存了你的{' '}
            <code>~/.wgetrc</code>{' '}
            副本的私有临时文件），而不是作为命令行参数，因为同一台机器上的其他用户可能读到它。其他{' '}
            <code>wget</code>（例如 BusyBox
            的）不读取任何配置文件，因此在与他人共用的机器上，使用 <code>$NVM_AUTH_HEADER</code>{' '}
            之前请先安装 <code>curl</code>。
          </p>
          <p>
            <code>$NVM_AUTH_HEADER</code> 是向镜像进行身份验证的推荐方式。嵌入在镜像 URL
            本身中的凭据（<code>https://user:password@host/...</code>）同样有效，nvm 会以{' '}
            <code>***@</code> 掩码打印此类 URL。与该头类似，此类 URL 会通过配置交给{' '}
            <code>curl</code>、通过标准输入交给 GNU Wget，而不是作为命令行参数；其他{' '}
            <code>wget</code>（例如 BusyBox
            的）只接受 URL 作为参数，因此在与他人共用的机器上，将凭据放入镜像 URL
            之前请先安装 <code>curl</code>。
          </p>
        </Sub>
      </Section>

      <Section
        id="platforms-without-official-binaries"
        title="没有官方二进制文件的平台"
        kicker="用法"
      >
        <p>
          nodejs.org 并没有为 nvm
          能检测到的每一种平台和架构发布二进制文件。在没有发布的地方，<code>nvm install</code>{' '}
          默认会回退到从源码编译，这很慢并且需要 C++ 工具链（参见{' '}
          <a href="#important-notes">重要说明</a>）；将 <code>$NVM_NO_SOURCE_FALLBACK</code>{' '}
          设置为 <code>1</code> 可以让缺少二进制文件变成错误。
        </p>
        <p>
          <A href="https://unofficial-builds.nodejs.org/download/release/">
            unofficial-builds.nodejs.org
          </A>
          （
          <A href="https://github.com/nodejs/unofficial-builds">nodejs/unofficial-builds</A>
          ）为 Node.js 项目不官方支持的平台发布二进制文件。要使用它们，请将{' '}
          <a href="#mirror">
            <code>$NVM_NODEJS_ORG_MIRROR</code>
          </a>{' '}
          指向它：
        </p>
        <CodeBlock
          code={`export NVM_NODEJS_ORG_MIRROR=https://unofficial-builds.nodejs.org/download/release`}
        />
        <table className="doc-table">
          <thead>
            <tr>
              <th>平台</th>
              <th>nodejs.org 上的二进制文件</th>
              <th>unofficial-builds 上的二进制文件</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['freebsd、openbsd（任何架构）', '无', '无'],
              ['sunos（Solaris、illumos）', 'v13.x 及更早版本', '无'],
              ['linux-x86（32 位）', 'v9.x 及更早版本', 'v8.16.0 到 v21.x'],
              ['linux-armv6l', 'v11.x 及更早版本', 'v8.16.0 到 v22.x'],
              ['linux-armv7l', 'v23.x 及更早版本', '无'],
              ['linux-x64-musl（Alpine）', '仅 v24.20.0+ 和 v26.8.0+', 'v8.16.0 及更高版本'],
              ['linux-arm64-musl（Alpine）', '无', 'v20.20.1 及更高版本'],
              ['linux-loong64', '无', 'v18.18.0 及更高版本'],
              ['linux-riscv64', '无', 'v17.7.1 到 v26.0.0'],
              ['win-x86（32 位）', 'v22.x 及更早版本', '无'],
            ].map((row) => (
              <tr key={row[0]}>
                {row.map((cell, i) => (
                  <td key={i}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          两个主机都不是无缝覆盖的，并且都随时间变化；每个主机根目录下的{' '}
          <code>index.tab</code> 才是权威依据。在两者都没有二进制文件的地方，
          <code>nvm install</code>{' '}
          会从源码编译，但在非 WSL 的 Windows 上 nvm 无法构建；在 FreeBSD 和 OpenBSD
          上，它会跳过下载，直接使用源码。Alpine 有专门的一节：
          <a href="#alpine-linux">在 Alpine Linux 上安装 nvm</a>。
        </p>
      </Section>

      <Section id="nvmrc" title=".nvmrc" kicker="用法">
        <p>
          你可以在项目根目录（或任何父目录）中创建一个包含 node 版本号的{' '}
          <code>.nvmrc</code> 文件。之后，如果没有在命令行提供版本，<code>nvm use</code>、{' '}
          <code>nvm install</code> 和 <code>nvm which</code> 会使用 .nvmrc
          中指定的版本；如果也没有找到 .nvmrc，它们会以状态 <code>127</code> 退出。（
          <code>nvm exec</code> 和 <code>nvm run</code>{' '}
          遵循相同的查找规则，但目前如果两者都无法解析，会回退到活动 node ——
          请将该回退视为未定义行为；如果你需要可预测的脚本，请传入显式版本。）如果你想要当前活动版本，请显式传入{' '}
          <code>current</code>（例如 <code>nvm which current</code>）。
        </p>
        <p>
          例如，要让 nvm 默认使用最新的 22.11 版本、最新的 LTS 版本，或当前目录的最新 node
          版本：
        </p>
        <CodeBlock
          code={`$ echo "22.11" > .nvmrc

$ echo "lts/*" > .nvmrc # 默认使用最新的 LTS 版本

$ echo "node" > .nvmrc # 默认使用最新版本`}
        />
        <Note>
          注意这些示例假定使用 POSIX 兼容 shell 版本的 <code>echo</code>
          。如果你使用 Windows <code>cmd</code> 开发环境，例如 .nvmrc
          文件用于配置远程 Linux 部署，那么请记住双引号会被复制进文件导致其无效，请删除它们。
        </Note>
        <p>然后当你运行 nvm use：</p>
        <CodeBlock
          lang="terminal"
          code={`$ nvm use
Found '/path/to/project/.nvmrc' with version <22.11>
Now using node v22.11.0 (npm v10.9.0)`}
        />
        <p>
          运行 <code>nvm install</code> 也会切换到正确的版本，但如果正确的 node
          版本尚未安装，它会为你安装它：
        </p>
        <CodeBlock
          lang="terminal"
          code={`$ nvm install
Found '/path/to/project/.nvmrc' with version <22.11>
Downloading and installing node v22.11.0...
Downloading https://nodejs.org/dist/v22.11.0/node-v22.11.0-linux-x64.tar.xz...
#################################################################################### 100.0%
Computing checksum with sha256sum
Checksums matched!
Now using node v22.11.0 (npm v10.9.0)`}
        />
        <p>
          这些命令会从当前目录向上遍历目录结构以查找 <code>.nvmrc</code>{' '}
          文件。换句话说，在带有 .nvmrc 的目录的任何子目录中运行它们，都会使用该文件。
        </p>
        <p>
          .nvmrc 文件的内容<strong>必须</strong>精确包含一个{' '}
          <code>{"<version>"}</code>，后跟一个换行符。文件也可以有注释：注释分隔符是{' '}
          <code>#</code>，它及其后的任何文本，以及空行和前导/尾随空白，在解析时都会被忽略。任何其他控制字符（制表符除外）都会使该文件无效。
        </p>
        <p>
          使用{' '}
          <code>=</code>{' '}
          的键值对也是允许的且会被忽略，但保留供将来使用，未来可能会导致验证错误。
        </p>
        <p>
          运行 <A href="https://npmjs.com/nvmrc">npx nvmrc</A> 来验证 .nvmrc
          文件。如果该工具的结果与 nvm 不一致，则其中之一有 bug —— 请提交问题。
        </p>
      </Section>

      <Section id="shell-integration" title="更深度的 Shell 集成" kicker="用法">
        <p>
          你可以使用 <A href="https://github.com/iamogbz/nvshim">nvshim</A>{' '}
          来为 <code>node</code>、<code>npm</code> 和 <code>npx</code>{' '}
          二进制文件创建 shim，以便自动使用当前目录中的 nvm 配置。nvshim{' '}
          <strong>不受</strong> nvm 维护者支持，请向 nvshim 团队报告问题。
        </p>
        <p>
          如果你偏好更轻量的解决方案，以下方法由 nvm 用户贡献。它们<strong>不受</strong> nvm
          维护者支持。不过，官方接受更多示例的 pull request。
        </p>
        <Sub id="auto-nvm-use" title="在包含 .nvmrc 的目录中自动调用 nvm use">
          <p>
            在你的 profile（<code>~/.bash_profile</code>、<code>~/.bash_login</code>、
            <code>~/.zshrc</code>、<code>~/.profile</code> 或 <code>~/.bashrc</code>
            ）中，当你进入新目录时添加以下内容以执行 <code>nvm use</code>：
          </p>
          <Mini title="bash">
            <p>
              将以下内容放在你的 <code>$HOME/.bashrc</code> 末尾。该别名会从你的当前目录向上“搜索”，以检测
              .nvmrc 文件。如果找到，它会切换到该版本；如果没有，它会使用默认版本。
            </p>
            <CodeBlock lang="bash" code={BASH_CDNVM} />
            <p>
              如果已有其他东西定义了 <code>cd</code> 函数，<code>command cd</code>{' '}
              会跳过它。例如，<A href="https://rvm.io">rvm</A>{' '}
              就是这样来切换 ruby 版本的；要让它继续工作，请将{' '}
              <code>command cd "$@"</code> 替换为 <code>__zsh_like_cd cd "$@"</code>。
            </p>
          </Mini>
          <Mini title="zsh">
            <p>
              当找到 .nvmrc 时，该 shell 函数会安装（如果需要）并 <code>nvm use</code>{' '}
              指定的 Node 版本，否则 <code>nvm use default</code>。将此代码放在你的{' '}
              <code>$HOME/.zshrc</code> 中（放在 nvm 初始化之后），保存后运行{' '}
              <code>source ~/.zshrc</code> 以重新加载配置。
            </p>
            <CodeBlock lang="zsh" code={ZSH_LOAD_NVMRC} />
          </Mini>
          <Mini title="fish">
            <p>这要求你已经安装了 bass。</p>
            <CodeBlock lang="fish" code={FISH_NVM} />
            <CodeBlock lang="fish" code={FISH_LOAD} />
          </Mini>
        </Sub>
      </Section>
    </>
  )
}
