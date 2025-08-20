import React, { useState, useEffect } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonGrid,
  IonRow,
  IonCol,
  IonImg,
  IonButton,
  IonIcon,
  IonMenuButton,
  IonFab,
  IonFabButton
} from '@ionic/react';
import { camera, add } from 'ionicons/icons';
import { usePhotoGallery } from '../hooks/usePhotoGallery';
import './Gallery.css';

const Gallery = () => {
  const { photos, takePhoto } = usePhotoGallery();
  const [galleryPhotos, setGalleryPhotos] = useState([]);

  useEffect(() => {
    const defaultPhotos = [
      {
        filepath: 'assets/jdm1.jpg',
        webviewPath: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
      },
      {
        filepath: 'assets/jdm2.jpg',
        webviewPath: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
      },
      {
        filepath: 'assets/jdm3.jpg',
        webviewPath: 'https://images.unsplash.com/photo-1601268859287-9cec8a74e9f8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
      }
    ];
    
    setGalleryPhotos([...defaultPhotos, ...photos]);
  }, [photos]);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonMenuButton slot="start" />
          <IonTitle>Galería JDM</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <IonGrid>
          <IonRow>
            {galleryPhotos.map((photo, index) => (
              <IonCol size="6" key={index}>
                <IonImg 
                  src={photo.webviewPath} 
                  className="gallery-image"
                />
              </IonCol>
            ))}
          </IonRow>
        </IonGrid>

        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton onClick={() => takePhoto()}>
            <IonIcon icon={camera} />
          </IonFabButton>
        </IonFab>
      </IonContent>
    </IonPage>
  );
};

export default Gallery;