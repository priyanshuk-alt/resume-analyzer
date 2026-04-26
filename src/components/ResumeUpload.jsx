import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';


const mockKeywords = [
  'JavaScript', 'React', 'Node.js', 'Python', 'AWS', 'Docker', 'Git',
  'TypeScript', 'MongoDB', 'SQL', 'API', 'REST', 'GraphQL'
]

const analyzeResume = async (text) => {
  // Simulate AI analysis delay
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  const words = text.toLowerCase().split(/\s+/)
  const foundKeywords = mockKeywords.filter(keyword => 
    words.some(word => word.includes(keyword.toLowerCase()))
  )
  const missingKeywords = mockKeywords.filter(keyword => 
    !foundKeywords.includes(keyword)
  )

  const atsScore = Math.max(40, 90 - (missingKeywords.length * 5) + Math.random() * 10)

  return {
    atsScore: Math.round(atsScore),
    foundKeywords,
    missingKeywords: missingKeywords.slice(0, 5), // Show top 5 missing
    suggestions: generateSuggestions(missingKeywords, text),
    wordCount: words.length,
    sections: detectSections(text)
  }
}

const generateSuggestions = (missing, text) => {
  const suggestions = []
  
  if (missing.length > 0) {
    suggestions.push(`Add these keywords: ${missing.slice(0, 3).join(', ')}`)
  }
  
  if (text.length < 1000) {
    suggestions.push('Expand your experience section with quantifiable achievements')
  }
  
  suggestions.push('Use action verbs: "Developed", "Led", "Optimized"')
  suggestions.push('Include metrics: "increased sales by 30%", "reduced load time by 40%"')
  
  return suggestions.slice(0, 4)
}

const detectSections = (text) => {
  const sections = {}
  const lines = text.split('\n')
  
  lines.forEach(line => {
    const cleanLine = line.trim().toLowerCase()
    if (cleanLine.includes('experience') || cleanLine.includes('work')) sections.experience = true
    if (cleanLine.includes('education')) sections.education = true
    if (cleanLine.includes('skills')) sections.skills = true
  })
  
  return sections
}

const ResumeUpload = ({ onAnalysisComplete, loading, setLoading, setError, error }) => {
 const onDrop = useCallback(async (acceptedFiles) => {
  const file = acceptedFiles[0];

  if (file) {
    setLoading(true);
    setError("");

    try {
      // TEMP: simulate resume content
      const fakeText = "React JavaScript Node.js SQL API Developer";

      const results = await analyzeResume(fakeText);
      onAnalysisComplete(results);
    } catch (err) {
      setError("Error processing file");
      setLoading(false);
    }
  }
}, [onAnalysisComplete, setLoading, setError]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf']
    },
    maxFiles: 1
  })

  return (
    <div className="max-w-2xl mx-auto">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 px-6 py-4 rounded-2xl mb-8">
          {error}
        </div>
      )}
      
      <div
        {...getRootProps()}
        className={`group relative border-4 border-dashed rounded-3xl p-12 text-center transition-all duration-300 cursor-pointer ${
          isDragActive 
            ? 'border-primary-500 bg-primary-50 shadow-2xl scale-105' 
            : 'border-gray-300 hover:border-primary-400 hover:bg-primary-50 hover:shadow-xl'
        }`}
      >
        <input {...getInputProps()} />
        
        <div className="space-y-4">
          <div className="w-24 h-24 mx-auto bg-gradient-to-br from-primary-500 to-primary-600 rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-2xl">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              {isDragActive ? 'Drop your resume here!' : 'Drop your PDF resume'}
            </h2>
            <p className="text-lg text-gray-600">
              Drag & drop or click to upload. We support PDF files only.
            </p>
          </div>
          
          {loading && (
            <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center rounded-3xl">
              <div className="flex items-center space-x-3 text-primary-600">
                <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
                <span className="font-semibold">Analyzing your resume...</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-12 grid md:grid-cols-3 gap-6 text-center">
        <div className="p-6 bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50">
          <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="font-bold text-xl mb-2">ATS Optimized</h3>
          <p className="text-gray-600">Get instant ATS compatibility score</p>
        </div>
        
        <div className="p-6 bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50">
          <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <h3 className="font-bold text-xl mb-2">Keyword Analysis</h3>
          <p className="text-gray-600">Find missing keywords recruiters look for</p>
        </div>
        
        <div className="p-6 bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50">
          <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 className="font-bold text-xl mb-2">Expert Tips</h3>
          <p className="text-gray-600">Get actionable suggestions to improve</p>
        </div>
      </div>
    </div>
  )
}

export default ResumeUpload