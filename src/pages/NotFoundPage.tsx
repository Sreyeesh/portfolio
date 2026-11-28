import { Link } from 'react-router'
import { buttonStyles } from '../components/buttonStyles'
import { Page } from '../components/Page'

export function NotFoundPage() {
  return (
    <Page
      title="Page not found | Sreyeesh Garimella"
      description="This page does not exist."
      heading="Page not found"
      intro="The page you are looking for does not exist or has moved."
    >
      <Link to="/" className={buttonStyles('primary')}>
        Go to the home page
      </Link>
    </Page>
  )
}
