import React, { useState, useEffect } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonSearchbar,
  IonGrid,
  IonRow,
  IonCol,
  IonMenuButton
} from '@ionic/react';
import CarCard from '../components/CarCard/CarCard';
import { getCars } from '../data/initialCars';
import './Cars.css';

const Cars = () => {
  const [cars, setCars] = useState([]);
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    // 1️⃣ Cargar carros iniciales (si tienes unos de muestra)
    const initialCars = getCars();

    // 2️⃣ Leer del localStorage los agregados
    const savedCars = JSON.parse(localStorage.getItem('jdmCars')) || [];

    // 3️⃣ Combinar los dos arrays
    setCars([...initialCars, ...savedCars]);
  }, []);

  const filteredCars = cars.filter(car => {
    return (
      car.model.toLowerCase().includes(searchText.toLowerCase()) ||
      car.brand.toLowerCase().includes(searchText.toLowerCase())
    );
  });

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonMenuButton slot="start" />
          <IonTitle>Carros JDM</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <IonSearchbar
          value={searchText}
          onIonInput={e => setSearchText(e.detail.value)}
          placeholder="Buscar carro..."
          className="cars-searchbar"
        />

        <IonGrid>
          <IonRow>
            {filteredCars.map((car, index) => (
              <IonCol size="12" size-md="6" size-lg="4" key={index}>
                <CarCard car={car} />
              </IonCol>
            ))}
          </IonRow>
        </IonGrid>
      </IonContent>
    </IonPage>
  );
};

export default Cars;
