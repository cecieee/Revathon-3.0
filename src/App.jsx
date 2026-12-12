
import { useState, useCallback } from "react";
import EventDetails from "./components/current/EventDetails";
import LoadingScreen from "./components/loading/LoadingScreen";
import ShojiTransition from "./components/loading/ShojiTransition";

function App() {
  const [stage, setStage] = useState("loading");
  const [loadingVisible, setLoadingVisible] = useState(true);

  // Stable callbacks prevent the loading animation from restarting
  const handleLoadingComplete = useCallback(() => {
    setStage("shoji");
  }, []);

  const handleDoorsClosed = useCallback(() => {
    setLoadingVisible(false);
  }, []);

  const handleShojiComplete = useCallback(() => {
    setStage("complete");
  }, []);

  return (
    <>
      <main className="min-h-screen bg-[#05090e] text-white">
        {/* REV-A-THON website sections */}
      </main>
      <main className="min-h-screen bg-[#05090e] text-white">
       <EventDetails />
      </main>

      {loadingVisible && (
        <LoadingScreen
          onComplete={handleLoadingComplete}
        />
      )}

      {stage === "shoji" && (
        <ShojiTransition
          onDoorsClosed={handleDoorsClosed}
          onComplete={handleShojiComplete}
        />
      )}
    </>
  );
}

export default App;
