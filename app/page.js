import Hero from '../components/Hero'
import { getPublishedPosts } from '../lib/posts'

export default function Home() {
  return <Hero hasPosts={getPublishedPosts().length > 0} />
}
