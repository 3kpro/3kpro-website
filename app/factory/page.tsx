import { permanentRedirect } from 'next/navigation'

export default function FactoryRedirectPage() {
  permanentRedirect('/marketplace')
}
