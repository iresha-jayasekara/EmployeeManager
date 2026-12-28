import React, { ReactNode, Suspense } from "react";

import Header from '@/app/components/Header'

import Footer from '@/app/components/Footer'
import Loading from "./loading";




interface Props {
    children: ReactNode;
}
 
const RootLayout = ({ children }:Props)=> {
  return (
    <>
    <html>

      <body>
      <Header></Header>
      <Suspense fallback={<Loading/>}>
      <main>{children}</main>
      </Suspense>
      
      </body>
    </html>
    </>
  )
}

export default RootLayout