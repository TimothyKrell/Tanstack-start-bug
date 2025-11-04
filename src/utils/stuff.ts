import { createServerFn } from '@tanstack/react-start'

export const randomOne = createServerFn({
  method: 'GET',
}).handler(async () => {
  return 999999
})
