import { Brain } from 'lucide-react'

export function SiteFooter() {
  return <footer className="bg-gray-900 py-12 text-white">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
        <div>
          <div className="mb-4 flex items-center space-x-3">
            <div className="rounded-lg bg-indigo-600 p-2"><Brain className="h-6 w-6 text-white" aria-hidden="true" /></div>
            <span className="text-xl font-semibold">{'\u1ECCJ\u00C0 AI'}</span>
          </div>
          <p className="text-gray-400">Advancing AI through shared models, datasets, collaborative innovation, and accessible technology.</p>
        </div>
        <div>
          <h2 className="mb-4 font-semibold">Platform</h2>
          <ul className="space-y-2 text-gray-400">
            <li><a href="/models" className="transition-colors hover:text-white">Oja Models</a></li>
            <li><a href="/datasets" className="transition-colors hover:text-white">Oja Datasets</a></li>
            <li><a href="#" className="transition-colors hover:text-white">Evaluation Tools</a></li>
            <li><a href="#" className="transition-colors hover:text-white">Analytics</a></li>
            <li><a href="#" className="transition-colors hover:text-white">API Access</a></li>
          </ul>
        </div>
        <div>
          <h2 className="mb-4 font-semibold">Resources</h2>
          <ul className="space-y-2 text-gray-400">
            <li><a href="/documentation" className="transition-colors hover:text-white">Documentation</a></li>
            <li><a href="#" className="transition-colors hover:text-white">Tutorials</a></li>
            <li><a href="#" className="transition-colors hover:text-white">Research Papers</a></li>
          </ul>
        </div>
        <div>
          <h2 className="mb-4 font-semibold">Company</h2>
          <ul className="space-y-2 text-gray-400">
            <li><a href="/#what-is-oja-ai" className="transition-colors hover:text-white">About Us</a></li>
            <li><a href="#" className="transition-colors hover:text-white">Careers</a></li>
            <li><a href="/privacy" className="transition-colors hover:text-white">Privacy Policy</a></li>
            <li><a href="/terms" className="transition-colors hover:text-white">Terms of Service</a></li>
            <li><a href="/contact" className="transition-colors hover:text-white">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="mt-12 border-t border-gray-800 pt-8 text-center text-gray-400">
        <p>© 2025 MAI Lab. All rights reserved</p>
      </div>
    </div>
  </footer>
}
