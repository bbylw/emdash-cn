import type { DocGroup } from './types'
import { startGroups } from './data/start'
import { guidesSections1 } from './data/guides1'
import { guidesSections2 } from './data/guides2'
import { pluginGroups } from './data/plugins'
import { themeGroup, deploymentGroup } from './data/platform'
import { conceptGroup, referenceGroup, contributingGroup } from './data/reference'

export const allGroups: DocGroup[] = [
  ...startGroups,
  {
    label: '指南',
    sections: [...guidesSections1, ...guidesSections2].map((section) => ({
      ...section,
      slug: `guides/${section.slug}`,
    })),
  },
  ...pluginGroups,
  contributingGroup,
  themeGroup,
  deploymentGroup,
  conceptGroup,
  referenceGroup,
]
