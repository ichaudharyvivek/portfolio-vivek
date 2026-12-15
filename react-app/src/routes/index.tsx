import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import { SiteDataProvider } from '@/features/site-data'
import {
  AboutPage,
  ContactPage,
  HomePage,
  NotFoundPage,
  ResumePage,
  WorkPage,
} from '@/pages'

import { Layout } from './Layout'

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/about', element: <AboutPage /> },
      { path: '/resume', element: <ResumePage /> },
      { path: '/work', element: <WorkPage /> },
      { path: '/contact', element: <ContactPage /> },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
])

export function AppRouter() {
  return (
    <SiteDataProvider>
      <RouterProvider router={router} />
    </SiteDataProvider>
  )
}
