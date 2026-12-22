import { describe, expect, it } from 'vitest'
import { reminderMail } from './mail'

const reminder = { email: 'maria@example.com', number: 'HC-2022-000129', balance: '7478.40', currency: 'EUR', oldest_due_on: '2023-11-01' }

describe('reminderMail', () => {
  it('says what is outstanding, with the note under it', () => {
    expect(reminderMail({ ...reminder, note: 'Please pay this week.' })).toEqual({
      email: 'maria@example.com',
      subject: 'Rent outstanding on lease HC-2022-000129',
      body: '7478.40 EUR is outstanding, the oldest since 2023-11-01.\n\nPlease pay this week.',
    })
  })

  it('says only what is outstanding without a note', () => {
    expect(reminderMail(reminder).body).toBe('7478.40 EUR is outstanding, the oldest since 2023-11-01.')
  })
})
