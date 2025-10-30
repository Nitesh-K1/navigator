import * as React from 'react';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import MapView from './components/MapInterface/MapView';
import AdminDashboard from './components/AdminDashboard';
import './App.css';

function App() {
  return (
    <Router>
      <div className="h-screen w-screen bg-gray-100">
        <Switch>
          <Route exact path="/" component={MapView} />
          <Route path="/admin" component={AdminDashboard} />
        </Switch>
      </div>
    </Router>
  );
}

export default App;