import { createBrowserRouter, Navigate } from 'react-router-dom';
import App from './App';
import Home from './components/Home';
import ImageUpload from './components/ImageUpload';
import VideoUpload from './components/VideoUpload';
import LiveWebcam from './components/LiveWebcam';

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "image", element: <ImageUpload /> },
      { path: "video", element: <VideoUpload /> },
      { path: "live", element: <LiveWebcam /> },
    ]
  }
]);
