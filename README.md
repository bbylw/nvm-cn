<a href="https://github.com/nvm-sh/logos">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/nvm-sh/logos/HEAD/nvm-logo-white.svg" />
    <img src="https://raw.githubusercontent.com/nvm-sh/logos/HEAD/nvm-logo-color.svg" height="50" alt="nvm project logo" />
  </picture>
</a>


# Node Version Manager [![Tests](https://github.com/nvm-sh/nvm/actions/workflows/tests-fast.yml/badge.svg?branch=master)][3] [![nvm version](https://img.shields.io/badge/version-v0.42.0-yellow.svg)][4] [![CII Best Practices](https://bestpractices.dev/projects/684/badge)](https://bestpractices.dev/projects/684)

<!-- 要更新本目录，请确保已运行 `npm install` 然后运行 `npm run doctoc` -->
<!-- START doctoc generated TOC please keep comment here to allow auto update -->
<!-- DON'T EDIT THIS SECTION, INSTEAD RE-RUN doctoc TO UPDATE -->
## 目录

- [简介](#intro)
- [关于](#about)
- [安装与更新](#installing-and-updating)
  - [安装与更新脚本](#install--update-script)
    - [补充说明](#additional-notes)
    - [在 Docker 中安装](#installing-in-docker)
      - [在 Docker 中安装用于 CI/CD 任务](#installing-in-docker-for-cicd-jobs)
    - [Linux 故障排除](#troubleshooting-on-linux)
    - [macOS 故障排除](#troubleshooting-on-macos)
    - [Ansible](#ansible)
  - [验证安装](#verify-installation)
  - [重要说明](#important-notes)
  - [使用 Git 安装](#git-install)
  - [手动安装](#manual-install)
  - [手动升级](#manual-upgrade)
- [用法](#usage)
  - [长期支持 (LTS)](#long-term-support)
  - [版本类别](#version-categories)
  - [安装时迁移全局包](#migrating-global-packages-while-installing)
  - [在已安装版本之间迁移全局包](#migrating-global-packages-between-installed-versions)
  - [离线安装](#offline-install)
  - [安装时从文件设置默认全局包](#default-global-packages-from-file-while-installing)
  - [io.js](#iojs)
  - [系统版本 Node](#system-version-of-node)
  - [列出版本](#listing-versions)
  - [清理旧版本](#pruning-old-versions)
  - [自定义颜色](#setting-custom-colors)
    - [持久化自定义颜色](#persisting-custom-colors)
    - [抑制彩色输出](#suppressing-colorized-output)
  - [恢复 PATH](#restoring-path)
  - [设置默认 node 版本](#set-default-node-version)
  - [使用 node 二进制文件的镜像](#use-a-mirror-of-node-binaries)
    - [向镜像传递 Authorization 头](#pass-authorization-header-to-mirror)
  - [没有官方二进制文件的平台](#platforms-without-official-binaries)
  - [.nvmrc](#nvmrc)
  - [更深度的 Shell 集成](#deeper-shell-integration)
    - [在包含 .nvmrc 文件的目录中自动调用 nvm use](#calling-nvm-use-automatically-in-a-directory-with-a-nvmrc-file)
      - [bash](#bash)
      - [zsh](#zsh)
      - [fish](#fish)
- [运行测试](#running-tests)
- [环境变量](#environment-variables)
- [Bash 补全](#bash-completion)
  - [用法](#usage-1)
- [兼容性问题](#compatibility-issues)
- [在 Alpine Linux 上安装 nvm](#installing-nvm-on-alpine-linux)
  - [Alpine Linux 3.13+](#alpine-linux-313)
  - [Alpine Linux 3.5 - 3.12](#alpine-linux-35---312)
- [卸载 / 移除](#uninstalling--removal)
  - [手动卸载](#manual-uninstall)
- [用于开发环境的 Docker](#docker-for-development-environment)
- [问题](#problems)
- [macOS 故障排除](#macos-troubleshooting)
- [WSL 故障排除](#wsl-troubleshooting)
- [维护者](#maintainers)
- [项目支持](#project-support)
- [企业支持](#enterprise-support)
- [许可证](#license)
- [版权声明](#copyright-notice)

<!-- END doctoc generated TOC please keep comment here to allow auto update -->

<a id="intro"></a>
## 简介

`nvm` 允许你通过命令行快速安装和使用不同版本的 [node](https://nodejs.org)。

**示例：**
```sh
$ nvm install 24
Now using node v24.14.0 (npm v11.9.0)
$ node -v
v24.14.0
$ nvm use 22
Now using node v22.22.1 (npm v10.9.4)
$ node -v
v22.22.1
$ nvm use 20
Now using node v20.20.1 (npm v10.8.2)
$ node -v
v20.20.1
```

就这么简单！


<a id="about"></a>
## 关于
nvm 是一个 [node.js](https://nodejs.org/en/) 的版本管理器，设计为按用户安装、按 shell 调用。`nvm` 适用于任何符合 POSIX 标准的 shell（sh、[dash](https://git.kernel.org/pub/scm/utils/dash/dash.git)、[ksh](https://github.com/ksh93/ksh)、[zsh](https://www.zsh.org)、[bash](https://www.gnu.org/software/bash/)），尤其支持以下平台：unix、[macOS](https://www.apple.com/macos/) 和 [Windows WSL](https://github.com/nvm-sh/nvm#important-notes)。

<a id="installation-and-update"></a>
<a id="install-script"></a>
<a id="installing-and-updating"></a>
## 安装与更新

<a id="install--update-script"></a>
### 安装与更新脚本

要**安装**或**更新** nvm，你应该运行 [安装脚本][2]。为此，你可以手动下载并运行该脚本，或者使用以下 [cURL](https://curl.se) 或 [Wget](https://www.gnu.org/software/wget/) 命令：
```sh
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.42.0/install.sh | bash
```
```sh
wget -qO- https://raw.githubusercontent.com/nvm-sh/nvm/v0.42.0/install.sh | bash
```

运行以上任一命令都会下载一个脚本并运行它。该脚本会将 nvm 仓库克隆到 `~/.nvm`，并尝试将下面片段中的 source 行添加到正确的 profile 文件（`~/.bashrc`、`~/.bash_profile`、`~/.bash_login`、`~/.zshrc` 或 `~/.profile`）中。如果你发现安装脚本更新了错误的 profile 文件，请设置 `$PROFILE` 环境变量为 profile 文件的路径，然后重新运行安装脚本。

<a id="profile_snippet"></a>
```sh
export NVM_DIR="$([ -z "${XDG_CONFIG_HOME-}" ] && printf %s "${HOME}/.nvm" || printf %s "${XDG_CONFIG_HOME}/nvm")"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh" # This loads nvm
```

<a id="additional-notes"></a>
#### 补充说明

- 如果环境变量 `$XDG_CONFIG_HOME` 存在，nvm 文件会被放置到该目录下。

- 你可以在上述脚本末尾加上 `--no-use`，以推迟使用 `nvm`，直到你手动 [`use`](#usage) 它：

```sh
export NVM_DIR="$([ -z "${XDG_CONFIG_HOME-}" ] && printf %s "${HOME}/.nvm" || printf %s "${XDG_CONFIG_HOME}/nvm")"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh" --no-use # This loads nvm, without auto-using the default version
```

- 你可以使用 `NVM_SOURCE`、`NVM_DIR`、`PROFILE` 和 `NODE_VERSION` 变量来自定义安装来源、目录、profile 和版本。
例如：`curl ... | NVM_DIR="path/to/nvm"`。请确保 `NVM_DIR` 末尾不包含斜杠。

- 安装程序可以使用 [`git`](https://git-scm.com/)、`curl` 或 `wget` 来下载 `nvm`，具体取决于哪个可用。

- 你可以指示安装程序不要编辑你的 shell 配置（例如，如果你已经通过 [zsh nvm 插件](https://github.com/ohmyzsh/ohmyzsh/tree/master/plugins/nvm) 获取补全），方法是在运行 `install.sh` 脚本之前设置 `PROFILE=/dev/null`。下面是一个一行命令的示例：`PROFILE=/dev/null bash -c 'curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.42.0/install.sh | bash'`

<a id="installing-in-docker"></a>
#### 在 Docker 中安装

当以非交互式 shell 调用 bash 时（例如在 [Docker](https://www.docker.com) 容器中），任何常规的 profile 文件都不会被加载。为了像平常一样使用 `nvm`、`node` 和 [`npm`](https://www.npmjs.com)，你可以指定特殊的 `BASH_ENV` 变量，bash 在非交互式调用时会加载它。

```Dockerfile
# Use bash for the shell
SHELL ["/bin/bash", "-o", "pipefail", "-c"]

# Create a script file sourced by both interactive and non-interactive bash shells
ENV BASH_ENV="${HOME:-/root}/.bash_env"
RUN touch "${BASH_ENV}"
RUN echo '. "${BASH_ENV}"' >> ~/.bashrc

# Download and install nvm
RUN curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.42.0/install.sh | PROFILE="${BASH_ENV}" bash
RUN echo node > .nvmrc
RUN nvm install
```

<a id="installing-in-docker-for-cicd-jobs"></a>
##### 在 Docker 中安装用于 CI/CD 任务

更健壮，适用于 CI/CD 任务。可以在交互式和非交互式容器中运行。
参见 https://github.com/nvm-sh/nvm/issues/3531。

```Dockerfile
FROM ubuntu:latest
ARG NODE_VERSION=20

# install curl
RUN apt update && apt install curl -y

# install nvm
RUN curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.42.0/install.sh | bash

# set env
ENV NVM_DIR="${HOME:-/root}/.nvm"

# install node
RUN bash -c "source $NVM_DIR/nvm.sh && nvm install $NODE_VERSION"

# set ENTRYPOINT for reloading nvm-environment
ENTRYPOINT ["bash", "-c", "source $NVM_DIR/nvm.sh && exec \"$@\"", "--"]

# set cmd to bash
CMD ["/bin/bash"]

```

此示例默认安装 nodejs 20.x.y 版本。你也可以很容易地通过 docker build 参数覆盖版本，例如：
```
docker build -t nvmimage --build-arg NODE_VERSION=19 .
```

镜像创建后，你可以交互式启动容器并运行命令，例如：
```
docker run --rm -it nvmimage

root@0a6b5a237c14:/# nvm -v
0.42.0

root@0a6b5a237c14:/# node -v
v19.9.0

root@0a6b5a237c14:/# npm -v
9.6.3
```

非交互式示例：
```
user@host:/tmp/test $ docker run --rm -it nvmimage node -v
v19.9.0
user@host:/tmp/test $ docker run --rm -it nvmimage npm -v
9.6.3
```

<a id="troubleshooting-on-linux"></a>
#### Linux 故障排除

在 [Linux](https://www.kernel.org) 上，运行安装脚本后，如果你得到 `nvm: command not found`，或者在输入 `command -v nvm` 后终端没有任何反馈，只需关闭当前终端，打开一个新终端，然后再次尝试验证即可。
或者，你可以在命令行上为不同的 shell 运行以下命令：

*bash*：`source ~/.bashrc`

*zsh*：`source ~/.zshrc`

*ksh*：`. ~/.profile`

这些命令应该能识别 `nvm` 命令。

<a id="troubleshooting-on-macos"></a>
#### macOS 故障排除

自 OS X 10.9 起，`/usr/bin/git` 已由 [Xcode](https://developer.apple.com/xcode/) 命令行工具预设，这意味着我们无法正确检测 Git 是否已安装。在运行安装脚本之前，你需要手动安装 Xcode 命令行工具，否则会失败。（参见 [#1782](https://github.com/nvm-sh/nvm/issues/1782)）

如果在运行安装脚本后得到 `nvm: command not found`，可能是以下原因之一：

  - 自 macOS 10.15 起，默认 shell 是 `zsh`，nvm 会查找 `.zshrc` 来更新，但默认并未安装。使用 `touch ~/.zshrc` 创建一个，然后重新运行安装脚本。

  - 如果你使用 bash（之前的默认 shell），你的系统可能没有设置该命令的 `.bash_profile`、`.bash_login` 或 `.bashrc` 文件。使用 `touch ~/.bash_profile` 或 `touch ~/.bashrc` 创建其中一个，然后重新运行安装脚本。接着，运行 `. ~/.bash_profile` 或 `. ~/.bashrc` 来识别 `nvm` 命令。

  - 你之前使用过 `bash`，但安装了 `zsh`。你需要手动将[这些行](#manual-install)添加到 `~/.zshrc` 并运行 `. ~/.zshrc`。

  - 你可能需要重启终端实例或运行 `. ~/.nvm/nvm.sh`。重启终端/打开新标签页或窗口，或者运行 source 命令都会加载该命令和新的配置。

  - 如果以上没有帮助，你可能需要重启终端实例。尝试在终端中打开新标签页/窗口并重试。

如果上述方法没有解决问题，你可以尝试以下操作：

  - 如果你使用 bash，可能是你的 `.bash_profile`（或 `~/.bash_login`，或 `~/.profile`）没有正确加载你的 `~/.bashrc`。你可以通过添加 `source ~/<你的_profile文件>` 到其中，或者按照下面的下一步来修复。

  - 尝试将[安装部分的片段](#profile_snippet)（用于查找正确的 nvm 目录并加载 nvm）添加到你常用的 profile（`~/.bash_profile`、`~/.bash_login`、`~/.zshrc`、`~/.profile` 或 `~/.bashrc`）中。

  - 有关此问题及可能的解决方法，请[参见此处](https://github.com/nvm-sh/nvm/issues/576)

**注意**：对于搭载 Apple Silicon 芯片的 Mac，node 自 v16.0.0 起开始提供 **arm64** 架构的 Darwin 包，并从 v14.17.0 起在从源码编译时提供实验性 **arm64** 支持。如果你在使用 `nvm` 安装 node 时遇到问题，你可能需要更新到这些版本或更高版本。

<a id="ansible"></a>
#### Ansible

你可以使用一个任务：

```yaml
- name: Install nvm
  ansible.builtin.shell: >
    curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.42.0/install.sh | bash
  args:
    creates: "{{ ansible_facts.env.HOME }}/.nvm/nvm.sh"
```

<a id="verify-installation"></a>
### 验证安装

要验证 nvm 是否已安装，执行：

```sh
command -v nvm
```

如果安装成功，应该输出 `nvm`。请注意 `which nvm` 不会生效，因为 `nvm` 是一个被 source 的 shell 函数，而不是可执行二进制文件。

**注意：** 在 Linux 上，运行安装脚本后，如果你得到 `nvm: command not found`，或者在输入 `command -v nvm` 后终端没有任何反馈，只需关闭当前终端，打开一个新终端，然后再次尝试验证即可。

<a id="important-notes"></a>
### 重要说明

如果你运行的系统没有可用的预打包二进制文件，这意味着你将要从源码安装 node 或 [io.js](https://iojs.org)，你需要确保系统有 C++ 编译器。对于 OS X，Xcode 可以胜任；对于基于 [Debian](https://www.debian.org)/[Ubuntu](https://ubuntu.com) 的 GNU/Linux，`build-essential` 和 `libssl-dev` 包可以胜任。

**注意：** `nvm` 在某些情况下也支持 Windows。它应该能通过 WSL（Windows 子系统 Linux）工作，具体取决于 WSL 的版本。它也应该能与 [Git Bash](https://gitforwindows.org/)（[MSYS](https://www.msys2.org/)）或 [Cygwin](https://cygwin.com) 一起工作。除此之外，Windows 上有几个替代方案，它们既不受我们支持，也不是由我们开发的：

  - [nvm-windows](https://github.com/coreybutler/nvm-windows)
  - [nodist](https://github.com/marcelklehr/nodist)
  - [nvs](https://github.com/jasongin/nvs)

**注意：** 使用 Cygwin 时，请通过 [Cygwin 的安装程序](https://cygwin.com/install.html) 安装 `curl` 包。在你的 Cygwin 终端中运行 `command -v curl`，确保它指向 Cygwin 的 `curl`（例如 `/usr/bin/curl`），而不是某个 Windows 可执行文件。Windows 版本的 `curl` 可能无法将下载内容写入 Cygwin 路径（参见 [#2515](https://github.com/nvm-sh/nvm/issues/2515)）。

**注意：** `nvm` 也不支持 [Fish]（参见 [#303](https://github.com/nvm-sh/nvm/issues/303)）。存在几个替代方案，它们既不受我们支持，也不是由我们开发的：

  - [bass](https://github.com/edc/bass) 允许你在 fish shell 中使用为 Bash 编写的工具
  - [fast-nvm-fish](https://github.com/brigand/fast-nvm-fish) 仅适用于版本号（而非别名），但不会明显拖慢你的 shell 启动速度
  - [plugin-nvm](https://github.com/derekstavis/plugin-nvm) 是 [Oh My Fish](https://github.com/oh-my-fish/oh-my-fish) 的插件，使 nvm 及其补全在 fish shell 中可用
  - [nvm.fish](https://github.com/jorgebucaran/nvm.fish) - 你会爱上的 Node.js 版本管理器，专为 Fish 打造
  - [fish-nvm](https://github.com/FabioAntunes/fish-nvm) - 围绕 nvm 的 fish 封装，会延迟加载 nvm 直到真正使用。

**注意：** 我们在 [FreeBSD](https://www.freebsd.org) 上仍有一些问题，因为 FreeBSD 没有官方的预构建二进制文件，而且从源码编译可能需要[补丁](https://www.freshports.org/www/node/files/patch-deps_v8_src_base_platform_platform-posix.cc)；请参见问题单：

  - [[#900] [Bug] node on FreeBSD may need to be patched](https://github.com/nvm-sh/nvm/issues/900)
  - [nodejs/node#3716](https://github.com/nodejs/node/issues/3716)

**注意：** 在 OS X 上，如果你没有安装 Xcode 并且不想下载约 4.3GB 的文件，你可以安装 `Command Line Tools`。你可以查看这篇博客文章了解如何操作：

  - [How to Install Command Line Tools in OS X Mavericks & Yosemite (Without Xcode)](https://osxdaily.com/2014/02/12/install-command-line-tools-mac-os-x/)

**注意：** 在 OS X 上，如果你有/曾经安装过“系统”node 并且想要全局安装模块，请记住：

  - 使用 `nvm` 时，你不需要 `sudo` 来通过 `npm -g` 全局安装模块，因此不要执行 `sudo npm install -g grunt`，而是执行 `npm install -g grunt`
  - 如果你有 `~/.npmrc` 文件，请确保它不包含任何 `prefix` 设置（这与 `nvm` 不兼容）
  - 你可以（但不应该？）保留之前的“系统”node 安装，但 `nvm` 只对你的用户账户（用于安装 nvm 的那个）可用。这可能会导致版本不匹配，因为其他用户会使用 `/usr/local/lib/node_modules/*`，而你的用户账户使用 `~/.nvm/versions/node/vX.X.X/lib/node_modules/*`

[Homebrew](https://brew.sh) 安装不受支持。如果你在使用 homebrew 安装的 `nvm` 时遇到问题，请先 `brew uninstall` 它，然后按照下面的说明安装，再提交问题。

**注意：** 如果你使用 `zsh`，你可以很容易地将 `nvm` 安装为 zsh 插件。安装 [`zsh-nvm`](https://github.com/lukechilds/zsh-nvm) 并运行 `nvm upgrade` 来升级（[你可以设置](https://github.com/lukechilds/zsh-nvm#auto-use) `NVM_AUTO_USE=true` 让它自动检测并使用 `.nvmrc` 文件）。

**注意：** Git v1.7 之前的版本在通过 https 协议从 [GitHub](https://github.com) 克隆 `nvm` 源码时可能会遇到问题，并且 git v1.6 之前的行为也不同，而 [v1.17.10](https://github.com/git/git/commit/5a7d5b683f869d3e3884a89775241afa515da9e7) 之前的 git 无法克隆标签，因此所需的 git 最低版本是 v1.7.10。如果你对我们提到的这个问题感兴趣，请参阅 GitHub 的 [HTTPS 克隆错误](https://help.github.com/articles/https-cloning-errors/) 文章。

<a id="git-install"></a>
### 使用 Git 安装

如果你安装了 `git`（需要 git v1.7.10+）：

1. 在你用户配置的根目录克隆此仓库
    - 从任意位置执行 `cd ~/`，然后 `git clone https://github.com/nvm-sh/nvm.git .nvm`
1. `cd ~/.nvm` 并使用 `git checkout v0.42.0` 检出最新版本
1. 通过从你的 shell 中 source 它来激活 `nvm`：`. ./nvm.sh`

现在将以下行添加到你的 `~/.bashrc`、`~/.profile` 或 `~/.zshrc` 文件中，以便在登录时自动 source 它：
（你可能需要将上述多个文件都添加）

```sh
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"  # This loads nvm
[ -s "$NVM_DIR/bash_completion" ] && \. "$NVM_DIR/bash_completion"  # This loads nvm bash_completion
```

<a id="manual-install"></a>
### 手动安装

对于完全手动安装，执行以下行先将 `nvm` 仓库克隆到 `$HOME/.nvm`，然后加载 `nvm`：

```sh
export NVM_DIR="$HOME/.nvm" && (
  git clone https://github.com/nvm-sh/nvm.git "$NVM_DIR"
  cd "$NVM_DIR"
  git checkout `git describe --abbrev=0 --tags --match "v[0-9]*" $(git rev-list --tags --max-count=1)`
) && \. "$NVM_DIR/nvm.sh"
```

现在将以下行添加到你的 `~/.bashrc`、`~/.profile` 或 `~/.zshrc` 文件中，以便在登录时自动 source 它：
（你可能需要将上述多个文件都添加）

```sh
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh" # This loads nvm
[ -s "$NVM_DIR/bash_completion" ] && \. "$NVM_DIR/bash_completion"  # This loads nvm bash_completion
```

<a id="manual-upgrade"></a>
### 手动升级

使用 `git` 手动升级（需要 git v1.7.10+）：

1. 切换到 `$NVM_DIR`
1. 拉取最新更改
1. 检出最新版本
1. 激活新版本

```sh
(
  cd "$NVM_DIR"
  git fetch --tags origin
  git checkout `git describe --abbrev=0 --tags --match "v[0-9]*" $(git rev-list --tags --max-count=1)`
) && \. "$NVM_DIR/nvm.sh"
```

<a id="usage"></a>
## 用法

要下载、编译并安装最新版本的 node，执行：

```sh
nvm install node # "node" 是 latest 版本的别名
```

要安装特定版本的 node：

```sh
nvm install 22.11.0 # 或 24.0.0 等
```

要设置一个别名：

```sh
nvm alias my_alias v22.11.0
```
请确保你的别名不包含任何空格或斜杠。

第一个安装的版本会成为默认版本。新的 shell 会以默认的 node 版本启动（例如，`nvm alias default`）。

你可以使用 `ls-remote` 列出可用版本：

```sh
nvm ls-remote
```

要隐藏低于某个版本的版本，请使用 `--min=`，或者在你的 shell profile 等位置将 `NVM_MIN` 设置为同类的版本；`--min=` 会覆盖它。`nvm install` 和 `nvm version-remote` 也接受它，并且会失败而不是选择一个低于它的版本：

```sh
nvm ls-remote --min=20
nvm ls-remote --only=lts --min=v18.2
```

当没有给出任何版本或 `--lts` 过滤条件时，该列表还会标记 `node` 别名将会安装的版本，以及你自己的每一个别名会解析到的版本。每种标注总是从同一列开始，因此输出可以用 `cut -c` 或类似工具来截取：

```
        v20.9.0   (Latest LTS: Iron)                        (Aliases: work)
        v21.0.0
        v21.1.0
        v21.2.0                            (Latest: node)   (Aliases: default)
```

然后在任何新的 shell 中直接使用已安装的版本：

```sh
nvm use node
```

或者你可以直接运行它：

```sh
nvm run node --version
```

或者，你可以在子 shell 中以所需的 node 版本运行任意命令：

```sh
nvm exec 22.11 node --version
```

你也可以获取该版本可执行文件的安装路径：

```sh
nvm which 22.11
```

作为版本指针（如 "22"、"24.0" 或 "22.11.0"）的替代，你可以在 `nvm install`、`nvm use`、`nvm run`、`nvm exec`、`nvm which` 等命令中使用以下特殊默认别名：

  - `node`：安装最新版本的 [`node`](https://nodejs.org/en/)
  - `iojs`：安装最新版本的 [`io.js`](https://iojs.org/en/)
  - `stable`：此别名已废弃，仅真正适用于 `node` `v0.12` 及更早版本。目前它是 `node` 的别名。
  - `unstable`：此别名指向 `node` `v0.11` —— 最后一个“不稳定”的 node 版本，因为在 1.0 之后，所有 node 版本都是稳定的。（在 [SemVer](https://semver.org) 中，版本号传达的是破坏性变更，而非稳定性）。
  - `current`：当前 shell 中处于活动状态的版本（即 `node` 通过 `$PATH` 解析到的版本）。它**不受** `.nvmrc` 影响。当你想显式引用活动版本时很有用 —— 例如 `nvm which current` 始终打印活动 `node` 的路径，无论是否存在 `.nvmrc` 文件。

<a id="long-term-support"></a>
### 长期支持 (LTS)

Node 有一个长期支持（LTS）的[时间表](https://github.com/nodejs/Release#release-schedule)。你可以在别名和 `.nvmrc` 文件中使用 `lts/*` 表示最新的 LTS，使用 `lts/argon` 表示“argon”线的 LTS 版本，以此类推。此外，以下命令支持 LTS 参数：

  - `nvm install --lts` / `nvm install --lts=argon` / `nvm install 'lts/*'` / `nvm install lts/argon`
  - `nvm uninstall --lts` / `nvm uninstall --lts=argon` / `nvm uninstall 'lts/*'` / `nvm uninstall lts/argon`
  - `nvm use --lts` / `nvm use --lts=argon` / `nvm use 'lts/*'` / `nvm use lts/argon`
  - `nvm exec --lts` / `nvm exec --lts=argon` / `nvm exec 'lts/*'` / `nvm exec lts/argon`
  - `nvm run --lts` / `nvm run --lts=argon` / `nvm run 'lts/*'` / `nvm run lts/argon`
  - `nvm ls-remote --lts` / `nvm ls-remote --lts=argon` `nvm ls-remote 'lts/*'` / `nvm ls-remote lts/argon`
  - `nvm version-remote --lts` / `nvm version-remote --lts=argon` / `nvm version-remote 'lts/*'` / `nvm version-remote lts/argon`

每当你的本地 `nvm` 副本连接到 https://nodejs.org 时，它都会为所有可用的 LTS 线重新创建相应的本地别名。这些别名（存储在 `$NVM_DIR/alias/lts` 下）由 `nvm` 管理，你不应修改、删除或创建这些文件 —— 你的更改会被撤销，并且篡改这些文件可能会导致很可能不受支持的 bug。

要获取最新的 LTS 版本 node 并迁移你已安装的现有包，使用：

```sh
nvm install --reinstall-packages-from=current 'lts/*'
```

<a id="version-categories"></a>
### 版本类别

每个 node 版本都恰好属于以下类别之一：

  - `alpha`：Alpha 预发布版本，例如 `v27.0.0-alpha.1.0.0`，位于某个主版本的首次发布之前
  - `lts`：在镜像的 `index.tab` 中标记为 LTS 的版本
  - `non-lts`：任何其他 node 版本
  - `iojs`：来自 io.js 镜像的任何 io.js 版本

默认情况下，`nvm` 会从除 `alpha` 以外的每个类别中选择版本，因此 `nvm install node`、`nvm install 27` 和 `nvm ls-remote` 永远不会选中或显示 Alpha 版本。每个选择或列出版本的命令都接受 `--only=`，后跟一个以逗号分隔的类别列表，以改为从这些类别中选择；Alpha 版本（即使是精确的版本号）只有在包含 `alpha` 时才会被选中：

```sh
nvm ls-remote --only=alpha
nvm install --only=alpha 27
nvm use --only=alpha,lts,non-lts 27.0.0-alpha.1.0.0
```

要更改默认值，可以在你的 shell profile 等位置将 `NVM_ONLY` 设置为同类的列表；`--only=` 会覆盖它。LTS 选择（`--lts`、`--lts=<name>` 或 `lts/` 版本）会通过匹配的 `lts/` 别名来选取版本，因此它只会选取 LTS 版本，并且不能与排除了 `lts` 的 `--only=` 组合使用。

别名也可以存储 `--only=`，因此 `nvm alias default --only=alpha node` 会让包括 Alpha 在内的最新已安装 node 版本成为默认版本。

区分已安装的 `lts` 和 `non-lts` 版本，依据的是 `nvm` 每次下载可用版本列表时所记录的 LTS 状态；如果它从未记录过，第一个需要该信息的命令会下载一次该列表。

<a id="migrating-global-packages-while-installing"></a>
### 安装时迁移全局包

如果你想安装新版本的 Node.js 并从之前的版本迁移 npm 包：

```sh
nvm install --reinstall-packages-from=node node
```

这会首先使用 "nvm version node" 来识别你正在从哪个版本迁移包。然后从远程服务器解析要安装的新版本并安装它。最后，它运行 "nvm reinstall-packages" 将 npm 包从你之前的 Node 版本重新安装到新版本。

你也可以这样安装并迁移来自特定 Node 版本的 npm 包：

```sh
nvm install --reinstall-packages-from=5 6
nvm install --reinstall-packages-from=iojs v4.2
```

请注意，重新安装包*显式地不会更新 npm 版本* —— 这是为了确保 npm 不会被意外升级到新 node 版本下损坏的版本。

要同时更新 npm，请添加 `--latest-npm` 标志，如下所示：

```sh
nvm install --reinstall-packages-from=default --latest-npm 'lts/*'
```

或者，你可以随时运行以下命令，在当前 node 版本上获取最新的受支持 npm 版本：
```sh
nvm install-latest-npm
```

如果你已经遇到类似 "npm does not support Node.js" 的错误，你需要（1）回退到之前的 node 版本（`nvm ls` 与 `nvm use <你 ls 中最新_可用_的版本>`），（2）删除新创建的 node 版本（`nvm uninstall <你 ls 中_损坏的_ node 版本>`），然后（3）使用 `--latest-npm` 标志重新运行你的 `nvm install`。

<a id="migrating-global-packages-between-installed-versions"></a>
### 在已安装版本之间迁移全局包

`--reinstall-packages-from` 与 `nvm install` 绑定。要在你_已经_安装的版本之间迁移全局 npm 包，而不（重新）安装任何东西，请 `nvm use` 目标版本，并将 `nvm reinstall-packages` 作为独立命令运行，指向你想要复制_来源_的版本：

```sh
nvm use 22.22.2
nvm reinstall-packages 22.20.0
```

这会将所有全局包从 `22.20.0` 重新安装到当前活动版本（`22.22.2`）中。与 `--reinstall-packages-from` 一样，npm 版本本身不会改变。

npm 不会记录全局包是从哪里安装的，因此这两个命令都会按名称和版本从你配置的 npm registry 重新安装每个全局包，并且只会重新链接通过 `npm link` 链接的包。从 tarball、git URL 或其他 registry 安装的全局包，会改为按名称从你的 registry 获取，因此如果其他人已经在那里发布了该名称和版本，安装的就会是他们的包。请避免使用未在你所配置的 registry 上发布的全局包。


<a id="offline-install"></a>
### 离线安装

如果你之前下载过某个 node 版本（或者它仍在缓存中），你可以使用 `--offline` 标志在无任何网络访问的情况下安装它：

```sh
nvm install --offline 22.11.0
```

这会仅使用本地安装的版本和缓存的下载来解析版本。它不会尝试下载任何东西。这在隔离网络环境、飞机上，或者你想避免网络延迟时很有用。

只有在校验和通过验证之后，下载内容才会被添加到缓存（`$NVM_DIR/.cache`）中。`--offline` 不会再次验证缓存的归档文件，因此通过其他方式放入缓存的内容会被原样信任。

你可以将 `--offline` 与 `--lts` 组合，以安装最新的缓存 LTS 版本（只要 LTS 别名已由先前的 `nvm ls-remote --lts` 填充）：

```sh
nvm install --offline --lts
```

<a id="default-global-packages-from-file-while-installing"></a>
### 安装时从文件设置默认全局包

如果你有一个默认包列表，希望每次安装新版本时都安装，我们也支持 —— 只需将包名每行一个添加到文件 `$NVM_DIR/default-packages` 中。你可以添加 npm 在命令行上能接受的任何包参数。

```sh
# $NVM_DIR/default-packages

rimraf
object-inspect@1.0.2
stevemao/left-pad
```

<a id="iojs"></a>
### io.js

> [!WARNING]
> io.js 是 [Node.js 的一个分支](https://en.wikipedia.org/wiki/Node.js#History)，创建于 2014 年并于 2015 年合并回来。io.js 发布了 v1、v2 和 v3 版本线；合并后，node.js 从 v4 开始发布。

如果你想安装 io.js：

```sh
nvm install iojs
```

如果你想安装新版本的 io.js 并从之前的版本迁移 npm 包：

```sh
nvm install --reinstall-packages-from=iojs iojs
```

适用于 node 的迁移 npm 包的相同指南也适用于 io.js。

<a id="system-version-of-node"></a>
### 系统版本 Node

如果你想使用系统安装的 node 版本，可以使用特殊的默认别名 "system"：

```sh
nvm use system
nvm run system --version
```

<a id="listing-versions"></a>
### 列出版本

如果你想查看安装了哪些版本：

```sh
nvm ls
```

如果你想查看有哪些版本可供安装：

```sh
nvm ls-remote
```

<a id="pruning-old-versions"></a>
### 清理旧版本

要清理旧的、未使用的 Node.js 版本，请使用 `nvm prune`：

```sh
nvm prune
```

这会卸载所有已安装版本，只保留每个主版本组中的最新版本（`v0.x` 则保留每个次版本组中的最新版本；例如，如果你有 `v16.1.0` 和 `v16.2.0`，它会保留 `v16.2.0`），然后向你显示它将要移除的内容，并在删除任何内容之前请求确认。

- **安全性**：当前活动版本，以及任何别名（包括 `default`）指向的版本，**永远不会**被移除，即使它们不是所在组中的最新版本。
- **`.nvmrc` 文件**：`nvm prune` 无法知道你的项目 `.nvmrc` 文件需要哪些版本，因此可能会移除其中之一；请先用 `--dry-run` 预览。
- **确认**：`nvm prune` 会列出将要移除的版本，并在删除前请求确认。传入 `--force` 可跳过提示，例如用于脚本中。
- **全局模块**：如果即将卸载的版本包含全局 npm 模块（随附的 `npm` 和 `corepack` 除外），`nvm prune` 会发出警告。
- **预览**：使用 `nvm prune --dry-run` 查看将移除哪些版本，而无需提示或删除任何内容。
- **保留次版本**：使用 `nvm prune --minor` 来保留每个**次版本**发布组中的最新版本，而不是主版本组。

<a id="setting-custom-colors"></a>
### 自定义颜色

你可以设置五种颜色，用于显示版本和别名信息。这些颜色会替换默认颜色。
  初始颜色为：g b y r e

  颜色代码：

    r/R = 红 / 粗体红

    g/G = 绿 / 粗体绿

    b/B = 蓝 / 粗体蓝

    c/C = 青 / 粗体青

    m/M = 品红 / 粗体品红

    y/Y = 黄 / 粗体黄

    k/K = 黑 / 粗体黑

    e/W = 浅灰 / 白

```sh
nvm set-colors rgBcm
```

<a id="persisting-custom-colors"></a>
#### 持久化自定义颜色

如果你想让自定义颜色在退出 shell 后依然保留，请在你的 shell profile 中导出 `NVM_COLORS` 变量。例如，如果你想使用青色、品红、绿色、粗体红和粗体黄，请添加以下行：

```sh
export NVM_COLORS='cmgRY'
```

<a id="suppressing-colorized-output"></a>
#### 抑制彩色输出

`nvm help（或 -h 或 --help）`、`nvm ls`、`nvm ls-remote` 和 `nvm alias` 通常会产生彩色输出。你可以通过 `--no-colors` 选项（或设置环境变量 `TERM=dumb`）来禁用颜色：

```sh
nvm ls --no-colors
nvm help --no-colors
TERM=dumb nvm ls
```

<a id="restoring-path"></a>
### 恢复 PATH
要恢复你的 PATH，你可以停用它：

```sh
nvm deactivate
```

<a id="set-default-node-version"></a>
### 设置默认 node 版本
要为任何新 shell 设置要使用的默认 Node 版本，请使用别名 'default'：

```sh
nvm alias default node # 这指的是最新安装的 node 版本
nvm alias default 22 # 这指的是最新安装的 v22.x 版本 node
nvm alias default 22.11  # 这指的是最新安装的 v22.11.x 版本 node
nvm alias default --lts node # 这指的是最新安装的 LTS 版本 node
nvm alias default --lts=jod 22 # 这指的是 "jod" LTS 线中最新安装的 v22.x 版本 node
```

nvm 每次下载可用版本列表时，都会记录每个版本的 LTS 状态，因此 `--lts` 别名知道哪些已安装版本是 LTS。

<a id="use-a-mirror-of-node-binaries"></a>
### 使用 node 二进制文件的镜像
要使用 node 二进制文件的镜像，请设置 `$NVM_NODEJS_ORG_MIRROR`：

```sh
export NVM_NODEJS_ORG_MIRROR=https://nodejs.org/dist
nvm install node

NVM_NODEJS_ORG_MIRROR=https://nodejs.org/dist nvm install 22.11
```

要使用 io.js 二进制文件的镜像，请设置 `$NVM_IOJS_ORG_MIRROR`：

```sh
export NVM_IOJS_ORG_MIRROR=https://iojs.org/dist
nvm install iojs-v1.0.3

NVM_IOJS_ORG_MIRROR=https://iojs.org/dist nvm install iojs-v1.0.3
```

某些平台和架构在默认主机上根本没有二进制文件；参见[没有官方二进制文件的平台](#platforms-without-official-binaries)。

默认情况下，`nvm use` 不会创建 "current" 符号链接。将 `$NVM_SYMLINK_CURRENT` 设置为 "true" 以启用此行为，这对 IDE 有时很有用。请注意，在启用此环境变量的情况下在多个 shell 标签页中使用 `nvm` 可能会导致竞态条件。

<a id="pass-authorization-header-to-mirror"></a>
#### 向镜像传递 Authorization 头
要向镜像 url 传递 Authorization 头，请设置 `$NVM_AUTH_HEADER`

```sh
NVM_AUTH_HEADER="Bearer secret-token" nvm install node
```

该头只会随指向某个镜像下 URL 的请求发送，绝不会发送给任何其他主机。如果 `$NVM_NODEJS_ORG_MIRROR` 和 `$NVM_IOJS_ORG_MIRROR` 中恰好只设置了一个，则只有该镜像会收到它；如果两者都设置了，则两者都会收到；如果两者都未设置，则由默认镜像（`https://nodejs.org/dist` 和 `https://iojs.org/dist`）收到。

nvm 优先使用的 `curl` 7.58.0 及更高版本，会在镜像重定向到另一个主机时丢弃该头。当只有 `wget` 可用时，nvm 只会在重定向仍停留于同一来源（协议、主机和端口）时才让 GNU Wget 跟随重定向，否则就会失败（因为 `wget` 会把该头发送到那里）；请配合使用会把下载转交给其他主机的镜像的 `curl`。其他 `wget`（例如 BusyBox 的）无法被阻止跟随重定向，并会把该头发送到镜像重定向到的任何地方。

nvm 会把该头放在配置文件中交给 `curl` 和 GNU Wget（对于 GNU Wget，是一个同时保存了你的 `~/.wgetrc` 副本的私有临时文件），而不是作为命令行参数，因为同一台机器上的其他用户可能读到它。其他 `wget`（例如 BusyBox 的）不读取任何配置文件，因此在与他人共用的机器上，使用 `$NVM_AUTH_HEADER` 之前请先安装 `curl`。

`$NVM_AUTH_HEADER` 是向镜像进行身份验证的推荐方式。嵌入在镜像 URL 本身中的凭据（`https://user:password@host/...`）同样有效，nvm 会以 `***@` 掩码打印此类 URL。与该头类似，此类 URL 会通过配置交给 `curl`、通过标准输入交给 GNU Wget，而不是作为命令行参数；其他 `wget`（例如 BusyBox 的）只接受 URL 作为参数，因此在与他人共用的机器上，将凭据放入镜像 URL 之前请先安装 `curl`。

<a id="platforms-without-official-binaries"></a>
### 没有官方二进制文件的平台

nodejs.org 并没有为 nvm 能检测到的每一种平台和架构发布二进制文件。在没有发布的地方，`nvm install` 默认会回退到从源码编译，这很慢并且需要 C++ 工具链（参见[重要说明](#important-notes)）；将 `$NVM_NO_SOURCE_FALLBACK` 设置为 `1` 可以让缺少二进制文件变成错误。

[unofficial-builds.nodejs.org](https://unofficial-builds.nodejs.org/download/release/)（[nodejs/unofficial-builds](https://github.com/nodejs/unofficial-builds)）为 Node.js 项目不官方支持的平台发布二进制文件。要使用它们，请将 [`$NVM_NODEJS_ORG_MIRROR`](#use-a-mirror-of-node-binaries) 指向它：

```sh
export NVM_NODEJS_ORG_MIRROR=https://unofficial-builds.nodejs.org/download/release
```

| 平台 | nodejs.org 上的二进制文件 | unofficial-builds 上的二进制文件 |
| --- | --- | --- |
| `freebsd`、`openbsd`（任何架构） | 无 | 无 |
| `sunos`（Solaris、illumos） | v13.x 及更早版本 | 无 |
| `linux-x86`（32 位） | v9.x 及更早版本 | v8.16.0 到 v21.x |
| `linux-armv6l` | v11.x 及更早版本 | v8.16.0 到 v22.x |
| `linux-armv7l` | v23.x 及更早版本 | 无 |
| `linux-x64-musl`（Alpine） | 仅 v24.20.0+ 和 v26.8.0+ | v8.16.0 及更高版本 |
| `linux-arm64-musl`（Alpine） | 无 | v20.20.1 及更高版本 |
| `linux-loong64` | 无 | v18.18.0 及更高版本 |
| `linux-riscv64` | 无 | v17.7.1 到 v26.0.0 |
| `win-x86`（32 位） | v22.x 及更早版本 | 无 |

两个主机都不是无缝覆盖的，并且都随时间变化；每个主机根目录下的 `index.tab` 才是权威依据。在两者都没有二进制文件的地方，`nvm install` 会从源码编译，但在非 WSL 的 Windows 上 nvm 无法构建；在 FreeBSD 和 OpenBSD 上，它会跳过下载，直接使用源码。Alpine 有专门的一节：[在 Alpine Linux 上安装 nvm](#installing-nvm-on-alpine-linux)。

<a id="nvmrc"></a>
### .nvmrc

你可以在项目根目录（或任何父目录）中创建一个包含 node 版本号（或任何 `nvm` 能理解的其它字符串；详见 `nvm --help`）的 `.nvmrc` 文件。之后，如果没有在命令行提供版本，`nvm use`、`nvm install` 和 `nvm which` 会使用 `.nvmrc` 文件中指定的版本；如果也没有找到 `.nvmrc`，它们会以状态 `127` 退出。（`nvm exec` 和 `nvm run` 遵循相同的 `.nvmrc` 查找规则，但目前如果两者都无法解析，会回退到活动 node —— 请将该回退视为未定义行为；如果你需要可预测的脚本，请传入显式版本。）如果你想要当前活动版本，请显式传入 `current`（例如 `nvm which current`） —— `current` 不受 `.nvmrc` 影响。

例如，要让 nvm 默认使用最新的 22.11 版本、最新的 LTS 版本，或当前目录的最新 node 版本：

```sh
$ echo "22.11" > .nvmrc

$ echo "lts/*" > .nvmrc # 默认使用最新的 LTS 版本

$ echo "node" > .nvmrc # 默认使用最新版本
```

[注意这些示例假定使用 POSIX 兼容 shell 版本的 `echo`。如果你使用 Windows `cmd` 开发环境，例如 `.nvmrc` 文件用于配置远程 Linux 部署，那么请记住 `"` 会被复制，导致文件无效。请删除它们。]

然后当你运行 nvm use：

```sh
$ nvm use
Found '/path/to/project/.nvmrc' with version <22.11>
Now using node v22.11.0 (npm v10.9.0)
```

运行 nvm install 也会切换到正确的版本，但如果正确的 node 版本尚未安装，它会为你安装它。

```sh
$ nvm install
Found '/path/to/project/.nvmrc' with version <22.11>
Downloading and installing node v22.11.0...
Downloading https://nodejs.org/dist/v22.11.0/node-v22.11.0-linux-x64.tar.xz...
#################################################################################### 100.0%
Computing checksum with sha256sum
Checksums matched!
Now using node v22.11.0 (npm v10.9.0)
```

`nvm use` 等命令会从当前目录向上遍历目录结构以查找 `.nvmrc` 文件。换句话说，在带有 `.nvmrc` 的目录的任何子目录中运行 `nvm use` 等命令，都会使用该 `.nvmrc`。

`.nvmrc` 文件的内容**必须**精确包含一个 `<version>`（如 `nvm --help` 所述），后跟一个换行符。`.nvmrc` 文件也可以有注释。注释分隔符是 `#`，它及其后的任何文本，以及空行和前导/尾随空白，在解析时都会被忽略。任何其他控制字符（制表符除外）都会使该文件无效。

使用 `=` 的键值对也是允许的且会被忽略，但保留供将来使用，并且未来可能会导致验证错误。

运行 [`npx nvmrc`](https://npmjs.com/nvmrc) 来验证 `.nvmrc` 文件。如果该工具的结果与 nvm 不一致，则其中之一有 bug —— 请提交问题。

<a id="deeper-shell-integration"></a>
### 更深度的 Shell 集成

你可以使用 [`nvshim`](https://github.com/iamogbz/nvshim) 来为 `node`、`npm` 和 `npx` 二进制文件创建 shim，以便自动使用当前目录中的 `nvm` 配置。`nvshim` **不受** `nvm` 维护者支持。请[向 `nvshim` 团队报告问题](https://github.com/iamogbz/nvshim/issues/new)。

如果你偏好更轻量的解决方案，以下方法由 `nvm` 用户贡献。它们**不受** `nvm` 维护者支持。不过，我们接受更多示例的 pull request。

<a id="calling-nvm-use-automatically-in-a-directory-with-a-nvmrc-file"></a>
#### 在包含 .nvmrc 文件的目录中自动调用 nvm use

在你的 profile（`~/.bash_profile`、`~/.bash_login`、`~/.zshrc`、`~/.profile` 或 `~/.bashrc`）中，当你进入新目录时添加以下内容以执行 `nvm use`：

<a id="bash"></a>
##### bash

将以下内容放在你的 `$HOME/.bashrc` 末尾：

```bash
cdnvm() {
    command cd "$@" || return $?
    nvm_path="$(nvm_find_up .nvmrc | command tr -d '\n')"

    # If there are no .nvmrc file, use the default nvm version
    if [[ ! $nvm_path = *[^[:space:]]* ]]; then

        declare default_version
        default_version="$(nvm version default)"

        # If there is no default version, set it to `node`
        # This will use the latest version on your machine
        if [ $default_version = 'N/A' ]; then
            nvm alias default node
            default_version=$(nvm version default)
        fi

        # If the current version is not the default version, set it to use the default version
        if [ "$(nvm current)" != "${default_version}" ]; then
            nvm use default
        fi
    elif [[ -s "${nvm_path}/.nvmrc" && -r "${nvm_path}/.nvmrc" ]]; then
        declare nvm_version
        # Let nvm parse `.nvmrc`, so that comments are ignored and the content of an invalid
        # or symlinked `.nvmrc` is not passed along to other nvm commands, which may print it
        nvm_version="$(nvm_process_nvmrc "${nvm_path}/.nvmrc")" || return

        declare locally_resolved_nvm_version
        # `nvm ls` will check all locally-available versions
        # If there are multiple matching versions, take the latest one
        # Remove the `->` and `*` characters and spaces
        # `locally_resolved_nvm_version` will be `N/A` if no local versions are found
        locally_resolved_nvm_version=$(nvm ls --no-colors "${nvm_version}" | command tail -1 | command tr -d '\->*' | command tr -d '[:space:]')

        # If it is not already installed, install it
        # `nvm install` will implicitly use the newly-installed version
        if [ "${locally_resolved_nvm_version}" = 'N/A' ]; then
            nvm install "${nvm_version}";
        elif [ "$(nvm current)" != "${locally_resolved_nvm_version}" ]; then
            nvm use "${nvm_version}";
        fi
    fi
}

alias cd='cdnvm'
cdnvm "$PWD" || exit
```

该别名会从你的当前目录向上“搜索”，以检测 `.nvmrc` 文件。如果找到，它会切换到该版本；如果没有，它会使用默认版本。

如果已有其他东西定义了 `cd` 函数，`command cd` 会跳过它。
例如，[`rvm`](https://rvm.io) 就是这样来切换 ruby 版本的；
要让它继续工作，请将 `command cd "$@"` 替换为 `__zsh_like_cd cd "$@"`。

<a id="zsh"></a>
##### zsh

当找到 `.nvmrc` 时，该 shell 函数会安装（如果需要）并 `nvm use` 指定的 Node 版本，否则 `nvm use default`。

将此代码放入你的 `$HOME/.zshrc`，以便每当你进入一个包含字符串（告诉 nvm 要使用哪个 node）的
`.nvmrc` 文件的目录时，自动调用 `nvm use`：

```zsh
# place this after nvm initialization!
autoload -U add-zsh-hook

load-nvmrc() {
  # skip during tab completion, which can run `cd` in a subshell
  (( $+compstate )) && return
  local nvmrc_path
  nvmrc_path="$(nvm_find_nvmrc)"

  if [ -n "$nvmrc_path" ]; then
    local nvmrc_version
    # Let nvm parse `.nvmrc`, so that comments are ignored and the content of an invalid
    # or symlinked `.nvmrc` is not passed along to other commands
    nvmrc_version="$(nvm_process_nvmrc "${nvmrc_path}")" || return

    local nvmrc_node_version
    nvmrc_node_version=$(nvm version "${nvmrc_version}")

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
load-nvmrc
```

保存文件后，运行 `source ~/.zshrc` 以重新加载包含最新更改的配置。

<a id="fish"></a>
##### fish

这要求你已经安装了 [bass](https://github.com/edc/bass)。
```fish
# ~/.config/fish/functions/nvm.fish
function nvm
  bass source ~/.nvm/nvm.sh --no-use ';' nvm $argv
end

# ~/.config/fish/functions/nvm_find_nvmrc.fish
function nvm_find_nvmrc
  bass source ~/.nvm/nvm.sh --no-use ';' nvm_find_nvmrc
end

# ~/.config/fish/functions/load_nvm.fish
function load_nvm --on-variable="PWD"
  set -l default_node_version (nvm version default)
  set -l node_version (nvm version)
  set -l nvmrc_path (nvm_find_nvmrc)
  if test -n "$nvmrc_path"
    # Let nvm parse `.nvmrc`, so that comments are ignored and the content of an invalid
    # or symlinked `.nvmrc` is not passed along to other commands.
    # bass runs its arguments as bash code, so pass the path and version in the environment.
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
# You must call it on initialization or listening to directory switching won't work
load_nvm > /dev/stderr
```

<a id="running-tests"></a>
## 运行测试

测试使用 [Urchin] 编写。像这样安装 Urchin（及其它依赖）：

    npm install

有慢测试和快测试。慢测试会执行诸如安装 node 并检查是否使用了正确版本之类的操作。快测试会伪造这些以测试诸如别名和卸载之类的操作。从 nvm git 仓库的根目录，像这样运行快测试：

    npm run test/fast

像这样运行慢测试：

    npm run test/slow

像这样运行所有测试：

    npm test

`npm run test/fast` 会在干净的环境（`env -i ... bash -lc`）中运行 `make`，因此 `node` 必须位于全新登录 `bash` shell 的 `PATH` 上。
如果 `node` 在你当前 shell 中只能通过 `nvm` 使用，那么即使在 `npm install` 成功之后，它也会因 "Did you forget to run `npm install` after cloning the repo?" 而失败。
在这种情况下，请从 nvm git 仓库的根目录直接运行 `make`，并选择测试套件和 shell：

    make TEST_SUITE=fast test-zsh

注意：避免在测试运行时运行 nvm。

<a id="environment-variables"></a>
## 环境变量

nvm 暴露以下环境变量：

- `NVM_DIR` - nvm 的安装目录。如果 source `nvm.sh` 时没有设置它，bash、zsh 和 ksh93 会使用包含 `nvm.sh` 的目录；其他 shell（如 dash）无法知道被 source 的文件位于何处，因此它们会使用默认安装位置（设置了 `XDG_CONFIG_HOME` 时为 `$XDG_CONFIG_HOME/nvm`，否则为 `~/.nvm`）。如果 nvm 安装在别处，请在 source `nvm.sh` 之前设置 `NVM_DIR`。
- `NVM_BIN` - 活动 node 版本的 node、npm 和全局包的安装位置。
- `NVM_INC` - node 的 include 文件目录（用于为 node 构建 C/C++ 插件）。
- `NVM_CD_FLAGS` - 用于保持与 zsh 的兼容性。
- `NVM_RC_VERSION` - 正在使用的 .nvmrc 文件中的版本。

此外，nvm 在切换版本时会修改 `PATH`，在存在 `manpath` 命令的地方还会修改 `MANPATH`，以及（如果存在）`NODE_PATH`。

`NVM_ONLY` 可以设置为以逗号分隔的[版本类别](#version-categories)列表，命令默认从这些类别中选择。

以下环境变量可设置以配置 `nvm install`：

- `NVM_NO_SOURCE_FALLBACK` - 当为 `1` 时，二进制下载失败会中止，而不是静默回退到（慢得多的）源码编译；相当于 `-b` 标志的持久形式，且与 `-s` 互斥。
- `NVM_INSTALL_LOCK_TIMEOUT` - 在放弃之前，等待同一版本的并发安装完成的秒数（默认 `600`）。超时时，nvm 会打印锁路径，以便可以删除被杀死的安装遗留的锁。
- `NVM_INSTALL_LOCK_STALE` - 超过此分钟数后，安装锁会被假定为已放弃并自动抢占；`0`（默认值）表示永不抢占。

`nvm install <version>` 会获取一个每个版本的咨询锁（位于 `$NVM_DIR/.cache/locks` 下的一个目录），因此两个 shell 同时安装同一版本不会破坏其版本目录；安装*不同*版本时永远不会互相阻塞。


<a id="bash-completion"></a>
## Bash 补全

要激活，你需要 source `bash_completion`：

```sh
[[ -r $NVM_DIR/bash_completion ]] && \. $NVM_DIR/bash_completion
```

将上述 source 行放在你 profile（`.bashrc`、`.bash_profile`、`.bash_login`）中 nvm 的 source 行下方。

<a id="usage-1"></a>
### 用法

nvm：

> `$ nvm` <kbd>Tab</kbd>
```sh
alias               deactivate          install             list-remote         reinstall-packages  uninstall           version
cache               exec                install-latest-npm  ls                  run                 unload              version-remote
current             help                list                ls-remote           unalias             use                 which
```

nvm alias：

> `$ nvm alias` <kbd>Tab</kbd>
```sh
default      iojs         lts/*        lts/argon    lts/boron    lts/carbon   lts/dubnium  lts/erbium   node         stable       unstable
```


> `$ nvm alias my_alias` <kbd>Tab</kbd>
```sh
v10.22.0       v12.18.3      v14.8.0
```

nvm use：
> `$ nvm use` <kbd>Tab</kbd>

```
my_alias        default        v10.22.0       v12.18.3      v14.8.0
```

nvm uninstall：
> `$ nvm uninstall` <kbd>Tab</kbd>

```
my_alias        default        v10.22.0       v12.18.3      v14.8.0
```

<a id="compatibility-issues"></a>
## 兼容性问题

如果你设置了一些非默认设置，`nvm` 会遇到一些问题。（参见 [#606](https://github.com/nvm-sh/nvm/issues/606)）
以下已知会导致问题：

在 `~/.npmrc` 内：

```sh
prefix='some/path'
```

环境变量：

```sh
$NPM_CONFIG_PREFIX
$PREFIX
```

Shell 设置：

```sh
set -e
```

<a id="installing-nvm-on-alpine-linux"></a>
## 在 Alpine Linux 上安装 nvm

为了提供最佳性能（及其它优化），当你运行 `nvm install X` 时，nvm 会下载并安装预编译的 Node（和 npm）二进制文件。Node 项目为这些预编译二进制文件进行编译、测试并托管/提供，它们是为主流/传统 Linux 发行版（如 Debian、Ubuntu、[CentOS](https://www.centos.org)、[RedHat](https://www.redhat.com) 等）构建的。

[Alpine Linux](https://www.alpinelinux.org) 与主流/传统 Linux 发行版不同，它基于 [BusyBox](https://www.busybox.net/)，一个非常紧凑（约 5MB）的 Linux 发行版。BusyBox（及因此 Alpine Linux）使用与大多数主流/传统 Linux 发行版不同的 C/C++ 栈 —— [musl](https://www.musl-libc.org)。这使得为这类主流/传统发行版构建的二进制程序与 Alpine Linux 不兼容，因此在 `x64` 和 `arm64` 上，nvm 会请求 `musl` 构建。nodejs.org 只为部分较新的 `x64` 发布版本提供这些构建，所以对于其他任何情况，下载会返回 404，`nvm install X` 会回退到从源码编译，除非你将其指向拥有对应构建的镜像（参见[没有官方二进制文件的平台](#platforms-without-official-binaries)）。

`nvm install` 有一个 `-s` 标志，用于请求 nvm 下载 Node 源码并在本地编译它。

如果你确实想要或需要在 Alpine Linux 上安装 nvm，你应该能够通过从你的 Alpine Linux shell 运行以下内容来实现，具体取决于你使用的版本：

<a id="alpine-linux-313"></a>
### Alpine Linux 3.13+
```sh
apk add -U curl bash ca-certificates openssl ncurses coreutils python3 make gcc g++ libgcc linux-headers grep util-linux binutils findutils
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.42.0/install.sh | bash
```

<a id="alpine-linux-35---312"></a>
### Alpine Linux 3.5 - 3.12
```sh
apk add -U curl bash ca-certificates openssl ncurses coreutils python2 make gcc g++ libgcc linux-headers grep util-linux binutils findutils
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.42.0/install.sh | bash
```

_注意：Alpine 3.5 只能安装到 v6.9.5 的 NodeJS 版本，Alpine 3.6 只能安装到 v6.10.3，Alpine 3.7 安装到 v8.9.3，Alpine 3.8 安装到 v8.14.0，Alpine 3.9 安装到 v10.19.0，Alpine 3.10 安装到 v10.24.1，Alpine 3.11 安装到 v12.22.6，Alpine 3.12 安装到 v12.22.12，Alpine 3.13 和 3.14 安装到 v14.20.0，Alpine 3.15 和 3.16 安装到 v16.16.0（**这些都是主分支上的版本**）。Alpine 3.5 - 3.12 需要包 [`python2`](https://www.python.org/) 来构建 NodeJS，因为它们是要构建的较旧版本。Alpine 3.13+ 需要 `python3` 来成功构建较新的 NodeJS 版本，但如果你需要构建 Alpine 3.5 - 3.15 中支持的 node 版本，你可以在 Alpine 3.13+ 中使用 `python2`，你只需要在包安装脚本中指定你需要安装的 NodeJS 版本。_

Node 项目现在为部分较新的发布版本发布官方 `linux-x64-musl` 二进制文件（v24.20.0+ 和 v26.8.0+；没有任何 v25 发布版本拥有）。没有官方的 `arm64` musl 二进制文件。

作为一个潜在的替代方案，[@mhart](https://github.com/mhart)（一位 Node 贡献者）有一些 [预装了 Node 以及可选 npm 的 Alpine Linux Docker 镜像](https://github.com/mhart/alpine-node)。

<a id="removal"></a>
<a id="uninstalling--removal"></a>
## 卸载 / 移除

<a id="manual-uninstall"></a>
### 手动卸载

要手动移除 `nvm`，执行以下操作：

首先，使用 `nvm unload` 从你的终端会话中移除 nvm 命令并删除安装目录：

```sh
$ nvm_dir="${NVM_DIR:-$HOME/.nvm}"
$ nvm unload
$ rm -rf "$nvm_dir"
```

编辑 `~/.bashrc`（或其它 shell 资源配置）并移除以下行：

```sh
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh" # This loads nvm
[[ -r $NVM_DIR/bash_completion ]] && \. $NVM_DIR/bash_completion
```

<a id="docker-for-development-environment"></a>
## 用于开发环境的 Docker

为了让开发和测试更轻松，我们提供了一个用于开发用途的 Dockerfile。它基于一个 Ubuntu 基础镜像，该镜像已用 `nvm` 开发所需的必要且有用的工具准备好了。要构建该环境的 docker 镜像，请在 `nvm` 仓库的根目录执行 docker build：

```sh
docker build -t nvm-dev .           # Create the nvm-dev image
docker images                       # Confirm nvm-dev appears in the list.

#   Create a container named `nvm-dev` (with the same hostname)
#   and enter an interactive session in it.
docker run --name nvm-dev -h nvm-dev -it nvm-dev
```

这会让你以 `nvm` 用户身份进入容器中的 `~/.nvm/` 目录。当你退出时，容器不会被删除（以避免丢失其中的任何工作）；你可以使用 `docker start -i nvm-dev` 重新进入该容器，或者使用 `docker container rm -f nvm-dev` 将其永久删除。（有关使用 Docker 的更多信息，请参阅[官方网站][docker-www]和[文档][docker-docs]。）

请注意，构建需要几分钟，并占用远超半 GB 的磁盘空间，因此不适合生产用途。

<a id="problems"></a>
## 问题

  - 如果你尝试安装某个 node 版本但安装失败，请务必运行 `nvm cache clear` 以删除缓存的 node 下载，否则你可能会遇到如下错误：

    curl: (33) HTTP server doesn't seem to support byte ranges. Cannot resume.

  - 我的 `sudo node` 在哪？查看 [#43](https://github.com/nvm-sh/nvm/issues/43)

  - 在 node 的 v0.8.6 版本发布后，nvm 尝试从二进制包安装。但在某些系统上，由于共享库不兼容，官方二进制包无法工作。在这种情况下，使用 `-s` 选项强制从源码安装：

```sh
nvm install -s 0.8.6
```

  - 如果设置 `default` 别名没有在新 shell 中建立 node 版本（即 `nvm current` 返回 `system`），请确保系统的 node `PATH` 是在你的 shell profile 中 `nvm.sh` 的 source 行之前设置的（参见 [#658](https://github.com/nvm-sh/nvm/issues/658)）

<a id="macos-troubleshooting"></a>
## macOS 故障排除

**[vim](https://www.vim.org) shell 中找不到 nvm node 版本**

如果你将 node 版本设置为系统 node 版本以外的版本 `nvm use 6.2.1`，打开 vim 并运行 `:!node -v`，你应该看到 `v6.2.1`，如果你看到的是系统版本 `v0.12.7`。你需要运行：

```shell
sudo chmod ugo-x /usr/libexec/path_helper
```

关于此问题的更多信息见 [dotphiles/dotzsh](https://github.com/dotphiles/dotzsh#mac-os-x)。

**nvm 与 npm 配置 "prefix" 选项不兼容**

此问题的一些解决方案可以在[这里](https://github.com/nvm-sh/nvm/issues/1245)找到

还有另一个导致此问题的边界情况，那就是 `$HOME` 路径与用户主目录的实际名称**不匹配**。

你必须确保 `$HOME` 中的用户目录名称，与从运行 `ls /Users/` 看到的用户目录名称**大小写一致**（[参见此问题](https://github.com/nvm-sh/nvm/issues/2261)）。

要更改用户目录和/或账户名称，请按照[这里](https://support.apple.com/en-us/HT201548)的说明操作。

[1]: https://github.com/nvm-sh/nvm.git
[2]: https://github.com/nvm-sh/nvm/blob/v0.42.0/install.sh
[3]: https://github.com/nvm-sh/nvm/actions/workflows/tests-fast.yml
[4]: https://github.com/nvm-sh/nvm/releases/tag/v0.42.0
[Urchin]: https://git.sdf.org/tlevine/urchin
[Fish]: https://fishshell.com

**Homebrew 使 zsh 目录不安全**

```shell
zsh compinit: insecure directories, run compaudit for list.
Ignore insecure directories and continue [y] or abort compinit [n]? y
```

Homebrew 会导致诸如 `/usr/local/share/zsh/site-functions` 和 `/usr/local/share/zsh` 之类的不安全目录。这**不是** `nvm` 的问题 —— 而是 homebrew 的问题。有关该问题的一些解决方案，请参阅[这里](https://github.com/zsh-users/zsh-completions/issues/680)。

**搭载 Apple Silicon 芯片的 Mac**

对 Apple Silicon 芯片架构的实验性支持在 node.js v15.3 中添加，完整支持在 v16.0 中添加。
因此，如果你像往常一样尝试安装较旧版本的 node，你很可能会遇到安装 node 时的编译错误，或者运行代码时的内存不足错误。

因此，如果你想在 Apple Silicon Mac 上运行 v16.0 之前的版本，最好编译 node 以面向 `x86_64` Intel 架构，以便 [Rosetta 2](https://support.apple.com/en-us/HT211861) 可以将 `x86_64` 处理器指令翻译成基于 ARM 的 Apple Silicon 指令。
你需要做的是：

- 安装 Rosetta（如果你尚未安装）

  ```sh
  $ softwareupdate --install-rosetta
  ```

  你可能会想，“我的 Apple Silicon Mac 怎么知道对为 Intel 芯片编译的 node 版本使用 Rosetta？”。
  如果一个可执行文件只包含 Intel 指令，macOS 会自动使用 Rosetta 来翻译这些指令。

- 打开一个使用 Rosetta 运行的 shell

  ```sh
  $ arch -x86_64 zsh
  ```

  注意：同样的事情也可以通过以下方式完成：在 Finder 中找到 Terminal 或 [iTerm](https://iterm2.com) 应用，右键单击，选择“Get Info”，然后勾选标有“Open using Rosetta”的框。

  注意：此终端会话现在在 `zsh` 中运行。
  如果 `zsh` 不是你通常使用的 shell，`nvm` 可能不会像在你的 dotfiles 中为常用 shell 那样被自动 `source`。
  如果是这种情况，请确保手动 source `nvm`。

  ```sh
  $ source "${NVM_DIR}/nvm.sh"
  ```

- 安装你感兴趣的任何较旧版本的 node。让我们以 12.22.1 为例。
  这会获取 node 源码并编译它，这将花费几分钟。

  ```sh
  $ nvm install v12.22.1 --shared-zlib
  ```

  注意：你可能好奇为什么包含 `--shared-zlib`。
  Apple 系统 [`clang`](https://clang.llvm.org/) 编译器的最近版本中有一个 bug。
  如果你的系统上安装了这些损坏版本之一，即使你没有包含 `--shared-zlib` 标志，上述步骤很可能仍会成功。
  但是，之后当你尝试使用旧版本的 node.js 执行 `npm install` 时，你会看到 `incorrect data check` 错误。
  如果你想避免处理此问题的可能麻烦，请包含该标志。
  更多详情，请参阅 [此问题](https://github.com/nodejs/node/issues/39313) 和 [此评论](https://github.com/nodejs/node/issues/39313#issuecomment-902395576)

- 退出回到你的原生 shell。

  ```sh
  $ exit
  $ arch
  arm64
  ```

  注意：如果你在第二步中选择了标有“Open using Rosetta”的框，而不是运行 CLI 命令，你在这里会看到 `i386`。
  除非你有其它理由勾选该框，否则你现在可以取消勾选它。

- 检查以确保架构正确。`x64` 是 `x86_64` 的缩写，这是你想看到的。

  ```sh
  $ node -p process.arch
  x64
  ```

现在你应该可以像往常一样使用 node 了。

<a id="wsl-troubleshooting"></a>
## WSL 故障排除

如果你在 WSL-2 上遇到此错误：

  ```sh
  curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.42.0/install.sh | bash
  % Total    % Received % Xferd  Average Speed   Time    Time     Time  Current
                                  Dload  Upload  Total   Spent    Left  Speed
  0     0    0     0    0     0      0      0 --:--:--  0:00:09 --:--:--     0curl: (6) Could not resolve host: raw.githubusercontent.com
  ```

这可能是由于你的杀毒软件、VPN 或其它原因造成的。

你可以 `ping 8.8.8.8`，却无法 `ping google.com`

这只需在你的根目录运行以下命令即可解决：

  ```sh
  sudo rm /etc/resolv.conf
  sudo bash -c 'echo "nameserver 8.8.8.8" > /etc/resolv.conf'
  sudo bash -c 'echo "[network]" > /etc/wsl.conf'
  sudo bash -c 'echo "generateResolvConf = false" >> /etc/wsl.conf'
  sudo chattr +i /etc/resolv.conf
  ```

这会删除你在运行 WSL 时自动生成的 `resolv.conf` 文件，创建一个新文件并写入 `nameserver 8.8.8.8`，然后创建一个 `wsl.conf` 文件并添加 `[network]` 和 `generateResolveConf = false` 以防止该文件被自动生成。

你可以通过运行以下命令检查文件内容：

  ```sh
  cat /etc/resolv.conf
  ```

<a id="maintainers"></a>
## 维护者

目前，唯一的维护者是 [@ljharb](https://github.com/ljharb) —— 我们非常欢迎更多的维护者，并希望随着时间的推移将更多人加入团队。[Governance](https://github.com/nvm-sh/nvm/blob/master/GOVERNANCE.md) 会随着项目的发展被重新评估。

<a id="project-support"></a>
## 项目支持

仅支持最新版本（目前为 v0.42.0）。

<a id="enterprise-support"></a>
## 企业支持

如果你无法更新到最新版本的 `nvm`，我们的[合作伙伴](https://openjsf.org/ecosystem-sustainability-program)为所有不受支持的版本提供商业安全修复：

  - [HeroDevs Never-Ending Support](https://www.herodevs.com/support?utm_source=OpenJS&utm_medium=Link&utm_campaign=nvm_openjs)

<a id="license"></a>
## 许可证

参见 [LICENSE.md](https://github.com/nvm-sh/nvm/blob/master/LICENSE.md)。

<a id="copyright-notice"></a>
## 版权声明

Copyright [OpenJS Foundation](https://openjsf.org) 和 `nvm` 贡献者。保留所有权利。[OpenJS Foundation](https://openjsf.org) 已注册商标并使用商标。有关 [OpenJS Foundation](https://openjsf.org) 商标的列表，请参阅我们的 [商标政策](https://trademark-policy.openjsf.org/) 和 [商标列表](https://trademark-list.openjsf.org/)。未列在 [OpenJS Foundation 商标列表](https://trademark-list.openjsf.org) 中的商标和标识是其各自所有者的商标™或注册®商标。使用它们并不意味着与它们有任何关联或得到其认可。
[The OpenJS Foundation](https://openjsf.org/) | [使用条款](https://terms-of-use.openjsf.org/) | [隐私政策](https://privacy-policy.openjsf.org/) | [公司章程](https://bylaws.openjsf.org/) | [行为准则](https://code-of-conduct.openjsf.org) | [商标政策](https://trademark-policy.openjsf.org/) | [商标列表](https://trademark-list.openjsf.org/) | [Cookie 政策](https://www.linuxfoundation.org/cookies/)

<!-------------------------------------------------------------------->
[docker-docs]: https://docs.docker.com/
[docker-www]: https://www.docker.com/
