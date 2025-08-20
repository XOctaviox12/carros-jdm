import React, { useState, useEffect } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonIcon,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonGrid,
  IonRow,
  IonCol,
  IonFab,
  IonFabButton,
  IonMenuButton
} from '@ionic/react';
import { add, camera } from 'ionicons/icons';
import { useHistory } from 'react-router-dom';
import CarCard from '../components/CarCard/CarCard';
import { getCars } from '../data/initialCars';
import './Home.css';

const Home = () => {
  const [featuredCars, setFeaturedCars] = useState([]);
  const history = useHistory();

  useEffect(() => {
    const cars = getCars();
    setFeaturedCars(cars.slice(0, 3));
  }, []);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonMenuButton slot="start" />
          <IonTitle>JDM Market</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <div className="hero-section">
          <IonCard color="dark" className="hero-card">
            <IonCardHeader>
              <IonCardTitle>Bienvenido a JDM Market</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              El lugar perfecto para encontrar los mejores carros JDM y eventos de exposición.
            </IonCardContent>
          </IonCard>
        </div>

        <IonGrid>
          <IonRow>
            <IonCol>
              <h2>Carros Destacados</h2>
            </IonCol>
          </IonRow>
          <IonRow>
            {featuredCars.map((car, index) => (
              <IonCol size="12" size-md="6" size-lg="4" key={index}>
                <CarCard car={car} />
              </IonCol>
            ))}
          </IonRow>
        </IonGrid>

        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton onClick={() => history.push('/tabs/add-car')}>
            <IonIcon icon={add} />
          </IonFabButton>
        </IonFab>
      </IonContent>
    </IonPage>
  );
};

export default Home;