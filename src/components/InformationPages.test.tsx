import React from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { DocumentationPage, PrivacyPolicyPage, TermsOfServicePage } from './InformationPages'

afterEach(cleanup)

it('provides user guidance and links to the catalogs and contact page', () => {
  render(<DocumentationPage />)
  expect(screen.getByRole('heading', { name: 'ỌJÀ AI Documentation' })).toBeTruthy()
  expect(screen.getByRole('heading', { name: 'Publish a model or dataset' })).toBeTruthy()
  expect(screen.getByRole('link', { name: 'Oja Models' }).getAttribute('href')).toBe('/models')
  expect(screen.getByRole('link', { name: 'Oja Datasets' }).getAttribute('href')).toBe('/datasets')
  expect(screen.getByRole('link', { name: 'contact page' }).getAttribute('href')).toBe('/contact')
})

it('identifies missing operator details in the privacy policy', () => {
  render(<PrivacyPolicyPage />)
  expect(screen.getByRole('heading', { name: 'Privacy Policy' })).toBeTruthy()
  expect(screen.queryByText('Review draft')).toBeNull()
  expect(screen.getByText(/Operator’s full legal name and business address: to be confirmed/)).toBeTruthy()
  expect(screen.getByRole('link', { name: 'Nigeria Data Protection Act 2023' })).toBeTruthy()
})

it('provides a support contact in the terms', () => {
  render(<TermsOfServicePage />)
  expect(screen.getByRole('heading', { name: 'Terms of Service' })).toBeTruthy()
  expect(screen.queryByText('Review draft')).toBeNull()
  expect(screen.getByRole('link', { name: 'oja.ai@mailab.io' }).getAttribute('href')).toBe('mailto:oja.ai@mailab.io')
})
