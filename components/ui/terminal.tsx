import { clientEntry, type Handle } from 'remix/ui'

interface TermLine {
  type: 'input' | 'output'
  text: string
}

const COMMANDS: Record<string, () => string> = {
  help: () =>
    [
      '  Available commands:',
      '  help          Show this help message',
      '  whoami        Display developer info',
      '  skills        List tech stack',
      '  ls            List projects',
      '  projects      Show project details',
      '  cat about     Read about section',
      '  contact       Show contact channels',
      '  date          Show current date/time',
      '  echo <text>   Echo text back',
      '  clear         Clear terminal',
      '  exit          Close terminal (just kidding)',
      '',
    ].join('\n'),

  whoami: () =>
    [
      '  Kittipong Moodjun',
      '  Full-Stack Developer',
      '  Open source contributor',
      '  npm: npmjs.com/~krataib',
      '',
    ].join('\n'),

  skills: () =>
    [
      '  Languages:  TypeScript, Go, Rust',
      '  Frontend:   React, Remix',
      '  Backend:    Node.js, Elysia, Hono',
      '  Database:   PostgreSQL, MySQL, MongoDB',
      '',
    ].join('\n'),

  ls: () =>
    [
      '  projects/',
      '    elysia-line/       elysia-logger/',
      '    @easyhook/         lyney/',
      '    bindman/           noclaw/',
      '',
      '  6 packages • type "projects" for details',
      '',
    ].join('\n'),

  projects: () =>
    [
      '  [001] elysia-line      v1.0.3  LINE Messaging API plugin for Elysia',
      '  [002] elysia-logger    v0.5.2  Simple logger for ElysiaJS',
      '  [003] @easyhook/core   v1.4.1  Webhook management system',
      '  [004] lyney            v2.0.2  Tiny Promise helpers',
      '  [005] bindman          v1.0.2  DNS Record Converter',
      '  [006] noclaw           v1.0.0  CLI: detect & remove Claw agents',
      '',
      '  type "contact" to get in touch →',
      '',
    ].join('\n'),

  cat: () =>
    [
      '  Kratai B',
      '  Building tools that developers love.',
      '  Open source contributor on npm.',
      '  Passionate about clean APIs and developer experience.',
      '',
    ].join('\n'),

  contact: () =>
    [
      '  GitHub:  github.com/Krataia',
      '  npm:     npmjs.com/~krataib',
      '',
      '  STATUS: AVAILABLE_FOR_HIRE ✓',
      '',
    ].join('\n'),

  date: () => ['  ' + new Date().toString(), ''].join('\n'),

  exit: () =>
    [
      '  Nice try! There\'s no escape from this portfolio. 😄',
      '  type "help" to see what you can do.',
      '',
    ].join('\n'),

  sudo: () =>
    [
      '  [sudo] password for guest: ********',
      '  guest is not in the sudoers file.',
      '  This incident will be reported. ',
      '',
    ].join('\n'),

  rm: () =>
    [
      '  rm: cannot remove portfolio: Permission denied',
      '  (and you wouldn\'t want to anyway)',
      '',
    ].join('\n'),

  hello: () =>
    [
      '  Hello there! 👋',
      '  Welcome to my portfolio terminal.',
      '  type "help" to get started.',
      '',
    ].join('\n'),

  hi: () => ['  Hi! type "help" to see available commands.', ''].join('\n'),

  ping: () => ['  PONG! ', '  latency: ' + Math.floor(Math.random() * 20 + 5) + 'ms', ''].join('\n'),

  matrix: () =>
    [
      '  Wake up, Neo...',
      '  The Matrix has you...',
      '  Follow the white rabbit. 🐇',
      '',
    ].join('\n'),
}

const BANNER = [
  '  ══════════════════════════════════════╗',
  '  ║   Kittipong Moodjun — Portfolio      ║',
  '  ║   type "help" to get started         ',
  '  ══════════════════════════════════════╝',
  '',
].join('\n')

