import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import LandingPage from './COMPONENTS/LandingPage';
import About from './COMPONENTS/About';
import ErpServices from './COMPONENTS/ErpServices';
import DigitalMarketingServ from './COMPONENTS/DigitalMarketingServ';
import IotServ from './COMPONENTS/IotServ';
import WebDev from './COMPONENTS/WebDev';
import AppDev from './COMPONENTS/AppDev';
import AwsServ from './COMPONENTS/AwsServ';
import DockerServ from './COMPONENTS/DockerServ';
import Contact from './COMPONENTS/Contact';
import DevOpsServ from './COMPONENTS/DevOpsServ';
import UIUXServices from './COMPONENTS/UiUxServices';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/erp-services" element={<ErpServices />} />
        <Route path="/dm-services" element={<DigitalMarketingServ />} />
        <Route path="/iot-services" element={<IotServ />} />
        <Route path="/web-services" element={<WebDev />} />
        <Route path="/app-services" element={<AppDev />} />
        <Route path="/awsCloud-services" element={<AwsServ />} />
        <Route path="/docker-services" element={<DockerServ />} />
        <Route path='/devOps-services' element={<DevOpsServ />} />
        <Route path="/contact" element={<Contact />} />
        <Route path='/uiux-services' element={<UIUXServices /> } />
      </Routes>
    </Router>
  );
}

export default App;
