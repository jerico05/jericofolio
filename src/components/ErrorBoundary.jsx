import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('[Portfolio]', error, info?.componentStack)
  }

  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-gray-50">
          <div className="max-w-md w-full bg-white rounded-2xl border border-red-100 shadow-card p-8 text-center">
            <h1 className="text-lg font-bold text-gray-900 mb-2">Erreur d&apos;affichage</h1>
            <p className="text-sm text-gray-600 mb-4">
              Le portfolio n&apos;a pas pu se charger. Redémarrez le serveur de développement, puis rechargez la page
              (Ctrl+F5).
            </p>
            <pre className="text-left text-xs text-red-600 bg-red-50 rounded-lg p-3 overflow-auto max-h-32">
              {this.state.error.message}
            </pre>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}