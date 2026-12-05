'use client'

import { RudiButton, RudiDialog, RudiIcon } from 'rudiment-ui'

type Props = {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  isPending?: boolean
  title: string
  body: string
  icon: string
  confirmLabel: string
  destructive?: boolean
}

export function ConfirmDialog({ isOpen, onClose, onConfirm, isPending, title, body, icon, confirmLabel, destructive }: Props) {
  return (
    <RudiDialog isOpen={isOpen} onClose={onClose} title={title} size="sm">
      <div className="flex gap-4">
        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-subtle text-ink">
          <RudiIcon icon={icon} size={24} />
        </span>
        <p className="m-0 text-preset-5 text-ink-2">{body}</p>
      </div>
      <RudiDialog.Footer>
        <RudiButton variant="ghost" className="nt-btn-muted" onPress={onClose}>
          Cancel
        </RudiButton>
        <RudiButton variant={destructive ? 'destructive' : 'primary'} isLoading={isPending} onPress={onConfirm}>
          {confirmLabel}
        </RudiButton>
      </RudiDialog.Footer>
    </RudiDialog>
  )
}
