import React from 'react';
import {
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonImg,
  IonButton,
  IonIcon
} from '@ionic/react';
import { carSport, calendar, cash } from 'ionicons/icons';
import './CarCard.css';

const CarCard = ({ car }) => {
  return (
    <IonCard className="car-card">
      <IonImg 
        src={car.image || 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'} 
        className="car-image"
      />
      <IonCardHeader>
        <IonCardSubtitle>
          <IonIcon icon={carSport} /> {car.brand}
        </IonCardSubtitle>
        <IonCardTitle>{car.model}</IonCardTitle>
        <IonCardSubtitle>
          <IonIcon icon={calendar} /> {car.year}
        </IonCardSubtitle>
      </IonCardHeader>
      <IonCardContent>
        <p className="price">
          <IonIcon icon={cash} /> ${car.price.toLocaleString()} USD
        </p>
        <p>{car.description || 'Clásico JDM en excelentes condiciones.'}</p>
        <IonButton expand="block" fill="solid" color="primary" className="car-button">
          Ver Detalles
        </IonButton>
      </IonCardContent>
    </IonCard>
  );
};

export default CarCard;