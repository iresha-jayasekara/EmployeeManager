import React, { ReactNode, Suspense } from "react";
import type { Metadata } from "next";
import Header from '@/app/components/Header'
import Loading from "./loading";
import Providers from "./providers";

export const metadata: Metadata = { title: 'Employee Manager' }

const RootLayout = ({ children }: { children: ReactNode }) => {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Header />
          <Suspense fallback={<Loading />}>
            <main>{children}</main>
          </Suspense>
        </Providers>
      </body>
    </html>
  )
}

export default RootLayout
