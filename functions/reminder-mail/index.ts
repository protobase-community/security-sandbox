import { badRequest, defineFunction, readJson } from '@protobase/server'
import { reminderMail } from './mail'

/** The body "Send reminder" posts: the lease in arrears and the note its dialog asked for. */
const readBody = async (request: Request) => {
  const body = (await readJson(request)) as { lease_id?: unknown; note?: unknown }
  const leaseId = typeof body.lease_id === 'number' || typeof body.lease_id === 'string' ? String(body.lease_id) : ''
  if (!/^\d+$/.test(leaseId)) throw badRequest('invalid-body', 'lease_id must be a lease id')
  if (body.note !== undefined && typeof body.note !== 'string') throw badRequest('invalid-body', 'note must be text')
  return { leaseId, note: body.note }
}

// POST /api/functions/reminder-mail { lease_id, note? }: the mail to the lease's primary tenant about what is outstanding,
// as { email, subject, body }. It reads as the caller, so it shows only what their access rules let them read.
export default defineFunction({ capability: 'arrears.read' }, async (request, { records }) => {
  const { leaseId, note } = await readBody(request)
  const [arrears, lease, signers] = await Promise.all([
    records.get('arrears', leaseId),
    records.get('leases', leaseId),
    records.list('lease_tenants', { filter: `lease_id = ${leaseId} AND role = "primary"`, page_size: 1 }),
  ])
  const tenantId = signers.items[0]?.tenant_id
  const tenant = tenantId === undefined ? undefined : await records.get('tenants', String(tenantId))
  return Response.json(
    reminderMail({
      email: String(tenant?.record.email ?? ''),
      number: String(lease.record.number),
      balance: String(arrears.record.balance),
      currency: String(arrears.record.currency),
      oldest_due_on: String(arrears.record.oldest_due_on),
      note,
    }),
  )
})
