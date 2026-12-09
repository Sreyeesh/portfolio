// Loads the site content from the YAML files next to this file and checks
// each one against its Zod schema in schema.ts. A typo or missing field
// throws here, naming the field, so the tests and the build fail before
// anything reaches the live site.
// Edit the content in the .yml files, not here. Source: docs/resume.pdf.

import { z } from 'zod/mini'
import rawEducation from './education.yml'
import rawGlance from './glance.yml'
import rawJobs from './jobs.yml'
import rawServices from './services.yml'
import rawTalks from './talks.yml'
import {
  EducationSchema,
  GlanceTileSchema,
  JobSchema,
  ServiceSchema,
  TalkSchema,
} from './schema'

export { profile } from './profile'

export const talks = z.array(TalkSchema).parse(rawTalks)
export const services = z.array(ServiceSchema).parse(rawServices)
export const jobs = z.array(JobSchema).parse(rawJobs)
export const education = z.array(EducationSchema).parse(rawEducation)
export const glance = z.array(GlanceTileSchema).parse(rawGlance)
