import { useState, useEffect } from 'react';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

export function usePhotoGallery() {
  const [photos, setPhotos] = useState([]);

  const takePhoto = async () => {
    try {
      const cameraPhoto = await Camera.getPhoto({
        resultType: CameraResultType.Uri,
        source: CameraSource.Camera,
        quality: 100,
      });

      const fileName = new Date().getTime() + '.jpeg';
      const newPhotos = [
        {
          filepath: fileName,
          webviewPath: cameraPhoto.webPath,
        },
        ...photos,
      ];
      setPhotos(newPhotos);
    } catch (error) {
      console.error('Error taking photo:', error);
      const mockPhotos = [
        {
          filepath: 'mock-photo.jpg',
          webviewPath: 'https://images.unsplash.com/photo-1542362567-b07e54358753?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
        },
        ...photos
      ];
      setPhotos(mockPhotos);
    }
  };

  return {
    photos,
    takePhoto,
  };
}