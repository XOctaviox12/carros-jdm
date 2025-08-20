import React from 'react';
import { 
  IonMenu, 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonList, 
  IonItem, 
  IonIcon, 
  IonLabel 
} from '@ionic/react';
import { 
  carSport, 
  calendar, 
  images, 
  add, 
  informationCircle, 
  logIn,
  home,
  addCircleOutline 
} from 'ionicons/icons';

const Menu = () => {
  return (
    <IonMenu contentId="main" type="overlay">
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Menú JDM</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <IonList>
          <IonItem routerLink="/tabs/home">
            <IonIcon slot="start" icon={home} />
            <IonLabel>Inicio</IonLabel>
          </IonItem>
          <IonItem routerLink="/tabs/cars">
            <IonIcon slot="start" icon={carSport} />
            <IonLabel>Carros JDM</IonLabel>
          </IonItem>
          <IonItem routerLink="/tabs/events">
            <IonIcon slot="start" icon={calendar} />
            <IonLabel>Eventos</IonLabel>
          </IonItem>
          <IonItem routerLink="/tabs/add-car">
            <IonIcon slot="start" icon={add} />
            <IonLabel>Vender Carro</IonLabel>
          </IonItem>
          <IonItem routerLink="/tabs/add-event">
            <IonIcon slot="start" icon={addCircleOutline} />
            <IonLabel>Crear Evento</IonLabel>
          </IonItem>
          <IonItem routerLink="/tabs/gallery">
            <IonIcon slot="start" icon={images} />
            <IonLabel>Galería</IonLabel>
          </IonItem>
          <IonItem routerLink="/tabs/contact">
            <IonIcon slot="start" icon={informationCircle} />
            <IonLabel>Contacto</IonLabel>
          </IonItem>
        </IonList>
      </IonContent>
    </IonMenu>
  );
};

export default Menu;