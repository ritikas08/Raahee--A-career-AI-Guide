import ReactMarkdown from "react-markdown";

function Roadmap({
  user,
  interestData,
  roadmap,
  loading,
  error,
  onRegenerate,
  onEditInterests,
}) {
  if (!interestData && !loading) {
    return (
      <section className="pt-14 pb-10 px-4 min-h-[calc(100dvh-4rem)] flex items-center justify-center bg-white">
        <div className="max-w-md bg-cyan-50 p-8 rounded-2xl shadow-md border border-cyan-100 text-center">
          <h1 className="text-xl font-bold text-cyan-950 mb-2">
            No Interests Found Yet
          </h1>
          <p className="text-sm text-gray-600 mb-6">
            Please fill out your interests first to generate a personalized roadmap.
          </p>
          <button
            type="button"
            onClick={onEditInterests}
            className="bg-cyan-600 hover:bg-cyan-700 text-white font-medium px-6 py-2.5 rounded-lg cursor-pointer"
          >
            Go to Interests
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="pt-6 pb-12 px-4 bg-white">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-cyan-50 mt-2 p-6 rounded-2xl shadow-sm border border-cyan-100 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-cyan-950">
              {user?.name ? `${user.name}'s Roadmap` : "Your Career Roadmap"}
            </h1>
            {interestData && (
              <p className="text-sm text-gray-600 mt-1">
                Stream: <strong>{interestData.stream}</strong> • Interests:{" "}
                <strong>{interestData.interests}</strong>
              </p>
            )}
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onEditInterests}
              className="px-4 py-2 text-sm font-medium bg-white text-cyan-800 border border-cyan-200 hover:bg-cyan-100 rounded-lg cursor-pointer"
            >
              Edit Interests
            </button>
            <button
              type="button"
              onClick={onRegenerate}
              disabled={loading}
              className="px-4 py-2 text-sm font-medium bg-cyan-600 hover:bg-cyan-700 disabled:opacity-50 text-white rounded-lg cursor-pointer"
            >
              {loading ? "Generating..." : "Regenerate"}
            </button>
          </div>
        </div>

        {loading && (
          <div className="bg-cyan-50 p-8 rounded-2xl shadow-sm border border-cyan-100 text-center">
            <p className="text-cyan-800 font-medium">
              Raahee AI generating your personalized roadmap... Please wait.
            </p>
            <p className="text-sm text-gray-600 mt-2">
              This may take a few moments. Thank you for your patience!
            </p>
          </div>
        )}

        {!loading && error && (
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-red-200 text-center space-y-3">
            <p className="text-red-600 text-sm font-medium">{error}</p>
            <button
              type="button"
              onClick={onRegenerate}
              className="px-4 py-2 text-sm font-medium bg-red-600 hover:bg-red-700 text-white rounded-lg cursor-pointer"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && roadmap && (
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 prose max-w-none space-y-3 text-slate-700 leading-relaxed">
            <ReactMarkdown>{roadmap}</ReactMarkdown>
          </div>
        )}
      </div>
    </section>
  );
}

export default Roadmap;

