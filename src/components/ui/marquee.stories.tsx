import preview from "../../../.storybook/preview"
import { Marquee } from "./marquee"

const items = ["Next.js", "React", "Tailwind CSS", "shadcn/ui", "Motion", "Sonner"]

const meta = preview.meta({
  component: Marquee,
  args: {
    children: items.map((item) => (
      <span key={item} className="rounded-md border px-4 py-2 text-sm">
        {item}
      </span>
    )),
  },
})

export const Default = meta.story({})

export const Reverse = meta.story({ args: { reverse: true } })

export const PauseOnHover = meta.story({ args: { pauseOnHover: true } })

export const Vertical = meta.story({
  args: { vertical: true, className: "h-64" },
})
