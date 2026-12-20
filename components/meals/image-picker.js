'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import classes from './image-picker.module.css';

export default function ImagePicker({ label, name }) {
  const [pickedImage, setPickedImage] = useState();
  const imageInputRef = useRef();

  const MAX_SIZE = 2 * 1024 * 1024;

  function handleImageChange(event) {
    const file = event.target.files[0];
    console.log(file.size);

    if (!file) {
      setPickedImage(null);
      return;
    }

    if (file.size > MAX_SIZE) {
      alert('Image is too large (max 2 MB).');
      event.target.value = '';
      return;
    }

    const fileReader = new FileReader();

    fileReader.onload = () => {
      setPickedImage(fileReader.result);
    };

    fileReader.readAsDataURL(file);

  }

  function handlePickClick() {
    imageInputRef.current.click();
  }

  return (
    <div className={classes.picker}>
      <label htmlFor={name}>{label}</label>
      <div className={classes.controls}>
        <div className={classes.preview}>
          {!pickedImage && <p>No image selected.</p>}
          {pickedImage && <Image src={pickedImage} alt="Preview" fill />}

        </div>
        <input 
          className={classes.input}
          type="file" 
          id={name} 
          name={name} 
          accept=".jpg,.png,.jpeg" 
          ref={imageInputRef}
          onChange={handleImageChange}
          required 
        />
        <button 
          type="button" 
          className={classes.button} 
          onClick={handlePickClick}>
            Pick Image
        </button>
      </div>
    </div>
  )
}