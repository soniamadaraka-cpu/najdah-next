'use client'

import dynamic from 'next/dynamic'

// The map library (Leaflet) needs a browser, so the map loads only there, never during the build.
const OfficeMap = dynamic(() => import('./OfficeMap'), { ssr: false })

export default OfficeMap
