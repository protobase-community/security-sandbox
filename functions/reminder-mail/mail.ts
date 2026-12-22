/** What the reminder says: what is outstanding, then the note when there is one. */
export type Reminder = { email: string; number: string; balance: string; currency: string; oldest_due_on: string; note?: string }

/** The mail "Send reminder" opens, as a mailto: URL's parts. */
export const reminderMail = ({ email, number, balance, currency, oldest_due_on, note }: Reminder) => {
  const outstanding = `${balance} ${currency} is outstanding, the oldest since ${oldest_due_on}.`
  return { email, subject: `Rent outstanding on lease ${number}`, body: note ? `${outstanding}\n\n${note}` : outstanding }
}
