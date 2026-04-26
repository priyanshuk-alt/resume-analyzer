const AnalysisResult = ({ analysis, onNewAnalysis }) => {
  return (
    <div className="grid lg:grid-cols-2 gap-12 items-start">
      {/* Score Card */}
      <div className="bg-white rounded-3xl shadow-2xl p-10 border border-gray-100 max-w-md mx-auto lg:mx-0">
        <div className="text-center mb-8">
          <div className="w-24 h-24 mx-auto mb-6 p-6 rounded-3xl shadow-xl"
               style={{ 
                 background: `conic-gradient(#10b981 var(--score, 0%), #e5e7eb 0)`,
                 '--score': `${analysis.atsScore}%`
               }}>
            <div className="relative w-full h-full flex items-center justify-center rounded-3xl bg-white shadow-lg">
              <div className="text-3xl font-bold text-gray-900">
                {analysis.atsScore}%
              </div>
            </div>
          </div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            ATS Score
          </h2>
          <p className="text-gray-600 mt-2 text-lg">
            {analysis.atsScore >= 80 ? '🎉 Excellent! Ready for ATS systems.' : 
             analysis.atsScore >= 60 ? '✅ Good. Minor improvements needed.' : 
             '⚠️ Needs work. Focus on suggestions below.'}
          </p>
        </div>

        <div className="space-y-6">
          {/* Found Keywords */}
          <div>
            <h3 className="font-bold text-xl mb-4 flex items-center text-green-600">
              <span className="w-8 h-8 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mr-3 text-sm font-bold">
                +{analysis.foundKeywords.length}
              </span>
              Found Keywords
            </h3>
            <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto">
              {analysis.foundKeywords.slice(0, 8).map((keyword, i) => (
                <span key={i} className="bg-green-100 text-green-800 px-3 py-1.5 rounded-full text-sm font-medium border border-green-200">
                  {keyword}
                </span>
              ))}
            </div>
          </div>

          {/* Missing Keywords */}
          <div>
            <h3 className="font-bold text-xl mb-4 flex items-center text-red-600">
              <span className="w-8 h-8 bg-red-100 rounded-xl flex items-center justify-center text-red-600 mr-3 text-sm font-bold">
                -{analysis.missingKeywords.length}
              </span>
              Missing Keywords
            </h3>
            <div className="space-y-2 max-h-24 overflow-y-auto">
              {analysis.missingKeywords.map((keyword, i) => (
                <div key={i} className="flex items-center bg-red-50 border border-red-100 px-4 py-3 rounded-xl hover:bg-red-100 transition-colors">
                  <div className="w-2 h-2 bg-red-400 rounded-full mr-4 flex-shrink-0"></div>
                  <span className="font-medium text-red-800 text-sm">{keyword}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Suggestions & Stats */}
      <div className="lg:sticky lg:top-8 space-y-8">
        {/* Quick Stats */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100 grid grid-cols-2 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">{analysis.wordCount}</div>
            <div className="text-sm text-gray-600 uppercase tracking-wide font-medium">Words</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-600">
              {analysis.sections.experience ? '✅' : '❌'}
            </div>
            <div className="text-sm text-gray-600 uppercase tracking-wide font-medium">Experience</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-600">
              {analysis.sections.education ? '✅' : '❌'}
            </div>
            <div className="text-sm text-gray-600 uppercase tracking-wide font-medium">Education</div>
          </div>
          <div className="text-center col-span-2 md:col-span-1">
            <div className="text-2xl font-bold text-primary-600">
              {analysis.sections.skills ? '✅' : '❌'}
            </div>
            <div className="text-sm text-gray-600 uppercase tracking-wide font-medium">Skills</div>
          </div>
        </div>

        {/* Suggestions */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
          <h3 className="text-2xl font-bold mb-6 flex items-center text-gray-900">
            💡 Expert Suggestions
            <span className="ml-3 px-3 py-1 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-full text-sm font-bold">
              {analysis.suggestions.length}
            </span>
          </h3>
          <div className="space-y-4">
            {analysis.suggestions.map((suggestion, i) => (
              <div key={i} className="group p-6 bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 rounded-2xl border border-indigo-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 hover:border-indigo-200">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <span className="text-white font-bold text-lg">{i + 1}</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-900 font-medium leading-relaxed">{suggestion}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <button
            onClick={onNewAnalysis}
            className="flex-1 bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-900 hover:to-black text-white font-bold py-4 px-8 rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 border border-gray-700 hover:border-gray-600 text-lg"
          >
            🔄 Analyze New Resume
          </button>
          <button className="px-8 py-4 bg-white border-2 border-gray-200 hover:border-gray-300 text-gray-800 font-bold rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 text-lg">
            📄 Download Report
          </button>
        </div>
      </div>
    </div>
  )
}

export default AnalysisResult