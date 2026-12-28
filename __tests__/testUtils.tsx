import React from 'react'
import { render } from '@testing-library/react'
import Providers from '@/app/providers'

export const henri: Employee = {
  id: '1', first_name: 'Henri', last_name: 'Rodriguez', email: 'henri@example.com', number: '+94771111111', gender: 'M', photo: '',
}
export const lindsay: Employee = {
  id: '2', first_name: 'Lindsay', last_name: 'Trantow', email: 'lindsay@example.com', number: '+94772222222', gender: 'F', photo: '',
}

export const renderWithProviders = (ui: React.ReactElement) => render(<Providers>{ui}</Providers>)

export const reply = (status: number, body?: unknown) => ({ ok: status < 400, status, json: async () => body }) as Response
