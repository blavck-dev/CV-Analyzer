const AnalysisResults = ({ data }) => {
  if (!data) return null;

  return (
    <div className="analysis-results">
      <h2>Analysis Results</h2>

      {/* عرض درجة السيرة الذاتية بشكل منفصل */}
      {data.score !== undefined && (
        <h3 className="resume-score">Resume Score: {data.score}%</h3>
      )}

      {/* عرض البيانات بصيغة JSON */}
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
};

export default AnalysisResults;
