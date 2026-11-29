import { z } from 'zod/mini'
import rawProjects from './projects.yml'
import { ProjectSchema } from './schema'

/**
 * Projects from projects.yml, checked against ProjectSchema.
 * A typo or missing field throws here, naming the project and the field,
 * so the tests and the build fail before anything reaches the live site.
 */
export const projects = z.array(ProjectSchema).parse(rawProjects)
