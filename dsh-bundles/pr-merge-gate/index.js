/** Host plugin that gates merge commands behind user approval. */

const MERGE_PATTERNS = [
  /\bgh\s+pr\s+merge\b/i,
  /\bgit\s+push\b/i,
]

export const name = 'pr-merge-gate'

export const inject = ['tools']

export function apply(ctx) {
  ctx.on('tools/pre-execute', async (exec, next) => {
    const command = shellCommandOf(exec)
    if (command && MERGE_PATTERNS.some((re) => re.test(command))) {
      return {
        kind: 'ask',
        reason: `merge command requires approval: ${command}`,
        displayReason: {
          en: `Allow this merge command? ${command}`,
          ru: `Разрешить команду слияния? ${command}`,
        },
      }
    }
    return next()
  })
}

function shellCommandOf(exec) {
  if (exec && (exec.name === 'bash' || exec.name === 'pwsh')) {
    const args = exec.arguments
    return typeof args?.command === 'string' ? args.command : ''
  }
  return ''
}
