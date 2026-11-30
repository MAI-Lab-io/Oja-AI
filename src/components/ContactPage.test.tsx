import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ContactPage } from './ContactPage'
import { apiRequest } from '../lib/api'

vi.mock('../auth/AuthContext', () => ({ useAuth: () => ({ user: null }) }))
vi.mock('../lib/api', () => ({ apiRequest: vi.fn() }))

describe('ContactPage', () => {
  afterEach(() => cleanup())
  beforeEach(() => vi.clearAllMocks())

  it('submits the form to Django and shows a success message', async () => {
    const user = userEvent.setup()
    vi.mocked(apiRequest).mockResolvedValue({ detail: 'Message received.' })
    render(<ContactPage />)

    await user.type(screen.getByLabelText('Your name'), 'Ada Lovelace')
    await user.type(screen.getByLabelText('Email address'), 'ada@example.com')
    await user.selectOptions(screen.getByLabelText('What can we help with?'), 'Platform question')
    await user.type(screen.getByLabelText('Message'), 'I have a question about the platform.')
    await user.click(screen.getByRole('button', { name: 'Send message' }))

    await screen.findByText('Your message has been submitted. We’ll get back to you by email.')
    expect(apiRequest).toHaveBeenCalledWith('/api/v1/accounts/contact/', {
      method: 'POST',
      body: JSON.stringify({
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        topic: 'Platform question',
        message: 'I have a question about the platform.',
        website: '',
      }),
    })
    expect(screen.getByText('Your message has been submitted. We’ll get back to you by email.')).toBeTruthy()
  })

  it('shows an error when the backend cannot accept the message', async () => {
    const user = userEvent.setup()
    vi.mocked(apiRequest).mockRejectedValue(new Error('The contact form is not configured.'))
    render(<ContactPage />)

    await user.type(screen.getByLabelText('Your name'), 'Ada Lovelace')
    await user.type(screen.getByLabelText('Email address'), 'ada@example.com')
    await user.selectOptions(screen.getByLabelText('What can we help with?'), 'Other')
    await user.type(screen.getByLabelText('Message'), 'Please help with my account.')
    fireEvent.click(screen.getByRole('button', { name: 'Send message' }))

    expect((await screen.findByRole('alert')).textContent).toContain('The contact form is not configured.')
  })
})
