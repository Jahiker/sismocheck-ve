import { createHashRouter, RouterProvider } from 'react-router-dom'
import { Layout } from './Layout'
import { HomePage } from '@/features/home/HomePage'
import { ChecklistPage } from '@/features/checklist/ChecklistPage'
import { ResultPage } from '@/features/result/ResultPage'
import { HistoryPage } from '@/features/history/HistoryPage'
import { EmergencyContactsPage } from '@/features/resources/EmergencyContactsPage'
import { PhotoAnalysisPage } from '@/features/ai/PhotoAnalysisPage'
import { NotFoundPage } from './NotFoundPage'

// HashRouter: evita los 404 de SPA en GitHub Pages sin hacks de 404.html.
const router = createHashRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'evaluacion', element: <ChecklistPage /> },
      { path: 'resultado/:assessmentId', element: <ResultPage /> },
      { path: 'historial', element: <HistoryPage /> },
      { path: 'recursos', element: <EmergencyContactsPage /> },
      { path: 'analisis', element: <PhotoAnalysisPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

export function App() {
  return <RouterProvider router={router} />
}
