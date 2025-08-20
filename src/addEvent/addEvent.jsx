import React, { useState } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonTextarea,
  IonButton,
  IonBackButton,
  IonButtons,
  IonToast,
  IonDatetime
} from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';
import './AddEvent.css';

const AddEvent = () => {
  const [eventData, setEventData] = useState({
    title: '',
    date: '',
    location: '',
    description: ''
  });
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const history = useHistory();
  const [events, setEvents] = useLocalStorage('jdmEvents', []);

  const handleInputChange = (field, value) => {
    setEventData({
      ...eventData,
      [field]: value
    });
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toISOString().split('T')[0]; // Formato YYYY-MM-DD
  };

  const handleSubmit = () => {
    // Validación básica
    if (!eventData.title || !eventData.date || !eventData.location) {
      setToastMessage('Por favor completa todos los campos obligatorios');
      setShowToast(true);
      return;
    }

    const newEvent = {
      id: Date.now(),
      ...eventData,
      date: formatDate(eventData.date)
    };

    // Guardar en localStorage
    const updatedEvents = [...events, newEvent];
    setEvents(updatedEvents);

    setToastMessage('Evento agregado exitosamente');
    setShowToast(true);
    
    // Redirigir después de un breve tiempo
    setTimeout(() => {
      history.push('/tabs/events');
    }, 1500);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/tabs/events" />
          </IonButtons>
          <IonTitle>Agregar Evento</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <div className="form-container">
          <IonItem>
            <IonLabel position="stacked">Título del Evento *</IonLabel>
            <IonInput
              value={eventData.title}
              placeholder="Ej. Exposición Tokyo Auto Salon"
              onIonInput={e => handleInputChange('title', e.detail.value)}
            />
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Fecha *</IonLabel>
            <IonDatetime
              value={eventData.date}
              placeholder="Selecciona la fecha"
              onIonChange={e => handleInputChange('date', e.detail.value)}
              presentation="date"
            ></IonDatetime>
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Ubicación *</IonLabel>
            <IonInput
              value={eventData.location}
              placeholder="Ej. Tokyo, Japan"
              onIonInput={e => handleInputChange('location', e.detail.value)}
            />
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Descripción</IonLabel>
            <IonTextarea
              rows={4}
              value={eventData.description}
              placeholder="Describe el evento..."
              onIonInput={e => handleInputChange('description', e.detail.value)}
            />
          </IonItem>

          <IonButton expand="block" onClick={handleSubmit} className="submit-button">
            Crear Evento
          </IonButton>
        </div>

        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message={toastMessage}
          duration={1500}
        />
      </IonContent>
    </IonPage>
  );
};

export default AddEvent;