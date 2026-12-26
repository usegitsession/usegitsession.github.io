# gitsession commands

Every gitsession command, with its arguments and examples, for gitsession v0.2.0 (the
latest release). It comes from `gitsession help`; run `gitsession help <command>` for the
same text in your terminal.

An `<account>` is a name from the first column of `gitsession list active-accounts`
(such as `alice@github.com` or `work`), or just the user name when only one account has it.

## Overview

| Area | Commands |
|---|---|
| Signing in and out | [`login`](#login), [`logout`](#logout-also-signout) |
| Seeing your accounts | [`list`](#list-also-ls), [`status`](#status-also-whoami), [`check`](#check-also-doctor), [`token`](#token) |
| Switching accounts | [`use`](#use-also-switch-switch-account), [`off`](#off), [`pin`](#pin), [`unpin`](#unpin), [`env`](#env), [`shell`](#shell), [`exec`](#exec) |
| What an account can reach | [`orgs`](#orgs), [`repos`](#repos), [`log`](#log) |
| Managing accounts | [`edit`](#edit), [`rename`](#rename-also-mv) |
| Setup | [`init`](#init), [`completions`](#completions), [`help`](#help) |

Switching accounts in a terminal needs the shell function, added once with
`gitsession init --install`.

## Commands

### `login`

Sign in an account: with a token (default), in the browser, or with a new SSH or GPG key. Accounts signed in before stay signed in

```
gitsession login [OPTIONS] [METHOD]
```

| Argument | |
|---|---|
| `[method]` | How to sign in: token (the default), browser, ssh-key or gpg-key |
| `token` | Paste a personal access token (the default) |
| `browser` | Sign in in your browser: press Enter, approve, done |
| `ssh-key` | Make an SSH key for the account; add it to the account's settings |
| `gpg-key` | Make a GPG key the account's commits are signed with; add it to its settings |
| `--host <HOST>` | The git host [default: github.com] |
| `--user <USER>` | Your user name on the host (read from the token on GitHub and GitLab) |
| `--as <ALIAS>` | A short name for the account (default: user@host) |
| `--name <NAME>` | The name commits are signed with |
| `--email <EMAIL>` | The email commits are signed with |
| `--ssh-key <SSH_KEY>` | A private key for SSH remotes. With `login ssh-key`: where to make it, or an existing key to use |
| `--with-token` | Read the token from standard input |
| `--no-verify` | Don't check the token with the host |
| `--client-id <CLIENT_ID>` | `login browser`: the client ID of your GitHub OAuth App with Device Flow on (default: $GITSESSION_GITHUB_CLIENT_ID) |
| `--no-passphrase` | `login ssh-key` / `login gpg-key`: make the key without a passphrase |

Examples:

```sh
gitsession login                                             # paste a personal access token
gitsession login --as work                                   # another account, named "work"
gitsession login browser                                     # make the token in your browser
gitsession login ssh-key --as work                           # make an SSH key and add it to the account
gitsession login gpg-key                                     # make a GPG key that signs the account's commits
echo "$TOKEN" | gitsession login --with-token --user alice   # from a script
────────────────────────────────────────────────────────────────────
```

### `logout` (also: `signout`)

Sign an account out and delete its token; the other accounts stay signed in

```
gitsession logout [OPTIONS] [ACCOUNT]
```

| Argument | |
|---|---|
| `[account]` | The account, as `gitsession list active-accounts` names it |
| `--all` | Sign out every account |

Examples:

```sh
gitsession logout work    # sign out the account named in `list active-accounts`
gitsession logout --all   # sign out every account
────────────────────────────────────────────────────────────────────
```

### `list` (also: `ls`)

The accounts signed in (* marks the one this terminal uses). `list active-accounts`: only those still usable (token, SSH or GPG key), ready to switch to

```
gitsession list [OPTIONS] [WHICH]
```

| Argument | |
|---|---|
| `[which]` | `active-accounts`: only the accounts ready to switch to |
| `active-accounts` | The accounts that can still be used: a token saved, or an SSH or GPG key |
| `--json` | Print the accounts as JSON, for scripts |

Examples:

```sh
gitsession list active-accounts   # the accounts ready to switch to
gitsession list                   # every account, also those whose token is gone
gitsession list --json            # for scripts
────────────────────────────────────────────────────────────────────
```

### `use` (also: `switch`, `switch-account`)

Make this terminal use an account (needs the shell function: gitsession init --install)

```
gitsession use <ACCOUNT>
```

| Argument | |
|---|---|
| `<account>` | The account, as `gitsession list active-accounts` names it |

Examples:

```sh
gitsession switch-account work    # this terminal now commits and pushes as work
gitsession use alice@github.com   # the same, by its full name
────────────────────────────────────────────────────────────────────
```

### `off`

Stop using an account in this terminal

```
gitsession off
```

Examples:

```sh
gitsession off   # back to git's own settings
────────────────────────────────────────────────────────────────────
```

### `status` (also: `whoami`)

The account this terminal uses

```
gitsession status
```

Examples:

```sh
gitsession status   # which account this terminal uses
────────────────────────────────────────────────────────────────────
```

### `check` (also: `doctor`)

Check that each account still works: its token with the host, its SSH key, its GPG key

```
gitsession check [ACCOUNT]
```

| Argument | |
|---|---|
| `[account]` | The account to check (default: every account) |

Examples:

```sh
gitsession check        # every account: token, SSH key, GPG key
gitsession check work   # one account
────────────────────────────────────────────────────────────────────
```

### `token`

Print an account's token, for scripts and other tools

```
gitsession token <ACCOUNT>
```

| Argument | |
|---|---|
| `<account>` | The account, as `gitsession list active-accounts` names it |

Examples:

```sh
GH_TOKEN=$(gitsession token work) gh pr list   # give the token to another tool
────────────────────────────────────────────────────────────────────
```

### `orgs`

List the organizations (GitHub) or groups (GitLab) an account can reach, each with how many repositories in it the account can see

```
gitsession orgs <ACCOUNT>
```

| Argument | |
|---|---|
| `<account>` | The account, as `gitsession list active-accounts` names it |

Examples:

```sh
gitsession orgs work   # the organizations the account can reach, and each one's repo count
────────────────────────────────────────────────────────────────────
```

### `repos`

List the repositories an account can clone, with the https and ssh URLs for each

```
gitsession repos [OPTIONS] <ACCOUNT>
```

| Argument | |
|---|---|
| `<account>` | The account, as `gitsession list active-accounts` names it |
| `--org <ORG>` | Only repositories in this organization (GitHub) or group path (GitLab) |

Examples:

```sh
gitsession repos work              # every repository, with URLs to clone
gitsession repos work --org acme   # only the repositories in one organization or group
────────────────────────────────────────────────────────────────────
```

### `log`

Show a repository's latest commits on a branch

```
gitsession log [OPTIONS] <ACCOUNT> <REPO>
```

| Argument | |
|---|---|
| `<account>` | The account, as `gitsession list active-accounts` names it |
| `<repo>` | The repository: `owner/name` on GitHub, the full project path on GitLab |
| `--branch <BRANCH>` | The branch (default: the repository's default branch) |
| `--limit <LIMIT>` | How many commits to show (1–100) [default: 20] |

Examples:

```sh
gitsession log work acme/site                           # the latest commits on the default branch
gitsession log work acme/site --branch dev --limit 50   # 50 commits from another branch
────────────────────────────────────────────────────────────────────
```

### `edit`

Change an account's details: the name and email its commits use, its SSH or GPG key

```
gitsession edit [OPTIONS] <ACCOUNT>
```

| Argument | |
|---|---|
| `<account>` | The account, as `gitsession list active-accounts` names it |
| `--name <NAME>` | The name commits are signed with |
| `--email <EMAIL>` | The email commits are signed with |
| `--user <USER>` | The user name on the host |
| `--ssh-key <SSH_KEY>` | A private key for SSH remotes |
| `--no-ssh-key` | Stop using an SSH key (the key file stays) |
| `--gpg-key <GPG_KEY>` | The fingerprint of a GPG key in your keyring to sign commits with |
| `--no-gpg-key` | Stop signing commits (the key stays in your keyring) |

Examples:

```sh
gitsession edit work --email bob@company.com    # commits use another email
gitsession edit work --ssh-key ~/.ssh/id_work   # use an SSH key you have
gitsession edit work --no-gpg-key               # stop signing commits
────────────────────────────────────────────────────────────────────
```

### `rename` (also: `mv`)

Give an account a new name; its token and keys go with it

```
gitsession rename <ACCOUNT> <NEW_NAME>
```

| Argument | |
|---|---|
| `<account>` | The account, as `gitsession list active-accounts` names it |
| `<new_name>` | Its new name |

Examples:

```sh
gitsession rename bob@github.com work   # call the account "work"
────────────────────────────────────────────────────────────────────
```

### `pin`

Make the repository you're in always use an account, in every terminal

```
gitsession pin <ACCOUNT>
```

| Argument | |
|---|---|
| `<account>` | The account, as `gitsession list active-accounts` names it |

Examples:

```sh
cd ~/code/company-app && gitsession pin work   # this repository always uses work
────────────────────────────────────────────────────────────────────
```

### `unpin`

The repository you're in uses git's own settings again

```
gitsession unpin
```

Examples:

```sh
gitsession unpin   # this repository uses git's own settings again
────────────────────────────────────────────────────────────────────
```

### `env`

Print the variables that make a terminal use an account: eval "$(gitsession env alice)"

```
gitsession env [OPTIONS] <ACCOUNT>
```

| Argument | |
|---|---|
| `<account>` | The account, as `gitsession list active-accounts` names it |
| `--shell <SHELL>` | sh, bash, zsh, fish or powershell (default: this terminal's) |

Examples:

```sh
eval "$(gitsession env work)"               # use an account without the shell function
gitsession env work --shell fish | source   # the same in fish
────────────────────────────────────────────────────────────────────
```

### `shell`

Open a new shell that uses an account; exit it to go back

```
gitsession shell <ACCOUNT>
```

| Argument | |
|---|---|
| `<account>` | The account, as `gitsession list active-accounts` names it |

Examples:

```sh
gitsession shell work   # a new shell as work; exit to come back
────────────────────────────────────────────────────────────────────
```

### `exec`

Run one command as an account: gitsession exec alice -- git push

```
gitsession exec <ACCOUNT> <COMMAND>...
```

| Argument | |
|---|---|
| `<account>` | The account, as `gitsession list active-accounts` names it |
| `<command...>` | The command to run and its arguments, after -- |

Examples:

```sh
gitsession exec work -- git push   # one command as work
────────────────────────────────────────────────────────────────────
```

### `init`

Print the shell function to add to your shell's startup file

```
gitsession init [OPTIONS] [SHELL]
```

| Argument | |
|---|---|
| `[shell]` | sh, bash, zsh, fish or powershell (default: this terminal's) |
| `--install` | Add it to the shell's startup file (once), so every new terminal has it |

Examples:

```sh
gitsession init --install       # once: every new terminal can switch accounts
eval "$(gitsession init zsh)"   # this terminal only
────────────────────────────────────────────────────────────────────
```

### `completions`

Print tab completion for a shell: gitsession completions zsh > ~/.zfunc/_gitsession

```
gitsession completions <SHELL>
```

| Argument | |
|---|---|
| `<shell>` | bash, zsh, fish, powershell or elvish |

Examples:

```sh
gitsession completions zsh > ~/.zfunc/_gitsession                          # zsh (~/.zfunc in fpath)
gitsession completions bash > ~/.gitsession.bash                           # bash: source it in ~/.bashrc
gitsession completions fish > ~/.config/fish/completions/gitsession.fish   # fish
────────────────────────────────────────────────────────────────────
```

### `help`

Every command, its arguments and examples; or one command in full

```
gitsession help [COMMAND]
```

| Argument | |
|---|---|
| `[command]` | The command to show in full |

Examples:

```sh
gitsession help         # this page
gitsession help login   # one command in full
```

