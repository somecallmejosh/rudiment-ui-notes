'use client'

import { useState } from 'react'
import { login, updateUser } from '@netlify/identity'
import { RudiButton, RudiForm, rudiToast } from 'rudiment-ui'
import { useNotes } from '@/components/notes-provider'
import { PasswordField } from '@/components/password-field'
import { MIN_PASSWORD, authMessage, passwordError } from '@/lib/validation'

type Errors = { old?: string; password?: string; confirm?: string; form?: string }

export function ChangePasswordForm() {
  const { user } = useNotes()
  const [errors, setErrors] = useState<Errors>({})
  const [pending, setPending] = useState(false)
  const [formKey, setFormKey] = useState(0)

  async function onSubmit(data: FormData) {
    const old = String(data.get('old') ?? '')
    const password = String(data.get('password') ?? '')
    const confirm = String(data.get('confirm') ?? '')
    const next: Errors = {
      old: old ? undefined : 'Please enter your current password.',
      password: passwordError(password) ?? (password === old ? 'Choose a password you haven’t used here.' : undefined),
      confirm: confirm === password ? undefined : 'Passwords don’t match.',
    }
    setErrors(next)
    if (next.old || next.password || next.confirm) return

    setPending(true)
    try {
      // Identity's updateUser doesn't check the old password, so confirm it by logging in again.
      try {
        await login(user.email, old)
      } catch {
        setErrors({ old: 'That password is incorrect.' })
        return
      }
      await updateUser({ password })
      rudiToast.success('Password changed successfully!')
      setFormKey((k) => k + 1)
    } catch (error) {
      setErrors({ form: authMessage(error) })
    } finally {
      setPending(false)
    }
  }

  return (
    <section aria-labelledby="settings-title" className="flex flex-col gap-6">
      <h2 id="settings-title" className="m-0 text-preset-3 text-ink">
        Change Password
      </h2>
      <RudiForm
        key={formKey}
        onSubmit={onSubmit}
        errors={errors.form ? [errors.form] : []}
        noValidate
        className="flex flex-col gap-6"
      >
        <PasswordField id="old" name="old" label="Old Password" autoComplete="current-password" errorMessage={errors.old} />
        <PasswordField
          id="password"
          name="password"
          label="New Password"
          autoComplete="new-password"
          description={`At least ${MIN_PASSWORD} characters`}
          errorMessage={errors.password}
        />
        <PasswordField
          id="confirm"
          name="confirm"
          label="Confirm New Password"
          autoComplete="new-password"
          errorMessage={errors.confirm}
        />
        <div className="flex justify-end">
          <RudiButton type="submit" isLoading={pending}>
            Save Password
          </RudiButton>
        </div>
      </RudiForm>
    </section>
  )
}