export const Terminal = clientEntry(
  import.meta.url,
  function Terminal(handle: Handle) {
    let lines: TermLine[] = [{ type: 'output', text: BANNER }]
    let history: string[] = []
    let historyIndex = -1
    let currentInput = ''
    let inputEl: HTMLInputElement | null = null
    let bodyEl: HTMLElement | null = null

    function addOutput(text: string) {
      lines.push({ type: 'output', text })
    }

    function addInput(text: string) {
      lines.push({ type: 'input', text })
    }

    function processCommand(raw: string) {
      let trimmed = raw.trim()
      if (!trimmed) return

      history.unshift(trimmed)
      if (history.length > 50) history.pop()
      historyIndex = -1

      addInput('guest@portfolio:~$ ' + trimmed)

      let parts = trimmed.split(/\s+/)
      let cmd = parts[0]!.toLowerCase()
      let args = parts.slice(1)

      if (cmd === 'clear' || cmd === 'cls') {
        lines = []
        handle.update()
        return
      }

      if (cmd === 'echo') {
        addOutput('  ' + args.join(' ') + '\n')
        handle.update()
        return
      }

      if (cmd === 'cat' && args[0] === 'about') {
        addOutput(COMMANDS.cat())
        handle.update()
        return
      }

      let fn = COMMANDS[cmd]
      if (fn) {
        addOutput(fn())
      } else {
        addOutput('  command not found: ' + cmd + '\n  type "help" for available commands.\n')
      }

      handle.update()
    }

    function scrollToBottom() {
      if (bodyEl) {
        bodyEl.scrollTop = bodyEl.scrollHeight
      }
    }

    function setupTerminal() {
      bodyEl = document.querySelector('[data-terminal-body]') as HTMLElement | null
      inputEl = document.querySelector('[data-terminal-input]') as HTMLInputElement | null

      if (!inputEl) return

      inputEl.addEventListener('input', (e: Event) => {
        currentInput = (e.target as HTMLInputElement).value
      })

      inputEl.addEventListener('keydown', (e: KeyboardEvent) => {
        if (e.key === 'Enter') {
          e.preventDefault()
          let cmd = currentInput
          currentInput = ''
          if (inputEl) inputEl.value = ''
          processCommand(cmd)
        } else if (e.key === 'ArrowUp') {
          e.preventDefault()
          if (history.length > 0) {
            if (historyIndex < history.length - 1) {
              historyIndex++
            }
            currentInput = history[historyIndex]!
            if (inputEl) inputEl.value = currentInput
          }
        } else if (e.key === 'ArrowDown') {
          e.preventDefault()
          if (historyIndex > 0) {
            historyIndex--
            currentInput = history[historyIndex]!
          } else {
            historyIndex = -1
            currentInput = ''
          }
          if (inputEl) inputEl.value = currentInput
        } else if (e.key === 'Tab') {
          e.preventDefault()
          let trimmed = currentInput.trim().toLowerCase()
          if (trimmed) {
            let matches = Object.keys(COMMANDS).filter((c) => c.startsWith(trimmed))
            if (matches.length === 1) {
              currentInput = matches[0]!
              if (inputEl) inputEl.value = currentInput
            }
          }
        } else if (e.key === 'l' && e.ctrlKey) {
          e.preventDefault()
          lines = []
          handle.update()
        }
      })

      scrollToBottom()
      inputEl.focus()
    }

    if (typeof document !== 'undefined') {
      handle.queueTask((signal) => {
        if (signal.aborted) return
        setupTerminal()
      })
    }

    return () => {
      handle.queueTask((signal) => {
        if (signal.aborted) return
        scrollToBottom()
      })

      return (
        <div className="border border-white/20 bg-black/60 backdrop-blur-sm select-none cursor-text">
          {/* Title bar */}
          <div className="flex items-center justify-between px-3 py-2 border-b border-white/10">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
            </div>
            <span className="text-[9px] font-mono text-white/40 tracking-wider">portfolio.sh</span>
            <span className="text-[9px] font-mono text-white/30">interactive</span>
          </div>

          {/* Body */}
          <div data-terminal-body="" className="p-3 h-[220px] lg:h-[260px] overflow-y-auto terminal-scroll">
            {lines.map((line, i) => {
              if (line.type === 'input') {
                return (
                  <div key={i} className="text-[10px] lg:text-xs font-mono leading-relaxed">
                    <span style={{ color: 'rgba(255,255,255,0.4)' }}>guest@portfolio:~$ </span>
                    <span className="text-white">{line.text.replace('guest@portfolio:~$ ', '')}</span>
                  </div>
                )
              }
              return (
                <div
                  key={i}
                  className="text-[10px] lg:text-xs font-mono leading-relaxed whitespace-pre-wrap"
                  style={{ color: 'rgba(255,255,255,0.6)' }}
                >
                  {line.text || '\u00A0'}
                </div>
              )
            })}

            {/* Active input line */}
            <div className="flex items-center text-[10px] lg:text-xs font-mono leading-relaxed">
              <span style={{ color: 'rgba(255,255,255,0.4)' }}>guest@portfolio:~$&nbsp;</span>
              <input
                data-terminal-input=""
                type="text"
                spellCheck={false}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                className="flex-1 bg-transparent text-white outline-none border-none caret-white font-mono text-[10px] lg:text-xs"
                style={{ minWidth: '40px' }}
              />
            </div>
          </div>
        </div>
      )
    }
  },
)
