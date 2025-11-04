import handler, { type ServerEntry } from '@tanstack/react-start/server-entry'

console.log('server.ts')

// Global error handler to catch unhandled errors
addEventListener('error', (event) => {
  console.error('=== Global Error Handler ===')
  console.error('Error:', event.error)
  if (event.error instanceof Error) {
    console.error('Message:', event.error.message)
    console.error('Stack:', event.error.stack)
  }
  console.error('===========================')
})

addEventListener('unhandledrejection', (event: any) => {
  if (event.reason instanceof Error && 'statusCode' in event.reason) return
  console.error('=== Unhandled Promise Rejection ===')
  console.error('Reason:', event.reason)
  if (event.reason instanceof Error) {
    console.error('Message:', event.reason.message)
    console.error('Stack:', event.reason.stack)
  }
  console.error('===================================')
})

export default {
  fetch(request) {
    console.log('this is our custom handler')
    return handler.fetch(request)
  },
} satisfies ServerEntry
