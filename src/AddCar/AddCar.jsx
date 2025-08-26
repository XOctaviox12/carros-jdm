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
  IonSelect,
  IonSelectOption,
  IonMenuButton,
  IonToast,
  IonDatetime
} from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import './AddCar.css';

const AddCar = () => {
  const [carData, setCarData] = useState({
    brand: '',
    model: '',
    year: '',
    price: '',
    description: '',
    image: ''
  });
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const history = useHistory();
  const [cars, setCars] = useLocalStorage('jdmCars', []);

  const handleInputChange = (field, value) => {
    setCarData({
      ...carData,
      [field]: value
    });
  };

  const handleImagePick = async () => {
    try {
      const image = await Camera.getPhoto({
        quality: 80,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Photos, // abrir galería
      });
      handleInputChange('image', image.dataUrl);
    } catch (error) {
      console.log('Error seleccionando imagen:', error);
    }
  };

  const handleSubmit = () => {
    if (!carData.brand || !carData.model || !carData.year || !carData.price) {
      setToastMessage('Por favor completa todos los campos obligatorios');
      setShowToast(true);
      return;
    }

    const newCar = {
      id: Date.now(),
      ...carData,
      year: parseInt(carData.year),
      price: parseFloat(carData.price)
    };

    const updatedCars = [...cars, newCar];
    setCars(updatedCars);

    setToastMessage('Carro agregado exitosamente');
    setShowToast(true);

    setTimeout(() => {
      history.push('/tabs/cars');
    }, 1500);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonMenuButton slot="start" />
          <IonTitle>Vender Carro JDM</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <div className="form-container">
          <IonItem>
            <IonLabel position="stacked">Marca *</IonLabel>
            <IonSelect
              value={carData.brand}
              placeholder="Selecciona la marca"
              onIonChange={e => handleInputChange('brand', e.detail.value)}
            >
              <IonSelectOption value="Toyota">Toyota</IonSelectOption>
              <IonSelectOption value="Nissan">Nissan</IonSelectOption>
              <IonSelectOption value="Honda">Honda</IonSelectOption>
              <IonSelectOption value="Mazda">Mazda</IonSelectOption>
              <IonSelectOption value="Subaru">Subaru</IonSelectOption>
              <IonSelectOption value="Mitsubishi">Mitsubishi</IonSelectOption>
            </IonSelect>
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Modelo *</IonLabel>
            <IonInput
              value={carData.model}
              placeholder="Ej. Skyline R34"
              onIonChange={e => handleInputChange('model', e.detail.value)}
            />
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Año *</IonLabel>
            <IonDatetime
              presentation="year"
              value={carData.year}
              onIonChange={e => handleInputChange('year', new Date(e.detail.value).getFullYear().toString())}
            />
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Precio (USD) *</IonLabel>
            <IonInput
              type="number"
              value={carData.price}
              placeholder="Ej. 45000"
              onIonChange={e => handleInputChange('price', e.detail.value)}
            />
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Imagen *</IonLabel>
            <IonButton expand="block" onClick={handleImagePick}>
              Seleccionar desde galería
            </IonButton>
          </IonItem>

          {carData.image && (
            <IonItem>
              <img src={carData.image} alt="preview" style={{ width: '100%', borderRadius: '8px', marginTop: '10px' }} />
            </IonItem>
          )}

          <IonItem>
            <IonLabel position="stacked">Descripción</IonLabel>
            <IonTextarea
              rows={4}
              value={carData.description}
              placeholder="Describe las características del vehículo..."
              onIonChange={e => handleInputChange('description', e.detail.value)}
            />
          </IonItem>

          <IonButton expand="block" onClick={handleSubmit} className="submit-button">
            Publicar Carro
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

export default AddCar;
