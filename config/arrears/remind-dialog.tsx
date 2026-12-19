/** @jsxImportSource @protobase/layout */
import { Dialog, Input, dialog } from '@protobase/layout'

/** What "Send reminder" asks before it opens the mail: an optional note for under what is outstanding. */
export const remindDialog = dialog(
  'remind',
  <Dialog title="Send reminder">
    <Input name="note" label="Note" type="multiline" help="Added to the mail under what is outstanding." />
  </Dialog>,
)
