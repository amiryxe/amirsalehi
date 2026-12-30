import * as React from 'react'

import Layout from '../../components/layout'
import Seo from '../../components/seo'

export default function Videos() {
  return (
    <Layout pageTitle="ویدئوها">
      <div className="rounded-xl border border-dashed border-gray-300 px-6 py-16 text-center dark:border-gray-700">
        <p className="text-lg text-gray-600 dark:text-gray-300">ویدئوها به‌زودی اینجا اضافه می‌شن.</p>
      </div>
    </Layout>
  )
}

export const Head = () => <Seo noindex title="ویدئوها" pathname="/videos/" />
