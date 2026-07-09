import Branding from "./components/Branding";
import Pricing from "./components/Pricing";
import Solutions from "./components/Solutions";
import GoogleAdSense from "./components/GoogleAdSense";

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Branding />
      <Solutions />
      <Pricing />
      <GoogleAdSense />
    </div>
  );
}

export default App;
