import {createRoot} from 'react-dom/client'
import {BrowserRouter} from 'react-router-dom'
import "stream-chat-react/dist/css/v2/index.css";
import './index.css'
import App from './App.jsx'
import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
const queryclient = new QueryClient();


const root = createRoot(document.getElementById('root'));
root.render(
  <QueryClientProvider client={queryclient}>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </QueryClientProvider>
)