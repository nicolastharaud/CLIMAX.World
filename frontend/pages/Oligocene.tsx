import { EmptySection } from './ui/EmptySection'
import { SECTION_THEMES } from './ui/sections'

export default function Oligocene() {
  return (
    <EmptySection
      title="Oligocene"
      intro="Let’s go back 30 million years..."
      theme={SECTION_THEMES['/oligocene']!}
    />
  )
}
