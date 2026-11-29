import { useContext } from 'react'
import { expect, fn, screen, waitFor, within } from 'storybook/test'
import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'

import ContextProvider from 'frontend/state/ContextProvider'
import {
  defaultThemes,
  isLightTheme,
  toThemePreference
} from 'frontend/helpers/themes'
import { ThemeSelector } from '.'

const meta = {
  title: 'Forms/ThemeSelector',
  component: ThemeSelector,
  parameters: {
    docs: {
      description: {
        component:
          'Theme picker from the accessibility settings: a light theme, a dark theme and a switch to follow the system or keep one of them. Custom CSS files from the custom themes folder are offered in both lists.'
      }
    }
  }
} satisfies Meta<typeof ThemeSelector>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

const WithRemovedTheme: Decorator = (Story) => {
  const appContext = useContext(ContextProvider)

  return (
    <ContextProvider.Provider
      value={{
        ...appContext,
        themePreference: { mode: 'dark', light: 'gone.css', dark: 'gone.css' }
      }}
    >
      <Story />
    </ContextProvider.Provider>
  )
}

export const RemovedThemeFallsBackToDefault: Story = {
  decorators: [WithRemovedTheme],
  play: async ({ canvas }) => {
    const [light, dark] = canvas.getAllByRole('combobox')
    await expect(light).toHaveTextContent('Alucard')
    await expect(dark).toHaveTextContent('Heroic Blue Theme')
  }
}

const setThemePreference = fn()

const WithSpy: Decorator = (Story) => {
  const appContext = useContext(ContextProvider)

  return (
    <ContextProvider.Provider
      value={{
        ...appContext,
        themePreference: toThemePreference({ theme: 'system' }),
        setThemePreference
      }}
    >
      <Story />
    </ContextProvider.Provider>
  )
}

export const SwitchesBetweenSystemLightAndDark: Story = {
  decorators: [WithSpy],
  play: async ({ canvas, userEvent }) => {
    await expect(
      canvas.getByRole('tab', { name: 'Follow system' })
    ).toHaveAttribute('aria-selected', 'true')
    await userEvent.click(canvas.getByRole('tab', { name: 'Light' }))
    await expect(setThemePreference).toHaveBeenLastCalledWith({ mode: 'light' })
  }
}

export const WithCustomThemes: Story = {
  beforeEach: () => {
    window.api.getCustomThemes = () =>
      Promise.resolve(['neon.css', 'paper.css'])
    return () => {
      delete (window.api as Partial<typeof window.api>).getCustomThemes
    }
  },
  play: async ({ canvas, userEvent }) => {
    for (const index of [0, 1]) {
      await userEvent.click(canvas.getAllByRole('combobox')[index])
      await expect(
        await screen.findByRole('option', { name: 'neon.css' })
      ).toBeInTheDocument()
      await userEvent.keyboard('{Escape}')
      await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    }
  }
}

export const ListsEveryBuiltInTheme: Story = {
  play: async ({ canvas, userEvent }) => {
    for (const [index, light] of [true, false].entries()) {
      await userEvent.click(canvas.getAllByRole('combobox')[index])
      const listbox = await screen.findByRole('listbox')
      const labels = within(listbox)
        .getAllByRole('option')
        .map((option) => option.textContent)
      await expect(labels).toEqual(
        Object.keys(defaultThemes)
          .filter((theme) => isLightTheme(theme) === light)
          .map((theme) => defaultThemes[theme])
      )
      await userEvent.keyboard('{Escape}')
      await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    }
  }
}
