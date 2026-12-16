import { toast } from "sonner"
import { expect, waitFor } from "storybook/test"

import preview from "../../../.storybook/preview"
import { Button } from "./button"
import { Toaster } from "./sonner"

const meta = preview.meta({
  component: Toaster,
  render: (args) => (
    <>
      <Toaster {...args} />
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => toast("Event has been created")}>
          Default
        </Button>
        <Button variant="outline" onClick={() => toast.success("Changes saved")}>
          Success
        </Button>
        <Button variant="outline" onClick={() => toast.error("Something went wrong")}>
          Error
        </Button>
      </div>
    </>
  ),
})

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Success" }))
    await waitFor(() =>
      expect(document.body).toHaveTextContent("Changes saved")
    )
  },
})
