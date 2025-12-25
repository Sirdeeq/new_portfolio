import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.js';
import 'swiper/css';
import 'swiper/css/bundle';
import 'react-modal-video/css/modal-video.css';
import 'react-toastify/dist/ReactToastify.css';
import 'react-photo-view/dist/react-photo-view.css';

import './assets/css/animate.css';
import './assets/css/font-awesome.min.css';
import './assets/css/validnavs.css';
import './assets/css/helper.css';
import './assets/css/unit-test.css';
import './assets/css/style.css';
import './assets/css/skills-slider.css';
import './assets/css/modern-resume.css';
import './assets/css/theme-toggle.css';
import './assets/css/contact-info.css';

import Routers from './Routers';
import { ToastContainer } from 'react-toastify';
import RoutesScrollToTop from './components/utilities/RoutesScrollToTop';
import Dependency from './components/utilities/Dependency';
import { useEffect, useState } from 'react';
import Preloader from './components/utilities/Preloader';
import { ThemeProvider } from './hooks/useTheme';

function App() {

  //  Preloader 
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false)
    }, 1200)
  }, [])

  return (
    <>
      {isLoading ? <Preloader /> :
        <ThemeProvider>
          <Routers />
          <RoutesScrollToTop />
          <ToastContainer />
          <Dependency />
        </ThemeProvider>
      }
    </>
  )
}

export default App
