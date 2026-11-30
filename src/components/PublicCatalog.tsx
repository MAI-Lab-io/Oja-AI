import React, { useEffect, useState } from 'react'
import { Brain, Database } from 'lucide-react'
import { useAuth } from '../auth/AuthContext'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { PublicModelZoo } from './PublicModelZoo'
import { PublicDataZoo } from './PublicDataZoo'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

export function PublicCatalog({ initialTab = 'models' }: { initialTab?: 'models' | 'datasets' }) {
  const { user, signOut } = useAuth()
  const [tab, setTab] = useState(initialTab)
  useEffect(() => { setTab(initialTab) }, [initialTab])
  return <div className="min-h-screen bg-gray-50">
    <SiteHeader activePage={tab} signedIn={!!user} displayName={user?.username} onSignOut={signOut} />
    <main className="page-container page-content space-y-5">
      <div><h1 className="text-3xl font-bold">Explore models and datasets</h1><p className="text-gray-600 mt-2">Discover public AI resources, review their documentation, and download published versions.</p></div>
      <Tabs value={tab} onValueChange={value => {
        setTab(value as 'models' | 'datasets')
        window.history.pushState({}, '', value === 'models' ? '/models' : '/datasets')
        window.dispatchEvent(new PopStateEvent('popstate'))
      }} className="platform-tabs catalog-tabs">
        <TabsList aria-label="Resource type"><TabsTrigger value="models"><Brain aria-hidden="true" />Oja Models</TabsTrigger><TabsTrigger value="datasets"><Database aria-hidden="true" />Oja Datasets</TabsTrigger></TabsList>
        <TabsContent value="models"><PublicModelZoo embedded /></TabsContent>
        <TabsContent value="datasets"><PublicDataZoo embedded /></TabsContent>
      </Tabs>
    </main>
    <SiteFooter />
  </div>
}
