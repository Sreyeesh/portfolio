import { buttonStyles } from '../components/buttonStyles'
import { TransitionLink } from '../components/TransitionLink'
import { Page } from '../components/Page'
import { pages } from '../content/pages'

export function NotFoundPage() {
  return (
    <Page
      meta={pages.notFound}
      heading="Page not found"
      intro="The page you are looking for does not exist or has moved."
    >
      <TransitionLink to="/" className={buttonStyles('primary')}>
        Go to the home page
      </TransitionLink>
    </Page>
  )
}
