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
  IonCard,
  IonCardContent,
  IonIcon,
  IonMenuButton,
  IonToast
} from '@ionic/react';
import { logoWhatsapp, mail, location } from 'ionicons/icons';
import { useLocalStorage } from '../hooks/useLocalStorage';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [showToast, setShowToast] = useState(false);
  const [contacts, setContacts] = useLocalStorage('jdmContacts', []);

  const handleInputChange = (field, value) => {
    setFormData({
      ...formData,
      [field]: value
    });
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.message) {
      setShowToast(true);
      return;
    }

    const newContact = {
      id: Date.now(),
      ...formData,
      date: new Date().toISOString()
    };

    setContacts([...contacts, newContact]);

    setFormData({
      name: '',
      email: '',
      phone: '',
      message: ''
    });

    setShowToast(true);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonMenuButton slot="start" />
          <IonTitle>Contacto</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        {/* Card con la información */}
        <IonCard className="contact-card">
          <IonCardContent>
            <h2 className="contact-title">Información de Contacto</h2>
            <IonItem lines="none">
              <IonIcon icon={logoWhatsapp} slot="start" color="success" />
              <IonLabel>
                <h3>WhatsApp</h3>
                <p>+52 1 55 1234 5678</p>
              </IonLabel>
            </IonItem>
            <IonItem lines="none">
              <IonIcon icon={mail} slot="start" color="primary" />
              <IonLabel>
                <h3>Email</h3>
                <p>contacto@jdmmarket.com</p>
              </IonLabel>
            </IonItem>
            <IonItem lines="none">
              <IonIcon icon={location} slot="start" color="tertiary" />
              <IonLabel>
                <h3>Dirección</h3>
                <p>Av. Insurgentes 123, CDMX</p>
              </IonLabel>
            </IonItem>
          </IonCardContent>
        </IonCard>

        {/* Formulario */}
        <div className="form-container">
          <h2 className="form-title">Envíanos un mensaje</h2>

          <IonItem>
            <IonLabel position="stacked">Nombre *</IonLabel>
            <IonInput
              value={formData.name}
              placeholder="Tu nombre completo"
              onIonChange={e => handleInputChange('name', e.detail.value)}
            />
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Email *</IonLabel>
            <IonInput
              type="email"
              value={formData.email}
              placeholder="tu.email@ejemplo.com"
              onIonChange={e => handleInputChange('email', e.detail.value)}
            />
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Teléfono</IonLabel>
            <IonInput
              type="tel"
              value={formData.phone}
              placeholder="55 1234 5678"
              onIonChange={e => handleInputChange('phone', e.detail.value)}
            />
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Mensaje *</IonLabel>
            <IonTextarea
              rows={4}
              value={formData.message}
              placeholder="Escribe tu mensaje aquí..."
              onIonChange={e => handleInputChange('message', e.detail.value)}
            />
          </IonItem>

          <IonButton expand="block" onClick={handleSubmit} className="submit-button">
            Enviar Mensaje
          </IonButton>
        </div>

        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message="Mensaje enviado correctamente"
          duration={2000}
          color="success"
        />
      </IonContent>
    </IonPage>
  );
};

export default Contact;
