import { useEffect } from 'react'
import { profile } from './data'

export default function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${profile.name}` : profile.name
  }, [title])
}
