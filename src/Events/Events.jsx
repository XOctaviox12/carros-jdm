import React, { useState, useEffect } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonButton,
  IonIcon,
  IonMenuButton,
  IonFab,
  IonFabButton
} from '@ionic/react';
import { calendar, location, add } from 'ionicons/icons';
import { useHistory } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';
import './Events.css';

const Events = () => {
  const [events, setEvents] = useState([]);
  const history = useHistory();
  const [storedEvents, setStoredEvents] = useLocalStorage('jdmEvents', []);

  useEffect(() => {
    // Combinar eventos predeterminados con los guardados en localStorage
    const defaultEvents = [
      {
        id: 1,
        title: 'Exposición Tokyo Auto Salon',
        date: '2023-10-15',
        location: 'Tokyo, Japan',
        description: 'La mayor exposición de carros JDM modificados del mundo.'
      },
      {
        id: 2,
        title: 'Meet JDM México',
        date: '2023-11-20',
        location: 'Ciudad de México',
        description: 'Encuentro de entusiastas JDM en la capital mexicana.'
      },
      {
        id: 3,
        title: 'Drift Challenge',
        date: '2023-12-05',
        location: 'Monterrey',
        description: 'Competencia de drift con participantes de todo el país.'
      }
    ];
    
    // Si no hay eventos guardados, usar los predeterminados
    if (storedEvents.length === 0) {
      setEvents(defaultEvents);
      setStoredEvents(defaultEvents);
    } else {
      setEvents(storedEvents);
    }
  }, [storedEvents, setStoredEvents]);

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('es-ES', options);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonMenuButton slot="start" />
          <IonTitle>Eventos JDM</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        {events.length === 0 ? (
          <div className="no-events">
            <h3>No hay eventos programados</h3>
            <p>¡Agrega el primer evento haciendo clic en el botón +!</p>
          </div>
        ) : (
          events.map(event => (
            <IonCard key={event.id} className="event-card">
              <IonCardHeader>
                <IonCardTitle>{event.title}</IonCardTitle>
                <IonCardSubtitle>
                  <IonIcon icon={calendar} /> {formatDate(event.date)}
                </IonCardSubtitle>
                <IonCardSubtitle>
                  <IonIcon icon={location} /> {event.location}
                </IonCardSubtitle>
              </IonCardHeader>
              <IonCardContent>
                <p>{event.description}</p>
                <IonButton fill="solid" color="primary" className="event-button">
                  Más información
                </IonButton>
              </IonCardContent>
            </IonCard>
          ))
        )}

        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton onClick={() => history.push('/tabs/add-event')}>
            <IonIcon icon={add} />
          </IonFabButton>
        </IonFab>
      </IonContent>
    </IonPage>
  );
};

export default Events;