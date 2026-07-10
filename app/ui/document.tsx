import type { Handle, RemixNode } from 'remix/ui'

import { routes } from '../routes.ts'

export interface DocumentProps {
  children?: RemixNode
  head?: RemixNode
  title?: string
}

const DEFAULT_TITLE = readAppDisplayName('Portfolio')

export function Document(handle: Handle<DocumentProps>) {
  return () => {
    let { children, head, title = DEFAULT_TITLE } = handle.props

    return (
      <html lang="en">
        <head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
          <script src="https://cdn.tailwindcss.com"></script>
          <style>{`
            .dither-pattern {
              background-image: 
                repeating-linear-gradient(0deg, transparent 0px, transparent 1px, white 1px, white 2px),
                repeating-linear-gradient(90deg, transparent 0px, transparent 1px, white 1px, white 2px);
              background-size: 3px 3px;
            }
          `}</style>
          <title>{title}</title>
          {head}
        </head>
        <body>
          {children}
          <script type="module" src={routes.assets.href({ path: 'app/assets/entry.ts' })}></script>
        </body>
      </html>
    )
  }
}

function readAppDisplayName(value: string): string {
  return value.startsWith('%%') ? 'Remix App' : decodeURIComponent(value)
}
