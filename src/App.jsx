import GeneralInfo from "./components/GeneralInfo";
import EducationInfo from "./components/EducationInfo";
import PracticalInfo from "./components/PracticalInfo";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1>CV Application</h1>
      <GeneralInfo />
      <EducationInfo />
      <PracticalInfo />
    </div>
  );
}

export default App;
