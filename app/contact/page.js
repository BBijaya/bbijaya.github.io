import Contact from '../../components/Contact'

export const metadata = {
  title: 'Contact',
  description: 'Get in touch for security and infrastructure collaboration opportunities.',
}

export default function ContactPage() {
  return (
    <div style={{ paddingTop: '80px' }}>
      <Contact />
    </div>
  )
}
