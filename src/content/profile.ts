import rawProfile from './profile.yml'
import { ProfileSchema } from './schema'

/**
 * Profile from profile.yml, checked against ProfileSchema.
 * A typo or missing field throws here, naming the field,
 * so the tests and the build fail before anything reaches the live site.
 */
export const profile = ProfileSchema.parse(rawProfile)
