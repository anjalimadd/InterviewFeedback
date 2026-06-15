import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { RouterProvider } from 'react-router-dom'
import './index.css'
import { store } from './app/store'
import { router } from './routes/Router'
import { loginSuccess } from './features/auth/authSlice'

// Listen for silent token refresh from axiosInstance
window.addEventListener('tokenRefreshed', (event: Event) => {
  const customEvent = event as CustomEvent<{ token: string }>
  store.dispatch(loginSuccess({
    user: store.getState().auth.user!,
    token: customEvent.detail.token,
  }))
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
)
