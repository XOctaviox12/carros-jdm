import React from 'react';
import { IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, IonRouterOutlet } from '@ionic/react';
import { Route, Redirect } from 'react-router-dom';
import { carSport, calendar, images, add, home } from 'ionicons/icons';

import Home from '../Home/Home';
import Cars from '../Cars/Cars';
import Events from '../Events/Events';
import AddCar from '../AddCar/AddCar';
import AddEvent from '../addEvent/addEvent'; 
import Gallery from '../Gallery/Gallery';
import Contact from '../Contact/Contact';

const Tabs = () => {
  return (
    <IonTabs>
      <IonRouterOutlet>
        <Route exact path="/tabs/home" component={Home} />
        <Route exact path="/tabs/cars" component={Cars} />
        <Route exact path="/tabs/events" component={Events} />
        <Route exact path="/tabs/add-car" component={AddCar} />
        <Route exact path="/tabs/add-event" component={AddEvent} /> 
        <Route exact path="/tabs/gallery" component={Gallery} />
        <Route exact path="/tabs/contact" component={Contact} />
        <Route exact path="/tabs" render={() => <Redirect to="/tabs/home" />} />
      </IonRouterOutlet>
      <IonTabBar slot="bottom">
        <IonTabButton tab="home" href="/tabs/home">
          <IonIcon icon={home} />
          <IonLabel>Inicio</IonLabel>
        </IonTabButton>
        <IonTabButton tab="cars" href="/tabs/cars">
          <IonIcon icon={carSport} />
          <IonLabel>Carros</IonLabel>
        </IonTabButton>
        <IonTabButton tab="events" href="/tabs/events">
          <IonIcon icon={calendar} />
          <IonLabel>Eventos</IonLabel>
        </IonTabButton>
        <IonTabButton tab="gallery" href="/tabs/gallery">
          <IonIcon icon={images} />
          <IonLabel>Galería</IonLabel>
        </IonTabButton>
      </IonTabBar>
    </IonTabs>
  );
};

export default Tabs;