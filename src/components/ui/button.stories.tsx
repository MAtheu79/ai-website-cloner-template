import { expect, fn } from "storybook/test"

import preview from "../../../.storybook/preview"
import { Button } from "./button"

const meta = preview.meta({
  component: Button,
  args: { children: "Button", onClick: fn() },
})

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Button" }))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
})

export const Outline = meta.story({ args: { variant: "outline" } })

export const Secondary = meta.story({ args: { variant: "secondary" } })

export const Ghost = meta.story({ args: { variant: "ghost" } })

export const Destructive = meta.story({
  args: { variant: "destructive", children: "Delete" },
})

export const Link = meta.story({ args: { variant: "link" } })

export const Small = meta.story({ args: { size: "sm" } })

export const Large = meta.story({ args: { size: "lg" } })

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Button" })).toBeDisabled()
  },
})
