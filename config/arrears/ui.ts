import { view } from '@protobase/schema'
import type { arrears } from './data'

export const arrearsView = view<typeof arrears>('arrears')
  .names({ singular: 'Arrears', plural: 'Arrears' })
  .help('Leases with rent outstanding: every charge minus its payments.')
  .fields((r) => ({
    lease_id: r.lease_id.label('Lease'),
    open_charges: r.open_charges.label('Open months').help('Charges not yet paid in full.'),
    balance: r.balance.label('Outstanding').decimals(2),
    currency: r.currency.help("The lease's currency."),
    oldest_due_on: r.oldest_due_on.label('Oldest due'),
  }))
  .list((r) => ({ columns: [r.lease_id, r.balance, r.currency, r.open_charges, r.oldest_due_on], sort: [[r.oldest_due_on, 'asc']] }))
  .filters((r, w) => [w.range(r.balance, { histogram: true }), w.range(r.open_charges)])
  .actions((a) => [
    a.flow('remind', {
      label: 'Send reminder',
      icon: 'mail',
      steps: [
        { dialog: 'remind' },
        { call: 'reminder-mail', name: 'mail', body: { lease_id: '{{lease_id}}', note: '{{@form.note}}' } },
        { go: 'mailto:{{@data.mail.email}}?subject={{@data.mail.subject}}&body={{@data.mail.body}}' },
      ],
    }),
  ])
