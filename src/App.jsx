import './App.css';

function App() {
  return (
    <div className="container">
      {/* Top Section */}
      <div className="top-section">
        <div className="box light-orange"></div>
        <div className="box center-box">
          <div className="sub-box pink"></div>
          <div className="sub-box pink"></div>
        </div>
        <div className="box light-orange"></div>
      </div>

      {/* Middle Section */}
      <div className="middle-section">
        <div className="large-box pink"></div>
        <div className="right-section">
          <div className="small-box pink"></div>
          <div className="small-box pink"></div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="bottom-section">
        <div className="box purple"></div>
        <div className="box light-orange"></div>
        <div className="box light-orange"></div>
        <div className="box purple"></div>
      </div>
    </div>
  );
}

export default App;