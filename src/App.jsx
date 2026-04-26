import { useState } from 'react';
import ResumeUpload from './components/ResumeUpload';
import AnalysisResults from './components/AnalysisResult';
import Header from './components/Header';

function App() {
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleAnalysisComplete = (results) => {
    setAnalysis(results)
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />
      <main className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-6">
            AI Resume Analyzer
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Upload your resume and get instant ATS score, missing keywords, and expert suggestions
          </p>
        </div>

        {!analysis ? (
          <ResumeUpload 
            onAnalysisComplete={handleAnalysisComplete}
            loading={loading}
            setLoading={setLoading}
            setError={setError}
            error={error}
          />
        ) : (
          <AnalysisResults analysis={analysis} onNewAnalysis={() => setAnalysis(null)} />
        )}
      </main>
    </div>
  )
}

export default App