import "@/styles/globals.css";
import {
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query"

import "react-toastify/dist/ReactToastify.css"; 

import { Inter, Playfair_Display } from 'next/font/google'
// import { MainLayout } from '@/components'
import { EnterChatContextComponent } from '@/context'
import { ToastContainer } from "react-toastify";

const queryClient = new QueryClient();
const queryCache = new QueryCache();

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-inter',
})

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-playfair-display',
})

export default function App({ Component, pageProps }) {
  return(<div className={`${inter.variable} ${playfairDisplay.variable}`}>
    <QueryClientProvider client={queryClient} queryCache={queryCache}>
    <EnterChatContextComponent>
      {/* <MainLayout> */}
      <ToastContainer/>
        <Component {...pageProps} />  
      {/* </MainLayout> */}
    </EnterChatContextComponent>
    </QueryClientProvider>
  </div>)
}
